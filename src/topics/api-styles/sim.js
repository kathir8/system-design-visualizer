// The simulation of the school shop, with no drawing code. step(seconds) moves it forward.
// A home (a phone) sends somebody along the road (a request) to a counter (an address of the server).
//   style   'sets'  three counters with ready sets (REST)
//           'list'  one counter that packs what is on a list (GraphQL)
//           'codes' one counter that understands only short codes (gRPC)
//           'form'  one counter that wants a full form (SOAP)
//   need    'one' thing, one of 'each', or a 'whole' set
//   busy    the homes order again almost at once
//   lanes   notes between the shop and its store room, in full sentences or in short codes
export const KINDS = ['book', 'pen', 'colour']
export const SET = 4 // things in a ready set
export const LONG = 14 // things on a very long list
export const LIMIT = 5 // things on a list, if there is a limit
const TIMES = { road: 1.6, rest: 0.9, write: 0.6, form: 0.9, set: 0.6, start: 0.3, pick: 0.3, code: 0.3, no: 0.7, show: 0.7, done: 1.5, sad: 1.6, next: 0.45 }
const NOTE = { full: { write: 1.7, read: 1.4 }, code: { write: 0.25, read: 0.2 }, pack: 0.5, road: 1, rest: 0.3, gap: 0.55 } // the gap is a little longer than packing, so no notes pile up
let nextId = 1

export class Sim {
  constructor(cfg = {}) {
    this.cfg = cfg
    const { style = 'sets', same = true, need = 'whole', homes = [{}, {}, {}], limit = false, lanes = [], pick = TIMES.pick, check = 1, form = TIMES.form, busy = false } = cfg
    Object.assign(this, { style, same, limit, pick, check, form, busy })
    this.time = 0
    this.counters = (cfg.counters ?? (!homes.length ? [] : style === 'sets' ? KINDS.map((kind) => ({ kind })) : [{}])).map((c, i) => ({ style, way: i, ...c, i, queue: [], busy: null, pause: 0 }))
    this.homes = homes.map((h, i) => ({
      need, book: true, stamp: true, long: false, at: null, ...h, i, who: i, orders: 0, limit: null,
      phase: 'rest', left: 0.3 + i * 0.9, t: 0, slot: 0, order: null, trip: null, got: [], pile: [],
    }))
    this.lanes = lanes.map((l, i) => ({ codes: false, many: 1, follow: false, ...l, i, notes: [], done: 0, waiting: [], gap: 0.2 + i * 0.4, time: 0 }))
    this.done = 0
    this.lost = 0
    this.asked = 0 // trips
    this.sentBack = 0
    this.extra = 0 // things that nobody needs
    this.trips = 0 // trips of the finished orders
    this.times = []
  }

  // Settings of "Try it yourself". Every change starts the day again, so the numbers belong to what is set now.
  // Another way of asking has other switches. The old ones go back, so that nothing hidden is still at work.
  set(change) {
    const other = change.style && change.style !== this.style
    const clean = other && { same: true, limit: false, homes: this.cfg.homes.map((h) => ({ ...h, long: false, book: true })) }
    Object.assign(this, new Sim({ ...this.cfg, ...clean, ...change }))
  }
  setHome(i, change) { this.set({ homes: this.cfg.homes.map((h, k) => (k === i ? { ...h, ...change } : h)) }) }
  setHomes(change) { this.set({ homes: this.cfg.homes.map((h) => ({ ...h, ...change })) }) }

  get averageTime() { return this.times.length ? this.times.reduce((a, b) => a + b, 0) / this.times.length : null }
  get tripsEach() { return this.done ? this.trips / this.done : null }
  // Can things come home that nobody needs?
  get spare() { return (this.style === 'sets' || this.style === 'codes') && this.homes.some((h) => h.need !== 'whole') && this.counters.length !== 2 }
  get line() { return Math.max(...this.counters.map((c) => c.queue.length)) }

  get mood() {
    const [home] = this.homes
    if (this.style === 'codes') {
      if (!home.book) return 'noBook'
      return { one: 'codesOne', each: 'codesEach', whole: 'codesWhole' }[home.need]
    }
    if (this.style === 'list') {
      if (this.homes.some((h) => h.long)) return this.limit ? 'limit' : 'long'
      return home.need === 'whole' ? 'listWhole' : 'list'
    }
    if (!this.same) return 'ownWay'
    return { one: 'setsOne', each: 'setsEach', whole: 'sets' }[home.need]
  }

  step(dt) {
    this.time += dt
    for (const h of this.homes) this.moveHome(h, dt)
    for (const c of this.counters) this.moveCounter(c, dt)
    for (const l of this.lanes) this.moveLane(l, dt)
  }

  go(h, phase, left = 0) { h.phase = phase; h.left = left; h.t = 0 }

  // What this home needs now, as a list of things.
  wish(h) {
    if (h.long) return Array.from({ length: LONG }, (_, k) => KINDS[k % 3])
    if (h.need === 'whole') return Array(SET).fill(h.kind ?? KINDS[(h.orders + h.i) % 3])
    const n = h.need === 'each' ? 3 : h.need === 'one' ? 1 : h.need
    return Array.from({ length: n }, (_, k) => KINDS[(h.orders + h.i + k) % 3])
  }

  // Which counter comes next, and what is asked there.
  plan(h) {
    const { left } = h.order
    const kind = left[0]
    const counter = h.at ?? (this.style === 'sets' ? KINDS.indexOf(kind) : 0)
    const c = this.counters[counter]
    const asks = c.style === 'list' ? left.slice(0, h.limit ?? left.length) : c.style === 'form' && h.need !== 'whole' ? [kind] : left.filter((k) => k === kind)
    // With a rule for each counter, everyone first uses the way of another counter.
    h.trip = { counter, kind, asks, way: this.same || h.order.knows.includes(counter) ? c.way : (c.way + 1) % 3, bag: null, answer: null, spare: 0 }
    this.asked++
    h.order.trips++
  }

  start(h) {
    const c = this.counters[h.at ?? 0]
    h.slot = 0
    if (c.style === 'form') this.go(h, 'write', this.form)
    else if (c.style === 'list') this.go(h, 'write', TIMES.write)
    else this.go(h, 'go')
  }

  moveHome(h, dt) {
    const c = h.trip && this.counters[h.trip.counter]
    if (c && ['go', 'line'].includes(h.phase)) {
      const front = c.busy || c.pause > 0 ? 1 : 0
      h.slot += ((h.phase === 'go' ? c.queue.length : c.queue.indexOf(h.i)) + front - h.slot) * Math.min(1, dt * 6)
    }
    if (h.phase === 'go' || h.phase === 'back') {
      h.t += dt / TIMES.road
      if (h.t < 1) return
      if (h.phase === 'go') { c.queue.push(h.i); return this.go(h, 'line') }
      return this.arrive(h)
    }
    if (h.phase === 'line' || h.phase === 'served') return
    h.left -= dt
    if (h.left > 0) return
    switch (h.phase) {
      case 'rest':
        h.order = { left: this.wish(h), all: 0, trips: 0, since: this.time, knows: [], fresh: true }
        h.order.all = h.order.left.length
        this.plan(h)
        return this.start(h)
      case 'write': return this.go(h, 'go')
      case 'show': this.plan(h); return this.start(h)
      case 'oops': this.plan(h); return this.start(h)
      case 'done': case 'sad':
        h.orders++
        h.who += this.homes.length
        h.got = []
        h.trip = null
        h.order = null
        return this.go(h, 'rest', this.busy ? 0.2 : TIMES.rest)
    }
  }

  arrive(h) {
    const { answer, bag, asks } = h.trip
    if (answer === 'way' || answer === 'tooLong') {
      if (answer === 'way') h.order.knows.push(h.trip.counter)
      else h.limit = LIMIT
      return this.go(h, 'oops', TIMES.show)
    }
    if (answer !== 'ok') { this.lost++; return this.go(h, 'sad', TIMES.sad) }
    if (h.order.fresh) h.pile = []
    h.order.fresh = false
    const spare = bag.length - asks.length
    this.extra += spare
    h.pile.push(...bag.slice(asks.length))
    h.got.push(...asks)
    for (const k of asks) h.order.left.splice(h.order.left.indexOf(k), 1)
    if (h.order.left.length) return this.go(h, 'show', TIMES.show)
    this.done++
    this.trips += h.order.trips
    this.times.push(this.time - h.order.since)
    if (this.times.length > 9) this.times.shift()
    this.go(h, 'done', this.busy ? 0.8 : TIMES.done)
  }

  // Can this counter help? Then how long does it take?
  judge(h, c) {
    const { way, asks, kind } = h.trip
    if (way !== c.way) return ['way', TIMES.no]
    if (c.style === 'codes' && !h.book) return ['noBook', TIMES.no]
    if (c.style === 'form' && !h.stamp) return ['noStamp', this.check]
    if (c.style === 'list' && this.limit && asks.length > LIMIT) return ['tooLong', TIMES.no]
    if (c.style === 'list') return ['ok', TIMES.start + this.pick * asks.length, asks]
    if (c.style === 'form') return ['ok', this.check, asks]
    return ['ok', c.style === 'codes' ? TIMES.code : TIMES.set, Array(SET).fill(kind)]
  }

  moveCounter(c, dt) {
    if (!c.busy) {
      c.pause -= dt // one person steps away before the next one comes
      if (c.pause > 0 || !c.queue.length) return
      const h = this.homes[c.queue.shift()]
      const [answer, time, bag = null] = this.judge(h, c)
      c.busy = { home: h.i, answer, bag, time, left: time, picked: 0 }
      h.slot = 0
      return this.go(h, 'served')
    }
    const b = c.busy
    b.left -= dt
    if (c.style === 'list' && b.answer === 'ok') b.picked = Math.max(0, Math.min(b.bag.length, Math.floor((b.time - b.left - TIMES.start) / this.pick + 0.001)))
    if (b.left > 0) return
    const h = this.homes[b.home]
    h.trip.answer = b.answer
    h.trip.bag = b.bag
    if (b.answer !== 'ok') this.sentBack++
    c.busy = null
    c.pause = TIMES.next
    this.go(h, 'back')
    if (b.answer === 'ok') for (const l of this.lanes) if (l.follow) l.waiting.push(...this.sold(c, b.bag))
  }

  // What must come again from the store room: one ready set, or each thing of a list.
  sold(c, bag) { return c.style === 'list' ? bag.map((kind) => ({ kind, count: 1 })) : [{ kind: bag[0], count: bag.length }] }

  // The shop writes a note, the store room reads it, packs and answers. With codes, writing and reading are short.
  moveLane(l, dt) {
    const speed = l.codes ? NOTE.code : NOTE.full
    l.gap -= dt
    const writing = l.notes.some((n) => n.phase === 'write')
    if (!writing && l.gap <= 0 && l.notes.length < l.many && (!l.follow || l.waiting.length > 0)) {
      const what = l.follow ? l.waiting.shift() : undefined
      l.notes.push({ id: nextId++, what, phase: 'write', left: speed.write, t: 0, since: this.time })
    }
    for (const n of [...l.notes]) {
      if (n.phase === 'go' || n.phase === 'back') {
        n.t += dt / NOTE.road
        if (n.t < 1) continue
        if (n.phase === 'go') { n.phase = 'wait'; continue }
        l.notes.splice(l.notes.indexOf(n), 1)
        l.done++
        l.time = this.time - n.since
        if (!l.follow) { this.done++; this.times.push(l.time); if (this.times.length > 9) this.times.shift() }
        if (l.many === 1) l.gap = NOTE.rest
        continue
      }
      if (n.phase === 'wait') {
        if (l.notes.some((x) => ['read', 'pack'].includes(x.phase))) continue
        n.phase = 'read'
        n.left = speed.read
      }
      n.left -= dt
      if (n.left > 0) continue
      if (n.phase === 'write') { n.phase = 'go'; n.t = 0; l.gap = NOTE.gap }
      else if (n.phase === 'read') { n.phase = 'pack'; n.left = NOTE.pack }
      else { n.phase = 'back'; n.t = 0 }
    }
  }
}
