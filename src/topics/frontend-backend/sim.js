// A shoe shop with a front and a back. No drawing code here.
// Each seat in the front is one customer with a salesperson. In a computer it is one phone with its own frontend.
// Small wishes (a colour) are done at the seat. Big wishes (a box) travel to the back and return.
//
// `solo`     one person does the front and the back
// `helpers`  a helper for each kind of customer stands between the seats and the back
// `habits`   what the customer of each seat does: good, forgets (the size), cheats (writes "Paid" alone)

export const COLOURS = ['Red', 'Blue', 'Green', 'Black']
export const MODELS = ['Sandals', 'Boots', 'Runners', 'Slippers']
const PRICES = [500, 600, 550, 650]
const SIZES = [8, 6, 9, 7, 10]

export const TIMES = {
  empty: 0.5, sit: 0.5, ask: 0.8, long: 1.3, show: 1.2, fix: 1.6, told: 1, got: 1.5, no: 1.7, leave: 0.5,
  travel: 0.9, work: 0.9, helper: 0.55, hop: 0.45,
  hear: 0.9, away: 3, give: 1.2, patience: 7,
}

let nextId = 1

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.time = 0
    this.solo = cfg.solo ? { seat: null, stage: 'free', left: 0 } : null
    this.small = cfg.small ?? false // customers only ask for colours
    this.habits = cfg.habits ?? []
    this.kinds = cfg.kinds // where each front is
    this.frontCheck = cfg.frontCheck ?? true
    this.backCheck = cfg.backCheck ?? true
    this.room = cfg.room ?? 'two' // 'one' room for both sides, 'two' rooms, or a 'rented' back
    this.others = cfg.others ?? false // other shops use the same back
    this.nextOther = 0.5
    this.book = cfg.book ?? false // the back shows its own list of who has paid
    this.priced = (cfg.events ?? []).some((e) => e.price)
    this.forms = (cfg.events ?? []).some((e) => e.backForm)
    this.printing = cfg.printing ?? false // every third customer wants a name on the shoe
    this.models = cfg.models ?? false // people ask for the newest shoe
    this.back = { on: true, queue: [], workers: Array.from({ length: cfg.workers ?? 1 }, () => ({ busy: null, left: 0 })), form: 1, model: 0, price: 0 }
    this.front = { on: true, look: 0, form: 1, model: 0 }
    this.helpers = (cfg.helpers ?? []).map((kind) => ({ kind, queue: [], busy: null, left: 0, price: 0 }))
    this.trips = []
    this.events = cfg.events ?? []
    this.loop = cfg.loop ?? 0
    this.cycle = 0
    this.fired = new Set()
    this.customers = 0
    this.clear()
    this.seats = Array.from({ length: cfg.seats ?? 3 }, (_, i) => this.free(i, this.start(i)))
  }

  clear() {
    this.done = 0 // customers with the right box
    this.lost = 0 // customers who go with nothing
    this.refused = 0 // slips the back said no to, and was right
    this.wrong = 0 // things that went out and should not
    this.asked = 0 // slips that went to the back
    this.caught = 0 // mistakes the front saw before a slip went out
    this.looks = 0 // colours shown at the front
    this.looksWhileWaiting = 0
    this.recent = []
    this.saidNo = null
  }

  free(i, left = TIMES.empty) {
    return { i, phase: 'empty', left, who: 0, colour: 0, size: 8, wish: null, answer: null, since: 0, tick: 0, turns: 0, box: null }
  }

  // People come one after the other, so there is almost always a basket on its way.
  start(i) { return this.solo ? i * 0.3 : i * (this.cfg.seats > 3 ? 1.4 : 1.6) }

  set(s, phase, left = TIMES[phase]) { s.phase = phase; s.left = left }

  // ---- The seats ----

  sit(s) {
    const n = this.customers++
    const habit = this.habits[s.i] ?? 'good'
    Object.assign(s, {
      who: n, colour: n % 4, size: SIZES[n % 5], turns: 0, answer: null, box: null, since: this.time,
      wish: this.small ? { do: 'colour' } : { do: 'box', habit, print: this.printing && n % 3 === 1, model: this.front.model },
    })
    this.set(s, 'sit')
  }

  moveSeat(s, dt) {
    if (!this.front.on) return
    s.left -= dt
    // While the box is on its way, the front still shows other colours.
    if (s.phase === 'wait' && !this.solo) {
      s.tick -= dt
      if (s.tick <= 0) { s.tick = 1; s.colour = (s.colour + 1) % 4; this.looks++; this.looksWhileWaiting++ }
    }
    if (s.phase === 'wait' || s.left > 0) {
      if (this.solo && s.phase === 'wait' && this.solo.seat !== s.i && this.time - s.since > TIMES.patience) {
        this.lost++
        this.answer(s, 'gone')
      }
      return
    }
    switch (s.phase) {
      case 'empty': return this.sit(s)
      case 'sit':
        if (this.solo) { s.since = this.time; return this.set(s, 'wait', 0) }
        s.since = this.time
        s.next = (s.colour + 1) % 4
        return this.set(s, 'ask', s.wish.habit === 'cheats' || s.wish.print ? TIMES.long : TIMES.ask)
      case 'ask': {
        if (this.small) {
          s.colour = s.next
          this.looks++
          this.recent = [...this.recent, this.time - s.since].slice(-8)
          return this.set(s, 'show')
        }
        const forgot = s.wish.habit === 'forgets'
        if (forgot && this.frontCheck) { this.caught++; return this.set(s, 'fix') }
        return this.send(s, { size: forgot ? null : s.size })
      }
      case 'show':
        if (++s.turns >= 3) return this.set(s, 'leave')
        s.since = this.time
        s.next = (s.colour + 1) % 4
        return this.set(s, 'ask')
      case 'fix': return this.send(s, { size: s.size })
      case 'told': return this.send(s, { size: s.size }) // the back sent the slip home, now the size is on it
      case 'got': case 'no': return this.set(s, 'leave')
      case 'leave': return void Object.assign(s, this.free(s.i))
    }
  }

  // The slip goes into the basket.
  send(s, { size }) {
    const { habit, print, model } = s.wish
    this.asked++
    s.tick = 1
    this.set(s, 'wait', 0)
    const helper = this.helpers.length ? (s.i < this.seats.length / 2 ? 0 : 1) : null
    this.trips.push({ id: nextId++, seat: s.i, who: s.who, colour: s.colour, size, own: habit === 'cheats', print, model, form: this.front.form, helper, phase: helper === null ? 'go' : 'toHelper', t: 0, answer: null })
  }

  answer(s, what, extra = {}) {
    s.answer = { what, ...extra }
    if (what === 'box') {
      this.done++
      s.box = true
      this.recent = [...this.recent, this.time - s.since].slice(-8)
    }
    this.set(s, what === 'size' ? 'told' : what === 'box' ? 'got' : 'no')
  }

  // The basket is back at the seat.
  arrive(r) {
    const s = this.seats[r.seat]
    const { what } = r.answer
    if (what === 'box' || what === 'wrongSize' || what === 'free') s.colour = r.colour // the colour that was ordered, not the last one looked at
    if (r.answer.old) this.wrong++ // packed with a price that was already old
    if (what === 'wrongSize' || what === 'free') this.wrong++
    if (what === 'none' || what === 'form' || what === 'print') this.lost++
    if (what === 'unpaid') this.refused++
    this.answer(s, what, { price: r.answer.price, old: Boolean(r.answer.old) })
  }

  // ---- One person for everything ----

  moveSolo(dt) {
    const p = this.solo
    if (p.stage === 'free') {
      // The one who waits longest is next.
      const next = this.seats.filter((s) => s.phase === 'wait').sort((a, b) => a.since - b.since)[0]
      if (next) Object.assign(p, { seat: next.i, stage: 'hear', left: TIMES.hear })
      return
    }
    p.left -= dt
    if (p.left > 0) return
    if (p.stage === 'hear') { this.asked++; return void Object.assign(p, { stage: 'away', left: TIMES.away }) }
    if (p.stage === 'away') { this.answer(this.seats[p.seat], 'box'); return void Object.assign(p, { stage: 'give', left: TIMES.give }) }
    Object.assign(p, { stage: 'free', seat: null })
  }

  // ---- The way to the back, and the back ----

  // What the back says to a slip.
  judge(r) {
    if (r.seat < 0) return { what: 'box' }
    if (r.form !== this.back.form) return { what: 'form' }
    if (r.print) return { what: 'print' }
    if (r.own && this.backCheck) this.saidNo = { seat: r.seat, until: this.time + 1.2 } // time to read it in the book
    if (r.own) return { what: this.backCheck ? 'unpaid' : 'free' }
    if (r.size === null) return { what: this.backCheck ? 'size' : 'wrongSize' }
    return { what: 'box' }
  }

  turn(r, answer) { Object.assign(r, { answer, t: 0, phase: r.helper === null ? 'back' : 'down' }) }

  moveTrips(dt) {
    const T = TIMES
    for (const r of this.trips) {
      if (['wait', 'work', 'atHelper', 'withHelper'].includes(r.phase)) continue
      r.t = Math.min(1, r.t + dt / (r.phase === 'up' || r.phase === 'down' ? T.hop : T.travel))
      if (r.t < 1) continue
      if (r.phase === 'go' || r.phase === 'up') {
        if (!this.back.on) this.turn(r, { what: 'none' })
        else { r.phase = 'wait'; this.back.queue.push(r) }
      } else if (r.phase === 'toHelper' || r.phase === 'down') {
        r.phase = 'atHelper'
        this.helpers[r.helper].queue.push(r)
      } else {
        r.phase = 'gone'
        if (r.seat >= 0) this.arrive(r)
      }
    }
    for (const h of this.helpers) {
      if (h.busy) {
        h.left -= dt
        if (h.left <= 0) {
          const r = h.busy
          h.busy = null
          // On the way back the helper packs the box and adds up the price with their own rule.
          if (r.answer) Object.assign(r, { phase: 'back', t: 0, answer: { ...r.answer, price: h.price, old: h.price !== this.back.price } })
          else Object.assign(r, { phase: 'up', t: 0 })
        }
      }
      if (!h.busy && h.queue.length) { h.busy = h.queue.shift(); h.busy.phase = 'withHelper'; h.left = T.helper }
    }
    for (const w of this.back.workers) {
      if (w.busy) {
        w.left -= dt
        if (w.left <= 0) { const r = w.busy; w.busy = null; this.turn(r, this.judge(r)) }
      }
      if (!w.busy && this.back.queue.length) { w.busy = this.back.queue.shift(); w.busy.phase = 'work'; w.left = T.work }
    }
    this.trips = this.trips.filter((r) => r.phase !== 'gone')
  }

  // ---- Things that happen ----

  stopBack() {
    this.back.on = false
    for (const w of this.back.workers) if (w.busy) { this.turn(w.busy, { what: 'none' }); w.busy = null }
    for (const r of this.back.queue) this.turn(r, { what: 'none' })
    this.back.queue = []
  }

  // Everything closes. Whoever has not got a box goes home with nothing.
  close() {
    this.front.on = this.back.on = false
    this.trips = []
    this.back.queue = []
    this.back.workers.forEach((w) => { w.busy = null })
    for (const s of this.seats) {
      if (['ask', 'fix', 'wait', 'told'].includes(s.phase)) this.lost++
      Object.assign(s, this.free(s.i), { closed: true })
    }
  }

  open() {
    this.front.on = this.back.on = true
    this.seats.forEach((s, i) => Object.assign(s, this.free(i, this.start(i)), { closed: false }))
  }

  happen(e) {
    if (e.stop) this.stopBack()
    if (e.start) this.back.on = true
    if (e.close) this.close()
    if (e.open) this.open()
    if (e.look) this.front.look++
    if (e.model) { this.front.model = (this.front.model + 1) % 4; this.back.model = this.front.model }
    if (e.backForm) this.back.form++
    if (e.frontForm) this.front.form++
    if (e.price) { this.priceAt = ((this.priceAt ?? 0) + 1) % 4; this.back.price = this.helpers[0].price = this.priceAt }
    if (e.tell) this.helpers[1].price = this.back.price
  }

  step(dt) {
    this.time += dt
    const at = this.time - this.cycle
    this.events.forEach((e, k) => { if (at >= e.at && !this.fired.has(k)) { this.fired.add(k); this.happen(e) } })
    if (this.loop && at >= this.loop) { this.cycle = this.time; this.fired.clear() }
    // While everything is closed, people still come, see the sign and go.
    if (!this.front.on) {
      this.nextTurnedAway = (this.nextTurnedAway ?? this.time + 1)
      if (this.time >= this.nextTurnedAway) { this.lost++; this.nextTurnedAway = this.time + 1.5 }
      return
    }
    this.nextTurnedAway = null
    if (this.solo) this.moveSolo(dt)
    for (const s of this.seats) this.moveSeat(s, dt)
    if (this.others && this.time >= this.nextOther) {
      this.nextOther = this.time + 1.7
      this.trips.push({ id: nextId++, seat: -1, helper: null, phase: 'go', t: 0, answer: null })
    }
    this.moveTrips(dt)
  }

  price(k) { return PRICES[k] }
  get waiting() { return this.seats.filter((s) => s.phase === 'wait').length }
  get averageTime() { return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : null }

  // ---- "Try it yourself" ----

  // After a change everybody starts again, so no old face or number is left in the picture.
  again() {
    this.trips = []
    this.back.queue = []
    this.back.workers.forEach((w) => { w.busy = null })
    this.clear()
    this.seats = this.seats.map((_, i) => this.free(i, this.start(i)))
  }

  setSolo(on) { this.solo = on ? { seat: null, stage: 'free', left: 0 } : null; this.back.on = true; this.again() }
  setFrontCheck(on) { this.frontCheck = on; this.again() }
  setBackCheck(on) { this.backCheck = on; this.again() }
  setBack(on) { this.back.on = on; this.again() }

  // It depends only on what the learner has set, so it stays until the next change.
  get mood() {
    if (this.solo) return 'alone'
    if (!this.back.on) return 'stopped'
    if (!this.backCheck) return this.frontCheck ? 'cheated' : 'nobody'
    return this.frontCheck ? 'good' : 'trips'
  }
}
