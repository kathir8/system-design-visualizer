// A round road with 24 homes. Milk booths stand in the park in the middle, and each home gets its milk at one of them.
// A booth can only give milk with the card of the home. Without it, the booth has to phone the milk office.
// In the computer: keys on a ring, cache servers with copies, and the database behind them. No drawing code in here.
export const HOMES = 24
export const DOOR = 0.5 // seconds from the home to the road
export const TURN = 0.9 // seconds from the board on the road to the line
export const CROSS = 1.7 // seconds from the home straight to the line, when no boards are used
export const LEAVE = 1.4
export const SPEED = 3 // homes on the road in a second
const SPACE = 0.42 // nobody walks closer behind another one, in homes
const OLD = 6 // seconds until a card that is not needed any more is thrown away
const STAY = 5 // a live message stays at least this long

// Where the boards of each booth stand: 7.5 is between home 7 and home 8. The road goes around, so after 24 comes 1.
export const ONE = [[7.5], [15.5], [24.5], [19.5]]
export const LUCK = [[14.5], [16.5], [18.5], [4.5]]
export const MANY = [[1.5, 9.5, 12.5, 22.5], [2.5, 14.5, 18.5, 24.5], [5.5, 11.5, 13.5, 20.5], [3.5, 7.5, 10.5, 16.5]]
export const BLOCK = 2 // in the list of the office, two homes next to each other always stay together
export const RING = ['ring', 'many', 'limit'] // rules that use the boards

// A small sum that always gives the same answer for the same home and booth.
const mix = (a, b) => {
  let x = Math.imul(a * 73 + b * 1009 + 17, 0x9e3779b1) >>> 0
  x = Math.imul(x ^ (x >>> 15), 0x85ebca6b) >>> 0
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0
  return ((x ^ (x >>> 16)) >>> 0) % 1000
}
export const score = (home, booth) => mix(home + 111, booth + 4)
// The lucky draw: when booth number k + 1 opens, one of k + 1 homes wins and goes to it.
const drawn = (home, count) => {
  let at = 0
  for (let k = 1; k < count; k++) if (WINS[k].includes(home)) at = k
  return at
}
const WINS = [[], [2, 3, 6, 7, 10, 12, 13, 16, 17, 20, 21, 24], [1, 3, 5, 10, 11, 16, 19, 24], [4, 7, 10, 18, 19, 20]]

export class Sim {
  constructor(cfg = {}) {
    // rule: count, ring, many, limit, score, draw or list. open: how many booths are open at the start.
    this.cfg = { rule: 'ring', open: 3, room: cfg.open ?? 3, rate: 1.5, serve: 0.8, call: 1.5, patience: 14, limit: 3, think: 0.5, ...cfg }
    const c = this.cfg
    this.time = 0
    this.trying = Boolean(c.trying)
    this.rule = c.rule
    this.rate = c.rate
    this.hot = c.hot ?? 0 // this home sends one child after another
    this.seed = c.seed ?? 5
    this.booths = Array.from({ length: c.room }, (_, i) => ({ i, up: i < c.open, line: [], cards: new Map(), job: null, say: null, served: 0 }))
    this.list = Array.from({ length: HOMES / BLOCK }, (_, k) => k % c.open)
    this.busy = 0 // how much the phone was used in the last seconds, from 0 to 1
    this.calls = [] // booths that phone the office. Only the first one is spoken to.
    this.people = []
    this.done = 0
    this.lost = 0
    this.called = 0
    this.sentOn = 0 // children who found a full booth and walked on
    this.moved = null // the last change: which homes got another booth
    this.bag = []
    this.next = 0.2
    this.hotNext = 0.6
    this.id = 0
    this.events = (c.events ?? []).map((e) => ({ ...e, next: e.at }))
    this.learn()
    for (let h = 1; h <= HOMES; h++) this.booths[this.owner(h)]?.cards.set(h, { used: 0 })
    this.mood = 'fine'
    this.moodAt = 0
    // The picture starts when the first children are already on their way.
    for (let i = 0; i < (c.before ?? 6) * 60; i++) this.move(1 / 60)
    this.time = 0
    this.done = 0
    this.booths.forEach((b) => { b.served = 0 })
  }

  random() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0
    return ((this.seed ^ (this.seed >>> 14)) >>> 0) / 4294967296
  }

  get waiting() { return this.people.filter((p) => p.phase === 'line').length }
  // The homes that got another booth a short time ago, so the picture can show them.
  get changed() { return this.moved && this.time - this.moved.at < 9 ? this.moved.homes : [] }
  get running() { return this.booths.filter((b) => b.up) }
  get boards() { return this.signs }
  findBoards() {
    const places = this.cfg.boards ?? (this.rule === 'many' ? MANY : ONE)
    return RING.includes(this.rule) ? places.slice(0, this.booths.length).flatMap((l, i) => l.map((at) => ({ at, booth: i, up: this.booths[i].up }))).sort((a, b) => a.at - b.at) : []
  }

  // The next board on the road after a place. `not` are booths to walk past.
  board(at, not = []) {
    const list = this.boards.filter((b) => b.up && !not.includes(b.booth))
    return list.find((b) => b.at >= at) ?? list[0]
  }

  // Which booth belongs to this home right now?
  owner(home) { return this.map[home] }

  // The answer for all homes. It only changes when a booth opens or closes, or when the rule changes.
  learn() {
    this.signs = this.findBoards()
    this.map = Array.from({ length: HOMES + 1 }, (_, h) => (h ? this.find(h) : -1))
  }

  find(home) {
    const up = this.running.map((b) => b.i)
    // These two rules do not know that a booth in the middle is closed.
    if (this.rule === 'draw') return drawn(home, this.drawCount ?? this.cfg.open)
    if (this.rule === 'list') return this.list[Math.floor((home - 1) / BLOCK)]
    if (!up.length) return -1
    if (this.rule === 'count') return up[(home - 1) % up.length]
    if (this.rule === 'score') return up.reduce((a, b) => (score(home, b) > score(home, a) ? b : a))
    return this.board(home).booth
  }

  homesOf(i) { return Array.from({ length: HOMES }, (_, k) => k + 1).filter((h) => this.owner(h) === i) }

  // Every change goes through here, so the picture knows which homes have another booth now.
  change(work) {
    const before = Array.from({ length: HOMES }, (_, k) => this.owner(k + 1))
    work()
    this.learn()
    const homes = before.map((b, k) => (this.owner(k + 1) !== b ? k + 1 : 0)).filter(Boolean)
    this.moved = { homes, at: this.time }
    for (const b of this.booths) if (!b.up) this.shut(b)
    // Whoever is still walking to a closed booth, or to a board that is not the next one any more, looks for the way again.
    for (const p of this.people) if (p.phase === 'road') this.aim(p)
      else if ((p.phase === 'straight' || p.phase === 'turn') && !this.booths[p.booth].up && this.owner(p.home) !== p.booth) this.again(p)
  }

  get stubborn() { return this.rule === 'draw' || this.rule === 'list' }

  open(i, up = true) {
    const b = this.booths[i]
    if (!b || b.up === up) return
    this.change(() => {
      b.up = up
      if (this.rule === 'draw' && !this.cfg.stays) this.drawCount = this.booths.filter((x) => x.up).length
    })
  }

  toggle(i) { this.open(i, !this.booths[i].up) }
  setRule(rule) { if (rule !== this.rule) this.change(() => { this.rule = rule }) }
  setRate(rate) { this.rate = rate }
  setHot(home) { this.hot = home; this.hotNext = 0 }
  setList(list) { this.change(() => { this.list = [...list] }) }

  // A closed booth has no cards. Its line goes on to another booth.
  shut(b) {
    b.cards.clear()
    b.job = null
    b.say = null
    this.calls = this.calls.filter((x) => x !== b)
    for (const p of [...b.line]) if (this.owner(p.home) !== b.i) this.again(p)
  }

  again(p) {
    const old = this.booths[p.booth]
    old.line = old.line.filter((x) => x !== p)
    p.from = { phase: p.phase, booth: p.booth, spot: p.spot, t: p.t, at: p.at, home: p.home, from: p.phase === 'line' ? null : p.from }
    p.t = 0
    p.since = 0
    if (RING.includes(this.rule)) {
      // Back to the board, and on along the road.
      p.phase = 'back'
      if (p.at === undefined || p.at === null) p.at = p.home
    } else this.straight(p)
  }

  straight(p) {
    const to = this.owner(p.home)
    p.phase = to < 0 ? 'door' : 'straight'
    p.t = 0
    if (to < 0) return
    this.join(p, to)
  }

  join(p, to) {
    p.booth = to
    const b = this.booths[to]
    b.line.push(p)
    p.spot = b.line.length - 1
  }

  aim(p) {
    // Somebody who already knows the booth with the shortest line goes only there, as long as it is open.
    if (p.goal !== undefined && !this.booths[p.goal].up) { p.goal = undefined; p.past = [] }
    const b = this.board(p.at, p.goal === undefined ? p.past : this.booths.filter((x) => x.i !== p.goal).map((x) => x.i))
    p.to = b ?? null
  }

  come(home) {
    this.people.push({ id: ++this.id, home, phase: 'door', t: 0, at: home, past: [], spot: 0, since: 0, booth: -1, look: this.id, from: null, checked: 0 })
  }

  do(e) {
    if (e.do === 'open') this.open(e.booth)
    if (e.do === 'close') this.open(e.booth, false)
    if (e.do === 'rate') this.setRate(e.rate)
    if (e.do === 'hot') this.setHot(e.home)
    if (e.do === 'list') this.setList(e.list)
  }

  step(dt) {
    for (const e of this.events) if (this.time >= e.next) { this.do(e); e.next = e.every ? e.next + e.every : Infinity }
    this.move(dt)
    this.setMood()
  }

  move(dt) {
    this.time += dt
    // Every home sends a child, in a mixed order, and each home has one turn before the next round.
    this.next -= dt * this.rate
    while (this.next <= 0) {
      if (!this.bag.length) this.bag = Array.from({ length: HOMES }, (_, k) => k + 1).sort((a, b) => a - b).map((h) => [this.random(), h]).sort((a, b) => a[0] - b[0]).map((x) => x[1])
      // Never two children of one home at the same door.
      const at = this.bag.findLastIndex((h) => !this.people.some((p) => p.phase === 'door' && p.home === h))
      const home = this.bag.splice(at, 1)[0]
      if (home !== this.hot) this.come(home)
      this.next += 0.75 + this.random() * 0.5
    }
    if (this.hot) {
      this.hotNext -= dt
      if (this.hotNext <= 0) { this.come(this.hot); this.hotNext += this.cfg.hotEvery ?? 0.75 }
    }
    const ring = RING.includes(this.rule)
    const road = this.people.filter((p) => p.phase === 'road')
    const free = (at) => road.every((q) => Math.abs(((q.at - at + HOMES * 1.5) % HOMES) - HOMES / 2) > SPACE)
    for (const p of [...this.people]) {
      p.t += dt
      if (p.phase === 'door') {
        // Nothing is open: the child waits a moment and goes in again with nothing.
        if (!this.running.length && !this.stubborn) {
          p.shut = (p.shut ?? 0) + dt
          if (p.shut > 3) { p.from = { phase: 'door', home: p.home }; p.phase = 'leave'; p.how = 'gaveUp'; p.t = 0; this.lost++ }
          continue
        }
        // With a score for each booth, a child first compares all of them.
        if (this.rule === 'score' && p.t > DOOR && this.running.length) { p.checked += dt / this.cfg.think; if (p.checked < this.running.length * (this.cfg.each ?? 1)) continue }
        if (p.t < DOOR) continue
        if (!ring) { p.from = { phase: 'door', home: p.home }; this.straight(p) } else if (free(p.home)) { p.phase = 'road'; p.at = p.home; p.t = 0; road.push(p); this.aim(p) }
      } else if (p.phase === 'back') {
        if (p.t < TURN || !this.running.length || !free(p.at)) continue
        if (!ring) { this.straight(p); continue }
        p.phase = 'road'; p.t = 0; p.booth = -1; p.past = []; p.goal = undefined; road.push(p); this.aim(p)
      } else if (p.phase === 'road') {
        if (!ring) { p.from = { phase: 'road', at: p.at }; this.straight(p); continue }
        if (!p.to) { this.aim(p); if (!p.to) continue }
        const far = (p.to.at - p.at + HOMES) % HOMES
        if (far > SPEED * dt) { p.at = ((p.at - 1 + SPEED * dt) % HOMES) + 1; continue }
        p.at = p.to.at
        const b = this.booths[p.to.booth]
        const others = this.running.filter((x) => !p.past.includes(x.i) && x !== b)
        // A full booth sends the child on to the next board.
        if (this.rule === 'limit' && p.goal === undefined && b.line.length >= this.cfg.limit && others.length) { p.past.push(b.i); this.sentOn++; this.aim(p); continue }
        // All booths are full: the one with the shortest line has to take it.
        if (p.goal === undefined && p.past.length && !others.length && b.line.length >= this.cfg.limit) {
          const least = this.running.reduce((x, y) => (y.line.length < x.line.length ? y : x))
          if (least !== b) { p.goal = least.i; this.aim(p); continue }
        }
        p.phase = 'turn'; p.t = 0; p.from = { phase: 'road', at: p.at }
        this.join(p, b.i)
      } else if ((p.phase === 'turn' && p.t >= TURN) || (p.phase === 'straight' && p.t >= CROSS)) { p.phase = 'line'; p.t = 0; p.from = null }
      else if (p.phase === 'line') p.since += dt
      else if (p.phase === 'leave' && p.t >= LEAVE) this.people.splice(this.people.indexOf(p), 1)
      if (p.phase === 'line' || p.phase === 'turn' || p.phase === 'straight') {
        const want = this.booths[p.booth].line.indexOf(p)
        p.spot = Math.max(want, p.spot - dt * Math.max(4.5, 2 * (p.spot - want))) // a big gap closes faster, so an open booth never stands still
      }
    }
    for (const b of this.booths) this.work(b, dt)
    this.phone(dt)
    this.busy += ((this.calls.length ? 1 : 0) - this.busy) * Math.min(1, dt / 2)
  }

  work(b, dt) {
    // Whoever waited too long goes home with nothing, but not the first in the line, who is next.
    // At a closed door nobody waits long.
    const patience = b.up ? this.cfg.patience : 4
    for (const p of [...b.line]) if (p.phase === 'line' && p.since > patience && b.job?.p !== p && !(b.up && b.line[0] === p)) this.leave(b, p, 'gaveUp')
    if (b.say && this.time > b.say.until) b.say = null
    if (!b.up) return
    for (const [home, card] of b.cards) {
      if (this.owner(home) === b.i || b.line.some((p) => p.home === home)) { card.used = this.time; continue }
      if (this.time - card.used > (this.cfg.old ?? OLD)) b.cards.delete(home)
    }
    const p = b.line[0]
    if (!b.job && p?.phase === 'line' && p.spot < 0.3) {
      b.job = { p, how: b.cards.has(p.home) ? 'milk' : 'call', t: 0 }
      if (b.job.how === 'call') { this.calls.push(b); this.called++ }
    }
    if (b.job?.how === 'milk') {
      b.job.t += dt
      if (b.job.t >= this.cfg.serve) { b.job = null; b.served++; b.say = { home: p.home, until: this.time + 0.6 }; this.leave(b, p, 'got') }
    }
  }

  phone(dt) {
    const b = this.calls[0]
    if (!b) return
    b.job.t += dt
    if (b.job.t < this.cfg.call) return
    this.calls.shift()
    b.cards.set(b.job.p.home, { used: this.time, fresh: this.time })
    b.job = { p: b.job.p, how: 'milk', t: 0 }
  }

  leave(b, p, how) {
    b.line = b.line.filter((x) => x !== p)
    p.from = { phase: 'line', booth: b.i, spot: p.spot }
    p.phase = 'leave'
    p.how = how
    p.t = 0
    if (how === 'got') this.done++
    else this.lost++
  }

  setMood() {
    if (!this.trying) return
    const now = this.feel()
    if (now === this.mood) { this.moodAt = this.time; return }
    // A new message comes only when the old one had time to be read.
    if (now !== this.wish) { this.wish = now; this.wishAt = this.time }
    // Some messages are not true any more at the moment of the click.
    const quick = now === 'closedAll' || this.mood === 'closedAll' || (this.mood === 'uneven' && this.rule !== 'ring') || (this.mood === 'hot' && !this.hot) || (this.mood === 'fineCount') !== (this.rule === 'count') && this.mood.startsWith('fine')
    if (this.time - (this.shown ?? -9) >= (quick ? 1 : STAY) && (quick || this.time - this.wishAt >= 1.5)) { this.mood = now; this.shown = this.time }
  }

  feel() {
    const up = this.running
    if (!up.length) return 'closedAll'
    const lines = up.map((b) => b.line.length)
    const longest = up[lines.indexOf(Math.max(...lines))]
    const share = this.homesOf(longest.i).length / HOMES
    // How many homes have no card at their booth yet?
    const without = Array.from({ length: HOMES }, (_, k) => k + 1).filter((h) => !this.booths[this.owner(h)].cards.has(h)).length
    // With long lines, the phone is only the problem while it is really used.
    if (without > 9 && (Math.max(...lines) < 5 || this.busy > (this.mood === 'most' ? 0.6 : 0.75))) return 'most'
    if (without >= 2 && Math.max(...lines) < 5) return this.moved.homes.length > 9 ? 'most' : 'few'
    if (this.hot && longest.line.length >= 4 && this.owner(this.hot) === longest.i) return 'hot'
    // A message about long lines stays until the lines are really shorter, so it does not jump to and fro.
    const now = this.mood
    const all = lines.reduce((a, b) => a + b, 0) / lines.length
    if (Math.max(...lines) >= (['long', 'uneven', 'crowd', 'crowdAll'].includes(now) ? 4 : 5)) {
      if (up.length > 1 && Math.min(...lines) >= 2 && all >= (now.startsWith('crowd') ? 3 : 5)) return up.length < this.booths.length ? 'crowd' : 'crowdAll'
      if (this.rule === 'ring' && up.length > 1 && share > 1.4 / up.length) return 'uneven'
      return 'long'
    }
    return this.rule === 'count' ? 'fineCount' : up.length === 1 ? 'fineOne' : 'fine'
  }
}
