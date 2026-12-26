// A small, real simulation of slips that go through somebody in the middle: Mani for the hostel, Selvi for the print shop.
// It knows nothing about drawing: places.js gives everything its place, and Stage.jsx draws it.
// Nothing here is left to chance, so each picture is the same every time.

// Seconds for each part of the way.
export const T = {
  hand: 0.7, give: 0.35, look: 0.55, out: 1.4, buy: 0.7, back: 1.4, take: 0.4, home: 0.7, // hostel and road
  desk: 0.55, in: 0.6, ret: 0.6, pack: 0.45, wrong: 0.9, drop: 0.6, // print shop
}
export const WORK = 1.3 // one order in a room
export const KEY = 0.45 // a room that opens a box itself, or locks it again
export const MOVE = 1.4 // two rooms change places
export const LOCK = 1.4 // a new lock at the desk
export const LINE = 6 // people who can stand in the line of the shared shop
export const SHELF = 2 // seconds at the one cupboard
const READ = 3.2 // seconds that a message needs, so that it can be read
const WAITS = 0.9 // seconds until somebody sees that nobody is there

const ROAD = ['out', 'back']
export const INSIDE = ['desk', 'in', 'queue', 'work', 'ret', 'pack', 'drop'] // the slip is not with its owner

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.time = 0
    this.done = 0
    this.lost = 0
    this.lostAt = -Infinity
    this.sadAt = -Infinity // when somebody was last seen with nothing
    this.orders = []
    this.nextId = 1

    // The hostel
    this.helper = cfg.helper ?? null // mani, gate or guru
    this.helperUp = true
    this.carrying = null
    this.walks = 0 // how often the helper went out
    this.books = [[], [], []] // what each shop writes down
    this.notes = [] // what Guru writes down

    // The print shop. A kind is what a room does, a place is where the room is now.
    this.desk = cfg.desk ?? false
    this.box = cfg.box ?? false
    this.at = [...(cfg.at ?? [0, 1, 2])] // the place of each kind
    this.list = [...(cfg.list ?? this.at)] // the place of each kind on the list of the desk
    this.known = [0, 1, 2] // the doors that people know, when there is no desk
    this.rooms = this.at.map(() => ({ busy: null, left: 0, made: 0, sent: 0 }))
    this.book = [] // what the print shop writes down
    this.keeper = 'selvi' // who sits at the desk: selvi, latha or nobody
    this.nextKeeper = null
    this.pile = [] // copies at the desk
    this.lockAt = -Infinity
    this.locks = 0
    this.changing = 0 // seconds until the new lock is on
    this.read = 0 // slips that the thief has read
    this.turn = 0
    this.cup = null // the room that has its hand in the cupboard
    this.wantSwap = false
    this.moving = 0
    this.movedAt = -Infinity
    this.toldAt = -Infinity // when two rooms moved and only the desk had to know

    this.askers = [
      ...Array.from({ length: cfg.students ?? 0 }, (_, i) => ({ kind: 'student', i, k: 0, rest: 0.3 + i * (cfg.apart ?? 1.3), order: null, has: null })),
      ...(cfg.town ?? []).map((lane, n) => ({ kind: 'town', i: lane, n, k: 0, rest: 0.2 + n * (cfg.gap ?? 0.8), order: null, has: null })),
    ]
    this.untilNext = 0.2 // for the shop where new people come all the time
    this.came = 0
    this.fired = new Set()
    this.round = 0 // when this round of events began
  }

  // ---- who wants what

  wish(a) {
    const { cfg } = this
    if (cfg.wishes) {
      const list = cfg.wishes[a.i]
      if (!list?.length) return null
      const [shop, thing] = list[a.k % list.length]
      return { need: shop, thing }
    }
    if (cfg.same !== undefined) return { need: cfg.same }
    const n = a.kind === 'town' ? a.n : a.i
    if (cfg.fixed) return { need: a.kind === 'town' ? n : 0 } // everybody comes for the same thing again
    return { need: (n + a.k) % this.list.length }
  }

  start(a) {
    // In one step the learner follows one single box.
    if (this.cfg.single && (this.orders.length || a.i !== this.done % this.cfg.students)) return
    // Two neighbours do not stand in the same door at the same time.
    const near = (o) => o.who.kind === 'town' && Math.abs(o.who.i - a.i) === 1 && ((o.phase === 'out' && o.t < 0.45) || (o.phase === 'back' && o.t > 0.45))
    if (a.kind === 'town' && this.orders.some(near)) return
    const wish = this.wish(a)
    if (!wish) return
    const helped = a.kind === 'student' && this.helper && !(this.cfg.alone ?? []).includes(a.i)
    const o = { id: this.nextId++, who: a, ...wish, helped, box: this.box, phase: helped ? 'hand' : 'out', t: 0, wait: 0, got: false, failed: false, no: false, place: -1, born: this.time }
    if (this.cfg.scene === 'print' && !this.desk) o.place = this.known[o.need]
    if (this.cfg.unique) o.photo = o.id
    a.order = o
    a.has = null
    this.orders.push(o)
  }

  // Somebody gets nothing. It is counted once.
  fail(o) {
    if (o.failed) return
    o.failed = true
    o.got = false
    this.lost++
    this.lostAt = this.time
  }

  go(o, phase) {
    o.phase = phase
    o.t = 0
    o.wait = 0
  }

  // ---- who sees what

  // A box is closed on the whole way, and open only where somebody works with it.
  isClosed(o) {
    if (!o.box) return false
    if (this.cfg.scene === 'print' && ['desk', 'work', 'pack'].includes(o.phase)) {
      if (o.phase === 'desk') return o.t < 0.5
      if (o.phase === 'pack') return !this.desk || o.t > 0.35
      return !this.desk && (o.done < KEY || o.done > o.need4 - KEY)
    }
    return !['buy', 'in', 'queue', 'ret'].includes(o.phase)
  }

  get road() {
    return this.orders.filter((o) => ROAD.includes(o.phase))
  }

  get movingNow() {
    return this.moving > 0
  }

  get waitingAtHelper() {
    return this.orders.filter((o) => o.phase === 'yard')
  }

  get waiting() {
    return this.orders.filter((o) => o.phase === 'line').length
  }

  // Lines in the books with the number of a room.
  get roomLines() {
    return [...this.books.flat(), ...this.book].filter((l) => l.room !== null).length
  }

  // Shops that have written down every room.
  get knowAll() {
    return this.books.filter((b) => new Set(b.map((l) => l.room)).size >= this.cfg.students).length
  }

  get madeAll() {
    return this.rooms.reduce((n, r) => n + r.made, 0)
  }

  // ---- what the learner and the story can do

  swap() {
    this.wantSwap = !this.wantSwap
  }

  tapHelper() {
    this.helperUp = !this.helperUp
    if (this.helperUp) return this.touch()
    const o = this.carrying
    if (!o || o.phase === 'take' || o.failed) return
    this.fail(o)
    if (['give', 'look'].includes(o.phase)) { this.carrying = null; this.go(o, 'home') }
    else if (o.phase === 'out') { const { t } = o; this.go(o, 'back'); o.t = 1 - t }
    else if (o.phase === 'line') this.go(o, 'back')
    else if (INSIDE.includes(o.phase)) this.drop(o)
  }

  tapDesk() {
    this.setKeeper(this.keeper ? null : 'selvi')
    this.touch()
  }

  // After a click a message must stay long enough to be read. So the sad ones stay at home for a moment,
  // and a message that is nearly over does not come back.
  touch() {
    if (this.time - this.toldAt > 12 - READ) this.toldAt = -Infinity
    if (this.broken) return
    for (const a of this.askers) if (!a.order && a.has && !a.has.got) a.rest = Math.max(a.rest, READ)
  }

  setKeeper(who) {
    if (this.keeper && this.keeper !== who && !who) for (const o of this.orders) if (INSIDE.includes(o.phase) && o.phase !== 'drop') this.drop(o)
    this.keeper = who
  }

  // The slip is lost inside the shop. Its owner goes home with nothing.
  drop(o) {
    this.fail(o)
    o.lostIn = { phase: o.phase, t: o.t }
    for (const r of this.rooms) if (r.busy === o) r.busy = null
    this.go(o, 'drop')
  }

  // A new rule starts with an empty road.
  clear() {
    for (const o of this.orders) {
      o.who.order = null
      o.who.rest = 0.4 + o.who.i * 1.1
      if (o.failed) o.who.has = { need: o.need, got: false } // still sad, now at home
    }
    this.orders = []
    this.carrying = null
    for (const r of this.rooms) r.busy = null
  }

  setHelper(on) {
    this.helper = on ? 'mani' : null
    this.helperUp = true
    this.clear()
    this.touch()
  }

  setDesk(on) {
    this.desk = on
    this.keeper = 'selvi'
    this.list = [...this.at]
    this.toldAt = -Infinity
    this.clear()
    this.touch()
  }

  events() {
    const { events = [], loop = 0 } = this.cfg
    const t = this.time - this.round
    events.forEach((e, n) => {
      if (t < e.at || this.fired.has(n)) return
      this.fired.add(n)
      if (e.swap) this.swap()
      if (e.keeper !== undefined) { if (this.keeper && e.keeper) this.nextKeeper = e.keeper; else this.setKeeper(e.keeper) }
      if (e.lock) this.changing = LOCK
      if (e.room) { this.at.push(3); this.rooms.push({ busy: null, left: 0, made: 0, sent: 0 }) }
      if (e.line) { this.list = [...this.at]; this.listAt = this.time }
    })
    if (loop && t >= loop) {
      this.round = this.time
      this.fired.clear()
    }
  }

  // ---- one small moment

  step(dt) {
    this.time += dt
    this.events()
    if (this.changing > 0) {
      this.changing -= dt
      if (this.changing <= 0) { this.locks++; this.lockAt = this.time }
    }
    if (this.moving > 0) this.moving -= dt

    for (const a of this.askers) {
      if (a.order) continue
      a.rest -= dt
      if (a.rest <= 0) this.start(a)
    }
    if (this.cfg.every) this.newPeople(dt)
    for (const o of [...this.orders]) this.move(o, dt)
    this.sendHelper(dt)
    this.changePlaces()
    if (this.desk) this.workDesk(dt)
    this.workRooms(dt)
    this.orders = this.orders.filter((o) => o.phase !== 'gone')
    if (this.cfg.file) this.moveLine(dt)
    if (this.sad) this.sadAt = this.time
  }

  // Everybody wants the same work, and nobody lives in the picture: they come from outside.
  newPeople(dt) {
    this.untilNext -= dt
    if (this.untilNext > 0) return
    this.untilNext += this.cfg.every
    this.start({ kind: 'guest', i: this.came++, k: 0, order: null, has: null })
    const o = this.orders.at(-1)
    o.pos = this.row.length
  }

  // The line at the desk, in the order in which people came.
  get row() {
    return this.orders.filter((o) => o.phase === 'line' || o.phase === 'desk')
  }

  moveLine(dt) {
    const row = this.row
    row.forEach((o, i) => { o.pos = Math.max(i, o.pos - dt * 2.4) })
    const coming = this.orders.filter((o) => o.phase === 'out')
    coming.forEach((o, i) => { const goal = Math.min(LINE, row.length + i); o.pos += Math.sign(goal - o.pos) * Math.min(Math.abs(goal - o.pos), dt * 2.4) })
    for (const o of this.orders) if (o.side !== undefined && o.aside < 1) o.aside = Math.min(1, o.aside + dt / 0.8)
  }

  // Guru stands far away from the hostel.
  long(o) {
    return this.helper === 'guru' && ['hand', 'home'].includes(o.phase) ? 1.3 : T[o.phase]
  }

  move(o, dt) {
    const long = this.long(o)
    if (!long) { o.wait += dt; if (o.phase === 'yard' && !this.helperUp && o.wait > WAITS) { this.fail(o); this.go(o, 'home') } return }
    if (o.phase === 'desk' && this.changing > 0) return // Selvi changes the lock first
    o.t += dt / long
    if (o.phase === 'in' && this.cfg.thief && !o.seen && o.t >= 0.5) { o.seen = true; this.read++; this.readAt = this.time }
    if (o.t < 1) return
    switch (o.phase) {
      case 'hand': return this.go(o, 'yard')
      case 'give': return this.go(o, 'look')
      case 'look': return this.decide(o)
      case 'out': return this.arrive(o)
      case 'buy':
        this.books[o.need].push(this.lineFor(o))
        o.got = true
        return this.go(o, 'back')
      case 'desk': return this.sendIn(o)
      case 'in': return this.go(o, 'queue')
      case 'ret':
        if (this.cfg.copies && o.got) this.pile.push(o.photo ?? o.need)
        return this.go(o, 'pack')
      case 'pack':
      case 'drop': return this.go(o, 'back')
      case 'back':
        if (o.helped) return this.go(o, 'take')
        return this.finish(o)
      case 'take':
        this.carrying = null
        return this.go(o, 'home')
      case 'home': return this.finish(o)
    }
  }

  // The one who came is written down, and that can be the helper.
  lineFor(o) {
    return { room: o.helped ? null : o.who.kind === 'student' ? o.who.i + 1 : null, by: o.helped ? this.helper : o.who.kind, need: o.need, thing: o.thing, at: this.time }
  }

  finish(o) {
    if (o.got) this.done++
    o.phase = 'gone'
    const a = o.who
    a.order = null
    a.k++
    a.rest = a.kind === 'town' ? this.cfg.pause ?? 0.8 : this.cfg.rest ?? 3
    a.has = { need: o.need, thing: o.thing, photo: o.photo, got: o.got, no: o.no, ad: o.ad, box: o.box }
  }

  // ---- the helper of the hostel

  sendHelper() {
    if (!this.helper || !this.helperUp || this.carrying) return
    const next = this.waitingAtHelper.sort((a, b) => b.wait - a.wait)[0]
    if (!next) return
    this.carrying = next
    this.go(next, 'give')
  }

  // He reads what he can see. In a locked box he sees only the name of the shop.
  decide(o) {
    const { rule } = this.cfg
    const badShop = rule?.shop === o.need && !(rule.may ?? []).includes(o.who.i)
    const badThing = !o.box && rule?.thing !== undefined && rule.thing === o.thing
    if (badShop || badThing) {
      o.no = true
      this.fail(o)
      return this.go(o, 'take') // the student takes the slip back
    }
    if (this.cfg.notes) this.notes.push({ room: o.who.i + 1, need: o.need, at: this.time })
    if (this.cfg.ads) o.ad = true
    this.walks++
    this.go(o, 'out')
  }

  arrive(o) {
    if (this.cfg.scene !== 'print') return this.go(o, 'buy')
    if (this.cfg.file && this.row.length >= LINE) { // no place in the line
      o.turned = true
      this.fail(o)
      return this.go(o, 'back')
    }
    this.go(o, 'line')
  }

  // ---- the desk

  // Two rooms move only when nothing of theirs is on the way.
  changePlaces() {
    if (!this.wantSwap || this.moving > 0) return
    if (this.orders.some((o) => o.place >= 0 && this.kindAt(o.place) < 2 && ['in', 'queue', 'work'].includes(o.phase))) return
    ;[this.at[0], this.at[1]] = [this.at[1], this.at[0]]
    if (this.desk) { this.list = [...this.at]; this.toldAt = this.time }
    this.wantSwap = false
    this.moving = MOVE
    this.movedAt = this.time
    if (!this.desk) this.touch()
  }

  kindAt(place) {
    return this.at.indexOf(place)
  }

  canSend(o) {
    if (this.cfg.share) return this.load(this.turn) === 0
    if (this.cfg.copies && !this.cfg.unique) return this.pile.includes(o.need) || !this.orders.some((x) => x !== o && x.need === o.need && ['desk', 'in', 'queue', 'work', 'ret'].includes(x.phase) && !x.copied)
    return !(o.need < 2 && (this.wantSwap || this.moving > 0))
  }

  // Work that a room already has, or that is on the way to it.
  load(place) {
    return this.orders.filter((o) => o.place === place && ['desk', 'in', 'queue', 'work'].includes(o.phase)).length
  }

  workDesk() {
    // The one at the desk first finishes what she began. Then the other one sits down.
    if (this.nextKeeper) {
      if (this.orders.some((o) => INSIDE.includes(o.phase))) return
      this.keeper = this.nextKeeper
      this.nextKeeper = null
    }
    const line = this.orders.filter((o) => o.phase === 'line').sort((a, b) => b.wait - a.wait)
    if (!this.keeper) {
      for (const o of line) if (o.wait > WAITS) { this.fail(o); this.go(o, 'back') }
      return
    }
    if (this.changing > 0 || this.orders.some((o) => o.phase === 'desk')) return
    const next = this.cfg.file ? line.slice(0, 1).find((o) => this.canSend(o) && this.freeSide() >= 0) : line.find((o) => this.canSend(o))
    if (!next) return
    if (this.cfg.share) { next.place = this.turn; this.turn = (this.turn + 1) % 3 }
    next.copied = Boolean(this.cfg.copies) && !this.cfg.unique && this.pile.includes(next.need)
    this.go(next, 'desk')
  }

  freeSide() {
    const taken = this.orders.map((o) => o.side)
    for (let n = 0; n < 6; n++) { const side = (this.lastSide ?? 0) + 1 + n; if (!taken.includes(side % 6)) return side % 6 }
    return -1
  }

  sendIn(o) {
    if (this.cfg.scene === 'print') this.book.push(this.lineFor(o))
    if (this.cfg.file) { o.side = this.freeSide(); this.lastSide = o.side; o.aside = 0 }
    if (o.copied) { o.got = true; return this.go(o, 'pack') }
    if (!this.cfg.share) o.place = this.list[o.need]
    this.rooms[this.cfg.share ? o.place : this.kindAt(o.place)].sent++
    this.go(o, 'in')
  }

  // ---- the rooms

  workRooms(dt) {
    if (this.cfg.scene !== 'print') return
    this.rooms.forEach((room, kind) => {
      const place = this.cfg.share ? kind : this.at[kind]
      const o = room.busy
      if (o) {
        if (this.cfg.cupboard && o.done < SHELF) {
          if (this.cup === null && !this.orders.some((x) => x.phase === 'work' && x !== o && x.done < SHELF && x.wait > o.wait)) this.cup = kind
          if (this.cup !== kind) return
        }
        o.done += dt
        if (this.cup === kind && o.done >= SHELF) this.cup = null
        if (o.done < o.need4) return
        room.busy = null
        if (o.wrong) this.fail(o)
        else { o.got = true; room.made++ }
        this.go(o, this.desk ? 'ret' : 'pack')
        return
      }
      if (kind < 2 && this.moving > 0) return
      const next = this.orders.filter((x) => x.place === place && x.phase === (this.desk ? 'queue' : 'line')).sort((a, b) => b.wait - a.wait)[0]
      if (!next || (!this.desk && kind < 2 && this.wantSwap)) return
      if (!this.desk) this.book.push(this.lineFor(next))
      room.busy = next
      this.go(next, 'work')
      next.done = 0
      next.wrong = !this.cfg.share && next.need !== kind
      const own = !this.desk && next.box ? KEY : 0 // the room opens and locks the box itself
      next.need4 = next.wrong ? T.wrong + 2 * own : this.cfg.cupboard ? SHELF + 0.6 : (this.cfg.work ?? WORK) + 2 * own
    })
  }

  // ---- the live message of "Try it yourself"

  get doorsRight() {
    return this.at.every((place, kind) => place === this.known[kind])
  }

  get sad() {
    return this.orders.some((o) => o.failed || o.wrong) || this.askers.some((a) => a.has && !a.has.got)
  }

  // What is broken now. Two things can be broken together.
  get broken() {
    const inside = this.desk ? (this.keeper ? null : 'deskEmpty') : this.doorsRight ? null : 'wrongDoors'
    if (!this.helper || this.helperUp) return inside
    return { deskEmpty: 'bothAway', wrongDoors: 'awayAndWrong' }[inside] ?? 'helperAway'
  }

  get mood() {
    if (this.broken) return this.broken
    // Somebody is still on the way home with nothing.
    if (this.sad) return 'backAgain'
    // This message is not shown when only a moment of it is left.
    if (this.desk && this.time - this.toldAt < 12 && this.sadAt < this.toldAt + 8) return 'moved'
    if (!this.desk) return this.helper ? 'allDoors' : 'allDoorsKnown'
    return this.helper ? 'good' : 'knows'
  }
}
