// Two small, real simulations. They know nothing about drawing.
//   Shop  homes send slips, the shop reads them, writes in its order book and sends a reply
//   Road  one home needs many things at once, and they travel in one of three ways
// `new Sim(settings)` gives the right one: settings with `things` make a Road.

export const LINES = 4 // lines on a slip: what to do, which one, note, list
export const REPLY_LINES = 3 // lines on a reply: how it went, note, paper
export const GAP = 0.14 // people on one road keep this distance, as a part of the road

export class Sim {
  constructor(cfg) {
    return cfg.things ? new Road(cfg) : new Shop(cfg)
  }
}

let nextId = 1
const copy = (o) => o && { ...o, items: { ...o.items } }

class Shop {
  constructor(cfg) {
    this.time = 0
    this.every = cfg.every ?? 2 // seconds a home rests before the next slip
    this.travel = cfg.travel ?? 1.3 // seconds for one way
    this.work = cfg.work ?? 0.7 // seconds the shop needs for one slip
    this.write = cfg.write ?? 0 // seconds to write one line of a slip
    this.writeReply = cfg.writeReply ?? 0 // seconds to write one line of a reply
    this.talk = cfg.talk ?? false // spoken messages, no slips
    this.papers = cfg.papers ?? [] // slips the picture shows large: 'ask', 'reply'
    this.max = cfg.max ?? 5 // orders that fit in the book
    this.daily = cfg.daily ?? false // when a home has sent all its slips, a new day starts
    this.trouble = false // the shop cannot work on any slip
    this.start = cfg.book ?? []
    this.day = 0
    this.newDay()
    this.draft = cfg.draft ? { ...cfg.draft } : null // "Try it yourself": the learner writes the slip
    this.homes = Array.from({ length: cfg.homes ?? 1 }, (_, i) => ({
      script: cfg.scripts?.[i] ?? cfg.scripts?.[0] ?? [], at: 0, state: 'rest', slip: null, written: 0, reply: null, again: null, mine: 0, since: 0,
      next: this.draft ? Infinity : 0.4 + (i * this.every) / Math.max(1, cfg.homes ?? 1),
    }))
    this.trips = []
    this.queue = []
    this.busy = null
    this.left = 0
    this.sent = 0
    this.done = 0
    this.refused = 0
    this.lost = 0
    this.recent = []
  }

  newDay() {
    this.day++
    this.book = this.start.map(copy)
    this.last = Math.max(0, ...this.book.map((o) => o.no)) // the newest order number
    this.made = 0 // orders written in the book today
    this.struck = [] // orders that were just cancelled, still visible for a moment
  }

  // A home starts to write its next slip.
  begin(home) {
    let slip = home.again
    if (!slip) {
      if (this.daily && home.at === 0 && this.sent) this.newDay()
      slip = { name: true, ...home.script[home.at] }
      if (slip.no === 'mine') slip.no = home.mine
    }
    Object.assign(home, { slip, reply: null, again: null, state: 'write', written: this.write ? 0 : LINES })
  }

  leave(home) {
    Object.assign(home, { state: 'away', since: this.time })
    this.sent++
    this.trips.push({ id: nextId++, who: this.homes.indexOf(home), slip: home.slip, phase: 'go', t: 0, reply: null, written: 0 })
  }

  // The shop reads one slip. It uses only what is on this slip and in its book.
  serve(slip) {
    if (this.talk) return { code: 0 } // it cannot understand the message
    if (this.trouble) return { code: 500 }
    if (!slip.name) return { code: 401 }
    if (slip.do === 'NEW') {
      if (this.book.length >= this.max) {
        if (this.draft) return { code: 409 }
        this.newDay() // the page is full
      }
      const order = { no: ++this.last, items: { ...slip.items }, touched: this.time }
      this.book.push(order)
      this.made++
      return { code: 201, order: copy(order) }
    }
    const order = this.book.find((o) => o.no === slip.no)
    if (!order) return { code: 404 }
    if (order.stain) return { code: 500 }
    if (slip.do === 'SHOW') return { code: 200, order: copy(order) }
    if (slip.do === 'CANCEL') {
      this.book = this.book.filter((o) => o !== order)
      this.struck.push({ ...order, gone: this.time })
      return { code: 204 }
    }
    if (slip.do === 'AGAIN') order.items = { ...slip.items } // the whole order is written again
    else if (slip.do === 'ADD') for (const k in slip.items) order.items[k] = (order.items[k] ?? 0) + slip.items[k]
    else Object.assign(order.items, slip.items) // only the lines on the slip change
    order.touched = this.time
    return { code: 200, order: copy(order) }
  }

  // The child is home again.
  receive(trip) {
    const home = this.homes[trip.who]
    const { code } = trip.reply
    home.state = 'rest'
    home.next = this.draft ? Infinity : this.time + this.every * (0.9 + Math.random() * 0.2)
    if (trip.slip.lose || !code) {
      this.lost++
      home.reply = { code: 0 }
      if (trip.slip.lose) { home.again = { ...trip.slip, lose: false, second: true }; home.next = this.time + 1.6 }
    } else {
      home.reply = trip.reply
      if (code < 300) this.done++
      else this.refused++
      if (trip.slip.do === 'NEW' && code === 201) home.mine = trip.reply.order.no
      this.recent = [...this.recent, this.time - home.since].slice(-8)
    }
    if (!home.again) {
      home.at = (home.at + 1) % Math.max(1, home.script.length)
      if (this.daily && home.at === 0) home.next += trip.slip.second ? 3.5 : 2 // time to look at the book
    }
  }

  step(dt) {
    this.time += dt
    this.struck = this.struck.filter((o) => this.time - o.gone < 1.6)
    for (const home of this.homes) {
      if (home.state === 'rest' && this.time >= home.next) this.begin(home)
      if (home.state === 'write') {
        if (this.write) home.written = Math.min(LINES, home.written + dt / this.write)
        if (home.written >= LINES) this.leave(home)
      }
    }
    for (const trip of this.trips) {
      if (trip.phase !== 'go' && trip.phase !== 'back') continue
      trip.t = Math.min(1, trip.t + dt / this.travel)
      if (trip.t < 1) continue
      if (trip.phase === 'go') { trip.phase = 'wait'; this.queue.push(trip) }
      else { trip.phase = 'gone'; this.receive(trip) }
    }
    if (this.busy) {
      this.left -= dt
      const trip = this.busy
      if (trip.phase === 'make' && this.left <= 0) {
        trip.reply = this.serve(trip.slip)
        trip.phase = 'reply'
        if (!this.writeReply) trip.written = REPLY_LINES
      }
      if (trip.phase === 'reply') {
        if (this.writeReply) trip.written = Math.min(REPLY_LINES, trip.written + dt / this.writeReply)
        if (trip.written >= REPLY_LINES) { Object.assign(trip, { phase: 'back', t: 0 }); this.busy = null }
      }
    }
    if (!this.busy && this.queue.length) {
      this.busy = this.queue.shift()
      this.busy.phase = 'make'
      this.left = this.work
    }
    this.trips = this.trips.filter((t) => t.phase !== 'gone')
  }

  get waiting() {
    return this.queue.length + (this.busy ? 1 : 0)
  }

  get averageTime() {
    return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : null
  }

  // The orders to draw, with the ones that were just cancelled.
  get rows() {
    return [...this.book, ...this.struck].sort((a, b) => a.no - b.no)
  }

  // The large slips. The reply appears only when the shop writes it, and the learner's own slip follows the controls.
  get slip() {
    const home = this.homes[0]
    if (this.draft && home.state === 'rest' && !home.reply) return { slip: this.wanted, written: LINES }
    return { slip: home.slip, written: home.slip ? home.written : 0 }
  }

  get reply() {
    const home = this.homes[0]
    const trip = this.trips.find((t) => t.who === 0 && t.reply)
    if (trip) return { reply: trip.reply, written: trip.written }
    return { reply: home.reply, written: home.reply ? REPLY_LINES : 0 }
  }

  // "Try it yourself"
  get wanted() {
    const { do: what, no, name } = this.draft
    if (what === 'NEW') return { do: what, name, items: { dal: 1 } }
    if (what !== 'CHANGE') return { do: what, no, name }
    const item = Object.keys(this.book.find((o) => o.no === no)?.items ?? { rice: 0 })[0]
    return { do: what, no, name, items: { [item]: 5 } }
  }

  get away() {
    return this.homes[0].state !== 'rest'
  }

  edit(part) {
    if (this.away) return
    const { trouble = this.trouble, ...slip } = part
    this.trouble = trouble
    Object.assign(this.draft, slip)
    Object.assign(this.homes[0], { reply: null, slip: null })
  }

  send() {
    if (this.away) return
    Object.assign(this.homes[0], { slip: this.wanted, reply: null, state: 'write', written: LINES })
  }

  // Brings the reply at once.
  finish() {
    for (let i = 0; i < 3000 && this.away; i++) this.step(1 / 60)
  }

  // The largest order number the learner can write: every order in the book, and always some that are not there.
  get highest() {
    return Math.max(9, this.last + 1)
  }

  // One word for how things are going. It changes only when the learner does something or when a reply comes.
  get mood() {
    const { reply, slip } = this.homes[0]
    if (this.away) return 'away'
    if (!reply) return 'ready'
    if (reply.code === 201) return this.book.length < this.max ? 'new' : 'last'
    return { 204: 'cancel', 401: 'who', 404: 'missing', 409: 'full', 500: 'trouble' }[reply.code] ?? (slip.do === 'SHOW' ? 'show' : 'change')
  }
}

// ways: 'one' = the next one starts only when the last one is back
//       'line' = many on one road, one behind the other, and nobody can pass
//       'lanes' = everyone has an own lane
class Road {
  constructor(cfg) {
    this.time = 0
    this.count = cfg.things
    this.plan = cfg.way
    this.fall = cfg.fall ?? -1 // this one falls on the way back
    this.gate = cfg.gate ?? false // lanes are closed on the way
    this.alone = cfg.alone ?? false // the same child goes every time
    this.slow = cfg.slow ?? -1 // the shop needs long to find this one
    this.travel = 1.2
    this.work = 0.4
    this.done = 0
    this.lost = 0
    this.recent = []
    this.round()
  }

  round() {
    this.way = this.plan
    this.since = this.time
    this.rest = 0
    this.turned = false // the gate has sent them back
    this.things = Array.from({ length: this.count }, (_, i) => ({ i, phase: 'home', t: 0, left: 0, fell: false }))
    this.starts()
  }

  starts() {
    const apart = { one: 0, line: 0.48, lanes: 0.12 }[this.way]
    this.things.forEach((x) => { x.start = this.time + 0.5 + x.i * apart })
  }

  mayStart(x) {
    if (this.time < x.start) return false
    return this.way !== 'one' || x.i === 0 || this.things[x.i - 1].phase === 'here'
  }

  step(dt) {
    this.time += dt
    let ahead = Infinity // where the one in front is, on the way home
    for (const x of this.things) {
      if (x.phase === 'home' && this.mayStart(x)) Object.assign(x, { phase: 'go', t: 0 })
      else if (x.phase === 'go') {
        x.t += dt / this.travel
        if (this.gate && this.way === 'lanes' && x.t >= 0.5) Object.assign(x, { t: 0.5, phase: 'stopped', left: 1.6 })
        else if (x.t >= 1) Object.assign(x, { phase: 'make', t: 1, left: x.i === this.slow ? 4 : this.work })
      } else if (x.phase === 'stopped') {
        x.left -= dt
        if (x.left <= 0) x.phase = 'turn'
      } else if (x.phase === 'turn') {
        x.t -= dt / this.travel
        if (x.t <= 0) Object.assign(x, { t: 0, phase: 'turned' })
      } else if (x.phase === 'make') {
        x.left -= dt
        if (x.left <= 0) Object.assign(x, { phase: 'back', t: 0 })
      } else if (x.phase === 'back') {
        const to = x.t + dt / this.travel
        x.t = this.way === 'line' ? Math.max(x.t, Math.min(to, ahead - GAP)) : to
        if (x.i === this.fall && !x.fell && x.t >= 0.74) Object.assign(x, { phase: 'fallen', fell: true, left: 3.6 })
        else if (x.t >= 1) { Object.assign(x, { phase: 'here', t: 1 }); this.done++ }
      } else if (x.phase === 'fallen') {
        x.left -= dt
        if (x.left <= 0) x.phase = 'back'
      }
      if (x.phase === 'back' || x.phase === 'fallen') ahead = x.t
    }
    if (this.things.every((x) => x.phase === 'turned')) {
      this.things.forEach((x) => { x.phase = 'home' })
      this.way = 'line' // the old way still works
      this.turned = true
      this.starts()
    }
    if (!this.rest && this.here === this.count) {
      this.rest = 2.5
      this.recent = [...this.recent, this.time - this.since].slice(-4)
    } else if (this.rest) {
      this.rest -= dt
      if (this.rest <= 0) this.round()
    }
  }

  get here() {
    return this.things.filter((x) => x.phase === 'here').length
  }

  get waiting() {
    return this.count - this.here
  }

  get fallen() {
    return this.things.find((x) => x.phase === 'fallen')
  }

  get averageTime() {
    return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : null
  }
}
