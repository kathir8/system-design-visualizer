// The bag counters of a big shop. Every bag gets a token with a number, and a rule says which counter keeps it.
// No drawing code in here. Counters stand in columns; the list at the door, if there is one, stands in column 0.
export const WALK = 0.9
export const LEAVE = 1.5
export const SPEED = 1.5 // columns in a second, for a helper who carries a bag to another counter
const UP = 0.35 // seconds from the shelf up to the road, and the same down again
const LONG = 11
const STAY = 3 // a live message stays at least this long
export const GROUP = 20 // how many numbers belong to one counter when they are kept in groups

// Where somebody is right now. From there they walk on.
const still = ({ phase, shop, place, from, t, slot }) => ({ phase, shop, place, from, t, slot })

export class Sim {
  constructor(cfg = {}) {
    // rule: one, any, range, hash, list, gate or kind. numbers: 'count' goes up, 'box' takes any free number of 1 to 60.
    this.cfg = { shops: 3, room: cfg.shops ?? 3, rule: 'hash', numbers: 'count', next: 41, rate: 0.9, serve: 0.72, look: 1.7, stay: 12, patience: 9, start: 12, space: 12, ...cfg }
    const c = this.cfg
    this.time = 0
    this.trying = Boolean(c.trying)
    this.rule = c.rule
    this.count = c.shops // how many counters the rule uses
    this.rate = c.rate
    this.seed = c.seed ?? 7
    this.shops = Array.from({ length: c.room }, (_, i) => this.box(i, i < c.shops))
    this.list = this.rule === 'list' ? this.box('list', true) : null // somebody at the door who writes down where each bag is
    this.people = []
    this.out = [] // people who are in the shop now and come back for their bags
    this.items = [] // every bag that is on a shelf or on the way between two shelves
    this.moves = []
    this.next = c.next
    this.edge = null // with number groups: from this number on, the last counter is used
    this.ids = 0
    this.done = this.lost = this.gaveUp = this.full = this.got = this.kept = this.asked = this.found = this.moved = this.searched = 0
    this.came = [0, 0, 0] // new people at each gate, or with each kind of thing
    this.took = Array(c.room).fill(0) // new bags that each counter took
    this.plan = null // the last change of the number of counters: { move, of }
    this.lastFull = this.lastCrowd = this.lastHot = this.planned = -99
    this.nextNew = 0.3
    this.events = (c.events ?? []).map((e) => ({ ...e, next: e.at }))
    this.moodId = 'fine'
    this.moodSince = -99
    // Where a token can get lost, one bag is red with a star. Later its owner comes without the token.
    this.searches = this.trying || this.events.some((e) => e.do === 'search')
    this.fill(c.start)
    if (c.old) this.next = c.next // the bags from the morning have small numbers
  }
  box(i, up) { return { i, up, line: [], say: null } }
  roll() { this.seed = (this.seed * 48271) % 2147483647; return this.seed / 2147483647 }
  pick(list) { return list[Math.floor(this.roll() * list.length)] }

  // ---- the rule ----
  home(item, count = this.count) {
    switch (this.rule) {
      case 'one': return 0
      case 'range': return this.edge !== null && count > 3 && item.n >= this.edge ? 3 : Math.min(2, Math.floor((item.n - 1) / GROUP))
      case 'hash': return (item.n - 1) % count
      case 'gate': return item.gate
      case 'kind': return item.kind
      default: return item.at // any, list: only where it is
    }
  }
  // Which numbers a counter keeps, to write on its plate.
  plate(i) {
    if (this.rule === 'range') {
      if (i === 3) return this.edge === null ? null : { from: this.edge }
      if (i < 2 || this.cfg.numbers === 'box') return { from: i * GROUP + 1, to: (i + 1) * GROUP }
      return this.count > 3 && this.edge !== null ? { from: 41, to: this.edge - 1 } : { from: 41 }
    }
    return this.rule === 'hash' && i < this.count ? { every: [1, 2, 3].map((k) => i + 1 + (k - 1) * this.count) } : null
  }
  on(i) { return this.items.filter((x) => x.at === i && !x.moving) }
  freeCell(i) {
    const used = new Set(this.items.filter((x) => x.at === i).map((x) => x.cell))
    for (let k = 0; k < this.cfg.space; k++) if (!used.has(k)) return k
    return -1
  }
  number() {
    if (this.cfg.numbers !== 'box') return this.next++
    return this.pick(this.free())
  }
  // The tokens that are in the box now.
  free() {
    const used = new Set([...this.items, ...this.people.flatMap((p) => p.items)].map((x) => x.n))
    return Array.from({ length: 3 * GROUP }, (_, k) => k + 1).filter((n) => !used.has(n))
  }
  // Four people who came together get four numbers in a row.
  together() {
    const four = Array.from({ length: 4 }, () => this.item())
    if (this.cfg.numbers !== 'box') return four
    const free = this.free()
    const from = this.pick(free.filter((n) => (n - 1) % GROUP < GROUP - 3 && [1, 2, 3].every((k) => free.includes(n + k))))
    if (!from) return null
    four.forEach((x, k) => { x.n = from + k })
    return four
  }
  // In some scenes the token is given at the counter. In the others people have it before, because it says where to go.
  get late() { return ['one', 'any', 'gate', 'kind'].includes(this.rule) }
  item(gate = 0, kind = 0, now = !this.late) { return { id: ++this.ids, n: now ? this.number() : null, at: null, cell: -1, gate, kind: this.rule === 'kind' ? kind : null, moving: false, star: this.searches && !this.everything.some((x) => x.star) } }
  // Every bag that is here: on a shelf, on the way, or in somebody's hand.
  get everything() { return [...new Set([...this.items, ...this.people.flatMap((p) => p.items), ...this.out.flatMap((o) => o.items)])] }

  // The picture starts in the middle of the day: some bags are here already.
  fill(many) {
    const c = this.cfg
    for (let k = 0; k < many; k++) {
      const x = this.item(k % 3, k % 3, true)
      x.star = this.searches && k === many - 1
      if (c.old) x.n = 1 + ((k * 7) % (2 * GROUP)) // bags from the morning, with small numbers
      x.at = this.rule === 'any' || this.rule === 'list' ? k % this.count : this.home(x)
      x.cell = this.freeCell(x.at)
      if (x.cell < 0) continue
      this.items.push(x)
      this.out.push({ items: [x], back: 1 + (k + this.roll()) * (c.oldFor ?? c.stay) / many })
    }
  }

  // ---- time ----
  step(dt) {
    this.time += dt
    for (const e of this.events) if (this.time >= e.next) { e.next += e.every; this.happen(e) }
    this.come(dt)
    this.carry(dt)
    for (const s of this.boxes) this.serve(s, dt)
    for (const p of [...this.people]) this.move(p, dt)
    this.setMood()
  }
  get boxes() { return this.list ? [this.list, ...this.shops] : this.shops }
  get waiting() { return this.people.filter((p) => p.phase === 'line' && !p.runner).length }
  // For each bag that somebody got back: how many counters were asked?
  get asks() { return this.found ? this.asked / this.found : 0 }
  happen(e) {
    if (e.do === 'search' && !this.search()) e.next = this.time + 0.3 // the red bag is not on a shelf yet
    if (e.do === 'shops') this.setCount(e.count)
    if (e.do === 'close') this.close(this.shops[e.shop])
    if (e.do === 'open') this.shops.forEach((s) => { if (s.i < this.count) s.up = true })
    if (e.do === 'group') { const items = this.together(); if (items) this.enter({ act: 'put', items, guide: true }) }
    if (e.do === 'rate') this.rate = e.rate
    if (e.do === 'share') this.cfg.share = e.share
  }
  come(dt) {
    this.nextNew -= dt
    if (this.nextNew <= 0) {
      this.nextNew = (0.7 + 0.6 * this.roll()) / this.rate
      // `share` says how many come through each gate, or bring each kind of thing.
      const share = this.cfg.share ?? [1, 1, 1]
      let r = this.roll() * share.reduce((a, b) => a + b, 0)
      let which = share.findIndex((x) => (r -= x) < 0)
      if (which < 0) which = 0
      this.came[which]++
      this.enter({ act: 'put', items: [this.item(which, which)] })
    }
    for (const o of [...this.out]) {
      if (o.back > this.time) continue
      this.out.splice(this.out.indexOf(o), 1)
      this.enter({ act: 'get', items: o.items, guide: o.guide })
    }
  }

  // ---- people ----
  enter({ act, items, guide = false }) {
    const p = { id: ++this.ids, look: this.ids % 5, act, items, guide, phase: 'line', from: null, t: 0, at: 0, age: 0, seen: [], left: [...items], place: 0, shop: 0 }
    this.people.push(p)
    this.list ? this.join(p, this.list) : this.go(p)
  }
  // The next counter this person has to go to.
  go(p) {
    if (this.rule === 'any') {
      const open = this.shops.filter((s) => s.up)
      if (p.act === 'put') return this.join(p, open.reduce((a, b) => (b.line.length - a.line.length || this.on(b.i).length - this.on(a.i).length) < 0 ? b : a))
      return this.join(p, this.pick(open.filter((s) => !p.seen.includes(s.i))))
    }
    this.join(p, this.shops[this.home(p.left[0])])
  }
  join(p, s, front = false) {
    p.from = p.from || p.phase !== 'line' || p.joined ? still(p) : null
    p.joined = true
    p.phase = 'line'
    p.t = 0
    p.at = 0
    p.shop = s.i
    if (front && s.line.length) s.line.splice(1, 0, p)
    else s.line.push(p)
    p.place = s.line.indexOf(p)
    if (p.act === 'put' && p.place >= LONG) p.age = this.cfg.patience // nobody new stands behind such a long line
  }
  boxOf(p) { return p.shop === 'list' ? this.list : this.shops[p.shop] }
  drop(p) { const s = this.boxOf(p); s.line = s.line.filter((x) => x !== p) }
  move(p, dt) {
    p.t += dt
    if (p.phase === 'leave') { if (p.t > LEAVE) this.people = this.people.filter((x) => x !== p); return }
    if (p.phase === 'back') return p.t > WALK && this.back(p)
    if (p.phase === 'help') return
    const i = this.boxOf(p).line.indexOf(p)
    p.place += Math.max(-dt * 4, Math.min(dt * 4, i - p.place))
    p.age += dt
    if (p.runner || p.at > 0) return
    // New people go home when the line is too slow. Who wants a bag back waits, and comes again later if the counter is closed.
    const closed = !this.boxOf(p).up
    const box = this.boxOf(p)
    if (this.time - (box.left ?? -9) < 0.5) return // not all in the same moment
    if (p.act === 'put' && p.t >= WALK && p.age > this.cfg.patience) {
      box.left = this.time
      this.gaveUp++
      if (!closed) this.trouble('lastCrowd', box)
      this.leave(p, 'gaveUp')
    } else if (p.act === 'get' && closed && p.age > this.cfg.patience * 1.3) {
      box.left = this.time
      this.out.push({ items: p.items, back: this.time + 9, guide: p.guide })
      this.leave(p, 'closed')
    }
  }
  // Somebody had to go. The live message says why.
  trouble(what, s) { this[what] = this.time; if (s.i === this.count - 1) this.lastHot = this.time }
  leave(p, how) {
    this.drop(p)
    if (['gaveUp', 'closed', 'full'].includes(how)) this.lost++
    else this.done++
    p.from = still(p)
    p.phase = 'leave'
    p.how = how
    p.t = 0
  }

  // ---- a counter works ----
  // While a counter carries bags away, its line waits.
  busy(s) { return this.moves.some((m) => m.from === s.i && m.t < 0 && !m.stuck) }
  secs(p) { return p.runner ? this.cfg.look : p.shop === 'list' ? this.cfg.ask ?? 0.5 : this.cfg.serve * (1 + 0.35 * (p.items.length - 1)) }
  serve(s, dt) {
    if (s.say && this.time > s.say.until) s.say = null
    const p = s.line[0]
    if (!p || !s.up || p.t < WALK || Math.abs(p.place) > 0.05 || this.busy(s)) return
    const m = p.act === 'get' && s !== this.list && this.moves.find((x) => p.items.includes(x.item))
    if (m) {
      if (m.t >= 0 || !m.stuck) return // the bag is on the way, or goes in a moment
      // There is no place for it here. So it is still at the old counter, and the person gets it there.
      if (m.from !== s.i) { this.drop(p); return this.join(p, this.shops[m.from]) }
      this.moves = this.moves.filter((x) => x !== m)
      m.item.moving = false
    }
    if (p.act === 'put' && s !== this.list && this.freeCell(s.i) >= 0) p.items.forEach((x) => { x.n ??= this.number() })
    p.at += dt
    if (p.at < this.secs(p)) return
    if (p.runner) return this.looked(s, p)
    if (s === this.list) return this.readList(p)
    p.act === 'put' ? this.put(s, p) : this.get(s, p)
  }
  speak(s, how, p, items = p.items) { s.say = { how, n: items[0]?.n, many: items.length, until: this.time + 1.1 } }
  // The bags that a person gives or gets at this counter. A guide has some for each counter.
  here(s, p) {
    if (p.act === 'get') return p.left.filter((x) => x.at === s.i)
    return this.rule === 'any' || this.rule === 'list' ? p.left : p.left.filter((x) => this.home(x) === s.i)
  }
  put(s, p) {
    const mine = this.here(s, p)
    for (const x of mine) {
      const cell = this.freeCell(s.i)
      if (cell < 0) {
        this.full++
        this.trouble('lastFull', s)
        this.speak(s, 'full', p)
        for (const y of p.items) this.items = this.items.filter((z) => z !== y)
        return this.leave(p, 'full')
      }
      x.at = s.i
      x.cell = cell
      this.items.push(x)
      this.took[s.i]++
    }
    this.speak(s, 'kept', p, mine)
    p.left = p.left.filter((x) => !mine.includes(x))
    if (p.left.length) return this.onward(s, p)
    this.kept += p.items.length
    this.out.push({ items: p.items, back: this.time + this.cfg.stay * (0.8 + 0.4 * this.roll()), guide: p.guide })
    this.leave(p, 'kept')
  }
  get(s, p) {
    p.seen.push(s.i)
    const mine = this.here(s, p)
    if (!mine.length) { this.speak(s, 'none', p); return this.onward(s, p) }
    this.items = this.items.filter((x) => !mine.includes(x))
    p.left = p.left.filter((x) => !mine.includes(x))
    this.speak(s, 'got', p, mine)
    if (p.left.length) return this.onward(s, p)
    this.asked += p.seen.length
    this.found++
    this.got += p.items.length
    this.leave(p, 'got')
  }
  onward(s, p) { this.drop(p); this.go(p) }
  // The list at the door says where a bag is, or where a new one may go.
  readList(p) {
    this.drop(p)
    p.age = 0
    if (p.act === 'put') {
      const open = this.shops.filter((s) => s.up && s.i < this.count)
      const load = (s) => this.on(s.i).length + s.line.filter((x) => x.act === 'put').length + (s.i === this.cfg.big ? 99 : 0)
      const s = open.length ? open.reduce((a, b) => (load(b) < load(a) ? b : a)) : this.shops[0]
      p.items.forEach((x) => { x.at = s.i })
    }
    this.speak(this.list, 'where', p)
    this.list.say.to = p.items[0].at
    this.join(p, this.shops[p.items[0].at])
  }

  // ---- somebody has lost the token ----
  // Nobody knows the number, so a helper goes to every counter at the same time.
  canLose() {
    if (this.people.some((p) => p.phase === 'help') || !this.shops.some((s) => s.up)) return []
    return this.out.filter((x) => x.items[0].star && !x.items[0].moving)
  }
  search() {
    const o = this.canLose()
    if (!o.length) return false
    const mine = this.pick(o)
    this.out = this.out.filter((x) => x !== mine)
    const x = mine.items[0]
    const p = { id: ++this.ids, look: this.ids % 5, act: 'get', items: mine.items, left: [], seen: [], phase: 'help', from: null, t: 0, at: 0, age: 0, place: 0, shop: 0, wait: 0, helper: 0 }
    this.people.push(p)
    for (const s of this.shops) {
      if (!s.up) continue
      const r = { id: ++this.ids, look: 0, act: 'look', items: [], left: [], seen: [], runner: p, phase: 'help', joined: true, from: null, t: 0, at: 0, age: 0, place: 0, shop: s.i }
      this.people.push(r)
      this.join(r, s, true)
      p.wait++
    }
    return true
  }
  looked(s, r) {
    const x = r.runner.items[0]
    r.has = x.at === s.i && !x.moving
    if (r.has) this.items = this.items.filter((y) => y !== x)
    s.say = { how: r.has ? 'found' : 'none', star: true, until: this.time + 1.1 }
    this.drop(r)
    r.from = still(r)
    r.phase = 'back'
    r.t = 0
  }
  // A helper is back. When all of them are back, the person knows the answer.
  back(r) {
    const p = r.runner
    this.people = this.people.filter((q) => q !== r)
    p.helper++
    p.has ||= r.has
    if (--p.wait > 0) return
    if (!p.has) {
      this.out.push({ items: p.items, back: this.time + 9 })
      this.lost++
      return this.leaveHelp(p, 'closed')
    }
    this.asked += p.helper
    this.found++
    this.got++
    this.done++
    this.searched++
    this.leaveHelp(p, 'got')
  }
  leaveHelp(p, how) { p.from = still(p); p.phase = 'leave'; p.how = how; p.t = 0 }

  // ---- bags go to another counter ----
  // Another rule, or another number of counters: every bag whose place is different now must be carried.
  sort() {
    if (['any', 'list'].includes(this.rule)) return // nobody has to carry anything: where a bag is, is written down or not known
    // A bag that did not start yet, and is right where it is, stays.
    for (const m of [...this.moves]) {
      if (m.t >= 0) continue
      m.to = this.home(m.item)
      if (m.to !== m.from) continue
      m.item.moving = false
      this.moves = this.moves.filter((x) => x !== m)
    }
    const waits = {}
    const wrong = this.items.filter((x) => this.home(x) !== x.at)
    for (const x of wrong) {
      if (x.moving) continue
      waits[x.at] = (waits[x.at] ?? 0) + 1
      this.send(x, -0.3 - 0.45 * waits[x.at])
    }
    this.plan = { move: wrong.length, of: this.items.length }
    this.planned = this.time
    // People go to the counter that is right now.
    for (const p of [...this.people]) {
      if (p.runner && p.phase === 'line' && p.shop >= this.count) this.looked(this.shops[p.shop], p) // this counter is not used any more
      if (p.phase !== 'line' || p.runner || this.home(p.left[0]) === p.shop) continue
      this.drop(p)
      this.join(p, this.shops[this.home(p.left[0])])
    }
  }
  send(item, t) { item.moving = true; this.moves.push({ item, from: item.at, to: this.home(item), t }) }
  carry(dt) {
    for (const m of [...this.moves]) {
      if (m.t < 0) {
        m.t = Math.min(0, m.t + dt)
        if (m.t < 0) continue
        // A closed counter gives nothing and takes nothing.
        if (!this.shops[m.from].up || !this.shops[m.to].up) { m.t = -0.05; m.stuck = true; continue }
        // Is there a place on the other shelf, and nobody just here on the road?
        const cell = this.freeCell(m.to)
        const dir = Math.sign(m.to - m.from)
        const near = this.moves.find((o) => o !== m && o.t > 0 && Math.sign(o.to - o.from) === dir && Math.abs(o.from + dir * SPEED * o.t - m.from) < 0.34)
        // `stuck` stays until the bag can really go. Until then its counter goes on serving people.
        if (cell < 0 || near) { m.t = -0.05; m.stuck = cell < 0 || !this.shops[near.to].up; continue }
        m.stuck = false
        m.item.at = m.to
        m.item.cell = cell
        this.moved++
      }
      if (!this.shops[m.to].up) continue // the helper waits on the road until the counter opens again
      m.t += dt
      if (m.t < this.trip(m)) continue
      m.item.moving = false
      this.moves.splice(this.moves.indexOf(m), 1)
      if (this.home(m.item) !== m.item.at) this.send(m.item, -0.4) // the rule has changed again on the way
    }
    for (const s of this.shops) if (s.i >= this.count && s.up && !s.line.length && !this.items.some((x) => x.at === s.i) && !this.moves.some((m) => m.from === s.i)) s.up = false
  }
  trip(m) { return 2 * UP + Math.abs(m.to - m.from) / SPEED }
  // Where the helper is: 0 to 1 up, then along the road, then down.
  static way(m) {
    const far = Math.abs(m.to - m.from) / SPEED
    if (m.t < UP) return { up: m.t / UP, along: 0 }
    if (m.t < UP + far) return { up: 1, along: (m.t - UP) / far }
    return { up: Math.max(0, 1 - (m.t - UP - far) / UP), along: 1 }
  }

  // ---- "Try it yourself", and the events of the steps ----
  close(s) { if (s) s.up = false }
  toggle(i) {
    const s = this.shops[i]
    if (i >= this.count) return
    s.up = !s.up
    for (const p of s.line) p.age = Math.min(p.age, 1)
    this.moodSince = -99
  }
  setCount(k) {
    if (k === this.count) return
    // With number groups only the new numbers go to the new counter.
    if (k > this.count) { this.edge = this.next; for (let i = this.count; i < k; i++) this.shops[i].up = true } else {
      this.edge = null
      for (let i = k; i < this.count; i++) this.shops[i].up = true // it must give its bags to the others first
    }
    this.count = k
    this.sort()
    this.moodSince = -99
  }
  setRule(r) {
    if (r === this.rule) return
    this.rule = r
    if (r === 'range') this.edge = this.count > 3 ? this.next : null
    this.sort()
    this.moodSince = -99
  }
  setRate(r) { this.rate = r; this.nextNew = Math.min(this.nextNew, 1 / r) }
  get wants() {
    const ago = (t) => this.time - t
    const mine = this.shops.filter((s) => s.i < this.count)
    const closed = mine.filter((s) => !s.up)
    const long = mine.map((s) => s.line.filter((p) => !p.runner).length)
    if (closed.length === mine.length) return 'closedAll'
    // With number groups, the first counters can be closed when their last bag is gone.
    const idle = this.rule === 'range' && closed.every((s) => s.i < this.count - 1 && !s.line.length && !this.items.some((x) => x.at === s.i))
    if (closed.length > 1) return idle ? 'closedIdleMore' : 'closedMore'
    if (closed.length) return idle ? 'closedIdle' : 'closed'
    if (this.moves.length) return 'moving'
    if (this.people.some((p) => p.phase === 'help')) return 'search'
    if (this.rule === 'range') {
      const last = long.pop()
      const other = Math.max(...long)
      if (other >= 4) return 'before' // people whose numbers are from the time before the last counter opened
      return ago(this.lastHot) < 6 || (last >= 4 && last > 2 * other + 1) ? 'hot' : 'fineRange'
    }
    if (ago(this.lastFull) < 6) return this.count > 3 ? 'fullAll' : 'full'
    if (ago(this.lastCrowd) < 6) return this.count > 3 ? 'crowdAll' : 'crowd'
    return Math.max(...long) >= 6 ? 'long' : 'fine'
  }
  setMood() {
    const id = this.wants
    // A message stays long enough to be read. But “all good” must not stay when something goes wrong.
    const good = (x) => x === 'fine' || x === 'fineRange'
    if (id === this.moodId || this.time - this.moodSince < (good(this.moodId) && !good(id) ? 1 : STAY)) return
    this.moodId = id
    this.moodSince = this.time
  }
  get mood() { return this.moodId }
}
