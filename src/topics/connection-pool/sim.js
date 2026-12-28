// A small, real simulation of ropes that go up to a window, or of connections to a database.
// It knows nothing about drawing: places.js and the Stage read `ropes`, `people` and `hands`.
// Nothing here uses chance, so every loop looks the same and every proof is always true.

export const HOOKS = 6
export const OPEN = 4 // seconds until a new rope hangs: bell 0.8, "Who is it?" 0.8, the list 0.8, coming down 1.6
export const DROP = 1.6 // seconds of the last part, the rope comes down
export const CLOSE = 0.5
export const UP = 0.5
export const WORK = 1 // seconds that a hand needs for one basket
export const DOWN = 0.5
export const SLICE = 0.5 // with too many baskets a hand works only this long, and then runs to the next one
export const RUN = 0.9
export const COME = 0.8
export const FLY = 0.3 // from a shop to the stand
export const FALL = 0.9
export const READ = 3 // a live message stays at least so long
const AHEAD = 60 // seconds
export const CUT = 0.7 // the end of a loop, when the picture fades

const last = (points, t) => points.findLast(([at]) => t >= at) ?? points[0]
// `rate` is a number, or points [second, people in a second] with straight lines between them.
export function rateAt(rate, t) {
  if (!Array.isArray(rate)) return rate ?? 0
  const a = last(rate, t)
  const b = rate[rate.indexOf(a) + 1]
  return b && b[0] > a[0] ? a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]) : a[1]
}

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.time = 0
    this.round = 0
    this.nextId = 1
    this.rate = cfg.rate ?? 0 // "Try it yourself" changes this
    this.start()
  }

  // The first picture of every round.
  start() {
    const { cfg } = this
    this.clock = 0
    this.done = 0
    this.lost = 0
    this.wrong = 0
    this.right = 0
    this.tied = 0
    this.leaks = 0
    this.ropeTime = 0
    this.workTime = 0
    this.log = [] // what happened in this round: { what, at, ... }
    this.trips = []
    this.count = 0
    this.people = []
    this.asks = [] // slips that wait at the stand for a rope
    this.pool = !cfg.fresh
    this.size = cfg.size ?? cfg.ropes?.length ?? 0
    this.testing = false
    this.rule = false
    this.keeper = true // Shanthi, or the program with the shared pool
    this.patience = cfg.patience ?? 99
    this.rates = Array.isArray(cfg.rates) ? [...cfg.rates] : [cfg.rate ?? 0]
    this.acc = this.rates.map((_, i) => cfg.first?.[i] ?? 0.6)
    this.called = 0
    this.ringAt = -9
    this.said = null // { what, at }: words that somebody calls out
    this.lines = Array.from({ length: cfg.shops ?? 1 }, () => [])
    this.startAt = this.lines.map(() => -9)
    this.leftAt = Array(HOOKS).fill(-9)
    this.ropes = Array(HOOKS).fill(null)
    this.hands = Array.from({ length: cfg.hands ?? 2 }, (_, i) => ({ i, turn: i, rope: null, run: 0, work: 0, at: this.restAt(i) }))
    for (const [hook, shop = 0, slot = 0] of cfg.ropes ?? []) {
      this.ropes[hook] = this.newRope(hook, shop, slot)
      Object.assign(this.ropes[hook], cfg.down ? { t: OPEN - DROP } : { state: 'free', t: 0 })
    }
    if (cfg.seated) for (let i = 0; i < cfg.seated; i++) this.sitDown(0, i)
    // Those who are there already. `crowd` is a number for the last shop, or one number for each shop.
    ;[cfg.crowd ?? 0].flat().forEach((n, i) => { for (let k = 0; k < n; k++) this.come(Array.isArray(cfg.crowd) ? i : this.lines.length - 1, true) })
    this.mood = cfg.trying ? 'new' : null
    this.moodAt = this.clock
    this.ahead = null
    this.cameAt = this.lines.map(() => -9)
    this.closedAt = -9
    this.wants = 0
    this.reach = null
    this.recounting = false
    this.calmAt = 0
  }

  newRope(hook, shop = 0, slot = 0) {
    this.tied++
    this.note('tie', { hook, waiting: this.waiting })
    return { hook, shop, slot, slotAt: slot, no: this.tied, state: 'opening', t: 0, user: null, next: null, tag: null, loose: false, low: 0, since: this.clock }
  }
  note(what, more = {}) { this.log.push({ what, at: this.clock, ...more }) }
  has(what) { return this.log.filter((l) => l.what === what) }
  first(what) { return this.log.find((l) => l.what === what)?.at ?? Infinity }
  say(what, more) { this.said = { what, at: this.clock, ...more } }

  // ---- people

  person(shop, more) {
    const { cfg } = this
    const id = this.nextId++
    const n = ++this.count
    const p = { id, n, shop, look: id % 5, phase: 'come', t: 0, waited: 0, got: [], sent: 0, slips: 1, think: 0, ...more }
    Object.assign(p, cfg.who?.[(n - 1) % cfg.who.length])
    return p
  }
  come(shop, here) {
    if (this.cfg.seats) {
      const used = new Set(this.people.filter((p) => p.shop === shop && p.seat !== undefined && p.phase !== 'go' && p.phase !== 'lost').map((p) => p.seat))
      let seat = 0
      while (used.has(seat)) seat++
      const p = this.person(shop, { seat, ...(here ? { phase: 'sit', t: 1, state: 'ask' } : {}) })
      this.people.push(p)
      return p
    }
    const line = this.lines[shop]
    const p = this.person(shop, { pos: line.length, ...(here ? { phase: 'wait', t: 1 } : {}) })
    line.push(p)
    this.people.push(p)
    return p
  }
  sitDown(shop, seat) {
    const { cfg } = this
    // Everybody thinks for another time, so that they do not all want a rope together.
    this.people.push(this.person(shop, { seat, phase: 'sit', t: 1, state: 'think', left: cfg.thinks * ((seat * 4) % cfg.seated) / cfg.seated + 0.4 }))
  }
  leave(p, phase) {
    if (p.phase === phase) return
    const line = this.lines[p.shop]
    const r = this.ropes[p.rope]
    if (r) p.way = { hook: r.hook, shop: r.shop, slot: r.slot, slotAt: r.slotAt }
    if (line.includes(p)) { if (phase === 'lost') this.startAt[p.shop] = this.clock + 0.3; p.from = p.pos; line.splice(line.indexOf(p), 1) }
    this.asks = this.asks.filter((a) => a !== p)
    p.phase = phase
    p.t = 0
    // Two neighbours leave on the same way. The right one waits a moment if both would meet there.
    if (r) {
      const meet = (r.hook % 2 ? this.leftAt[r.hook - 1] : -9) + 0.13
      if (Math.abs(this.clock - meet) < 0.08) p.t = this.clock - meet - 0.08
      this.leftAt[r.hook] = this.clock
    }
    if (phase === 'lost') { this.lost++; this.note('lost', { shop: p.shop, id: p.id }) } else { this.done++; this.note('done', { shop: p.shop, id: p.id }) }
  }
  get waiting() { return this.people.filter((p) => this.waits(p)).length }
  waits(p) { return p.phase === 'wait' || p.phase === 'aside' || (p.phase === 'sit' && ['queue', 'ask', 'fly'].includes(p.state)) }
  sad(p) { return p.phase === 'lost' || (this.waits(p) && p.waited > 0.6 * this.patience) }
  get here() { return this.people.filter((p) => !['go', 'lost', 'run'].includes(p.phase)).length }

  // ---- ropes

  get up() { return this.ropes.filter((r) => r && r.state !== 'closing') }
  busy(r) { return ['up', 'window', 'work', 'down'].includes(r?.stage) }
  get moving() { return this.ropes.filter((r) => this.busy(r)).length }
  get atWindow() { return this.ropes.filter((r) => r && (r.stage === 'window' || r.stage === 'work')) }
  get working() { return this.hands.filter((h) => h.rope && h.run <= 0).length }
  get lent() { return this.ropes.filter((r) => r?.user || r?.next).length }
  walkTime(r, p) { return p?.aside ? 0.8 : (this.cfg.shops ?? 1) > 1 ? 0.35 + 0.05 * r.slot : 0.3 + 0.055 * r.hook }
  goodRopes() { return this.up.filter((r) => r.state !== 'pole') }

  take(r, p) {
    r.next = null
    r.user = p
    r.state = 'used'
    r.stage = null
    p.phase = this.cfg.seats ? 'sit' : 'use'
    p.rope = r.hook
    p.t = 0
    p.sent = 0
    this.note('take', { hook: r.hook, id: p.id, shop: p.shop, loose: r.loose })
    if (this.testing) this.stage(r, 'pull', 0.5)
    else if (p.wish && !p.told) this.stage(r, 'call', 1)
    else if (p.think && p.first) this.stage(r, 'think', p.first)
    else this.stage(r, 'up', UP)
  }
  stage(r, name, left) {
    r.stage = name
    r.left = left
    r.all = left
    if (name === 'up') { r.left0 = this.clock; r.need = WORK; r.user.sent++; this.note('slip', { hook: r.hook, id: r.user.id, shop: r.user.shop, loose: r.loose, moving: this.moving }) }
  }
  giveBack(r) {
    this.note('back', { hook: r.hook, id: r.user?.id })
    r.user = null
    r.stage = null
    r.state = 'free'
    r.since = this.clock
    if (!this.pool || this.extra(r)) this.pullUp(r)
  }
  pullUp(r) { r.state = 'closing'; r.t = 0; r.stage = null }
  extra(r) {
    if (this.cfg.shops > 1) return Boolean(r.gone)
    if (this.cfg.grow) return false
    return this.up.length > this.size && r.state !== 'pole' && !r.next // the first one that comes back goes up
  }

  // One slip has come back down.
  back(r) {
    const p = r.user
    this.trips.push(this.clock - r.left0)
    if (this.trips.length > 5) this.trips.shift()
    const bad = p.bad && p.sent === 1 && !p.again
    if (bad) {
      this.note('bad', { id: p.id })
      if (!this.rule) return this.forget(r)
      p.phase = 'aside'
      p.again = true
      p.t = 0
      p.write = 1.4
      p.waited = 0
      p.place = [0, 1, 2].find((k) => !this.people.some((q) => q !== p && q.phase === 'aside' && q.place === k)) ?? 0
      this.note('aside', { id: p.id, hook: r.hook })
      return this.giveBack(r)
    }
    if (p.sent === 1 || !this.cfg.seats) p.got.push(r.tag ? 'big' : 'small')
    if (p.sent < p.slips) return p.think ? this.stage(r, 'think', p.think) : this.stage(r, 'up', UP)
    if (this.cfg.keepsNote && (p.wish ? 'big' : 'small') !== p.got.at(-1)) { this.wrong++; p.wrongAt = this.clock; this.note('wrong', { hook: r.hook, tag: r.tag, wish: Boolean(p.wish) }) } else if (this.cfg.keepsNote) { this.right++; p.wrongAt = -9 }
    if (!r.tag || this.cfg.keepsNote) return this.finish(r)
    // The customer leaves first. Then the note goes away, and only after that the rope is free for the next one.
    this.leave(p, 'go')
    this.note('back', { hook: r.hook, id: p.id })
    this.say('clear')
    Object.assign(r, { user: null, state: 'clear', stage: 'clear', left: 1.1 })
  }
  finish(r) {
    const p = r.user
    if (r.forget) { r.forget = false; this.leave(p, 'run'); return this.tieToPole(r) }
    this.giveBack(r)
    if (this.cfg.seats) { p.state = 'back'; p.t = 0; p.rope = r.hook } else this.leave(p, 'go')
  }
  forget(r) {
    const p = r.user
    this.leave(p, 'run')
    this.done-- // they got nothing, and come back later
    p.empty = true
    this.tieToPole(r)
  }
  tieToPole(r) {
    this.leaks++
    this.touched = true // the message changes at once
    this.note('leak', { hook: r.hook })
    if (r.next) { r.next.phase = 'wait'; r.next.pos = 0; this.lines[0].unshift(r.next); r.next = null }
    Object.assign(r, { state: 'pole', user: null, stage: null, since: this.clock })
  }
  untie(r) {
    if (r?.state !== 'pole') return
    this.note('untie', { hook: r.hook })
    r.state = 'free'
    r.since = this.clock
    if (!this.pool || this.extra(r)) this.pullUp(r)
  }
  get lostRopes() { return this.ropes.filter((r) => r?.state === 'pole').length }

  moveRopes(dt) {
    const { cfg } = this
    this.ropes.forEach((r, hook) => {
      if (!r) return
      r.slotAt += Math.max(-2 * dt, Math.min(2 * dt, r.slot - r.slotAt))
      r.t += dt
      const low = !cfg.seats && (r.state === 'pole' || r.user) ? 1 : 0 // the lower end goes down to whoever holds it
      r.low += Math.max(-7 * dt, Math.min(7 * dt, low - r.low))
      if (r.state === 'opening') {
        if (r.user && r.user.phase === 'use') this.ropeTime += dt
        if (r.t >= OPEN) {
          r.state = 'free'
          r.since = this.clock
          this.note('open', { hook, waiting: this.waiting })
          if (r.user) { const p = r.user; r.state = 'used'; p.phase = 'use'; p.rope = hook; p.sent = 0; this.stage(r, 'up', UP) }
        }
        return
      }
      if (r.state === 'closing') {
        if (!this.pool) this.ropeTime += dt
        if (r.t >= CLOSE) { this.ropes[hook] = null; this.note('closed', { hook }) }
        return
      }
      if (r.state === 'free') {
        if (r.gone || this.extra(r) || (!this.pool && !r.next)) { if (!r.next) this.pullUp(r) } else if (cfg.grow && !r.next && this.up.length > cfg.grow[0] && !this.waiting && this.clock - r.since > cfg.grow[2] && this.clock - this.closedAt > 2) {
          this.closedAt = this.clock
          this.pullUp(r)
        }
        return
      }
      if (r.state === 'clear') {
        r.left -= dt
        if (r.left <= 0) { Object.assign(r, { tag: null, state: 'free', stage: null, since: this.clock }); this.note('clear', { hook }) }
        return
      }
      if (r.state !== 'used') return
      if (this.busy(r)) this.workTime += dt
      if (r.stage === 'window' || r.stage === 'work') return // the hands do this
      r.left -= dt
      if (r.stage === 'up' && r.loose && r.left < UP * 0.55) return this.fall(r)
      if (r.left > 0) return
      const p = r.user
      if (r.stage === 'pull') return r.loose ? this.fall(r) : this.stage(r, 'up', UP)
      if (r.stage === 'call') { r.tag = p.wish; p.told = true; this.note('tag', { hook }); return this.stage(r, 'up', UP) }
      if (r.stage === 'think') return this.stage(r, 'up', UP)
      if (r.stage === 'up') { r.stage = 'window'; r.since = this.clock; return }
      if (r.stage === 'fall') {
        const waits = this.testing
        this.ropes[hook] = this.newRope(hook, r.shop, r.slot)
        if (waits) { this.ropes[hook].user = p; p.phase = 'use' }
        return
      }
      if (r.stage === 'down') this.back(r)
    })
  }
  fall(r) {
    this.note('fall', { hook: r.hook, loose: r.loose, testing: this.testing })
    this.stage(r, 'fall', FALL)
    if (!this.testing) this.leave(r.user, 'lost')
  }

  // Each hand works on one basket. With too many baskets at the window it runs from one to the next.
  moveHands(dt) {
    const free = () => this.ropes.filter((r) => r?.stage === 'window' && !this.hands.some((h) => h.rope === r)).sort((a, b) => a.since - b.since)
    // With his brother there, Raju takes the first three hooks and the brother the others.
    const mine = (h, r) => this.hands.length < 4 || h.i >> 1 === (r.hook < 3 ? 0 : 1)
    const juggle = () => free().length > this.hands.length / 2
    for (const h of this.hands) this.moveHand(h, dt)
    this.keepApart()
    for (const h of [...this.hands].sort((a, b) => a.turn - b.turn)) {
      if (h.rope) {
        const r = h.rope
        if (h.run > 0) { h.run -= dt; if (h.run > 0) continue; r.stage = 'work' }
        r.need -= dt
        h.work += dt
        if (r.need <= 0) { this.stage(r, 'down', DOWN); h.rope = null } else if (h.work >= SLICE && juggle()) { r.stage = 'window'; r.since = this.clock; h.rope = null } else continue
        const again = juggle()
        const next = free().find((x) => x !== r && mine(h, x))
        if (next) Object.assign(h, { rope: next, run: again ? RUN : 0, work: 0 })
        if (next && !again) next.stage = 'work'
        continue
      }
      const next = free().find((x) => mine(h, x))
      if (next) { Object.assign(h, { rope: next, run: 0, work: 0 }); next.stage = 'work' }
    }
    this.keepSides()
    this.running = juggle()
  }

  // The left hand always takes the left basket, so that the two never cross.
  keepSides() {
    for (let i = 0; i < this.hands.length; i += 2) {
      const [a, b] = [this.hands[i], this.hands[i + 1]]
      const middle = (this.restAt(i) + this.restAt(i + 1)) / 2
      const wrong = a.rope && b.rope ? a.rope.hook > b.rope.hook : a.rope ? a.rope.hook > middle : b.rope && b.rope.hook < middle
      if (!wrong) continue
      const { rope, run, work, turn } = a
      Object.assign(a, { rope: b.rope, run: b.run, work: b.work, turn: b.turn })
      Object.assign(b, { rope, run, work, turn })
    }
  }
  // Two hands on the move never lie on each other.
  keepApart() {
    for (let i = 0; i < this.hands.length; i += 2) {
      const [a, b] = [this.hands[i], this.hands[i + 1]]
      const more = 0.62 - (b.at - a.at)
      if (more <= 0) continue
      const still = (h) => h.rope && Math.abs(h.at - h.rope.hook) < 0.1
      if (still(b)) a.at -= more
      else if (still(a)) b.at += more
      else { a.at -= more / 2; b.at += more / 2 }
    }
  }

  // Where a hand is, counted in hooks. Idle hands rest in the middle of the window.
  restAt(i) { return (this.cfg.hands === 4 ? [0.6, 1.6, 3.4, 4.4] : [1.9, 3.1])[i] }
  moveHand(h, dt) {
    const reach = this.reach && this.clock - this.reach.at < 0.7 && h.i === (this.reach.hook < 3 ? 0 : 1) ? this.reach.hook : null
    let goal = h.rope ? h.rope.hook : reach ?? this.restAt(h.i)
    // A hand that rests makes place for the other one, so that both can always be seen.
    const o = this.hands[h.i ^ 1]
    const there = o.rope ? o.rope.hook : o.at
    if (!h.rope && reach === null && Math.abs(goal - there) < 0.7) goal = there + (h.i % 2 ? 0.7 : -0.7)
    const far = goal - h.at
    h.at += h.run > 0 ? far * Math.min(1, dt / h.run) : Math.max(-13 * dt, Math.min(13 * dt, far))
  }

  // ---- lines and seats

  movePeople(dt) {
    const { cfg } = this
    for (const p of [...this.people]) {
      p.t += ['come'].includes(p.phase) ? dt / COME : dt
      if (p.pos !== undefined && ['come', 'wait'].includes(p.phase)) {
        const goal = this.lines[p.shop].indexOf(p)
        p.pos += Math.max(-7 * dt, Math.min(7 * dt, goal - p.pos))
      }
      if (this.waits(p)) p.waited += dt
      if (p.phase === 'come' && p.t >= 1) { p.t = 1; p.waited = 0; if (cfg.seats) { p.phase = 'sit'; p.state = 'ask' } else p.phase = 'wait' }
      if (p.phase === 'wait' && p.two && p.pos < 0.05 && this.keeper) {
        if (p.told === undefined) { p.told = this.clock; this.say('one') } else if (this.clock - p.told > 0.9) { this.leave(p, 'lost'); continue }
      }
      if (p.phase === 'aside' && p.write > 0) { p.write -= dt; p.waited = 0 }
      if (p.phase === 'sit') {
        if (p.state === 'think') { p.left -= dt; if (p.left <= 0) { p.state = 'ask'; p.waited = 0; p.sent = 0; p.got = [] } }
        if (p.state === 'ask' && this.keeper) { p.state = 'fly'; p.t = 0 }
        if (p.state === 'fly' && p.t >= FLY) { p.state = 'queue'; this.asks.push(p) }
        if (p.state === 'back' && p.t >= FLY) {
          if (cfg.thinks) { p.state = 'think'; p.left = cfg.thinks; this.done++ } else this.leave(p, 'go')
        }
      }
      if (this.waits(p) && p.waited > (p.patience ?? this.patience)) this.leave(p, 'lost')
    }
    this.people = this.people.filter((p) => !(['go', 'lost', 'run'].includes(p.phase) && p.t > (p.phase === 'lost' ? 1.7 : 2.6)))
  }
  lend() {
    const { cfg } = this
    if (cfg.seats) {
      for (const p of [...this.asks]) {
        const r = this.keeper && this.ropes.find((x) => x?.state === 'free' && this.clock - x.since > 0.12)
        if (!r) return
        this.asks.shift()
        p.state = 'rope'
        this.take(r, p)
      }
      return
    }
    this.lines.forEach((line, shop) => {
      const again = this.people.find((p) => p.phase === 'aside' && p.write <= 0)
      const p = again ?? line[0]
      const walking = this.people.some((q) => q.phase === 'walk' && q.shop === shop && (again || q.aside))
      if (!p || walking || this.clock - this.startAt[shop] < 0.22) return
      if (!again && (p.phase !== 'wait' || p.pos > 0.35 || p.two)) return
      if (this.pool) {
        const soon = (r) => r.state === 'used' && r.stage === 'down' && r.user.sent >= r.user.slips && !r.tag && !r.forget && !(r.user.bad && !r.user.again) && r.left <= this.walkTime(r) - 0.12 && !this.extra(r) && !r.gone
        const r = this.ropes.filter((x) => x && x.shop === shop && !x.next && !x.gone && (x.state === 'free' || soon(x))).sort((a, b) => (a.state === 'free' ? 0 : 1) - (b.state === 'free' ? 0 : 1) || a.since - b.since)[0]
        if (!r) return
        r.next = p
        p.rope = r.hook
      } else {
        const hook = (cfg.hooks ?? [0, 1, 2, 3, 4, 5]).find((h) => !this.ropes[h])
        if (hook === undefined) {
          if (this.ropes.every((r) => r && r.state !== 'free')) { this.say('full'); this.note('full', { taken: this.ropes.filter(Boolean).length }); this.leave(p, 'lost') }
          return
        }
        const r = this.ropes[hook] = this.newRope(hook)
        r.user = p
        p.rope = hook
      }
      p.aside = Boolean(again)
      if (!again) line.shift()
      p.phase = 'walk'
      p.t = 0
      this.startAt[shop] = this.clock
    })
  }
  arrive() {
    for (const p of this.people) {
      if (p.phase !== 'walk') continue
      const r = this.ropes[p.rope]
      if (p.t < this.walkTime(r ?? { hook: p.rope, slot: 0 }, p)) continue
      if (r?.next === p && r.state === 'free') this.take(r, p)
      else if (r?.user === p && r.state === 'opening') p.phase = 'use'
    }
  }

  // ---- things that happen at a fixed time

  setSize(n) {
    this.size = n
    for (const hook of [0, 2, 4, 1, 3, 5]) {
      if (this.up.length >= n) break
      if (!this.ropes[hook]) { this.ropes[hook] = this.newRope(hook); this.ropes[hook].t = OPEN - DROP }
    }
  }
  happen([, what, ...args]) {
    if (what === 'size') this.setSize(args[0])
    if (what === 'loosen') { const r = this.ropes[args[0]]; if (r?.state === 'free' && !r.next) { r.loose = true; this.reach = { hook: args[0], at: this.clock }; this.note('loosen', { hook: args[0] }) } }
    if (what === 'test') this.testing = true
    if (what === 'rule') { this.rule = true; this.patience = 99; this.note('rule') }
    if (what === 'untie') this.untie(this.ropes[args[0]])
    if (what === 'home') { this.keeper = false; this.note('home') }
    if (what === 'patience') this.patience = args[0]
    if (what === 'recount') { this.recounting = true; this.patience = 99; this.note('recount'); for (const h of [2, 4, 5]) this.ropes[h].gone = true; this.ropes[3].slot = 1 }
    if (what === 'horn') {
      this.ringAt = this.clock
      this.note('horn')
      for (const p of [...this.people]) if (p.phase === 'wait' || p.phase === 'come') this.leave(p, 'lost')
    }
  }
  recount() {
    for (const [h, shop, slot] of [[2, 1, 0], [4, 2, 0], [5, 2, 1]]) if (!this.ropes[h]) { this.ropes[h] = this.newRope(h, shop, slot); this.ropes[h].t = OPEN - DROP }
    if ([2, 4, 5].every((h) => !this.ropes[h].gone)) this.recounting = false
  }
  crowds(dt) {
    const { cfg } = this
    const before = this.clock - dt
    const at = cfg.every ? this.clock % cfg.every : this.clock
    const was = cfg.every ? at - dt : before
    for (const g of cfg.groups ?? []) for (let i = 0; i < g.n; i++) { const t = g.at + (i * g.over) / g.n; if (t > was && t <= at) Object.assign(this.come(g.shop ?? 0), { group: true }) }
    for (const t of cfg.come ?? []) if (t > before && t <= this.clock) this.come(0)
    for (const e of cfg.happens ?? []) if (e[0] > was && e[0] <= at) this.happen(e)
    if (cfg.single) { if (!this.here && this.ropes.every((r) => !r || r.state === 'closing')) this.come(0); return }
    // A line that never gets shorter: whoever goes makes place for the next one.
    if (cfg.keep) return this.lines.forEach((line, i) => { if (line.length < cfg.keep && this.clock - this.cameAt[i] > 0.4) { this.cameAt[i] = this.clock; this.come(i) } })
    if (cfg.groups?.some((g) => at > g.at - 0.9 && at < g.at + g.over + 0.9)) return // nobody else comes just now
    if (this.clock < (cfg.from ?? 0) || this.clock > (cfg.until ?? Infinity)) return
    this.rates.forEach((rate, shop) => {
      this.acc[shop] += rateAt(rate, cfg.every ? at : this.clock) * dt
      const n = cfg.family ?? 1 // some come together
      if (this.acc[shop] >= n) { this.acc[shop] -= n; for (let i = 0; i < n; i++) this.come(shop) }
    })
  }
  grow() {
    const { grow } = this.cfg
    if (!grow) return
    this.wants = this.waiting ? this.wants + 1 : 0
    const coming = this.up.filter((r) => r.state === 'opening').length
    if (this.wants < 30 || coming >= this.waiting || this.up.length >= grow[1]) return
    const hook = [0, 2, 4].find((h) => !this.ropes[h])
    if (hook !== undefined) this.ropes[hook] = this.newRope(hook)
  }

  step(dt) {
    const { cfg } = this
    this.time += dt
    this.clock += dt
    if (cfg.loop && this.clock >= cfg.loop) { this.round++; return this.start() }
    this.crowds(dt)
    this.movePeople(dt)
    this.lend()
    this.arrive()
    this.moveRopes(dt)
    this.moveHands(dt)
    this.grow()
    if (this.recounting) this.recount()
    if (cfg.trying) this.think()
  }

  // ---- "Try it yourself"

  setRate(n) { this.rate = this.rates[0] = n; this.touched = true }
  setCount(n) { this.setSize(n); this.touched = true }
  setPool(on) {
    this.pool = on
    this.touched = true
    this.willForget = false
    if (on) return this.setSize(this.size)
    for (const r of this.ropes) if (r) { r.forget = false; if (r.state === 'pole') this.untie(r) }
  }
  // The next helper who has the bangles runs off. If nobody is there, somebody ties a free rope to the pole.
  forgetOne() {
    this.willForget = true
  }
  forgetSoon() {
    if (!this.willForget) return
    const r = this.ropes.find((x) => x?.stage === 'down' && !x.next && x.state === 'used') ?? (this.moving ? null : this.ropes.findLast((x) => x?.state === 'free' && !x.next))
    if (!r) return
    this.willForget = false
    if (r.state === 'free') this.tieToPole(r)
    else r.forget = true
  }
  tap(r) { this.untie(r); this.touched = true }

  // Does somebody wait long just now, or was somebody sent away?
  get trouble() { return this.people.some((p) => this.sad(p) || (this.pool && this.waits(p) && p.waited >= 3.5)) }
  // After each click a copy of this shop runs ahead. It shows if the crowd of now brings trouble again and again,
  // or if there is only trouble from before, and when that is over. So the message never has to change its mind.
  lookAhead() {
    const copy = Object.assign(Object.create(Sim.prototype), structuredClone({ ...this, cfg: null, log: [], ahead: null }), { cfg: this.cfg, isCopy: true, willForget: false })
    for (const r of copy.ropes) if (r) r.forget = false
    let first = Infinity
    let end = -1
    let calm = false // nobody was left, so all trouble after that comes from the crowd of now
    let again = false
    for (let t = 0; t < AHEAD && !again; t += 1 / 60) {
      if (copy.trouble) { first = Math.min(first, t); end = t; again = calm || t > 45 } else if (!copy.here) calm = true
      copy.step(1 / 60)
    }
    this.ahead = { at: this.clock, first: first < READ + 0.05 ? 0 : first, end, again }
  }
  look() {
    const n = this.size
    if (this.pool && this.lostRopes) return this.goodRopes().length ? 'forgot' : 'allForgot'
    if (!this.rate && !this.here && !this.trouble) return this.pool ? 'ready' : 'nobody'
    if (this.pool && n > 4) return 'many'
    const fine = this.pool ? 'good' : 'new'
    const now = () => {
      const { at, first, end, again } = this.ahead
      const t = this.clock - at
      if (again) return t < first ? fine : !this.pool ? 'full' : n < 4 ? 'few' : 'crowd'
      return t > end || (!this.pool && t < first) ? fine : this.pool ? 'clearing' : 'full'
    }
    if (!this.ahead || this.touched) this.lookAhead()
    else if (this.trouble && now() === fine) {
      // Somebody is about to forget a rope: the message about that comes in a moment.
      if (this.mood !== fine && (this.willForget || this.ropes.some((r) => r?.forget))) return this.mood
      if (this.clock - this.ahead.at > 1) this.lookAhead()
    }
    return now()
  }
  // A new message comes at once after a click, or when there is something to tap. All others stay long enough to be read.
  think() {
    this.forgetSoon()
    if (this.pool && this.up.length < this.size) this.setSize(this.size) // a hook that was not free a moment ago
    if (this.isCopy) return
    const now = this.look()
    const atOnce = this.touched || [now, this.mood].some((m) => ['forgot', 'allForgot'].includes(m))
    if (now !== this.mood && (atOnce || this.clock - this.moodAt >= READ)) { this.mood = now; this.moodAt = this.clock }
    if (this.touched) this.moodAt = this.clock
    this.touched = false
  }
  get curtain() {
    const { loop } = this.cfg
    if (!loop) return 0
    return Math.max(0, 1 - (loop - this.clock) / CUT, this.round ? 1 - this.clock / CUT : 0)
  }
  // Seconds for one basket: the last ones, or one that is already on its way for longer.
  get trip() {
    const past = this.trips.length ? this.trips.reduce((a, b) => a + b, 0) / this.trips.length : 0
    return past && Math.max(past, ...this.ropes.map((r) => (this.busy(r) ? this.clock - r.left0 : 0)))
  }
}
