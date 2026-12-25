// A small, real simulation of a water shop. It knows nothing about drawing.
// Everybody comes, stands in a line, fills a pot at a tap, and goes. One tap serves one person at a time.

export const FILL = 2.1 // seconds to fill one pot
export const NEXT = 0.4 // seconds until the next person stands at the tap
export const EACH = FILL + NEXT // so one tap gives 4 pots in 10 seconds
export const COME = 2.6 // seconds to walk in
export const GO = 2 // seconds to walk out
export const CHECK = 0.9 // seconds to look into the book
export const WINDOW = 10 // the shop counts what it finished in the last 10 seconds
export const LONG = 6 // whoever stands in the line longer than this is not happy
export const CROWD = 5 // more people than this in the line are too many
export const READ = 2.7 // seconds a message stays after its reason is gone, so that it can be read
export const SWAP = 4 // seconds a tank is closed to get another size, in "Try it yourself"
export const TAPS = 6 // the biggest tank there is
export const TANKS = 4 // the places in "Try it yourself"
export const FEW = 2 // people in 10 seconds in "Try it yourself": the fewest and the most
export const MOST = 42
const SECONDS = { pot: FILL, tub: 7, drum: 15 }

let nextId = 1

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.route = cfg.route ?? 'free' // who goes where: free, job or street
    this.book = cfg.book ?? null // null, 'own' for every tank, or 'one' for all
    this.shared = []
    this.tanks = cfg.tanks.map((t, i) => this.tank(i, t.taps, t.only))
    this.slots = cfg.slots ?? this.tanks.length // places that the picture keeps free
    this.send = cfg.send // people in 10 seconds
    this.kinds = cfg.kinds ?? ['pot'] // who comes, one after the other, again and again
    this.streets = cfg.streets ?? [0]
    this.drum = cfg.drum ?? false // somebody with a big drum is always there
    this.homes = cfg.homes ?? null // the visits of one day, by home number
    this.cap = cfg.cap ?? 26 // when so many stand there, the others stay at home for now
    this.closing = cfg.closing ?? null // { tank, open, shut } in seconds
    this.plan = cfg.plan ?? null // { loop, parts: [{ at, send, tanks }] }
    this.sign = cfg.sign ?? null // what is special today, for the sign above the picture
    this.people = []
    this.finished = []
    this.waits = []
    this.due = 0.3
    this.next = 0.3
    this.count = 0
    this.day = 1
    this.done = this.lost = this.twice = this.refused = 0
    this.walked = 0 // people who had to walk from a closed tank to another one
    this.entered = -9
    this.lastShut = -99
    if (cfg.start) {
      this.trying = true
      this.size = cfg.start.taps
      this.changed = -9
      this.settling = this.piled = false
      this.from = this.piledAt = 0 // since when too many people come, and since when the line is too long
      this.quiet = 0 // seconds since the line from before is gone
      this.cleared = -9 // since when only the new people count for the time in the line
      this.mark = 0 // whoever came until this moment is one of the people from before
    }
    this.runPlan()
  }

  tank(place, taps, only) {
    return { place, taps, only, closed: false, spots: Array(taps).fill(null), rest: Array(taps).fill(-1), line: [], book: [] }
  }

  get staying() { return this.tanks.filter((t) => !t.going) }
  get open() { return this.staying.filter((t) => !t.closed) }

  // ---- who goes where

  heading(tank) { return this.people.filter((p) => p.phase === 'come' && p.tank === tank) }
  load(tank) { return (tank.line.length + this.heading(tank).length + tank.spots.filter(Boolean).length) / tank.taps }

  // The helper sends everybody to the tank with the fewest people for its size.
  choose(p) {
    const may = this.staying.filter((t) => (this.route === 'free' || t.only === (this.route === 'job' ? p.kind : p.street)))
    let list = may.filter((t) => !t.closed)
    if (!list.length) list = may
    if (p.again && list.length > 1) list = list.filter((t) => t !== p.first)
    const least = Math.min(...list.map((t) => this.load(t)))
    const best = list.filter((t) => this.load(t) === least)
    return best[(p.id + 1) % best.length]
  }

  enter(p) {
    Object.assign(p, { id: nextId++, phase: 'come', t: 0, began: this.time, waited: 0, left: SECONDS[p.kind], length: SECONDS[p.kind] })
    p.tank = this.choose(p)
    this.entered = this.time
    this.people.push(p)
  }

  arrivals() {
    // A drum is wide, so it comes in with some space before it and behind it.
    if (this.drum && this.time - this.entered > 0.5 && !this.people.some((p) => p.kind === 'drum' && p.phase !== 'go')) {
      this.enter({ kind: 'drum', street: 0 })
      this.next = Math.max(this.next, this.time + 0.7)
    }
    if (this.homes) return this.dayOfHomes()
    if (this.time < this.next) return
    const crowd = this.trying ? Math.min(18 * this.staying.length, 28) : this.cap
    if (this.waiting < crowd) {
      const n = this.count++
      this.enter({ kind: this.kinds[n % this.kinds.length], street: this.streets[n % this.streets.length] })
    }
    // People come in a steady rhythm, a little early or a little late.
    const every = WINDOW / this.send
    do this.due += every; while (this.due < this.time)
    this.next = this.due + every * 0.2 * (Math.random() - 0.5)
  }

  // One free pot a day for each home. Some homes try a second time.
  dayOfHomes() {
    if (this.time < this.next) return
    if (this.count === this.homes.length) {
      if (this.people.length) return
      // The next morning every book has a new page.
      this.day++
      this.count = 0
      this.shared = []
      this.tanks.forEach((t) => { t.book = []; t.look = null })
      this.next = this.time + 0.6
      return
    }
    const who = this.homes[this.count]
    const first = this.homes.indexOf(who) < this.count
    if (first && this.people.some((p) => p.who === who)) return // still busy with the first pot
    this.count++
    const p = { kind: 'pot', who, street: (who - 1) % 3, again: first, first: first ? this.firstTank[who] : null }
    if (this.count === 1) this.firstTank = {}
    this.enter(p)
    if (!first) this.firstTank[who] = p.tank
    this.next = this.time + WINDOW / this.send
  }

  bookOf(tank) { return this.book === 'one' ? this.shared : tank.book }

  // ---- closing and opening

  close(tank, why) {
    tank.closed = why
    this.lastShut = this.time
    // Whoever stands at a tap goes back to the front of the line.
    const back = tank.spots.filter(Boolean)
    back.forEach((p) => { p.phase = 'line' })
    tank.spots = tank.spots.map(() => null)
    tank.line = [...back, ...tank.line]
    if (this.leaves(tank)) this.sendOn(tank)
  }

  // Getting a new size takes only a moment, so the people in this line stay. From a broken tank they walk away.
  leaves(tank) { return tank.closed === 'broken' || (tank.closed && tank.going) }

  // The people of a closed tank go to the others, if there is another one for them.
  sendOn(tank) {
    const all = [...tank.line, ...this.heading(tank)]
    if (!all.some((p) => { const to = this.choose(p); return to !== tank && !to.closed })) return
    // They walk one behind the other, not all in the same moment.
    const gap = Math.min(0.14, 1.6 / all.length)
    let k = 0
    for (const p of all) {
      // Up to the helper all ways are the same. After that, people turn and walk over from where they are.
      const walking = p.phase === 'come' && !p.moved
      const early = walking && !p.turned && p.t < 0.5
      tank.line = tank.line.filter((o) => o !== p)
      p.phase = 'gone'
      const to = this.choose(p)
      Object.assign(p, { phase: 'come', tank: to })
      if (early) continue
      p.t = -gap * k++
      if (walking) p.turned = (p.turned ?? 0) + 1
      else { p.moved = (p.moved ?? 0) + 1; this.walked++ }
    }
  }

  reopen(tank, taps = tank.taps) {
    // The taps are opened one after the other, so not everybody is done in the same moment.
    const rest = Array.from({ length: taps }, (_, i) => this.time + (i * EACH) / taps)
    Object.assign(tank, { closed: false, taps, spots: Array(taps).fill(null), rest })
    // If every tank was closed, the people of the others come here now, also from a tank that goes away.
    for (const o of [...this.tanks]) if (this.leaves(o) && o !== tank) this.sendOn(o)
  }

  setTanks(n) {
    // A broken tank goes first.
    while (this.staying.length > n) (this.staying.findLast((t) => t.closed === 'broken') ?? this.staying.at(-1)).going = true
    while (this.staying.length < n) {
      const again = this.tanks.find((t) => t.going)
      if (again) { again.going = false; continue }
      const used = this.tanks.map((t) => t.place)
      const place = [0, 1, 2, 3].find((i) => !used.includes(i))
      this.tanks.push(this.tank(place, this.size ?? this.tanks[0].taps))
      this.tanks.sort((a, b) => a.place - b.place)
    }
    // Nobody stays at a closed tank when another one is open.
    for (const t of [...this.tanks]) if (this.leaves(t)) this.sendOn(t)
  }

  runPlan() {
    if (!this.plan) return
    const now = this.time % this.plan.loop
    const parts = this.plan.parts.filter((p) => p.at <= now)
    const latest = (key) => parts.filter((p) => p[key] !== undefined).at(-1)[key]
    this.setTanks(latest('tanks'))
    if (this.send !== latest('send')) {
      this.send = latest('send')
      this.due = this.next = Math.min(this.next, this.time + WINDOW / this.send)
    }
    this.festival = parts.some((p) => p.festival) && !parts.some((p) => p.over)
  }

  // ---- one moment

  step(dt) {
    // A browser can give its first picture a time from a moment ago.
    if (dt <= 0) return
    this.time += dt
    this.runPlan()
    if (this.closing) {
      const tank = this.tanks[this.closing.tank]
      const { open, shut } = this.closing
      const closed = this.time >= open && (this.time - open) % (shut + (this.closing.again ?? Infinity)) < shut
      if (closed && !tank.closed) this.close(tank, 'broken')
      if (!closed && tank.closed) this.reopen(tank)
    }
    if (this.trying) this.changeSizes(dt)
    this.arrivals()

    for (const p of this.people) {
      if (p.phase === 'come') {
        p.t += dt / COME
        if (p.moved) p.waited += dt
        if (p.t >= 1) { p.phase = 'line'; p.tank.line.push(p) }
      } else if (p.phase === 'line') p.waited += dt
      else if (p.phase === 'go') p.t += dt / GO
      else if (p.phase === 'check') {
        p.t += dt / CHECK
        if (p.t < 1) continue
        const book = this.bookOf(p.tank)
        const known = book.includes(p.who)
        p.tank.look = { who: p.who, known, at: this.time }
        if (known) { this.refused++; this.leave(p, false) } else {
          book.push(p.who)
          p.phase = 'fill'
        }
      } else if (p.phase === 'fill') {
        p.left -= dt
        if (p.left <= 0) this.leave(p, true)
      }
    }
    for (const t of this.tanks) {
      if (t.closed) continue
      for (let i = 0; i < t.spots.length; i++) {
        if (t.spots[i] || !t.line.length || this.time < t.rest[i]) continue
        const p = t.line.shift()
        t.spots[i] = p
        Object.assign(p, { spot: i, phase: this.book ? 'check' : 'fill', t: 0 })
      }
    }
    this.people = this.people.filter((p) => p.phase !== 'go' || p.t < 1)
    this.finished = this.finished.filter((f) => this.time - f.at < WINDOW)
    // A tank that is not needed any more goes away when its last person has water.
    this.tanks = this.tanks.filter((t) => !t.going || t.line.length || t.spots.some(Boolean) || this.heading(t).length)
    if (this.trying) this.watchLine(dt)
  }

  leave(p, full) {
    p.tank.spots[p.spot] = null
    p.tank.rest[p.spot] = this.time + NEXT
    Object.assign(p, { phase: 'go', t: 0, full, of: p.tank.taps, way: p.spot < p.tank.taps / 2 ? -1 : 1 })
    if (!full) return
    this.done++
    if (p.again) this.twice++
    // The long wait of somebody from before says nothing about how it goes now.
    if (!(p.began <= this.cleared && p.waited > LONG / 2)) this.waits = [...this.waits, p.waited].slice(-8)
    this.finished.push({ at: this.time, kind: p.kind })
  }

  // How far the work of one person is, from 0 to 1.
  progress(p) { return p.phase === 'fill' ? 1 - Math.max(0, p.left) / p.length : p.full ? 1 : 0 }

  // ---- numbers

  rate(kind) { return this.finished.filter((f) => !kind || f.kind === kind).length }
  get waiting() { return this.people.filter((p) => p.phase === 'line' || (p.phase === 'come' && p.moved)).length }
  get busy() { return this.people.filter((p) => p.phase === 'fill' || p.phase === 'check').length }
  // Taps that are in use, also while one person takes the pot away and the next one steps up.
  get used() { return this.busy + this.tanks.reduce((n, t) => n + (t.closed ? 0 : t.spots.filter((p, i) => !p && this.time < t.rest[i] + 0.05 && t.rest[i] - this.time < NEXT + 0.05).length), 0) }
  get taps() { return this.tanks.reduce((n, t) => n + (t.closed ? 0 : t.taps), 0) }
  // The time in the line: of the last people who got water, or of the one who waits now, if that is longer.
  get waitTime() {
    const now = Math.max(0, ...this.people.filter((p) => p.phase === 'line').map((p) => p.waited))
    const before = this.waits.length ? this.waits.reduce((a, b) => a + b, 0) / this.waits.length : 0
    return Math.max(now, before)
  }
  sad(p) { return p.phase === 'line' && p.waited > LONG }

  // ---- "Try it yourself"

  // Tanks get their new size one after the other. With only one tank, everybody waits.
  changeSizes(dt) {
    const now = this.tanks.find((t) => t.closed === 'change')
    if (now) {
      now.swap -= dt
      if (now.swap > 0) return
      this.reopen(now, this.size)
    }
    const next = this.staying.find((t) => !t.closed && t.taps !== this.size)
    if (next) { next.swap = SWAP; this.close(next, 'change') }
  }

  change(fn) {
    fn()
    this.changed = this.time
    this.piled = this.over && this.high
    this.piledAt = this.time
    this.from = this.time
    this.settle()
  }
  setSend(n) {
    this.change(() => {
      const rest = (at) => this.time + (Math.max(0, at - this.time) * this.send) / n
      this.due = rest(this.due)
      this.next = rest(this.next)
      this.send = n
    })
  }
  setSize(n) { this.change(() => { this.size = n }) }
  setCount(n) { this.change(() => this.setTanks(n)) }
  setBroken(tank, broken) {
    this.change(() => {
      if (broken) this.close(tank, 'broken')
      else this.reopen(tank, this.size)
    })
  }

  get can() { return (this.open.reduce((n, t) => n + t.taps, 0) * WINDOW) / EACH } // people that the open taps can serve in 10 seconds
  get over() { return this.send > this.can }
  get high() { return this.waiting >= 6 && this.waitTime > LONG }
  // Two limits, so that the message does not jump back and forth when the line has a few people more or less.
  get crowded() { return this.waiting > CROWD || this.waitTime > LONG }
  // Looks ahead at everybody who is in a line or walks to it: the longest time in the line, and the most people in it.
  get ahead() {
    const stays = [] // from when until when somebody stands in the line
    let longest = 0
    for (const t of this.tanks) {
      if (t.closed) continue
      const free = t.spots.map((o, i) => (o ? o.left + NEXT : Math.max(0, t.rest[i] - this.time)))
      const walkers = this.people.filter((p) => p.phase === 'come' && p.tank === t).map((p) => ({ p, at: (1 - p.t) * COME })).sort((x, y) => x.at - y.at)
      for (const { p, at } of [...t.line.map((q) => ({ p: q, at: 0 })), ...walkers]) {
        const tap = free.indexOf(Math.min(...free))
        const until = Math.max(at, free[tap])
        free[tap] = until + p.length + NEXT
        stays.push([at, until])
        longest = Math.max(longest, p.waited + until - (p.moved ? 0 : at))
      }
    }
    return { longest, most: Math.max(0, ...stays.map(([at]) => stays.filter(([from, until]) => from <= at && until > at).length)) }
  }
  // The line is short and stays short, nobody from before stands in it, and nobody will wait too long.
  // Whoever fills a pot is not in the line any more.
  get still() {
    if (this.waiting >= CROWD || this.people.some((p) => (p.phase === 'line' || (p.phase === 'come' && p.moved)) && p.began <= this.mark && p.waited > LONG / 2)) return false
    const { longest, most } = this.ahead
    return longest <= LONG && most < CROWD
  }

  // Something changes, so everybody who is here now is one of the people from before.
  settle() {
    this.mark = this.time
    this.settling = !this.still
    this.quiet = 0
    if (!this.settling) this.settled()
  }

  // The old line is gone. From now on only the new people count for the time in the line.
  settled() {
    this.settling = false
    this.quiet = 0
    this.cleared = this.time
    if (this.waitTime > LONG / 2) this.waits = []
  }

  watchLine(dt) {
    // "Watch the line" stays long enough to read it, before the next message comes.
    if (!this.serving || this.changing || !this.over) this.from = this.time
    const ready = this.time - this.from > 3 || this.from === this.time
    const piled = this.over && (this.piled ? this.waiting > 3 || this.time - this.piledAt < READ : ready && this.high)
    if (piled && !this.piled) this.piledAt = this.time
    this.piled = piled
    // While too many come, the line has its own message. After that, the people from before are still there.
    if (this.over) { this.settling = true; this.mark = this.time; this.quiet = 0; return }
    // While a tank changes, another message is there. So start new when that is over.
    if (this.changing || !this.serving) return this.settle()
    if (this.settling) {
      this.quiet = this.still ? this.quiet + dt : 0
      if (this.quiet > READ) this.settled()
    } else if (this.crowded) { this.settling = true; this.mark = this.time; this.quiet = 0 }
  }

  get changing() { return this.tanks.some((t) => t.closed === 'change') }
  // Is there a tank that still gives water, also one that goes away after its last person?
  get serving() { return this.tanks.some((t) => !t.closed && (!t.going || t.line.length || t.spots.some(Boolean) || this.heading(t).length)) }

  // One word for how things are going.
  get mood() {
    if (!this.serving) return this.changing ? 'swap' : 'closed'
    if (this.changing) return 'rolling'
    if (this.over) return this.piled ? 'over' : 'more'
    if (this.settling) return 'settling'
    if (this.staying.some((t) => t.closed)) return 'partly'
    if (this.staying.length === 1) return 'lonely'
    if (this.send / this.can <= 0.5) return 'spare'
    return this.send >= MOST ? 'most' : 'good'
  }
}
