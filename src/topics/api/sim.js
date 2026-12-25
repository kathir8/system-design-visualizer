// Three small, real simulations. They know nothing about drawing.
//   Room    everyone walks into the back room of the shop and looks for a parcel
//   Window  people ask at one window, and only the shop works inside
//   Many    one home needs answers from three shops, alone or through a planner
// `new Sim(settings)` gives the right one.

export const SLOTS = 6 // places on the shelf
export const CROWD = 6 // the longest line that one home alone may make
const PLACES = ['Salem', 'Madurai', 'Erode', 'Trichy', 'Karur']

export class Sim {
  constructor(cfg) {
    if (cfg.room) return new Room(cfg)
    if (cfg.many) return new Many(cfg)
    return new Window(cfg)
  }
}

let nextId = 1
const around = (n) => n * (0.9 + Math.random() * 0.2)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

class Room {
  constructor(cfg) {
    this.kind = 'room'
    this.time = 0
    this.every = cfg.every ?? 1.2
    this.travel = cfg.travel ?? 1.5
    this.search = 1.2 // seconds a person looks around
    this.shelf = Array.from({ length: SLOTS }, (_, i) => i + 1) // the parcel in each place; at first all are right
    this.missing = [] // parcels that were taken; the next ones come soon
    this.callers = Array.from({ length: cfg.homes ?? 3 }, (_, i) => ({ state: 'rest', next: 0.2 + i * 1.1, reply: null, want: null }))
    this.trips = []
    this.asked = this.done = this.lost = this.refused = 0
    this.averageTime = null
  }

  get mixed() {
    return this.shelf.filter((box, i) => box !== i + 1).length
  }

  // Two boxes change places. People first move a box that still stands right.
  moveThings() {
    const all = this.shelf.map((_, i) => i)
    const right = all.filter((i) => this.shelf[i] === i + 1)
    const a = right.length ? pick(right) : pick(all)
    // Nobody puts a box back where it belongs.
    const others = all.filter((i) => i !== a)
    const wrong = others.filter((i) => this.shelf[a] !== i + 1 && this.shelf[i] !== a + 1)
    const b = pick(wrong.length ? wrong : others)
    ;[this.shelf[a], this.shelf[b]] = [this.shelf[b], this.shelf[a]]
  }

  step(dt) {
    this.time += dt
    this.missing = this.missing.filter((m) => {
      if (this.time < m.at) return true
      this.shelf[this.shelf.indexOf(null)] = m.box // the next one goes to any free place
      this.moveThings()
      return false
    })
    this.callers.forEach((c, who) => {
      if (c.state !== 'rest' || this.time < c.next) return
      const taken = this.trips.map((t) => t.want)
      const want = pick(Array.from({ length: SLOTS }, (_, i) => i + 1).filter((n) => !taken.includes(n) && this.shelf.includes(n)))
      Object.assign(c, { state: 'away', reply: null, want })
      this.asked++
      this.trips.push({ id: nextId++, who, want, phase: 'go', t: 0, found: false })
    })
    for (const t of this.trips) {
      t.t += dt / (t.phase === 'search' ? this.search : this.travel)
      if (t.t < 1) continue
      if (t.phase === 'go') {
        Object.assign(t, { phase: 'search', t: 0 })
        if (this.asked > 2) this.moveThings() // they push other boxes away to look
      } else if (t.phase === 'search') {
        // They look in the place where the parcel should be.
        t.found = this.shelf[t.want - 1] === t.want
        if (t.found) { this.shelf[t.want - 1] = null; this.missing.push({ box: t.want, at: this.time + 1 }) }
        else this.moveThings()
        this.moveThings()
        Object.assign(t, { phase: 'back', t: 0 })
      } else {
        t.phase = 'gone'
        Object.assign(this.callers[t.who], { state: 'rest', next: this.time + around(this.every), reply: { ok: t.found, no: t.want } })
        if (t.found) this.done++
        else this.lost++
      }
    }
    this.trips = this.trips.filter((t) => t.phase !== 'gone')
  }
}

class Window {
  constructor(cfg) {
    this.kind = 'window'
    this.time = 0
    this.every = cfg.every ?? 2 // seconds a home rests before it asks again
    this.travel = cfg.travel ?? 1.4 // seconds for one way
    this.work = cfg.work ?? 0.9 // seconds the window needs for one person
    this.big = cfg.big ?? false // the picture shows a large board
    this.start = cfg.start ?? {} // only for "Try it yourself"
    this.trying = Boolean(cfg.start)
    this.inside = cfg.inside ?? 'worker' // or 'machine': who does the work
    this.swap = cfg.swap // seconds until the inside changes
    this.plan = cfg.plan // [{ pin, old, for }]: how the board changes
    this.team = cfg.team ?? false // everyone hears about a new board at once
    this.blank = cfg.blank ?? false // nobody wrote anything on the board
    this.needCard = cfg.needCard ?? false
    this.board = { pin: this.plan?.[0].pin ?? false, old: this.plan?.[0].old ?? false }
    this.boardAt = 0 // when the board changed last
    this.stage = 0
    // Parcels 1 to 6 left with the van before, so a parcel that somebody looks for is never still on the shelf.
    this.number = SLOTS * 2 // the number of the newest parcel
    this.shelf = Array.from({ length: SLOTS }, (_, i) => SLOTS + i + 1)
    this.bills = {}
    const list = cfg.callers ?? Array.from({ length: cfg.homes ?? 3 }, () => ({}))
    this.callers = list.map((c, i) => ({
      name: c.name ?? 'home', script: c.script ?? cfg.scripts?.[i] ?? cfg.scripts?.[0] ?? [{ do: 'SEND', address: true }],
      card: c.card ?? null, crowd: c.crowd ?? false, learns: c.learns ?? false, knowsNew: false,
      at: 0, state: 'rest', reply: null, got: 0, turned: 0, times: [], next: 0.2 + (i * this.every) / list.length,
    }))
    this.callers.forEach((c) => { if (c.card) this.bills[c.card] = 0 })
    this.trips = []
    this.queue = []
    this.busy = null
    this.left = 0
    this.asked = this.done = this.refused = this.lost = 0
    this.recent = []
  }

  // The lines on the board now. `needs` is what a person must give.
  get lines() {
    const { pin, old } = this.board
    const send = !pin ? [{ do: 'SEND', way: 'only', needs: ['address'] }]
      : [...(old ? [{ do: 'SEND', way: 'old', needs: ['address'] }] : []), { do: 'SEND', way: old ? 'new' : 'only', needs: ['address', 'pin'] }]
    return [...send, { do: 'WHERE', way: 'only', needs: ['no'] }, { do: 'PRICE', way: 'only', needs: ['kg'] }]
  }

  // What the window says. It looks only at the board and at what the person gives.
  answer(ask) {
    if (this.needCard && !ask.card) return { ok: false, why: 'card' }
    const lines = this.lines.filter((l) => l.do === ask.do)
    if (!lines.length) return { ok: false, why: 'board' } // not on the board
    const has = (line) => line.needs.every((n) => ask[n])
    // A person who gives the PIN code means the new line, if there is one.
    const line = [...lines].reverse().find(has)
    if (!line) return { ok: false, why: lines.at(-1).needs.find((n) => !ask[n]), way: lines.at(-1).way }
    return { ok: true, way: line.way }
  }

  // The work inside. It changes the shelf only after the window said yes.
  serve(ask) {
    const said = this.answer(ask)
    if (!said.ok) return said
    if (this.needCard) this.bills[ask.card]++
    if (ask.do === 'SEND') {
      this.shelf = [...this.shelf.slice(1), ++this.number] // the van takes the oldest one
      return { ...said, no: this.number }
    }
    if (ask.do === 'WHERE') return { ...said, place: PLACES[(ask.no - 1) % PLACES.length] }
    return { ...said, price: 30 + 15 * ask.kg }
  }

  leave(c) {
    const ask = { ...c.script[c.at], card: c.card }
    if (c.knowsNew) ask.pin = true
    c.at = (c.at + 1) % c.script.length
    if (!c.crowd) Object.assign(c, { state: 'away', reply: null })
    this.asked++
    this.trips.push({ id: nextId++, who: this.callers.indexOf(c), ask, phase: 'go', t: 0, began: this.time, reply: null })
  }

  receive(t) {
    const c = this.callers[t.who]
    const seconds = this.time - t.began
    Object.assign(c, { state: 'rest', reply: { ...t.reply, do: t.ask.do }, next: c.crowd ? c.next : this.time + around(this.every) })
    c.times = [...c.times, seconds].slice(-3)
    if (t.reply.ok) { this.done++; c.got++ } else { this.refused++; c.turned++ }
    this.recent = [...this.recent, seconds].slice(-8)
  }

  changeBoard(now) {
    this.board = { pin: now.pin ?? false, old: now.old ?? false }
    this.boardAt = this.time
    this.callers.forEach((c) => { if (this.team || c.learns) c.knowsNew = this.board.pin })
    // Whoever hears about the new board also tells the person who is already on the way.
    this.trips.forEach((t) => { if (!t.reply && (this.team || this.callers[t.who].learns)) t.ask.pin = this.board.pin })
  }

  step(dt) {
    this.time += dt
    if (this.swap) this.inside = Math.floor(this.time / this.swap) % 2 ? 'machine' : 'worker'
    // The board is changed only between two people, so nobody hears two different things.
    if (this.plan && !this.busy && this.time - this.boardAt >= this.plan[this.stage].for) {
      this.stage = (this.stage + 1) % this.plan.length
      this.changeBoard(this.plan[this.stage])
    }
    for (const c of this.callers) {
      if (this.time < c.next) continue
      if (c.crowd) {
        // This one does not wait for the answer before it sends the next child.
        if (this.trips.filter((t) => t.who === this.callers.indexOf(c) && t.phase !== 'back').length < CROWD) this.leave(c)
        c.next = this.time + 0.45
      } else if (c.state === 'rest') this.leave(c)
    }
    for (const t of this.trips) {
      if (t.phase !== 'go' && t.phase !== 'back') continue
      t.t += dt / this.travel
      if (t.t < 1) continue
      if (t.phase === 'go') { t.phase = 'wait'; this.queue.push(t) } else { t.phase = 'gone'; this.receive(t) }
    }
    if (this.busy) {
      this.left -= dt
      if (this.left <= 0) {
        Object.assign(this.busy, { phase: 'back', t: 0 })
        this.busy = null
      }
    }
    if (!this.busy && this.queue.length) {
      this.busy = this.queue.shift()
      const { ok } = this.answer(this.busy.ask)
      this.busy.reply = this.serve(this.busy.ask)
      this.length = this.work * (ok ? 1 : 0.6)
      this.left = this.length
      this.busy.phase = 'window'
    }
    this.trips = this.trips.filter((t) => t.phase !== 'gone')
  }

  // How far the work on this person is, from 0 to 1.
  get progress() {
    return this.busy ? 1 - Math.max(0, this.left) / this.length : 0
  }

  get averageTime() {
    if (!this.recent.length) return null
    return this.recent.reduce((a, b) => a + b, 0) / this.recent.length
  }

  // "Try it yourself". Everybody starts again after a change of the board, so no old answer is left in the picture.
  again(list) {
    list.forEach((c, i) => Object.assign(c, { state: 'rest', reply: null, next: this.time + 0.2 + i * 0.5 }))
    const gone = (t) => list.includes(this.callers[t.who])
    this.trips = this.trips.filter((t) => !gone(t))
    this.queue = this.queue.filter((t) => !gone(t))
    if (this.busy && gone(this.busy)) this.busy = null
    this.recent = []
  }

  setInside(who) { this.inside = who }

  setPin(pin) {
    this.board = { pin, old: false }
    this.again(this.callers)
  }

  setOld(old) {
    if (!this.board.pin) return
    this.board = { pin: true, old }
    this.again(this.callers)
  }

  // How many homes know the new way to ask.
  get know() {
    return this.callers.filter((c) => c.knowsNew).length
  }

  setKnow(n) {
    const changed = this.callers.filter((c, i) => c.knowsNew !== i < n)
    changed.forEach((c) => { c.knowsNew = !c.knowsNew })
    this.again(changed)
  }

  // One word for how things are going. It depends only on what the learner has set, so it stays long enough to read.
  get mood() {
    const { pin, old } = this.board
    const all = this.callers.length
    if (pin && !old) return this.know === 0 ? 'broken' : this.know < all ? 'some' : 'moved'
    if (pin) return this.know === 0 ? 'kept' : this.know < all ? 'both' : 'unused'
    if (this.know) return 'early'
    return this.inside === 'machine' ? 'machine' : 'good'
  }
}

class Many {
  constructor(cfg) {
    this.kind = 'many'
    this.time = 0
    this.planner = cfg.planner ?? false // one trip: the planner asks the three shops
    this.slow = cfg.slow // the shop that is slow today
    this.travel = cfg.travel ?? 1.6
    this.near = 0.8 // seconds from the planner to a shop
    this.work = cfg.work ?? 1.1
    this.rounds = 0
    this.trips = 0
    this.lost = this.refused = 0
    this.recent = []
    this.begin()
  }

  begin() {
    this.began = this.time
    this.ends = null
    this.main = this.planner ? { phase: 'go', t: 0 } : null
    this.trips = this.planner ? 1 : 0
    // Without a planner, three people leave the home one after the other.
    this.asks = [0, 1, 2].map((i) => ({ i, phase: 'home', t: 0, at: this.time + 0.3 + i * 0.5, seconds: (this.slow === i ? 7 : this.work + i * 0.3) }))
  }

  get done() { return this.rounds }
  get here() { return this.asks.filter((a) => a.phase === 'here').length }
  get ready() { return this.asks.filter((a) => a.phase === 'here' || a.phase === 'bag').length }
  get averageTime() { return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : null }

  step(dt) {
    this.time += dt
    const m = this.main
    if (m && (m.phase === 'go' || m.phase === 'back')) {
      m.t += dt / this.travel
      if (m.t >= 1) {
        if (m.phase === 'go') {
          m.phase = 'wait'
          this.asks.forEach((a) => { a.at = this.time }) // the planner asks all three together
        } else {
          m.phase = 'home'
          this.asks.forEach((a) => { a.phase = 'here' })
        }
      }
    }
    const way = this.planner ? this.near : this.travel
    for (const a of this.asks) {
      if (a.phase === 'home' && (!m || m.phase === 'wait') && this.time >= a.at) {
        Object.assign(a, { phase: 'go', t: 0 })
        if (!m) this.trips++
      } else if (a.phase === 'go' || a.phase === 'back' || a.phase === 'work') {
        a.t += dt / (a.phase === 'work' ? a.seconds : way)
        if (a.t < 1) continue
        a.t = 0
        a.phase = { go: 'work', work: 'back', back: this.planner ? 'bag' : 'here' }[a.phase]
      }
    }
    if (m?.phase === 'wait' && this.asks.every((a) => a.phase === 'bag')) Object.assign(m, { phase: 'back', t: 0 })
    if (this.here === 3 && this.ends === null) {
      this.recent = [...this.recent, this.time - this.began].slice(-5)
      this.rounds++
      this.ends = this.time + 3 // time to look at the result
    }
    if (this.ends !== null && this.time >= this.ends) this.begin()
  }
}
