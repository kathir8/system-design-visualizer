// A small, real simulation of requests travelling through a load balancer.
// It knows nothing about drawing: the Stage reads `requests` and `servers`.

export const TRAVEL = 0.75 // seconds for one hop
export const SERVICE = 0.9 // seconds a normal server needs per request
export const SLOW = 0.4 // a slow server works at this part of the normal speed
export const QUEUE_CAP = 6 // people who can wait at one counter
export const CHECK_EVERY = 1.5 // seconds between health checks
export const LB_TAKEOVER = 1.5 // seconds until the backup balancer takes over

let nextId = 1

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.rate = cfg.rate
    this.lb = cfg.lb ?? false
    this.backup = cfg.backup ?? false
    this.algo = cfg.algo ?? 'turn'
    this.read = cfg.read ?? 0 // seconds the helper needs to read each request
    this.regular = cfg.regular // one customer (a `look`) who sends most of the requests
    this.mixed = cfg.only !== undefined // two kinds of request, for special counters
    this.reading = [] // requests standing in front of a helper who reads
    this.readLeft = 0
    this.made = 0
    this.events = cfg.events ?? []
    this.loop = cfg.loop ?? 0
    this.fired = new Set()
    this.servers = []
    this.requests = []
    this.setServerCount(cfg.servers)
    for (const i of cfg.slow ?? []) this.setSlow(i, true)
    for (const i of cfg.strong ?? []) this.makeStrong(i, true)
    for (const i of cfg.broken ?? []) this.servers[i].broken = true
    cfg.only?.forEach((kind, i) => { this.servers[i].only = kind })
    this.lbUp = true
    this.lbDownAt = 0
    this.activeLb = 0
    this.turn = 0
    this.lastCheck = 0
    this.untilNext = 0.2
    this.done = 0
    this.lost = 0
    this.recent = [] // last finished journeys: { at, took }
    this.recentLost = []
    this.lineSeen = -Infinity
    this.lined = false
  }

  setServerCount(n) {
    while (this.servers.length < n) {
      this.servers.push({ up: true, knownUp: true, speed: 1, weight: 1, given: 0, sent: 0, broken: false, only: null, queue: [], busy: null, left: 0 })
    }
    while (this.servers.length > n) {
      const i = this.servers.length - 1
      this.crash(i)
      for (const r of this.requests) if (r.server === i && r.phase !== 'lost') this.lose(r)
      this.servers.pop()
    }
  }

  crash(i) {
    const s = this.servers[i]
    if (s.up) s.closedAt = this.time
    s.up = false
    for (const r of [s.busy, ...s.queue]) if (r) this.lose(r)
    s.busy = null
    s.queue = []
  }

  // A strong server works twice as fast, so its weight is 2.
  makeStrong(i, on) {
    const s = this.servers[i]
    const slow = s.speed < 1
    s.weight = on ? 2 : 1
    this.setSlow(i, slow)
  }

  recover(i) {
    this.servers[i].up = true
  }

  setSlow(i, slow) {
    const s = this.servers[i]
    s.speed = slow ? SLOW : s.weight
  }

  lose(r) {
    r.from = r.phase
    r.phase = 'lost'
    r.t = 0
    this.lost++
    this.recentLost.push(this.time)
  }

  // Work already given to a server: being served, waiting, or on the way.
  load(i) {
    const s = this.servers[i]
    const onTheWay = this.requests.filter((r) => r.server === i && (r.phase === 'in2' || r.phase === 'direct')).length
    return s.queue.length + (s.busy ? 1 : 0) + onTheWay
  }

  pick(r) {
    const n = this.servers.length
    let alive = this.servers.map((s, i) => i).filter((i) => this.servers[i].knownUp)
    if (this.algo === 'kind') alive = alive.filter((i) => this.servers[i].only === r.kind)
    if (!alive.length) return -1
    if (this.algo === 'shortest') {
      const least = Math.min(...alive.map((i) => this.load(i)))
      const tied = alive.filter((i) => this.load(i) === least)
      const next = tied.find((i) => i >= this.turn % n) ?? tied[0]
      this.turn = next + 1
      return next
    }
    // The same person always lands on the same counter.
    if (this.algo === 'same') return alive[r.look % alive.length]
    // Everyone gets a turn, but a counter with weight 2 gets two turns.
    if (this.algo === 'weighted') {
      for (const i of alive) this.servers[i].given += this.servers[i].weight
      const best = alive.reduce((a, b) => (this.servers[b].given > this.servers[a].given ? b : a))
      this.servers[best].given -= alive.reduce((sum, i) => sum + this.servers[i].weight, 0)
      return best
    }
    for (let k = 0; k < n; k++) {
      const i = (this.turn + k) % n
      if (alive.includes(i)) {
        this.turn = i + 1
        return i
      }
    }
    return -1
  }

  runEvents() {
    if (this.loop && this.cycleStart === undefined) this.cycleStart = 0
    const t = this.time - (this.cycleStart ?? 0)
    this.events.forEach((e, k) => {
      if (t >= e.at && !this.fired.has(k)) {
        this.fired.add(k)
        if (e.crash !== undefined) {
          this.crash(e.crash)
          this.lastCheck = this.time // the last check was just before, so the helper does not know yet
        }
        if (e.recover !== undefined) this.recover(e.recover)
        if (e.rate !== undefined) this.rate = e.rate
        if (e.slow !== undefined) this.setSlow(e.slow, true)
        if (e.normal !== undefined) this.setSlow(e.normal, false)
        if (e.lbDown) {
          this.lbUp = false
          this.lbDownAt = this.time
        }
        if (e.lbBack) {
          this.lbUp = true
          this.activeLb = 0
        }
      }
    })
    if (this.loop && t >= this.loop) {
      this.cycleStart = this.time
      this.fired.clear()
    }
  }

  isLbUp(which) {
    return which === 1 ? this.backup : this.lbUp
  }

  step(dt) {
    this.time += dt
    this.runEvents()

    if (!this.lbUp && this.backup && this.time - this.lbDownAt >= LB_TAKEOVER) this.activeLb = 1

    if (this.time - this.lastCheck >= CHECK_EVERY) {
      this.lastCheck = this.time
      for (const s of this.servers) s.knownUp = s.up
    }

    this.untilNext -= dt
    if (this.untilNext <= 0 && this.rate > 0) {
      this.untilNext += (0.8 + Math.random() * 0.4) / this.rate
      const r = { id: nextId++, phase: 'in1', t: 0, born: this.time, look: nextId % 5, kind: 0, lb: this.activeLb, server: -1 }
      this.made++
      if (this.regular !== undefined && this.made % 4) r.look = this.regular
      if (this.mixed && [0, 2].includes(this.made % 5)) r.kind = 1
      if (!this.lb) {
        r.phase = 'direct'
        r.server = 0 // nobody guides them, so everyone goes to the first one
      }
      this.requests.push(r)
    }

    for (const r of this.requests) {
      if (r.phase === 'wait' || r.phase === 'serve' || r.phase === 'read') continue
      r.t += dt / (r.phase === 'direct' || r.phase === 'outDirect' ? TRAVEL * 1.7 : TRAVEL)
      if (r.t < 1) continue
      if (r.phase === 'in1') {
        if (this.read && this.isLbUp(r.lb)) {
          if (this.reading.length > QUEUE_CAP) this.lose(r)
          else {
            r.phase = 'read'
            this.reading.push(r)
            if (this.reading.length === 1) this.readLeft = this.read
          }
        } else this.sendOn(r)
      } else if (r.phase === 'in2' || r.phase === 'direct') {
        const s = this.servers[r.server]
        const wrongCounter = s.only !== null && s.only !== r.kind
        if (!s.up || wrongCounter || s.queue.length >= QUEUE_CAP) this.lose(r)
        else {
          s.queue.push(r)
          r.phase = 'wait'
        }
      } else if (r.phase === 'out2') {
        r.phase = 'out1'
        r.t = 0
      } else if (r.phase === 'out1' || r.phase === 'outDirect') {
        r.phase = 'gone'
        this.done++
        this.recent.push({ at: this.time, took: this.time - r.born })
      } else if (r.phase === 'lost') {
        r.phase = 'gone'
      }
    }

    if (this.reading.length) {
      this.readLeft -= dt
      if (this.readLeft <= 0) {
        this.sendOn(this.reading.shift())
        this.readLeft = this.read
      }
    }

    for (const s of this.servers) {
      if (s.busy) {
        s.left -= dt * s.speed
        if (s.left <= 0 && s.broken) {
          this.lose(s.busy)
          s.busy = null
        } else if (s.left <= 0) {
          s.busy.phase = this.lb ? 'out2' : 'outDirect'
          s.busy.t = 0
          s.busy = null
        }
      }
      if (s.up && !s.busy && s.queue.length) {
        s.busy = s.queue.shift()
        s.busy.phase = 'serve'
        s.left = s.broken ? 0.1 : SERVICE // a broken counter says no at once
      }
    }

    this.requests = this.requests.filter((r) => r.phase !== 'gone')
    this.recent = this.recent.slice(-8)
    this.recentLost = this.recentLost.filter((t) => this.time - t < 4)
    this.watchLines()
  }

  // The helper has decided: walk to the chosen counter.
  sendOn(r) {
    const to = this.isLbUp(r.lb) ? this.pick(r) : -1
    if (to === undefined || to < 0) return this.lose(r)
    r.server = to
    this.servers[to].sent++
    r.phase = 'in2'
    r.t = 0
  }

  get waiting() {
    return this.reading.length + this.servers.reduce((n, s) => n + s.queue.length, 0)
  }

  get averageTime() {
    if (!this.recent.length) return null
    return this.recent.reduce((n, r) => n + r.took, 0) / this.recent.length
  }

  // One word for how things are going, used for the live message in "Try it".
  // The counters that get more than they can finish. A tiny bit too much does not count.
  get overloaded() {
    const up = this.servers.filter((s) => s.up)
    // With "same person", each of the five looks always goes to one counter.
    const part = (s) => (this.algo === 'weighted' ? s.weight : this.algo === 'same' ? [0, 1, 2, 3, 4].filter((look) => up[look % up.length] === s).length : 1)
    const parts = up.reduce((n, s) => n + part(s), 0)
    return up.filter((s) => (this.rate * part(s)) / parts > (1.03 * s.speed) / SERVICE)
  }

  // The message waits until a line is really there, and then stays, so that it does not flicker.
  watchLines() {
    if (this.overloaded.some((s) => s.queue.length >= 3)) this.lineSeen = this.time
    if (this.waiting > 4) this.lined = true
    else if (this.waiting < 2) this.lined = false
  }

  get mood() {
    const up = this.servers.filter((s) => s.up)
    if (!up.length) return 'allClosed'
    if (!this.lb && !this.servers[0].up) return 'firstClosed'
    // Shown for some seconds, so it can be read even when the next check comes at once.
    if (this.lb && this.servers.some((s) => !s.up && (s.knownUp || this.time - s.closedAt < 8))) return 'justCrashed'
    const usable = this.lb ? up : [this.servers[0]]
    const capacity = usable.reduce((n, s) => n + s.speed / SERVICE, 0)
    if (this.rate > capacity) {
      if (!this.lb && this.servers.length > 1) return 'nobodyGuides'
      if (this.servers.length < 5) return 'tooMany'
      return up.length < 5 ? 'tooManyClosed' : 'tooManyMax'
    }
    // With fixed turns, a slow server can get more than it can finish.
    const tooMuch = this.overloaded
    const tooMuchForSlow = this.lb && tooMuch.some((s) => s.speed < 1)
    if (tooMuchForSlow && this.algo === 'turn') return 'slowLine'
    if (this.lb && this.algo !== 'shortest' && tooMuch.length && this.time - this.lineSeen < 10) return 'overload'
    if (this.lined) return 'catchingUp'
    if (tooMuchForSlow && this.algo === 'shortest') return 'slowShared'
    if (up.length < this.servers.length) return 'handled'
    return 'good'
  }
}
