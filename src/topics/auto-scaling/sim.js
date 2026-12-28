// A small, real simulation of a henna shop whose number of artists changes, or an app whose number of servers changes.
// It knows nothing about drawing: places.js and the Stage read `people`, `slots`, `riders` and the rule.
// Nothing here uses chance, so every loop looks the same and every proof is always true.

export const COME = 0.9 // seconds from the street to the line
export const WALK = 0.8 // seconds from the line to a table
export const GO = 2.2 // seconds until somebody has left the picture
export const HAND = 2 // seconds for one hand
export const RIDE = 5 // seconds until a new artist can start
export const AWAY = 2.6 // seconds of the ride home
export const PATIENCE = 16 // seconds that people wait before they leave
export const COIN_EVERY = 2.5 // seconds between two coins
export const MOST = 5 // tables

const noTables = (n) => Array.from({ length: n }, () => null)
// `rate` is a number, or points [second, people in a second] with straight lines between them.
export function rateAt(rate, t) {
  if (!Array.isArray(rate)) return rate ?? 0
  let last = rate[0]
  for (const p of rate) {
    if (t < p[0]) return p[0] === last[0] ? p[1] : last[1] + ((p[1] - last[1]) * (t - last[0])) / (p[0] - last[0])
    last = p
  }
  return last[1]
}

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.time = 0
    this.round = 0
    this.nextId = 1
    this.done = 0
    this.lost = 0
    this.coins = 0
    this.idleCoins = 0
    this.rate = cfg.rate // "Try it yourself" changes these
    this.rule = cfg.rule ? { ...cfg.rule } : null
    this.want = cfg.tables
    this.flips = [] // calls and goodbyes, for the live message
    this.lostAt = -Infinity
    this.free = 0
    this.mood = 'good'
    this.moodAt = 0
    this.start()
  }

  // The first picture of every round.
  start() {
    const { cfg } = this
    this.clock = 0
    this.log = [] // what happened in this round: { what, at, i, id }
    this.people = []
    this.lengths = [0] // how many waited after each second of this round
    this.riders = [] // artists on their way home
    this.slots = noTables(cfg.slots ?? MOST)
    for (let i = 0; i < cfg.tables; i++) this.slots[i] = this.table('open')
    this.made = 0
    // Some scenes start with people at the tables.
    cfg.seated?.forEach((left, i) => {
      const p = this.person({})
      Object.assign(p, { phase: 'sit', table: i, need: left + 1, left, sat: 0 })
      this.slots[i].guest = p
    })
    this.due = 1 - (cfg.first ?? 0.6)
    this.sent = (cfg.groups ?? []).map(() => 0)
    this.planned = new Set()
    this.act = null // what Rani does now: { what, at }
    this.handsFree = 0
    this.nobodyFor = -1.5 // Rani first looks around
    this.sand = 0
    this.busyFor = 0
    this.over = null // when the line became too long for the list
    this.left = 0 // how many of the three still have to be called
    this.row = null // the row of the list that Rani reads
    this.rung = undefined
    this.lastCoin = 0
    this.arms = 1
    this.span = this.line.length // how long the line looks: it follows the real one without a jump
    this.room = cfg.rooms ? { state: 'closed', t: 0, emptyFor: 0 } : null
    this.cones = cfg.grandma ? { queue: [], for: null, t: 0, busySince: null } : null
  }

  table(phase) {
    return { phase, t: 0, guest: null, served: 0, cone: null, since: this.clock }
  }

  person({ kind = 'hand', need, patience }) {
    const list = this.cfg.patience ?? PATIENCE
    const k = this.made++
    const p = {
      id: this.nextId++, kind, phase: 'come', t: 0, waited: 0, pos: null, table: -1, look: (this.nextId * 3) % 5,
      need: need ?? this.cfg.hand ?? HAND, patience: patience ?? (Array.isArray(list) ? list[k % list.length] : list),
    }
    p.left = p.need
    this.people.push(p)
    return p
  }

  note(what, more) { this.log.push({ what, at: this.clock, ...more }) }

  // ---- numbers

  // A `door` artist is here but has no place yet, and a `ride` one is on the road.
  get here() { return this.slots.filter((s) => s && (s.phase === 'open' || s.phase === 'changing')).length }
  get coming() { return this.slots.filter((s) => s && (s.phase === 'ride' || s.phase === 'door')).length }
  get tables() { return this.slots.filter((s) => s && ['open', 'closing', 'changing'].includes(s.phase)).length }
  get idle() { return this.slots.filter((s) => s && !s.guest && ['open', 'changing'].includes(s.phase)).length }
  // How many are paid now. At a bigger table three artists work, and three cores cost more than one.
  get paid() { return this.tables - 1 + (this.tables ? (this.slots[0]?.phase === 'open' && this.cfg.grow ? this.arms : 1) : 1) }
  get line() { return this.people.filter((p) => p.phase === 'come' || p.phase === 'wait') }
  get waiting() { return this.people.filter((p) => p.phase === 'wait').length }
  get timer() { return this.rule?.timer && this.clock >= (this.cfg.timerFrom ?? 0) ? this.rule.timer : 0 }
  get part() { return this.cfg.timerFrom === undefined ? 0 : this.timer ? 2 : 1 }
  sad(p) { return p.phase === 'lost' || (p.phase === 'wait' && p.patience < 60 && p.waited > p.patience * 0.55) }
  count(what) { return this.log.filter((l) => l.what === what).length }
  first(what) { return this.log.find((l) => l.what === what)?.at ?? Infinity }
  // How dark the picture is between two rounds, 0 to 1.
  get curtain() {
    if (!this.cfg.cut) return 0
    const { clock } = this
    const { loop } = this.cfg
    return Math.max(0, Math.min(1, (clock - loop + 1) / 0.35), this.round && clock < 0.9 ? Math.min(1, (0.9 - clock) / 0.35) : 0)
  }

  // ---- one small moment

  step(dt) {
    this.time += dt
    this.clock += dt
    if (this.cfg.loop && this.clock >= this.cfg.loop) {
      this.round++
      this.start()
    }
    this.arrive(dt)
    this.move(dt)
    this.work(dt)
    this.seat()
    this.decide(dt)
    this.pay()
    if (this.clock >= this.lengths.length) this.lengths.push(this.waiting)
    this.watchMood(dt)
  }

  arrive(dt) {
    this.cfg.groups?.forEach((g, k) => {
      while (this.sent[k] < g.n && this.clock >= g.at + (g.over ?? 1.5) * (this.sent[k] / g.n)) {
        this.sent[k]++
        // A few of a crowd are in a hurry: `hurry` says which ones.
        const hurry = g.hurry?.indexOf(this.sent[k] - 1) ?? -1
        this.person(hurry < 0 ? g : { ...g, patience: 4.2 + hurry * 0.25 })
        if (this.sent[k] === 1) this.note('group')
      }
    })
    if (this.bus) {
      this.bus.t += dt
      while (this.bus.left > 0 && this.bus.t > (this.bus.n - this.bus.left) * 0.15) { this.bus.left--; this.person({}) }
      if (this.bus.t > 3.5) this.bus = null
    }
    this.due += dt * rateAt(this.rate, this.clock)
    if (this.due >= 1) {
      // A little early or late, always in the same order, so that it does not look like a machine.
      this.due -= 1 + (((this.made * 0.618) % 1) - 0.5) * (this.cfg.even ? 0 : 0.3)
      this.person({ kind: this.cfg.kind, need: this.cfg.need })
    }
  }

  move(dt) {
    for (const p of this.people) {
      p.t += dt / { come: COME, walk: this.cfg.walk ?? WALK, go: GO, lost: GO, wait: 1, sit: 1 }[p.phase]
      if (p.phase === 'come' && p.t >= 1) { p.phase = 'wait'; p.t = 0 }
      else if (p.phase === 'wait') {
        p.waited += dt
        if (p.waited >= p.patience) {
          p.phase = 'lost'
          p.t = 0
          this.lost++
          this.lostAt = this.time
          this.note('lost', { id: p.id })
        }
      } else if (p.phase === 'walk' && p.t >= 1) {
        p.phase = 'sit'
        p.t = 0
        p.sat = this.clock
        if (this.cones) {
          this.slots[p.table].cone = 'want'
          this.cones.queue.push(p.table)
        }
        this.note('sit', { i: p.table, id: p.id })
      } else if ((p.phase === 'go' || p.phase === 'lost') && p.t >= 1) p.phase = 'gone'
    }
    this.people = this.people.filter((p) => p.phase !== 'gone')
    // The line moves up without a jump.
    // Nobody comes closer to the one in front than one place.
    this.line.forEach((p, k, line) => { p.pos = Math.max(p.pos === null ? k : p.pos + Math.max(-dt * 5, Math.min(dt * 5, k - p.pos)), k ? line[k - 1].pos + 1 : 0) })
    this.span += Math.max(-dt * 5, Math.min(dt * 12, this.line.length - this.span))
    for (const r of this.riders) r.t += dt / AWAY
    this.riders = this.riders.filter((r) => r.t < 1)
  }

  work(dt) {
    if (this.cones) this.makeCones(dt)
    const grow = this.cfg.grow
    this.slots.forEach((s, i) => {
      if (!s) return
      const guest = s.guest?.phase === 'sit' ? s.guest : null
      if (s.phase === 'ride') {
        s.t += dt / (this.cfg.ride ?? RIDE)
        if (s.t >= 1) {
          s.phase = this.room && i >= this.cfg.rooms && this.room.state !== 'open' ? 'door' : 'open'
          s.t = 0
          this.note(s.phase === 'door' ? 'door' : 'open', { i })
        }
      } else if (s.phase === 'door') {
        if (this.room.state === 'open') { s.phase = 'open'; this.note('open', { i }) }
      } else if (s.phase === 'changing') {
        s.t += dt / grow.takes
        if (s.t >= 1) { s.phase = 'open'; s.t = 0; this.arms = 3; this.note('bigger') }
      }
      if (guest && (!this.cones || s.cone === 'have')) {
        guest.left -= dt * this.arms
        if (guest.left <= 0) {
          guest.phase = 'go'
          guest.t = 0
          s.guest = null
          s.cone = null
          s.served++
          this.done++
          this.note('done', { i, id: guest.id, took: this.clock - guest.sat })
        }
      }
      if (grow && s.phase === 'open' && this.arms === 1 && (grow.after ? s.served >= grow.after : this.clock >= grow.at)) {
        if (!s.stop) { s.stop = true; this.do('grow') }
        if (!s.guest) { s.phase = 'changing'; s.t = 0; s.stop = false; this.note('change') }
      }
      if (s.phase === 'closing' && !s.guest) {
        this.slots[i] = null
        this.riders.push({ i, t: 0 })
        this.note('left', { i })
      }
    })
    if (this.room) this.moveRoom(dt)
  }

  // The grandmother makes one cone at a time.
  makeCones(dt) {
    const c = this.cones
    for (const s of this.slots) {
      if (s?.cone === 'bring' && (s.bring += dt / 0.5) >= 1) s.cone = 'have'
    }
    if (c.for === null && c.queue.length) { c.for = c.queue.shift(); c.t = 0; c.busySince ??= this.clock }
    if (c.for === null) return
    c.t += dt / this.cfg.grandma
    if (c.t < 1) return
    Object.assign(this.slots[c.for], { cone: 'bring', bring: 0 })
    c.for = c.queue.length ? c.queue.shift() : null
    c.t = 0
  }

  // The second room opens only when an artist stands at its door, and closes when nobody needs it.
  moveRoom(dt) {
    const r = this.room
    const inside = this.slots.slice(this.cfg.rooms)
    if (r.state === 'closed' && inside.some((s) => s?.phase === 'door')) { r.state = 'opening'; r.t = 0; this.do('room') }
    else if (r.state === 'opening') {
      r.t += dt / this.cfg.opening
      if (r.t >= 1) { r.state = 'open'; r.emptyFor = 0; this.note('roomOpen') }
    } else if (r.state === 'open') {
      r.emptyFor = inside.some(Boolean) ? 0 : r.emptyFor + dt
      if (r.emptyFor > 0.6) { r.state = 'closed'; this.note('roomClosed') }
    }
  }

  // The first one in the line goes to any free table.
  seat() {
    for (;;) {
      const next = this.line[0]
      const i = this.slots.findIndex((s) => s?.phase === 'open' && !s.guest && !s.stop)
      if (next?.phase !== 'wait' || i < 0) return
      next.phase = 'walk'
      next.t = 0
      next.table = i
      this.slots[i].guest = next
      this.note('walk', { i, id: next.id, waited: next.waited })
    }
  }

  // ---- the rule

  do(what, more) {
    this.act = { what, at: this.clock, ...more }
    this.note(what, more)
  }
  get acting() { return this.act && this.clock - this.act.at < 1.3 ? this.act.what : null }

  call(why) {
    const i = this.slots.indexOf(null)
    if (i < 0) return
    this.slots[i] = this.table('ride')
    this.do('call', { i, line: this.waiting, for: this.here + this.coming - 1, why })
    this.flips.push({ what: 'call', at: this.time })
    this.handsFree = this.clock + (why === 'together' ? 0.55 : 0.9)
  }

  // The one who came last goes home. Somebody who already walks to her table sits down first.
  home(why) {
    const i = this.slots.findLastIndex((s) => s?.phase === 'open')
    if (i < 0 || this.slots[i].guest?.phase === 'walk') return
    this.slots[i].phase = 'closing'
    this.do('home', { i, line: this.waiting, why })
    this.flips.push({ what: 'home', at: this.time })
    this.handsFree = this.clock + 1.5
    this.sand = 0
    this.nobodyFor = 0
  }

  decide(dt) {
    const { cfg } = this
    const waiting = this.waiting
    this.nobodyFor = waiting ? 0 : this.nobodyFor + dt
    // By the clock or by the book: a list of times.
    cfg.plan?.forEach((p, k) => {
      if (this.clock < p.at || this.planned.has(k) || this.clock < this.handsFree) return
      if (p.call) this.call('together')
      else this.home('plan')
      if (this.count(p.call ? 'call' : 'home') >= (p.call ?? p.home)) this.planned.add(k)
    })
    const closing = this.slots.some((s) => s?.phase === 'closing')
    const r = this.rule
    if (!r) {
      // The learner says how many.
      if (cfg.hand5 && this.clock >= this.handsFree) {
        if (this.here + this.coming < this.want) this.call()
        else if (this.here + this.coming > this.want) this.home()
      }
      return
    }
    const { min = 1, max = MOST } = r
    const all = this.here + this.coming
    const down = r.down !== false && !this.coming && !closing && this.here > min
    if (this.timer) this.sand = waiting || !down ? 0 : this.sand + dt
    if (this.clock < this.handsFree) return
    if (all < min) return this.call()
    if (all > max && !closing) return this.home()
    if (all < max) {
      if (r.kind === 'line' && waiting / all > r.per) return this.call()
      if (r.kind === 'list') {
        // Rani looks, waits a moment until the whole group stands there, and then reads her list.
        if (this.left > 0) { this.left--; return this.call('together') }
        if (waiting <= 3 || this.coming) this.over = null
        else if ((this.over ??= this.clock) + 1 <= this.clock) {
          this.left = waiting > 8 ? 2 : 0
          this.row = waiting > 8 ? 2 : 1
          this.rowAt = this.clock
          return this.call(this.left ? 'together' : 'one')
        }
      }
      if (r.kind === 'busy') {
        this.busyFor = this.slots.every((s) => !s || s.guest?.phase === 'sit') && !this.coming ? this.busyFor + dt : 0
        if (this.busyFor > 4) return this.call()
      }
      if (r.kind === 'bell' && waiting && !all) {
        if (this.rung === undefined || this.rung < this.clock - 60) { this.rung = this.clock; this.do('ring') }
        else if (this.clock - this.rung > 1.4) { this.rung = undefined; return this.call() }
      }
    }
    if (down && !waiting && (this.timer ? this.sand >= this.timer : this.nobodyFor > 0.8)) this.home()
  }

  // Everybody who sits there gets a coin at the same time.
  pay() {
    if (this.clock - this.lastCoin < COIN_EVERY) return
    this.lastCoin = this.clock
    this.slots.forEach((s, i) => {
      if (!s || !['open', 'closing', 'changing'].includes(s.phase)) return
      const n = this.cfg.grow && s.phase === 'open' ? this.arms : 1
      this.coins += n
      if (!s.guest) this.idleCoins += n
      this.note('coin', { i, idle: !s.guest, n })
    })
  }

  // ---- "Try it yourself"

  sendBus(n = 10) {
    if (!this.bus) this.bus = { n, left: n, t: 0 }
  }
  setRule(on) {
    if (on) this.rule = { kind: 'line', per: 2, min: 1, max: MOST, timer: this.cfg.timer, ...this.kept }
    else { this.kept = this.rule; this.want = this.here + this.coming; this.rule = null }
    this.flips = []
    this.touched = true
  }
  setWant(n) { this.want = n; this.touched = true }
  // The lowest number is never more than the highest one.
  setMin(n) { this.rule.min = n; this.rule.max = Math.max(this.rule.max, n); this.touched = true }
  setMax(n) { this.rule.max = n; this.rule.min = Math.min(this.rule.min, n); this.touched = true }
  setTimer(on) { this.rule.timer = on ? this.cfg.timer : 0; this.flips = []; this.touched = true }

  // Will everybody who stands there now get a table before the patience ends? Nobody overtakes, so this can be counted.
  get inTime() {
    const free = this.slots.flatMap((s) => {
      if (!s || s.phase === 'closing') return []
      const g = s.guest
      return [s.phase === 'ride' ? (1 - s.t) * (this.cfg.ride ?? RIDE) : !g ? 0 : g.left + (g.phase === 'walk' ? (1 - g.t) * WALK : 0)]
    })
    if (!free.length) return !this.line.length
    return this.line.every((p) => {
      const k = free.indexOf(Math.min(...free))
      const at = Math.max(free[k], p.phase === 'come' ? (1 - p.t) * COME : 0)
      free[k] = at + WALK + p.need
      return p.waited + at - (p.phase === 'come' ? (1 - p.t) * COME : 0) < p.patience - 0.2
    })
  }
  // The line gets shorter so quickly that everybody can see it.
  get shrinks() {
    return !this.waiting || (this.here / (WALK + HAND) - this.rate) * 15 > this.waiting
  }

  // One word for how things are going now.
  get state() {
    const { rule, waiting, here, coming } = this
    const max = rule?.max ?? MOST
    const long = waiting > 2 * here
    const recent = this.flips.filter((f) => this.time - f.at < 40)
    const comesBack = recent.filter((f, k) => f.what === 'call' && recent.slice(0, k).some((g) => g.what === 'home')).length
    const unhappy = this.people.some((p) => this.sad(p)) || this.time - this.lostAt < 1.5
    if (rule && !this.timer && comesBack >= 2 && !(here >= max && long)) return 'flapping'
    const tooMuch = !this.inTime || !this.shrinks
    const shorter = unhappy ? 'shorterLate' : 'shorter'
    if (long && here >= max) return !tooMuch ? shorter : max < MOST ? 'atMax' : 'atMaxFive'
    if (long && coming) return 'onTheRoad'
    if (long) return rule ? 'onTheRoad' : tooMuch ? 'tooMany' : shorter
    if (unhappy || waiting > here) {
      if (coming) return 'onTheRoad'
      return !tooMuch ? shorter : rule && this.waiting && here < max ? 'slowly' : here >= max ? (max < MOST ? 'atMax' : 'atMaxFive') : rule ? 'slowly' : 'tooMany'
    }
    if (here >= 2 && this.free > 0.5) return !rule ? 'idle' : here > (rule.min ?? 1) ? 'goingHome' : 'idleMin'
    if (!this.rate && !this.people.length) return 'quiet'
    return 'good'
  }

  // The message stays long enough to be read. A green one goes away sooner when something is wrong.
  watchMood(dt) {
    if (!this.cfg.hand5) return
    this.free += ((this.here ? this.idle / this.here : 0) - this.free) * Math.min(1, dt / 4)
    if (this.bus?.left) return // wait until everybody is out of the bus
    const next = this.state
    if (this.touched) { this.touched = false; this.say(next); return }
    if (next === this.mood) { this.other = null; return }
    if (this.other?.is !== next) this.other = { is: next, at: this.time }
    const worse = OK.has(this.mood) && !OK.has(next)
    if (this.time - this.other.at > (worse ? 0.3 : 0.9) && this.time - this.moodAt > (worse ? 2 : 4.5)) this.say(next)
  }
  say(mood) {
    if (mood === this.mood) return
    this.mood = mood
    this.moodAt = this.time
    this.other = null
  }
}

// The green messages.
export const OK = new Set(['good', 'shorter', 'goingHome', 'quiet'])
