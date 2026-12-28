// A small, real simulation of a place that keeps paintings: a register, cupboards, one cabinet, or a storehouse.
// It knows nothing about drawing: places.js gives everything its place, and Stage.jsx draws it.
// Nothing here is left to chance, so each picture is the same every time.

export const PICS = ['elephant', 'kite', 'fish', 'peacock', 'flower', 'boat'] // number 17 is a boat
export const LINE = 6 // people who can stand in the line of one room
export const BUILDINGS = 3
export const RENT = [3, 1, 0.1] // coins for one painting in one month: front shelf, low rent, cellar
export const FEE = [0, 2, 0] // coins for one copy
export const PAPER = 1 // coins for the paper of one copy, on every shelf
export const CURTAIN = 0.6 // seconds to close it, and again to open it
const EDGE = 7.3 // where people come into the picture, counted in places of the line
const STEP = 3.4 // places of the line in one second
const WALK = 1.35 // parts of the way to the storehouse in one second
const NEAR = 0.62 // nobody walks closer behind another one
const RECENT = 8 // seconds that a trouble is still told
const READ = 3.6 // seconds that a message needs, so that it can be read
const CALM = ['soFar', 'oneCabinet', 'calm', 'soon', 'good', 'miceStore', 'quiet', 'again']
const TRIP = { down: 1.7, find: 0.9, up: 1.7, late: 1.3, back: 1.4 }
const LONG = { out: 1.1, dot: 0.7, in: 1.1, swap: 0.3 }

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.time = 0
    this.round = 0
    this.begin()
  }

  // Everything as it is in the first moment. Each new round starts here again.
  begin() {
    const { cfg } = this
    this.clock = 0
    this.curtain = 0
    this.done = 0
    this.lost = 0
    this.people = []
    this.nextPerson = 1
    this.at = 0 // the next line of the script
    this.seed = 11
    this.place = cfg.place
    this.slips = Boolean(cfg.slips) && !cfg.slipsAt
    this.rate = cfg.rate ?? 0 // people in one second
    this.fresh = cfg.fresh ?? 0 // new paintings in one second
    this.untilPerson = 0.3
    this.untilFresh = 2.5
    this.fails = [] // { at, why }
    this.log = [] // what happened in this round, for the proofs in claims.js
    this.lengths = [] // the longest line, once in each second
    this.miceAt = -Infinity
    this.said = null
    this.calmFrom = 0
    this.setUp()
  }

  // The rooms and the paintings. In "Try it yourself" each new place starts with the same six paintings.
  setUp() {
    const { cfg } = this
    this.rooms = Array.from({ length: cfg.rooms ?? 0 }, () => ({ line: [], job: null, handled: 0 }))
    this.windows = [null, null, null, null] // the work at each window of the storehouse
    this.items = []
    this.lines = [] // the register: one short line for each painting
    this.pics = {} // what each line of the register is about
    this.missedRoom = false // somebody was sent to the wrong room
    this.nextId = cfg.first ?? 17
    this.nextPic = cfg.nextPic ?? 0
    this.cap = cfg.cap ?? Infinity
    this.shelves = cfg.shelf ? 1 : 0
    this.shelfAt = -Infinity
    this.user = null // the room that has its hands in the cabinet
    this.hatch = null // a question from Room 2 to Room 1
    this.eaten = 0 // paintings that are lost
    this.gone = new Set()
    this.lastAsk = 0
    this.moving = null
    this.empty = false // Building 2 after the mice
    this.repair = 0
    this.month = 0
    this.rent = 0
    this.fee = 0
    this.paper = 0
    this.mark = 0 // what the front shelf would cost
    this.opened = 0
    this.turn = 0
    this.show = [...(cfg.show ?? [])] // the list for the school show
    this.trip = null
    this.asked = null
    this.tooLate = 0
    this.turnedAt = undefined
    this.thisMonth = 0
    this.markMonth = 0
    this.seen = 0
    this.long = cfg.long ? { phase: 'rest', t: 0, dots: 6, waiting: 0, came: 0, moved: 0 } : null
    for (const s of cfg.start ?? []) this.keep(s)
    this.shelfAt = -Infinity // only a shelf that comes later is new
  }

  // A painting that is there from the beginning.
  keep({ pic, id, room, age, level }) {
    const item = this.newItem(pic, id)
    if (room !== undefined) item.room = room
    if (level !== undefined) { item.level = level; item.age = age ?? 0 }
    if (this.place === 'store' && this.cfg.shelf) this.findPlace(item)
    this.settle(item)
    item.copies = [true, true, true]
    item.listed = true
    this.lines.push(item.id)
  }

  newItem(pic, id = this.nextId) {
    this.nextId = Math.max(this.nextId, id + 1)
    const p = pic ?? id % 6
    this.pics[id] = p
    return { id, pic: p, v: 1, room: 0, slot: 0, shelf: 0, cell: 0, listed: false, copies: [false, false, false], at: this.clock, sun: false }
  }

  settle(item) {
    item.kept = true
    this.note('keep', { id: item.id, pic: item.pic, room: item.room })
    if (this.place === 'cabinet') item.slot = this.items.filter((x) => x.pic === item.pic).length
    this.items.push(item)
  }

  // Any free place will do. A new shelf comes just before the last place is taken.
  findPlace(item) {
    const n = this.cfg.shelf
    const taken = new Set([...this.items, ...this.windows.filter((w) => w?.item && w.kind === 'put').map((w) => w.item)].filter((x) => x !== item).map((x) => x.shelf * n + x.cell))
    let free = [...Array(this.shelves * n).keys()].filter((c) => !taken.has(c))
    if (free.length <= 1) {
      this.shelves++
      this.note('shelf', { free: free.length })
      this.shelfAt = this.clock
      free = [...Array(this.shelves * n).keys()].filter((c) => !taken.has(c))
    }
    const c = free[(item.id * 5 + 1) % free.length]
    item.shelf = Math.floor(c / n)
    item.cell = c % n
  }

  get freePlaces() {
    return this.shelves * this.cfg.shelf - this.items.length
  }

  note(what, more) {
    if (!this.cfg.trying) this.log.push({ what, at: this.clock, ...more })
  }

  // ---- people

  come({ room = 0, kind, pic, name, look, id, old }) {
    const hall = this.cfg.scene === 'hall'
    const p = { id: this.nextPerson++, room, kind, pic, name, look, item: id, q: EDGE, side: 0, p: 0, wait: 0, stood: 0, hand: null, got: false, failed: false, phase: 'line', born: this.clock }
    if (kind === 'save') {
      if (pic === undefined && !this.cfg.shelf && this.place !== 'store') { p.pic = this.nextPic; this.nextPic = (this.nextPic + 1) % 6 }
      if (this.place === 'store' && !hall && id === undefined) { p.item = this.nextId++; p.pic = p.item % 6 }
      p.hand = { pic: p.pic }
    }
    if (kind === 'copy' && pic === undefined && id !== undefined) p.pic = id % 6
    if (hall) {
      p.phase = 'lane'
      p.room = 2
      p.slip = true
      if (kind === 'save') { p.new = this.newItem(p.pic); p.hand = { pic: p.new.pic } }
    } else if (old) {
      p.phase = 'lane'
      p.p = -2.4
      p.old = true
      p.slip = true
      p.window = room * 2
    } else {
      const last = this.rooms[room].line.at(-1)
      p.q = Math.max(EDGE, last ? last.q + 0.9 : 0) // never two at the same place
      this.rooms[room].line.push(p)
    }
    this.people.push(p)
    return p
  }

  fail(p, why) {
    if (p.failed) return
    p.failed = true
    p.why = why
    this.lost++
    if (why === 'other') this.missedRoom = true
    this.note('fail', { why, room: p.room, hand: Boolean(p.hand), known: this.lines.includes(this.find(p)?.id) })
    this.fails.push({ at: this.clock, why })
  }

  // ---- one small moment

  step(dt) {
    this.time += dt
    this.clock += dt
    const { cfg } = this
    if (cfg.loop) {
      const left = cfg.loop - this.clock
      if (left <= 0) {
        this.round++
        this.begin()
        this.clock = 0
      }
      this.curtain = Math.max(0, Math.min(1, 1 - left / CURTAIN, 1), this.round ? 1 - this.clock / CURTAIN : 0)
    }
    this.events(dt)
    this.arrive(dt)
    this.moveLines(dt)
    this.rooms.forEach((_, r) => this.work(r, dt))
    this.moveLanes(dt)
    this.workWindows(dt)
    this.months(dt)
    this.cellar(dt)
    this.longPicture(dt)
    this.people = this.people.filter((p) => p.phase !== 'gone')
    if (this.rooms[0]?.job) this.idleAt = this.clock
    if (this.user !== null) this.freeAt = this.clock
    if (this.clock >= this.lengths.length) this.lengths.push(this.longest)
    if (cfg.trying) this.choose()
  }

  events(dt) {
    const { cfg } = this
    if (cfg.slipsAt && !this.slips && this.clock >= cfg.slipsAt) { this.slips = true; this.slipsSince = this.clock }
    if (cfg.mice && this.miceAt < 0 && this.clock >= cfg.mice) this.mice()
    if (this.empty && this.clock >= this.miceAt + (cfg.mend ?? 9)) this.mend(dt)
    if (cfg.bigger && !this.moving && this.clock >= cfg.bigger) this.moving = { t: 0, n: 0, lead: 0, tail: 0 }
    if (this.busyMoving) this.carryAll(dt)
  }

  // The helpers first finish what is in their hands. Then they carry every painting into the bigger cabinet.
  carryAll(dt) {
    const { moving } = this
    if (this.rooms.some((r) => r.job)) return
    if (moving.lead < 1) { moving.lead = Math.min(1, moving.lead + dt / 0.8); return }
    if (moving.n < this.items.length) {
      moving.t += dt / 0.4
      if (moving.t >= 1) { moving.t = 0; moving.n++ }
      return
    }
    moving.tail = Math.min(1, moving.tail + dt / 0.8)
    if (moving.tail >= 1) { this.cap = this.cfg.bigCap; moving.done = true }
  }

  get busyMoving() {
    return Boolean(this.moving && !this.moving.done)
  }

  arrive(dt) {
    const { cfg } = this
    const { script = [] } = cfg
    while (this.at < script.length && this.clock >= script[this.at][0]) {
      const [, room, kind, pic, more] = script[this.at]
      if (cfg.scene === 'hall' && !this.canEnter) break
      if (cfg.scene !== 'hall' && !more?.old && this.rooms[room].line.length >= LINE) break
      this.come({ room, kind, pic, ...more })
      this.at++
    }
    if (!cfg.trying) return
    this.untilPerson -= dt * this.rate
    this.untilFresh -= dt * this.fresh * 4
    if (this.untilPerson <= 0) { this.untilPerson = 1; this.guest('copy') }
    if (this.untilFresh <= 0) { this.untilFresh = 4; this.guest('save') }
  }

  random(n) {
    this.seed = (this.seed * 1103515245 + 12345) % 2147483648
    return Math.floor((this.seed / 2147483648) * n)
  }

  // Somebody comes in "Try it yourself". The sign at the door shows the way to the shorter line.
  guest(kind) {
    const [a, b] = this.rooms.map((r) => r.line.length)
    const room = a === b ? this.random(2) : a < b ? 0 : 1
    if (Math.min(a, b) >= LINE) return
    if (kind === 'save') return this.come({ room, kind })
    // Nobody asks for a painting that is still on the way. What the mice ate is still asked for.
    const last = this.lines.slice(-8).filter((id) => this.items.some((x) => x.id === id) || this.gone.has(id))
    if (last.length) this.come({ room, kind, id: last[this.random(last.length)] })
  }

  // ---- the lines in front of the rooms

  // Nobody else walks there at this moment.
  outFree(p, q) {
    return !this.people.some((x) => x !== p && x.room === p.room && x.phase === 'out' && Math.abs(x.q - q) < 1.25)
  }

  leave(p) {
    p.phase = 'out'
    p.side = 0
    const { line } = this.rooms[p.room]
    if (line.includes(p)) line.splice(line.indexOf(p), 1)
  }

  moveLines(dt) {
    for (const room of this.rooms) {
      room.line.forEach((p, i) => {
        const before = room.line[i - 1]
        p.q = Math.min(p.q, Math.max(i, before ? before.q + 0.9 : 0, p.q - STEP * dt))
        p.wait += dt
        if (p.q < 0.02 && i === 0) p.stood += dt
      })
      // Those who wait too long give up. Whoever is served now stays.
      if (this.cfg.patience) {
        const tired = room.line.find((p, i) => i > 0 && !p.go && p.wait > this.cfg.patience && p.q <= i + 0.05 && this.outFree(p, p.q))
        if (tired && !(room.lastLeft > this.clock - (this.cfg.apart ?? 2))) {
          this.fail(tired, 'line')
          room.lastLeft = this.clock
          this.leave(tired)
        }
      }
      // Whoever is ready goes: back home, or across the road with a slip.
      const first = room.line[0]
      if (first?.go === 'out' && this.outFree(first, 0)) this.leave(first)
      else if (first?.go === 'lane') this.startWalk(first)
    }
    for (const p of this.people) {
      if (p.phase !== 'out') continue
      if (p.side < 1) p.side = Math.min(1, p.side + dt / 0.35)
      else p.q += STEP * dt
      if (p.q > EDGE + 0.6) p.phase = 'gone'
    }
  }

  // ---- the way across the road, and the windows

  goal(w) {
    return this.cfg.scene === 'hall' ? w + 1 : 2 + (w % 2)
  }

  get lane() {
    return this.people.filter((p) => p.phase === 'lane' || p.phase === 'exit')
  }

  get canEnter() {
    return !this.lane.some((p) => p.p < 0.75) && this.pickWindow(2) >= 0
  }

  // The window with the fewest people. Somebody may come before the last one is finished, but not two.
  pickWindow(room) {
    const list = this.cfg.windows ?? (room === 2 ? [3, 2, 1, 0] : [room * 2 + 1, room * 2])
    const load = (w) => this.people.filter((p) => p.window === w && ['lane', 'window'].includes(p.phase)).length
    const best = [...list].sort((a, b) => load(a) - load(b))[0]
    if (load(best) === 0) return best
    return load(best) === 1 && this.windows[best] ? best : -1
  }

  startWalk(p) {
    if (this.lane.some((x) => x.room === p.room && x.p < 0.8) || this.people.some((x) => x.phase === 'backlane' && x.room === p.room)) return
    const w = this.pickWindow(p.room)
    if (w < 0) return
    const { line } = this.rooms[p.room]
    line.splice(line.indexOf(p), 1)
    p.phase = 'lane'
    p.p = 0
    p.window = w
    p.go = null
  }

  moveLanes(dt) {
    const hall = this.cfg.scene === 'hall'
    const end = hall ? 5.3 : 4.3
    const all = this.lane.sort((a, b) => b.p - a.p)
    all.forEach((p, i) => {
      const before = all.slice(0, i).filter((x) => x.room === p.room && x.side < 0.9).at(-1)
      const limit = before ? before.p - NEAR : Infinity
      if (p.phase === 'exit') {
        if (p.side > 0) p.side = Math.max(0, p.side - dt / 0.35)
        else p.p = Math.max(p.p, Math.min(p.p + WALK * dt, limit))
        if (p.p >= end) p.phase = 'gone'
        return
      }
      if (hall && p.window === undefined) p.window = this.pickWindow(2)
      const goal = this.goal(p.window)
      const taken = this.people.some((x) => x !== p && x.window === p.window && (x.phase === 'window' || (x.phase === 'exit' && x.side > 0)))
      p.p = Math.max(p.p, Math.min(p.p + WALK * dt, taken ? goal - NEAR : goal, limit))
      if (p.p >= goal - 0.001 && !taken) { p.phase = 'window'; p.side = 0 }
    })
    for (const p of this.people) {
      if (p.phase === 'window') {
        if (p.side < 1) { p.side = Math.min(1, p.side + dt / 0.35) }
        else if (!p.asks) { if (!this.windows[p.window]) { p.asks = true; this.atWindow(p) } }
        else if (p.go) {
          const goal = this.goal(p.window)
          if (this.lane.some((x) => x.room === p.room && x.p > goal - NEAR + 0.02 && x.p < goal + NEAR + 0.1)) continue
          p.phase = p.go
          p.go = null
        }
      } else if (p.phase === 'backlane') {
        // An old slip: back to the room for a new one.
        if (p.side > 0) p.side = Math.max(0, p.side - dt / 0.35)
        else p.p -= WALK * dt
        if (p.p <= 0) { p.p = 0; p.phase = 'line'; p.q = 0; p.old = false; p.asks = false; p.slip = false; p.kind = 'copy'; this.rooms[p.room].line.unshift(p) }
      }
    }
  }

  atWindow(p) {
    if (p.old) return this.open(p.window, { kind: 'old', who: p, stages: [['look', 0.8], ['no', 1.1]], end: () => { p.go = 'backlane'; p.refused = true; this.note('refuse') } })
    if (p.kind === 'save') {
      const item = p.new ?? this.newItem(p.pic, p.item)
      p.hand = null
      return this.put(p.window, item, p, () => { p.got = true; p.saved = true; this.done++; p.go = 'exit'; this.note('serve', { kind: 'save', slip: p.slip, id: item.id }) })
    }
    const item = this.find(p)
    if (item?.level === 2) {
      return this.open(p.window, { kind: 'later', who: p, item, stages: [['ask', 0.5], ['later', 1.1]], end: () => { this.fail(p, 'cellar'); this.asked = { item, born: p.born }; p.go = 'exit' } })
    }
    this.get(p.window, item, p, (copy) => {
      p.got = true
      p.hand = copy
      this.done++
      this.note('serve', { kind: 'copy', slip: p.slip, old: Boolean(p.old), refused: Boolean(p.refused), wait: this.clock - p.born, id: item.id, v: item.v, level: item.level })
      p.go = 'exit'
      if (item.level !== undefined) this.pay(item)
    })
  }

  open(w, op) {
    this.windows[w] = { ...op, i: 0, t: 0 }
  }

  get(w, item, who, end) {
    const stages = item.level === undefined && this.cfg.shelf ? [['list', 0.55], ['fetch', 0.65]] : [['fetch', 0.7]]
    const from = this.cfg.copies ? this.building(w) : undefined
    this.open(w, { kind: 'get', who, item, from, stages, end: () => end({ pic: item.pic, sun: item.sun, copy: true, v: item.v }) })
  }

  put(w, item, who, end) {
    if (this.cfg.copies) {
      return this.open(w, { kind: 'put', who, item, stages: [['copy0', 0.55], ['copy1', 0.55], ['copy2', 0.55], ['done', 0.8]], end })
    }
    const old = this.items.find((x) => x.id === item.id)
    if (old) return this.open(w, { kind: 'again', who, item, old, stages: [['place', 0.8], ['done', 0.4]], end }) // the same name again
    if (this.cfg.shelf) this.findPlace(item)
    this.open(w, { kind: 'put', who, item, stages: item.level === undefined && this.cfg.shelf ? [['place', 0.65], ['list', 0.55]] : [['place', 0.65]], end })
  }

  // Which building gives the copy. Never the one that the mice have emptied.
  building(w) {
    const ok = this.empty ? [0, 2] : [0, 1, 2]
    return ok[(w + this.done) % ok.length]
  }

  workWindows(dt) {
    this.windows.forEach((op, w) => {
      if (!op) return
      op.t += dt
      const [name, long] = op.stages[op.i]
      if (op.t < long) return
      op.t -= long
      op.i++
      if (name === 'place' && op.kind === 'again') { op.old.before = op.old.v; op.old.v++; op.old.sun = true; op.old.newAt = this.clock; this.note('again', { id: op.old.id, whole: op.item.pic === op.old.pic }) }
      if (name === 'place' && op.kind === 'put') { this.settle(op.item); op.item.listed = true } // its line is there from now on, first in yellow
      if (name.startsWith('copy')) op.item.copies[+name[4]] = true
      if (name === 'copy2') { this.settle(op.item); op.item.listed = true }
      if (op.i < op.stages.length) return
      this.windows[w] = null
      op.end()
    })
  }

  // ---- the helpers

  // What a person asks for: one painting, or the newest one with this picture.
  find(p) {
    if (p.item !== undefined) return this.items.find((x) => x.id === p.item)
    return this.items.filter((x) => x.pic === p.pic).at(-1)
  }

  work(r, dt) {
    const room = this.rooms[r]
    if (!room.job) {
      this.next(r)
      if (!room.job) return
    }
    const { job } = room
    const s = job.steps[job.i]
    room.handled += dt
    if (s.until) { if (!s.until()) return; s.end?.(); job.i++; job.t = 0 }
    else {
      job.t += dt
      if (job.t < s.d) return
      job.t = 0
      job.i++
      s.end?.()
    }
    if (job.i >= job.steps.length) room.job = null
  }

  begins(r, who, steps) {
    this.rooms[r].job = { who, steps: steps.filter(Boolean), i: 0, t: 0 }
  }

  next(r) {
    const { cfg } = this
    if (this.cfg.show) return this.showList(r)
    if (this.busyMoving || (cfg.bigger && !this.moving && this.clock > cfg.bigger - 0.1)) return
    if (r === 0 && this.hatch && !this.hatch.taken && (this.lastAsk === 0 || !this.ready(0))) return this.answerHatch()
    const p = this.ready(r)
    if (!p) return
    // The last place may still wait for a painting that is on its way.
    if (p.kind === 'save' && this.place === 'cabinet' && this.full && this.items.length < this.cap) return
    this.lastAsk = 0
    if (this.slips) return this.writeSlip(r, p)
    const jobs = { book: this.book, cupboard: this.drawer, cabinet: this.drawer, store: this.carry, block: this.box }
    jobs[this.place].call(this, r, p)
  }

  ready(r) {
    const p = this.rooms[r].line[0]
    return p && p.q < 0.02 && !p.go && !p.got && !p.failed && !p.taken ? p : null
  }

  // The painting leaves the hand of the child.
  take(p, give) {
    return { n: 'take', at: 'home', d: 0.35, end: () => { p.taken = true; if (give) { p.gave = p.hand; p.hand = null } } }
  }

  served(p, hand) {
    p.got = true
    p.hand = hand ?? null
    p.go = 'out'
    this.done++
    const item = p.kind === 'copy' ? this.find(p) : null
    this.note('serve', { kind: p.kind, room: p.room, wait: p.wait, stood: p.stood, from: item?.room, id: item?.id, v: item?.v, sun: Boolean(hand?.sun) })
  }

  // Step 1: everything is glued into the register.
  book(r, p) {
    if (p.kind === 'ask') return this.begins(r, p, [{ n: 'look', at: 'home', d: 0.3 }, { n: 'yes', at: 'home', d: 0.7, end: () => this.served(p) }])
    if (p.kind === 'save') {
      const hand = { pic: p.pic }
      return this.begins(r, p, [
        this.take(p, true),
        { n: 'walk', from: 'home', to: 'book', d: 0.55, hand },
        { n: 'glue', at: 'book', d: 1.5, hand, end: () => { this.settle(this.newItem(p.pic)); this.lines.push(this.items.at(-1).id); p.saved = true; this.served(p) } },
        { n: 'walk', from: 'book', to: 'home', d: 0.45 },
      ])
    }
    const hand = { pic: p.pic, copy: true }
    this.begins(r, p, [
      this.take(p),
      { n: 'walk', from: 'home', to: 'book', d: 0.55 },
      { n: 'copy', at: 'book', d: 1.4 },
      { n: 'walk', from: 'book', to: 'home', d: 0.45, hand, end: () => this.served(p, hand) },
    ])
  }

  get full() {
    return this.items.length + this.coming >= this.cap * (this.place === 'cupboard' ? 2 : 1)
  }

  // Paintings that already have a place, but are still in the hand of a helper.
  get coming() {
    return this.rooms.filter((r) => r.job?.keeps).length
  }

  fullFor(r) {
    if (this.place === 'cupboard') return this.items.filter((x) => x.room === r).length >= this.cap
    return this.full
  }

  // A cupboard in each room, or the one cabinet.
  drawer(r, p) {
    const one = this.place === 'cabinet'
    const deep = this.cfg.deep
    const opening = one
      ? [{ n: 'waits', at: 'store', until: () => this.user === null, end: () => { this.user = r } }, { n: 'drawer', at: 'store', d: deep ? 0.6 : 0.5 }, { n: 'folder', at: 'store', d: deep ? 0.6 : 0.5 }, deep && { n: 'small', at: 'store', d: 0.6 }]
      : [{ n: 'open', at: 'store', d: 0.6 }]
    const free = () => { if (one) { this.user = null; this.opened += deep ? 3 : 2 } }
    if (p.kind === 'save') {
      if (this.fullFor(r)) return this.begins(r, p, [{ n: 'full', at: 'home', d: 1, end: () => { this.fail(p, 'full'); p.go = 'out' } }])
      const hand = { pic: p.pic }
      const item = this.newItem(p.pic, p.item)
      item.room = r
      this.begins(r, p, [
        this.take(p, true),
        { n: 'write', at: 'home', d: 0.45, hand, end: () => { this.lines.push(item.id); p.saved = true; this.served(p) } },
        { n: 'walk', from: 'home', to: 'store', d: 0.5, hand },
        ...opening.map((s) => s && { ...s, hand }),
        { n: 'put', at: 'store', d: 0.3, hand, end: () => { this.settle(item); free() } },
        { n: 'walk', from: 'store', to: 'home', d: 0.45 },
      ])
      this.rooms[r].job.keeps = item
      this.rooms[r].job.pic = p.pic
      return
    }
    let hand = null
    const look = { n: 'back', from: 'store', to: 'home', d: 0.45 }
    this.begins(r, p, [
      { n: 'read', at: 'home', d: 0.7 },
      { n: 'walk', from: 'home', to: 'store', d: 0.5 },
      ...opening,
      {
        n: 'see', at: 'store', d: 0.35, end: () => {
          const item = this.find(p)
          if (item && (one || item.room === r)) { hand = { pic: item.pic, copy: true }; look.hand = hand }
          else look.none = true
          if (one) this.note('look', { room: r, cls: item?.pic, things: deep ? 3 : 2 })
          free()
        },
      },
      look,
      { n: 'give', at: 'home', d: 0.25, end: () => { if (hand) this.served(p, hand); else { this.fail(p, this.whyNot(p)); p.go = 'out' } } },
    ])
    this.rooms[r].job.pic = this.find(p)?.pic ?? p.pic ?? p.item % 6
  }

  // A helper carries across the road. The storehouse is asked at the window in front of the room.
  carry(r, p) {
    const w = r * 2 + 1
    let ready = false
    const at = (name, hand, run) => [
      { n: name, at: 'window', hand, until: () => !this.windows[w], end: () => { ready = false; run() } },
      { n: 'counter', at: 'window', until: () => ready },
    ]
    if (p.kind === 'save') {
      const item = this.newItem(undefined, p.item)
      const hand = { pic: item.pic, id: item.id }
      this.begins(r, p, [
        this.take(p, true),
        { n: 'write', at: 'home', d: 0.55, hand, end: () => { this.lines.push(item.id); p.saved = true; this.served(p) } },
        { n: 'cross', from: 'home', to: 'window', d: 1.05, hand },
        ...at('give', null, () => this.put(w, item, null, () => { ready = true })),
        { n: 'cross', from: 'window', to: 'home', d: 0.95 },
      ])
      this.rooms[r].job.item = item
      return
    }
    let hand = null
    const back = { n: 'cross', from: 'window', to: 'home', d: 1.05 }
    const fetch = () => { const item = this.find(p); this.get(w, item, null, (copy) => { hand = copy; back.hand = copy; ready = true }) }
    const steps = [{ n: 'read', at: 'home', d: 0.6 }, { n: 'cross', from: 'home', to: 'window', d: 0.95 }, ...at('say', null, fetch), back]
    if (p.kind === 'edit') {
      const whole = { pic: p.pic, sun: true, id: p.item }
      this.begins(r, p, [
        ...steps,
        { n: 'give', at: 'home', d: 0.3, end: () => { p.hand = hand } },
        { n: 'paint', at: 'home', d: 2.4, end: () => { p.hand = whole } },
        { n: 'take', at: 'home', d: 0.4, end: () => { p.hand = null } },
        { n: 'cross', from: 'home', to: 'window', d: 1.05, hand: whole },
        ...at('give', null, () => this.put(w, { id: p.item, pic: p.pic }, null, () => { ready = true })),
        { n: 'cross', from: 'window', to: 'home', d: 0.95 },
        { n: 'give', at: 'home', d: 0.2, end: () => { p.saved = true; this.served(p) } },
      ])
    } else this.begins(r, p, [...steps, { n: 'give', at: 'home', d: 0.25, end: () => this.served(p, hand) }])
    this.rooms[r].job.want = this.find(p)
  }

  // The helper writes one line and is free at once.
  writeSlip(r, p) {
    this.begins(r, p, [{
      n: 'slip', at: 'home', d: this.cfg.slipTime ?? 0.8, end: () => {
        if (p.kind === 'save') {
          p.new = this.newItem(undefined, p.item)
          p.pic = p.new.pic
          p.hand = { pic: p.pic, id: p.new.id }
          this.lines.push(p.new.id)
        }
        p.slip = true
        p.go = 'lane'
      },
    }])
  }

  // Small boxes with numbers. Only Room 1 can open them.
  box(r, p) {
    if (r === 0) {
      return this.begins(r, p, [
        { n: 'boxopen', at: 'box', d: 0.3, box: p.pic },
        { n: 'boxchange', at: 'box', d: 0.4, box: p.pic },
        { n: 'boxclose', at: 'box', d: 0.2, box: p.pic, end: () => this.served(p, { note: true }) },
      ])
    }
    this.begins(r, p, [
      { n: 'ask', at: 'hatch', d: 0.5, end: () => { this.hatch = { box: p.pic, taken: false, ready: false } } },
      { n: 'waits', at: 'hatch', until: () => this.hatch.ready, end: () => { this.hatch = null } },
      { n: 'tell', at: 'hatch', d: 0.4, hand: { note: true }, end: () => this.served(p, { note: true }) },
    ])
  }

  answerHatch() {
    const { hatch } = this
    hatch.taken = true
    this.lastAsk = 1
    this.begins(0, null, [
      { n: 'boxopen', at: 'box', d: 0.4, box: hatch.box },
      { n: 'boxchange', at: 'box', d: 0.5, box: hatch.box, end: () => this.note('for2') },
      { n: 'boxclose', at: 'box', d: 0.2, box: hatch.box },
      { n: 'pass', at: 'hatch', d: 0.5, hand: { note: true }, end: () => { hatch.ready = true } },
    ])
    this.rooms[0].job.other = true
  }

  // One list for the school show, first one helper and then the other.
  showList(r) {
    if (this.user !== null || this.turn !== r || this.show.length >= this.cfg.most) return
    this.user = r
    this.begins(r, null, [
      { n: 'walk', from: 'home', to: 'store', d: 0.7 },
      { n: 'drawer', at: 'store', d: 0.6 },
      { n: 'folder', at: 'store', d: 0.6 },
      { n: 'reads', at: 'store', d: 1.5, end: () => { this.seen = this.show.length } },
      { n: 'adds', at: 'store', d: 1.1, end: () => { this.show.push(r); this.opened += 2; this.note('line', { room: r, seen: this.seen, all: this.show.length }) } },
      { n: 'back', from: 'store', to: 'home', d: 0.7, end: () => { this.user = null; this.turn = 1 - r } },
    ])
  }

  // ---- mice

  mice() {
    this.miceAt = this.clock
    if (this.place === 'store') { this.empty = true; this.repair = 0; for (const x of this.items) x.copies[1] = false; return this.touch() }
    this.fails = [] // the trouble from before is over
    const eaten = (x) => this.place === 'cabinet' || x.room === 0
    const before = this.items.length
    for (const x of this.items) if (eaten(x)) this.gone.add(x.id)
    this.items = this.items.filter((x) => !eaten(x))
    this.eaten += before - this.items.length
    // What the helper has in the hand is still safe. What was looked for is gone.
    this.touch()
  }

  // The empty building gets every painting back from the other two.
  mend(dt) {
    const next = this.items.find((x) => !x.copies[1])
    if (!next) { this.empty = false; this.repair = 0; this.note('whole'); return }
    this.repair += dt / (this.cfg.trying ? 0.25 : 0.55)
    this.mending = next
    if (this.repair >= 1) { next.copies[1] = true; this.repair = 0 }
  }

  // ---- months, coins and shelves

  pay(item) {
    this.fee += FEE[item.level]
    this.paper += PAPER
    this.mark += PAPER
    this.paidAt = this.clock
  }

  months() {
    const { cfg } = this
    if (!cfg.month) return
    const now = Math.floor(this.clock / cfg.month) * (cfg.each ?? 1)
    if (now <= this.month) return
    const n = now - this.month
    this.month = now
    this.turnedAt = this.clock
    this.thisMonth = this.items.reduce((sum, x) => sum + RENT[x.level], 0)
    this.markMonth = this.items.length * RENT[0]
    this.rent += n * this.thisMonth
    this.note('month', { coins: this.thisMonth, mark: this.markMonth, items: this.items.length })
    this.mark += n * this.markMonth
    if (!cfg.rule) return
    for (const x of this.items) {
      x.age += n
      const level = x.age >= 12 ? 2 : x.age >= 1 ? 1 : 0
      if (level !== x.level) this.note('move', { from: x.level, to: level })
      if (level > x.level) { x.level = level; x.movedAt = this.clock }
    }
    // One new painting in each month, on the front shelf.
    const item = this.newItem()
    item.level = 0
    item.age = 0
    this.settle(item)
  }

  // Somebody asked for a box from the cellar. The worker needs so long that the child has gone before.
  cellar(dt) {
    if (!this.cfg.cellar) return
    if (!this.trip) {
      if (!this.asked) return
      this.trip = { item: this.asked.item, born: this.asked.born, phase: 'down', t: 0 }
      this.asked = null
    }
    const { trip } = this
    trip.t += dt / TRIP[trip.phase]
    if (trip.t < 1) return
    trip.t = 0
    const next = { down: 'find', find: 'up', up: 'late', late: 'back' }[trip.phase]
    if (next === 'late') { this.tooLate++; this.note('late', { stillThere: this.people.some((p) => p.item === trip.item.id && p.born === trip.born) }) }
    if (next) trip.phase = next
    else this.trip = null
  }

  // One very long picture. For each dot a whole copy comes out, and the whole picture goes in again.
  longPicture(dt) {
    const { long } = this
    if (!long) return
    const { dots } = this.cfg
    while (long.came < dots.length && this.clock >= dots[long.came]) { long.came++; long.waiting++ }
    if (long.phase === 'rest') {
      if (!long.waiting) return
      long.waiting--
      long.phase = 'out'
      long.t = 0
      return
    }
    long.t += dt / LONG[long.phase]
    if (long.t < 1) return
    long.t = 0
    if (long.phase === 'swap') { long.dots++; long.moved++; this.done++; this.note('dot', { waiting: this.dotsWaiting }) }
    long.phase = { out: 'dot', dot: 'in', in: 'swap', swap: 'rest' }[long.phase]
  }

  // The one whose dot is painted next still has it in the hand.
  get dotsWaiting() {
    return this.long.waiting + (this.long.phase === 'out' ? 1 : 0)
  }

  // ---- "Try it yourself"

  setPlace(place) {
    this.place = place
    this.slips = false
    this.people = []
    this.done = 0
    this.lost = 0
    this.fails = []
    this.miceAt = -Infinity
    this.setUp()
    this.cap = place === 'store' ? Infinity : place === 'cabinet' ? 18 : 12
    this.untilPerson = Math.min(this.untilPerson, 0.3)
    this.touch()
  }

  setRate(rate) {
    this.rate = rate
    if (rate) this.untilPerson = Math.min(this.untilPerson, 0.3)
    this.touch()
  }

  setFresh(fresh) {
    this.fresh = fresh
    if (fresh) this.untilFresh = Math.min(this.untilFresh, 1.5)
    this.touch()
  }

  setSlips(on) {
    this.slips = on
    if (on) for (const { line } of this.rooms) for (const p of line) p.wait = 0 // they see that it goes fast now
    this.touch()
  }

  // After a click the message may change at once.
  touch() {
    this.said = null
    if (this.cfg.trying) this.choose()
  }

  recent(why, seconds = RECENT) {
    return this.fails.some((f) => f.why === why && f.at > this.clock - seconds)
  }

  get waiting() {
    return this.rooms.reduce((n, r) => n + r.line.filter((p) => p.q < LINE && !p.go).length, 0)
  }

  // All places that there are, in both cupboards or in the cabinet.
  get places() {
    return this.cap * (this.place === 'cupboard' ? 2 : 1)
  }

  get copied() {
    return this.log.filter((l) => l.what === 'serve' && l.kind === 'copy').length
  }

  get boxOpen() {
    const job = this.rooms[0].job
    return job?.steps[job.i]?.box !== undefined
  }

  // Helpers who are in their room, and not on the way with a painting.
  get atHome() {
    return this.rooms.filter(({ job }) => !job || job.steps[job.i]?.at === 'home').length
  }

  // Everything that was paid until now.
  get coins() {
    return Math.round(this.rent + this.fee + this.paper)
  }

  get longest() {
    return Math.max(0, ...this.rooms.map((r) => r.line.length))
  }

  get sad() {
    return this.people.some((p) => p.failed)
  }

  // Why somebody gets nothing here: the mice ate it, or it lies in the other room.
  whyNot(p) {
    return this.place === 'cupboard' && this.find(p) ? 'other' : 'gone'
  }

  // What is true at this moment. Each message holds for as long as it stands there, see truth.test.js.
  get wants() {
    // A long line, or somebody in it who waits so long already that he may give up soon.
    const tired = this.rooms.some((room) => room.line.some((p, i) => i > 0 && p.wait > this.cfg.patience - 5))
    const long = this.longest >= 4 || (this.longest >= 3 && ['lineRooms', 'lineCabinet', 'carry', 'miceCarry', 'soon'].includes(this.said?.key))
    const sadLine = this.people.some((p) => p.failed && p.why === 'line')
    const nobody = !this.people.length && this.rate === 0 && this.fresh === 0
    if (this.place === 'store') {
      const crowd = long || (this.waiting >= 2 && (tired || sadLine))
      // Not when the building is full again before anybody can read it.
      const left = this.miceAt + (this.cfg.mend ?? 9) - this.clock + this.items.filter((x) => !x.copies[1]).length * 0.25
      const mice = crowd && !this.slips ? 'miceCarry' : 'miceStore'
      if (this.empty && (left > READ || this.said?.key === mice)) return mice
      if (crowd) return this.slips ? 'soon' : 'carry'
      if (sadLine) return this.slips ? 'soon' : 'left'
      if (nobody) return 'quiet'
      return this.slips ? 'good' : this.lost ? 'again' : 'calm'
    }
    const one = this.place === 'cabinet'
    const sad = (why) => this.people.some((p) => p.failed && p.why === why)
    if (this.clock - this.miceAt < 7) return one ? 'miceCabinet' : 'miceRoom'
    if (this.recent('gone') || this.missed === 'gone' || sad('gone')) return 'gone'
    const full = one ? this.items.length >= this.cap : this.rooms.some((_, r) => this.fullFor(r))
    if (full && (this.recent('full') || sad('full'))) return one ? 'fullCabinet' : 'fullRoom'
    if (long) return one ? 'lineCabinet' : 'lineRooms'
    if (sadLine || tired) return 'left'
    if (this.missedRoom || this.missed) return 'other'
    if (full) return one ? 'fullCabinet' : 'fullRoom'
    if (this.eaten) return 'gone'
    if (nobody) return 'quiet'
    if (one && this.tight) return 'nearFull'
    if (this.lost) return 'again'
    return one ? 'oneCabinet' : 'soFar'
  }

  // A message stays long enough to be read.
  choose() {
    let key = this.wants
    // Somebody who stands here already is in the wrong room, so "so far" would be false in a moment.
    if (key === 'soFar' && !this.said && this.doomed) key = 'other'
    // Three people wait, and more may come at once: no good message can start now.
    if (this.longest >= 3 && this.rate + this.fresh > 0.3 && CALM.includes(key) && key !== 'soon' && key !== 'miceStore' && !CALM.includes(this.said?.key)) key = { store: this.slips ? 'soon' : 'carry', cabinet: 'lineCabinet', cupboard: 'lineRooms' }[this.place]
    if (this.said && (this.said.key === key || this.clock - this.said.since < READ)) return
    // A good message comes only when nobody on the way here will go home with nothing in the next moment.
    if (CALM.includes(key)) {
      if (this.doomed) this.calmFrom = this.clock + 1.2
      if (this.said && !CALM.includes(this.said.key) && this.clock < this.calmFrom) return
    }
    this.said = { key, since: this.clock }
  }

  // A helper found nothing and is on the way back to say it. This is the reason.
  get missed() {
    const job = this.rooms.map((r) => r.job).find((j) => j?.steps.some((x) => x.none))
    return job ? this.whyNot(job.who) : null
  }

  // Places that are left when everybody in the line has given a painting.
  freeSoon(r) {
    const one = this.place === 'cabinet'
    const rooms = one ? this.rooms : [this.rooms[r]]
    const come = rooms.reduce((n, x) => n + (x.job?.keeps ? 1 : 0) + x.line.filter((p) => p.kind === 'save' && !p.taken && !p.go).length, 0)
    return this.cap - come - this.items.filter((x) => one || x.room === r).length
  }

  // Only a few places are left, and more paintings come.
  get tight() {
    return this.cap - this.items.length <= 4 && (this.fresh > 0 || this.freeSoon(0) < 0)
  }

  // Somebody in a line who will not get what he wants.
  get doomed() {
    return this.place !== 'store' && this.rooms.some((room, r) => (this.freeSoon(r) <= 0 && (this.fresh > 0 || room.line.some((p) => p.kind === 'save' && !p.go))) || room.line.some((p) => {
      if (p.got || p.go) return false
      if (p.kind === 'save') return false
      const item = this.find(p)
      return !item || (this.place === 'cupboard' && item.room !== r)
    }))
  }

  get mood() {
    return this.said?.key ?? this.wants
  }
}
