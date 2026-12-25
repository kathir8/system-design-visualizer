// A small, real simulation of people who look for a shop by its name or by its door number.
// It knows nothing about drawing: the Stage reads `homes`, `trips`, `doors` and `desk`.

export const CALL = 0.9 // seconds for a call to the desk, one way
export const WALK = 1.1 // seconds to walk to a door, one way
export const LEG = 0.5 // seconds from the desk to one office, one way
const THINK = 0.35 // seconds the desk needs for one look at its list
const SERVE = 0.35 // seconds one visit takes at a door
export const OFFICES = ['market', 'street', 'owner'] // whom the desk asks, one after another

let nextId = 1

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.time = 0
    this.rounds = 0
    this.begin()
  }

  // Everything starts here, also when a story step begins again from its start.
  begin() {
    const { cfg } = this
    this.start = this.time
    this.fired = new Set()
    this.held = [] // changes that wait until nobody is on the way
    this.doors = cfg.doors.map(([no, shop, more]) => ({ no, shop, on: true, queue: [], busy: null, left: 0, ...more }))
    this.plain = cfg.plain ?? false // no names and no numbers on the doors
    this.style = cfg.style ?? 'short' // how the numbers look: short, long or room
    this.wall = cfg.wall ?? 0 // so many homes, and all the doors, are inside one building
    this.by = cfg.by ?? 'number' // how people find a door: search, number or name
    this.lines = (cfg.lines ?? []).map((l) => ({ ...l })) // the truth, kept by the owners of the names
    this.desk = this.by === 'name' || cfg.desk ? { on: true, busy: null, queue: [], left: 0, notes: new Map(), heard: 0 } : null
    this.chain = cfg.chain ?? false // the desk must ask other offices
    this.keep = cfg.keep ?? 0 // seconds the desk keeps a note
    if (cfg.noted) for (const l of this.lines) this.desk.notes.set(l.name, { no: l.no, until: this.time + this.keep }) // somebody asked before
    this.every = cfg.every ?? 3
    this.day = 0
    this.homes = []
    this.trips = []
    this.done = 0
    this.lost = 0
    this.calls = 0
    this.recent = [] // the last visits that worked: seconds, and how many doors were tried
    this.answers = [] // the last answers of the desk: seconds, and if it came from a note
    this.setHomes(cfg.homes)
    this.newDay(0)
    this.runEvents()
  }

  setHomes(n) {
    const { cfg } = this
    while (this.homes.length < n) {
      const i = this.homes.length
      this.homes.push({
        kind: cfg.kinds?.[i] ?? 'home', want: cfg.wants?.[i] ?? 'cakes', number: cfg.numbers && i in cfg.numbers ? cfg.numbers[i] : 24, // null: nobody could give them a number
        old: cfg.old === i,
        outside: this.wall > 0 && i >= this.wall, every: cfg.kinds?.[i] === 'prank' ? 0.4 : this.every, tag: 0,
        busy: false, has: null, failed: false, since: 0, next: this.time + 0.3 + (i * this.every) / Math.max(n, 1),
      })
    }
    if (this.homes.length <= n) return
    this.homes.length = n
    const gone = (r) => r && r.who >= n
    this.trips = this.trips.filter((r) => !gone(r))
    for (const place of [this.desk, ...this.doors]) {
      if (!place) continue
      place.queue = place.queue.filter((r) => !gone(r))
      if (gone(place.busy)) place.busy = null
    }
  }

  // --- What the learner or the story can change ---

  // The shop goes to another door, and the owner changes the owner's own list at once.
  move(shop, to) {
    const from = this.doors.find((d) => d.shop === shop)
    if (from === this.doors[to]) return
    from.shop = null
    this.doors[to].shop = shop
    for (const l of this.lines) if (l.name === shop) l.no = this.doors[to].no
  }

  // In "Try it yourself" an old note stays long enough to see what it does.
  tryMove(to) {
    this.move('cakes', to)
    this.keepNote()
    this.holdMessage()
  }

  keepNote() {
    const note = this.desk.notes.get('cakes')
    if (note) note.until = Math.max(note.until, this.time + 8)
  }

  turnDesk(on) {
    this.desk.on = on
    this.holdMessage()
    if (on) return
    this.desk.notes.clear()
    for (const r of [this.desk.busy, ...this.desk.queue]) if (r) this.tell(r, null, 'closed')
    this.desk.busy = null
    this.desk.queue = []
  }

  wipe() {
    this.desk.notes.clear()
    this.holdMessage()
  }

  // People start again, so the learner sees the new way at once.
  setBy(by) {
    this.by = by
    this.late = false
    this.lateUntil = 0
    if (this.plan === 'old') this.keepNote()
    this.trips = []
    this.recent = []
    for (const place of [this.desk, ...this.doors]) if (place) Object.assign(place, { busy: null, queue: [] })
    this.homes.forEach((h, i) => Object.assign(h, { busy: false, has: null, failed: false, next: this.time + 0.2 + i * 0.7 }))
  }

  newDay(day) {
    const { cfg } = this
    this.day = day
    // The shop sells from another door each day, and people still have the number of the day before.
    if (cfg.roam) {
      const at = (d) => cfg.roam[(d + cfg.roam.length) % cfg.roam.length]
      this.move('cakes', at(day))
      this.homes.forEach((h) => (h.number = this.doors[at(day - 1)].no))
    }
    // Guests get any free room each day.
    if (cfg.lodge) this.homes.forEach((h, i) => (h.tag = 2 + ((day * 5 + i * 3) % 11)))
  }

  // --- Looking for a door ---

  // What the list of the owners says about a name. A name can say "same as" another name.
  lookUp(name) {
    let steps = 0
    let line = this.lines.find((l) => l.name === name)
    while (line?.same) { steps++; const { same } = line; line = this.lines.find((l) => l.name === same) }
    return { no: line && !line.gone ? line.no : null, steps }
  }

  // The door with this number. If two doors have the same number, nobody knows which one it will be.
  doorOf(no) {
    const all = this.doors.map((d, j) => j).filter((j) => this.doors[j].no === no && no !== null)
    if (all.length < 2) return all[0] ?? null
    this.turn = (this.turn ?? 0) + 1
    return all[this.turn % 5 === 2 || this.turn % 5 === 4 ? 1 : 0]
  }

  ask(who) {
    const h = this.homes[who]
    Object.assign(h, { busy: true, has: null, failed: false, since: this.time })
    const r = { id: nextId++, who, want: h.want, from: null, t: 0, tried: 0, got: false, no: null }
    this.trips.push(r)
    if (this.by === 'name') { this.calls++; r.phase = 'call'; return }
    if (this.by === 'search') {
      // The right door is never among the first two, so everybody has to knock on several doors.
      const right = this.doors.findIndex((d) => d.shop === h.want)
      const wrong = this.doors.map((d, j) => j).filter((j) => j !== right)
      const k = who % wrong.length
      r.order = [...wrong.slice(k), ...wrong.slice(0, k)]
      r.order.splice(2 + (who % 2), 0, right)
      return this.walk(r, r.order[0])
    }
    r.no = h.old ? null : h.number // they cannot read a long number
    this.walk(r, h.outside || h.old ? null : this.doorOf(h.number))
  }

  // Without a door to go to, people look around on the way and turn back.
  walk(r, to) {
    Object.assign(r, { phase: 'go', t: 0, to })
  }

  tell(r, no, why = '') {
    Object.assign(r, { phase: 'tell', t: 0, no, why })
  }

  receive(r) {
    const h = this.homes[r.who]
    h.busy = false
    h.next = this.time + h.every * (0.9 + Math.random() * 0.2)
    if (h.kind === 'prank') return
    if (!r.got) { h.failed = true; this.lost++; return }
    h.has = r.want
    this.done++
    this.recent = [...this.recent, { seconds: this.time - h.since, tried: r.tried }].slice(-8)
  }

  runEvents() {
    const t = this.time - this.start
    const now = (e) => { if (e.move) this.move(...e.move) }
    ;(this.cfg.events ?? []).forEach((e, k) => {
      if (t < e.at || this.fired.has(k)) return
      this.fired.add(k)
      if (e.quiet) this.held.push(e)
      else now(e)
    })
    if (this.held.length && !this.trips.length) this.held.splice(0).forEach(now)
    if (this.cfg.loop && t >= this.cfg.loop) { this.rounds++; this.begin() }
  }

  step(dt) {
    this.holdMessage()
    this.time += dt
    this.runEvents()
    if (this.cfg.day && Math.floor((this.time - this.start) / this.cfg.day) !== this.day) this.newDay(this.day + 1)
    this.homes.forEach((h, i) => { if (!h.busy && !this.held.length && this.time >= h.next) this.ask(i) })
    if (this.desk) for (const [name, note] of this.desk.notes) if (this.time >= note.until) this.desk.notes.delete(name)

    for (const r of [...this.trips]) this.travel(r, dt)
    this.workDesk(dt)
    for (const door of this.doors) this.workDoor(door, dt)
    this.trips = this.trips.filter((r) => r.phase !== 'gone')
    this.holdMessage()
  }

  // The message about people who started before the repair stays long enough to read.
  holdMessage() {
    if (!this.works) this.lateUntil = 0 // broken again: the next repair starts a new message
    const late = this.works && this.unsettled
    if (late && !this.late) this.lateUntil = this.time + 4
    this.late = this.works && (late || this.time < this.lateUntil)
  }

  // Everything is right now, but some people still have a wrong answer, or came back with nothing.
  get unsettled() {
    return this.homes.some((h) => h.failed) || this.trips.some((r) => !r.got && (r.phase === 'back' || (['tell', 'go', 'line', 'serve'].includes(r.phase) && r.no !== this.shopNumber)))
  }

  get works() {
    return Boolean(this.desk) && ['good', 'number', 'alone'].includes(this.plan)
  }

  travel(r, dt) {
    const seconds = { call: CALL, tell: CALL, out: LEG, in: LEG, go: WALK, back: WALK }[r.phase]
    if (!seconds) return
    r.t += dt / seconds
    if (r.t < 1) return
    r.t = 1
    if (r.phase === 'call') {
      if (!this.desk.on) return this.tell(r, null, 'closed')
      r.phase = 'wait'
      r.asked = this.time
      this.desk.queue.push(r)
    } else if (r.phase === 'out') Object.assign(r, { phase: 'in', t: 0 })
    else if (r.phase === 'in') {
      this.desk.heard = r.office + 1 // so many offices have answered
      if (r.office < OFFICES.length - 1) Object.assign(r, { phase: 'out', t: 0, office: r.office + 1 })
      else {
        const { no } = this.lookUp(r.want)
        if (this.keep) this.desk.notes.set(r.want, { no, until: this.time + this.keep })
        this.answer(r, no, false)
      }
    } else if (r.phase === 'tell') {
      if (r.no === null) { r.phase = 'gone'; this.receive(r) } else this.walk(r, this.doorOf(r.no))
    } else if (r.phase === 'go') {
      if (r.to === null) return Object.assign(r, { phase: 'back', t: 0 })
      r.phase = 'line'
      this.doors[r.to].queue.push(r)
    } else if (r.phase === 'back') { r.phase = 'gone'; this.receive(r) }
  }

  answer(r, no, note) {
    this.answers = [...this.answers, { seconds: this.time - r.began, note, asked: r.office === undefined ? 0 : r.office + 1 }].slice(-8)
    if (this.desk.busy === r) this.desk.busy = null
    this.tell(r, no)
  }

  // The desk takes one call at a time.
  workDesk(dt) {
    const { desk } = this
    if (!desk) return
    const r = desk.busy
    if (r?.phase === 'think') {
      desk.left -= dt
      if (desk.left <= 0) {
        const note = desk.notes.get(r.want)
        if (note) this.answer(r, note.no, true)
        else if (this.chain) Object.assign(r, { phase: 'out', t: 0, office: 0 })
        else this.answer(r, this.lookUp(r.want).no, false)
      }
    }
    if (!desk.busy && desk.queue.length) {
      desk.busy = desk.queue.shift()
      Object.assign(desk.busy, { phase: 'think', began: this.time })
      desk.heard = 0
      desk.left = THINK * (1 + (this.chain ? 0 : this.lookUp(desk.busy.want).steps))
    }
  }

  // A door takes one person at a time.
  workDoor(door, dt) {
    const r = door.busy
    if (r) {
      door.left -= dt
      if (door.left > 0) return
      door.busy = null
      r.tried++
      r.at = r.to
      const { kind } = this.homes[r.who]
      r.got = kind !== 'prank' && door.on && door.shop === this.shopOf(r.want)
      const next = !r.got && r.order?.[r.tried]
      if (next !== undefined && next !== false) { r.from = r.to; this.walk(r, next) } else Object.assign(r, { phase: 'back', t: 0 })
    }
    if (!door.busy && door.queue.length) {
      door.busy = door.queue.shift()
      door.busy.phase = 'serve'
      door.left = this.cfg.serve ?? SERVE
    }
  }

  // Which shop a name belongs to. Several names can belong to one shop.
  shopOf(name) {
    return this.lines.find((l) => l.name === name)?.shop ?? name
  }

  get averageTime() {
    if (!this.recent.length) return null
    return this.recent.reduce((a, b) => a + b.seconds, 0) / this.recent.length
  }

  get shopNumber() {
    return this.doors.find((d) => d.shop === 'cakes')?.no
  }

  // One word for how things are going, used for the live message in "Try it yourself".
  // It depends only on what the learner has set and on the note at the desk, so it stays long enough to read.
  get mood() {
    return this.works && (this.late || this.unsettled) ? 'late' : this.plan
  }

  // What the settings lead to.
  get plan() {
    if (this.by === 'number') {
      if (this.shopNumber !== this.homes[0].number) return 'stuck'
      return this.desk.on ? 'number' : 'alone'
    }
    if (!this.desk.on) return 'closed'
    const note = this.desk.notes.get('cakes')
    return note && note.no !== this.shopNumber ? 'old' : 'good'
  }
}
