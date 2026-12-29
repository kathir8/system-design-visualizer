// A small, real simulation of visitors asking for a page and getting it.
// It knows nothing about drawing: the Stage reads `visitors`, `trips` and the desk.

export const TRAVEL = 0.9 // seconds for one way
export const TALK = 1.8 // seconds the owner needs to tell one person
export const READY = 0.15 // seconds to hand over a page that is already made
export const START_PRICE = 20
export const HEAL = 4 // seconds that the message after a repair or after a new price stays at least

// The parts of a real page. The first one is the list that names the others.
export const PARTS = ['words', 'looks', 'actions', 'picture']

let nextId = 1

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.parts = cfg.parts ?? ['page']
    this.talk = cfg.talk ?? false // the owner answers each person, there is no page yet
    this.work = cfg.work ?? (this.talk ? TALK : READY) // seconds to make the first part
    this.travel = cfg.travel ?? TRAVEL
    this.every = cfg.every ?? 4 // seconds before a visitor asks again
    this.own = cfg.own ?? false // the page is made for one person
    this.wantsOwn = cfg.wantsOwn ?? false // visitors ask about their own order
    this.keepFirst = cfg.keepFirst ?? false // the first part is remembered after one visit
    this.newPhones = cfg.newPhones ?? false // every visit starts with an empty home or screen
    this.tryIt = cfg.tryIt ?? false // the learner can break things, so every kind of visit is counted
    this.marks = cfg.marks ?? false // the page is a list of exam marks, not a price list
    this.heavy = cfg.heavy ?? 1 // how much slower the first part comes back
    this.events = cfg.events ?? []
    this.loop = cfg.loop ?? 0
    this.cycleStart = 0
    this.fired = new Set()
    this.price = START_PRICE
    this.on = true
    this.night = false
    this.missing = new Set() // parts the owner forgot to keep
    this.visitors = []
    this.trips = []
    this.queue = []
    this.busy = null
    this.left = 0
    // Every finished visit adds one to exactly one of these three. They never count files.
    this.done = 0 // the whole page came
    this.partly = 0 // a page came, but one or more of its parts did not
    this.lost = 0 // no page came
    this.priced = null // since when the message about the new price is there
    this.lastPrice = START_PRICE
    this.healing = null // when the learner repaired the last thing, while somebody still shows the damage
    this.wrong = 0 // pages that opened but did not answer the visitor
    this.recent = [] // last opened pages: seconds each one took
    this.firstTimes = [] // the same, only for visits that had to bring the kept part
    this.nextTimes = [] // and only for visits that did not
    this.setVisitors(cfg.visitors)
    this.runEvents() // so the very first picture is already right
  }

  setVisitors(n) {
    while (this.visitors.length < n) {
      const i = this.visitors.length
      this.visitors.push({ page: null, busy: false, round: 0, pending: 0, since: 0, kept: false, short: false, partly: false, next: this.time + 0.2 + (i * this.every) / Math.max(n, 1) })
    }
    if (this.visitors.length > n) {
      this.visitors.length = n
      this.drop((r) => r.who >= n)
    }
  }

  drop(test) {
    this.trips = this.trips.filter((r) => !test(r))
    this.queue = this.queue.filter((r) => !test(r))
    if (this.busy && test(this.busy)) this.busy = null
  }

  // A visitor opens the page, or refreshes it.
  visit(who) {
    const v = this.visitors[who]
    if (v.busy) return
    if (this.newPhones) Object.assign(v, { page: null, kept: false })
    Object.assign(v, { busy: true, short: false, first: !v.kept, since: this.time, round: v.round + 1 })
    this.ask(who, this.keepFirst && v.kept ? this.parts.slice(1) : this.parts.slice(0, 1))
  }

  ask(who, parts) {
    const v = this.visitors[who]
    v.pending = parts.length
    // Helpers for one page leave one after another, so each can be seen.
    parts.forEach((part, k) => this.trips.push({ id: nextId++, who, round: v.round, part, phase: 'go', t: -0.6 * k }))
  }

  // Somebody new moves in, so this home has nothing yet.
  newHome(who) {
    this.drop((r) => r.who === who)
    Object.assign(this.visitors[who], { page: null, busy: false, kept: false, short: false, partly: false, pending: 0, next: this.time + 0.8 })
  }

  turnOff() {
    this.on = false
    for (const r of [this.busy, ...this.queue]) if (r) this.refuse(r)
    this.busy = null
    this.queue = []
  }

  turnOn() {
    this.on = true
  }

  // The desk is closed, so the helper turns back with nothing.
  refuse(r) {
    Object.assign(r, { phase: 'back', t: 0, found: false, refused: true })
    this.visitors[r.who].short = true
  }

  // Home again with no answer. Without the first part there is no page at all.
  fail(r) {
    const v = this.visitors[r.who]
    if (r.part === this.parts[0]) v.page = { error: 'noAnswer', parts: new Set() }
    this.arrived(v)
  }

  deliver(r) {
    if (r.refused) return this.fail(r)
    const v = this.visitors[r.who]
    if (r.part === this.parts[0]) {
      if (!r.found) {
        v.page = { error: 'notFound', parts: new Set() }
        return this.arrived(v)
      }
      v.page = { parts: new Set([r.part]), price: r.price, own: this.own }
      v.kept = true
      v.partly = false
      if (this.parts.length > 1) return this.ask(r.who, this.parts.slice(1))
    } else if (r.found) {
      v.page.parts.add(r.part)
      v.page.price = this.keepFirst ? r.price : v.page.price
    }
    this.arrived(v)
  }

  // One asked part is settled. When all are, the visit is over, and it is counted once.
  arrived(v) {
    if (--v.pending > 0) return
    v.busy = false
    v.next = this.time + this.every * (0.9 + Math.random() * 0.2)
    if (v.page.error) return this.lost++
    v.partly = v.short
    if (v.partly) return this.partly++
    this.done++
    if (this.wantsOwn && !v.page.own) this.wrong++
    const took = this.time - v.since
    this.recent = [...this.recent, took].slice(-8)
    if (v.first) this.firstTimes.push(took)
    else this.nextTimes.push(took)
  }

  // A tap on the button inside the page. The page answers by itself, so nobody goes to the desk or the server.
  buy(who) {
    const { page } = this.visitors[who]
    if (page?.parts.has('actions')) page.bought = true
  }

  runEvents() {
    const t = this.time - this.cycleStart
    this.events.forEach((e, k) => {
      if (t < e.at || this.fired.has(k)) return
      this.fired.add(k)
      if (e.off) this.turnOff()
      if (e.on) this.turnOn()
      if (e.price !== undefined) this.price = e.price
      if (e.night !== undefined) this.night = e.night
      if (e.newHome !== undefined) this.newHome(e.newHome)
    })
    if (this.loop && t >= this.loop) {
      this.cycleStart = this.time
      this.fired.clear()
    }
  }

  step(dt) {
    this.time += dt
    this.runEvents()
    this.visitors.forEach((v, i) => { if (!v.busy && this.time >= v.next) this.visit(i) })

    for (const r of [...this.trips]) {
      if (r.phase === 'wait' || r.phase === 'make') continue
      r.t += dt / (this.travel * (r.phase === 'back' && r.part === this.parts[0] ? this.heavy : 1))
      if (r.t < 1) continue
      if (r.phase === 'go') {
        if (!this.on) this.refuse(r)
        else {
          r.phase = 'wait'
          this.queue.push(r)
        }
      } else {
        const back = r.phase === 'back'
        r.phase = 'gone'
        if (back) this.deliver(r)
      }
    }

    if (this.busy) {
      this.left -= dt
      if (this.left <= 0) {
        Object.assign(this.busy, { phase: 'back', t: 0, price: this.price, found: !this.missing.has(this.busy.part) })
        if (!this.busy.found) this.visitors[this.busy.who].short = true
        this.busy = null
      }
    }
    if (!this.busy && this.queue.length) {
      this.busy = this.queue.shift()
      this.busy.phase = 'make'
      this.left = this.busy.part === this.parts[0] ? this.work : READY
    }
    this.trips = this.trips.filter((r) => r.phase !== 'gone')

    // After a repair the message stays until everybody has seen the good page again, and long enough to read it.
    // The message about a new price stays in the same way. While something is broken, another message is there, so its time starts again.
    const broken = !this.on || this.missing.size > 0
    if (this.price !== this.lastPrice) [this.lastPrice, this.priced] = [this.price, this.time]
    else if (this.priced !== null && broken) this.priced = this.time
    else if (this.priced !== null && this.time - this.priced > HEAL && !this.hasOld) this.priced = null
    const hurt = this.visitors.some((v) => this.isHurt(v))
    if (broken) this.healing = null
    else if (hurt) this.healing ??= this.time
    else if (this.healing !== null && this.time - this.healing > HEAL && this.priced === null) this.healing = null
  }

  // This visitor has no page, only a part of it, or is just bringing home less than was asked for.
  isHurt(v) {
    return v.partly || !!v.page?.error || (v.busy && v.short)
  }

  isOld(v) {
    return !!v.page && !v.page.error && !v.page.own && v.page.price !== this.price
  }

  // Somebody has the old price, or is just getting it.
  get hasOld() {
    return this.visitors.some((v) => this.isOld(v)) || this.trips.some((r) => r.phase === 'back' && r.price !== undefined && r.part === this.parts[0] && r.price !== this.price)
  }

  get homes() {
    return this.visitors.length
  }

  get waiting() {
    return this.queue.length + (this.busy ? 1 : 0)
  }

  get averageTime() {
    if (!this.recent.length) return null
    return this.recent.reduce((a, b) => a + b, 0) / this.recent.length
  }

  // One word for how things are going, used for the live message in "Try it yourself".
  get mood() {
    if (!this.on) return 'off'
    for (const part of PARTS) if (this.missing.has(part)) return `no-${part}`
    if (this.healing !== null || this.visitors.some((v) => this.isHurt(v))) return 'repaired'
    if (this.priced !== null || this.price !== this.lastPrice) return 'old'
    return 'good'
  }
}
