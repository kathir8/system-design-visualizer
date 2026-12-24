// A small, real simulation of clients that ask and servers that answer.
// It knows nothing about drawing: the Stage reads `clients`, `trips` and `nodes`.

export const TRAVEL = 0.9 // seconds for one way
export const WORK = 0.5 // seconds a server needs for one answer
export const ALONE = 6 // seconds a client needs to do the same work by itself
const CHECK = 0.3 // seconds to see that an order is not honest

let nextId = 1

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.every = cfg.every ?? 3 // seconds before a client asks again
    this.travel = cfg.travel ?? TRAVEL
    this.places = cfg.places ?? ['kitchen'] // who answers; with two places, the first one asks the second one
    this.nodes = this.places.map((place, i) => ({ place, on: true, work: cfg.work?.[i] ?? WORK, queue: [], busy: null, left: 0 }))
    this.alone = cfg.alone ?? false // each client does the work itself
    this.kit = cfg.kit ?? false // before working alone, each client needs the program or the batter once
    this.kinds = cfg.kinds // what each client looks like
    this.office = cfg.office ?? false // the clients are apps on office computers
    this.speeds = cfg.speeds ?? [] // how fast each client works when it works itself
    this.cheater = cfg.cheater ?? -1 // the client that sends a changed order
    this.real = cfg.real ?? true // the screens show a score, not a plain answer
    this.first = cfg.first ?? 0.2
    this.events = cfg.events ?? []
    this.loop = cfg.loop ?? 0
    this.cycleStart = 0
    this.fired = new Set()
    this.clients = []
    this.trips = []
    this.asked = 0
    this.done = 0
    this.lost = 0
    this.refused = 0
    this.recent = [] // seconds the last answers took
    this.setClients(cfg.clients)
    this.runEvents()
  }

  setClients(n) {
    while (this.clients.length < n) {
      const i = this.clients.length
      this.clients.push({ on: true, busy: false, cooking: 0, has: null, failed: '', kept: !this.kit, since: 0, took: 0, next: this.time + this.first + (i * this.every) / Math.max(n, 1) })
    }
    if (this.clients.length > n) {
      this.clients.length = n
      this.drop((r) => r.who >= n)
    }
  }

  drop(test) {
    this.trips = this.trips.filter((r) => !test(r))
    for (const node of this.nodes) {
      node.queue = node.queue.filter((r) => !test(r))
      if (node.busy && test(node.busy)) node.busy = null
    }
  }

  // A client goes away, or comes back. Nobody else is touched.
  leave(i) {
    this.drop((r) => r.who === i)
    Object.assign(this.clients[i], { on: false, busy: false, cooking: 0, has: null, failed: '' })
  }

  come(i) {
    Object.assign(this.clients[i], { on: true, next: this.time + 0.3 })
  }

  // The first client starts, or stops, sending a changed order. It asks again at once, so the learner sees it.
  setCheater(on) {
    this.cheater = on ? 0 : -1
    if (this.alone || !this.clients[0].on) return
    this.drop((r) => r.who === 0)
    Object.assign(this.clients[0], { busy: false, has: null, failed: '', next: this.time + 0.2 })
  }

  setAlone(alone) {
    this.alone = alone
    this.recent = []
    this.drop(() => true)
    this.clients.forEach((c, i) => Object.assign(c, { busy: false, cooking: 0, has: null, failed: '', next: this.time + 0.2 + i * 0.4 }))
  }

  turnOff(i = 0) {
    const node = this.nodes[i]
    node.on = false
    for (const r of [node.busy, ...node.queue]) if (r) this.fail(r, i)
    node.busy = null
    node.queue = []
  }

  turnOn(i = 0) {
    this.nodes[i].on = true
  }

  ask(who) {
    const c = this.clients[who]
    Object.assign(c, { busy: true, has: null, failed: '', since: this.time })
    this.asked++
    if (this.alone && c.kept) return void (c.cooking = ALONE / (this.speeds[who] ?? 1))
    this.trips.push({ id: nextId++, who, phase: 'go', t: 0, bad: who === this.cheater, kit: this.alone, answer: '' })
  }

  // Nobody answers, so the order comes back with nothing.
  fail(r, at) {
    Object.assign(r, { phase: at ? 'return' : 'back', t: 0, answer: 'none' })
  }

  // The order reached a place that can answer.
  reach(r, i) {
    const node = this.nodes[i]
    if (!node.on) return this.fail(r, i)
    r.phase = 'wait'
    r.at = i
    node.queue.push(r)
  }

  // The work at one place is finished.
  finish(r, i) {
    if (i === 0 && r.bad) return Object.assign(r, { phase: 'back', t: 0, answer: 'no' })
    if (i === 0 && this.nodes.length > 1 && !r.ready) return Object.assign(r, { phase: 'pass', t: 0 })
    Object.assign(r, { phase: i ? 'return' : 'back', t: 0, answer: 'yes' })
  }

  receive(who, answer) {
    const c = this.clients[who]
    c.busy = false
    c.next = this.time + this.every * (0.9 + Math.random() * 0.2)
    if (answer === 'yes') {
      this.done++
      c.has = this.alone ? 'own' : 'same' // made by itself, or the same one that everybody gets
      c.took = this.time - c.since
      this.recent = [...this.recent, c.took].slice(-8)
      return
    }
    c.has = null
    c.failed = answer
    if (answer === 'no') this.refused++
    else this.lost++
  }

  runEvents() {
    const t = this.time - this.cycleStart
    this.events.forEach((e, k) => {
      if (t < e.at || this.fired.has(k)) return
      this.fired.add(k)
      if (e.off !== undefined) this.turnOff(e.off)
      if (e.on !== undefined) this.turnOn(e.on)
      if (e.leave !== undefined) this.leave(e.leave)
      if (e.come !== undefined) this.come(e.come)
    })
    if (this.loop && t >= this.loop) {
      this.cycleStart = this.time
      this.fired.clear()
    }
  }

  step(dt) {
    this.time += dt
    this.runEvents()
    this.clients.forEach((c, i) => {
      if (!c.on) return
      if (c.cooking > 0) {
        c.cooking -= dt
        if (c.cooking <= 0) { c.cooking = 0; this.receive(i, 'yes') }
      } else if (!c.busy && this.time >= c.next) this.ask(i)
    })

    for (const r of [...this.trips]) {
      if (r.phase === 'wait' || r.phase === 'make') continue
      const between = r.phase === 'pass' || r.phase === 'return'
      r.t += dt / (between ? TRAVEL * 0.7 : this.travel)
      if (r.t < 1) continue
      r.t = 1
      if (r.phase === 'go') this.reach(r, 0)
      else if (r.phase === 'pass') this.reach(r, 1)
      else if (r.phase === 'return' && r.answer === 'yes' && this.places[1] === 'batter') { r.ready = true; this.reach(r, 0) } // the batter is here, now the kitchen can cook
      else if (r.phase === 'return') Object.assign(r, { phase: 'back', t: 0 })
      else {
        r.phase = 'gone'
        const c = this.clients[r.who]
        // The program or the batter has come. Now the client works by itself.
        if (r.kit && r.answer === 'yes') { c.kept = true; c.cooking = ALONE / (this.speeds[r.who] ?? 1) }
        else this.receive(r.who, r.answer)
      }
    }

    this.nodes.forEach((node, i) => {
      if (node.busy) {
        node.left -= dt
        if (node.left <= 0) {
          const r = node.busy
          node.busy = null
          this.finish(r, i)
        }
      }
      if (!node.busy && node.queue.length) {
        node.busy = node.queue.shift()
        node.busy.phase = 'make'
        node.left = node.busy.bad && i === 0 ? CHECK : node.work
      }
    })
    this.trips = this.trips.filter((r) => r.phase !== 'gone')
  }

  get waiting() {
    return this.nodes.reduce((n, node) => n + node.queue.length + (node.busy ? 1 : 0), 0) + this.clients.filter((c) => c.cooking > 0).length
  }

  get averageTime() {
    if (!this.recent.length) return null
    return this.recent.reduce((a, b) => a + b, 0) / this.recent.length
  }

  // Nobody has asked this place for anything right now.
  rests(i) {
    const node = this.nodes[i]
    return node.on && !node.busy && !node.queue.length && !this.trips.some((r) => (i ? r.phase === 'pass' : r.phase !== 'back'))
  }

  // One word for how things are going, used for the live message in "Try it yourself".
  // It depends only on what the learner has set, so it stays long enough to read.
  get mood() {
    const here = this.clients.filter((c) => c.on)
    if (!here.length) return 'empty'
    if (this.alone) return 'alone'
    if (!this.nodes[0].on) return 'off'
    // One round of a client: rest, go, work, back. If all of them need more work than fits in it, a line stays.
    const { work } = this.nodes[0]
    if (here.length * work - (this.every + 2 * this.travel + work) >= work) return 'crowd'
    if (this.cheater >= 0 && this.clients[this.cheater]?.on) return 'cheat'
    if (here.length < this.clients.length) return 'left'
    return 'good'
  }
}
