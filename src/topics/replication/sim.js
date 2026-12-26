// Three shops keep the same book. The book says for each house who lives there, or that it is free.
// No drawing code in here. Shop 0 is in the middle, shop 1 is on the left and shop 2 is on the right.
export const HOUSES = 4
export const ELECT = 4 // seconds until another shop becomes the main shop
const NAMES = ['Meena', 'Ravi', 'Devi', 'Arun', 'Geeta', 'Kumar', 'Anu', 'Mani', 'Sita', 'Bala']
const FIRST = [null, 'Latha', null, 'Babu'] // who lives in each house at the start
export const WALK = 0.9
export const LEAVE = 1.5
const STAY = 3 // a live message stays at least this long

// Where somebody is right now. From there they walk on.
const still = ({ phase, shop, place, slot, from, t }) => ({ phase, shop, place, slot, from, t })

// Which way a helper goes: 1 is to the right, -1 is to the left.
const side = (from, to) => (to === 2 || from === 1 ? 1 : -1)

const newBook = () => FIRST.map((who) => ({ who, v: 1 }))

export class Sim {
  constructor(cfg = {}) {
    this.cfg = { shops: 3, read: 0.6, write: 0, near: 1.6, far: 1.6, pack: 0.3, wait: 'no', who: 'one', patience: 9, serve: 1.1, ...cfg } // serve: seconds at the desk
    this.time = 0
    this.trying = Boolean(cfg.trying)
    this.wait = this.cfg.wait
    this.read = this.cfg.read
    this.write = this.cfg.write
    this.shops = Array.from({ length: this.cfg.shops }, (_, i) => ({ i, up: true, has: true, wiped: false, book: newBook(), line: [], aside: [], say: null, crash: null }))
    this.main = 0
    this.noMain = 0 // seconds since the main shop closed
    this.truth = newBook() // the last change of each house for which somebody heard "Done"
    this.people = [] // everybody in the picture
    this.rides = [] // the helpers on their cycles
    this.road = true
    this.v = 1 // every change gets the next number
    this.ids = 0
    this.done = 0
    this.lost = 0 // went away with nothing
    this.gaveUp = 0
    this.old = 0 // old answers
    this.no = 0 // heard at once that the house is taken
    this.acks = 0 // changes that got a "Done"
    this.gone = 0 // changes that got a "Done" and are lost all the same
    this.news = null // { kind, who, h, at }: something that has just happened
    this.lastOld = this.lastCrowd = this.lastGone = -99
    this.owned = this.wipes = this.led = this.fixed = this.restored = 0 // looked at the own line, crossed-out books, new main shops, corrected lines, photos used
    this.wrote = [0, 0, 0] // changes written in each shop
    this.shut = -99 // when a shop or the road was closed the last time
    this.noMainEver = false
    this.names = 0
    this.turn = 0
    this.house = 0
    this.nextRead = 0.2
    this.nextWrite = this.cfg.firstWrite ?? 1.5
    this.pairs = 0
    this.events = (cfg.events ?? []).map((e) => ({ ...e, next: e.at }))
    this.crashAt = cfg.crash ? cfg.crash.after : null
    this.moodId = 'fine'
    this.moodSince = -99
  }

  // ---- what the picture and the tests ask ----
  get single() { return this.cfg.who === 'one' }
  get boss() { return this.single ? this.shops[this.main] : null }
  open(s) { return s.up && s.has }
  get openShops() { return this.shops.filter((s) => this.open(s)) }
  get waiting() { return this.people.filter((p) => p.phase === 'line' || p.phase === 'aside').length }
  // A line is old when somebody already heard "Done" for a newer one.
  oldRow(s, h) { return this.open(s) && !s.wiped && s.book[h].v < this.truth[h].v && !this.fight(s, h) }
  // Every shop may write: whoever wrote the last line did not know this one. It is not old, the two are in conflict.
  fight(s, h) { return this.cfg.who === 'all' && s.book[h].v < this.truth[h].v && this.truth[h].base < s.book[h].v }
  behind(s) { return this.open(s) ? s.book.filter((_, h) => this.oldRow(s, h)).length : 0 }
  get same() { return this.shops.every((s) => this.behind(s) === 0 && s.wiped === this.shops[0].wiped) }
  // What the sign above the shops says: [what, which shop, how many]
  get sign() {
    const open = this.openShops
    const wiped = open.filter((s) => s.wiped).length
    const none = this.shops.find((s) => s.up && !s.has)
    if (this.shops.length === 1) return none ? ['noBook'] : ['only']
    if (wiped) return ['wiped', 0, wiped]
    if (this.single && !this.open(this.boss)) return ['noMain']
    if (none) return ['empty', none.i + 1]
    if (open.some((s) => s.book.some((_, h) => this.fight(s, h)))) return ['differ']
    const late = this.shops.filter((s) => this.behind(s) > 0)
    if (late.length) return late.length > 1 ? ['lates', late.length] : ['late', late[0].i + 1, this.behind(late[0])]
    if (open.length < 2) return ['alone', (open[0]?.i ?? 0) + 1]
    if (open.some((s) => s.book.some((r) => r.next))) return ['waits']
    if (open.some((s) => s.book.some((r, h) => r.v !== open[0].book[h].v))) return ['differ']
    return open.length === 2 ? ['both'] : ['same']
  }
  // Nothing on the way, and nobody in the middle of a change.
  get settled() { return this.rides.length === 0 && this.same && !this.people.some((p) => p.kind === 'write' && p.phase === 'line' && p.at > 0) && !this.people.some((p) => p.phase === 'aside') && !this.shops.some((s) => s.say?.how === 'done') }
  secs(a, b) { return a === 2 || b === 2 ? this.cfg.far : this.cfg.near }

  // ---- time ----
  step(dt) {
    this.time += dt
    for (const e of this.events) if (this.time >= e.next && !(e.calm && !this.settled)) { e.next = this.time + e.every; this.happen(e) }
    this.come(dt)
    for (const r of [...this.rides]) this.ride(r, dt)
    for (const s of this.shops) this.serve(s, dt)
    for (const p of [...this.people]) this.move(p, dt)
    this.lead(dt)
    if (this.news && this.time - this.news.at > 5) this.news = null
    if (this.trying) this.setMood()
  }

  happen(e) {
    const s = e.shop === 'main' ? this.shops[this.main] : this.shops[e.shop]
    if (e.do === 'close') this.close(s)
    if (e.do === 'open') for (const x of this.shops) if (!x.up) this.reopen(x)
    if (e.do === 'ruin') { s.has = false; s.ruined = true; s.ruinedAt = this.time; this.moveOn(s) }
    if (e.do === 'copy') this.fullCopy(s)
    if (e.do === 'road') { this.road = e.on; if (!e.on) this.shut = this.time }
    if (e.do === 'wipe') {
      const slip = { wipe: true, v: ++this.v }
      this.apply(s, slip)
      this.wipes++
      this.tell({ kind: 'wiped' })
      this.shops.filter((x) => x !== s).forEach((x) => this.send(s, x, slip))
    }
    if (e.do === 'photo') this.rides.push({ id: ++this.ids, kind: 'photo', from: 'photo', to: s.i, wait: 0, t: 0, secs: 1.5, book: newBook().map((r) => ({ ...r, v: this.v + 1 })) })
  }
  tell(news) { this.news = { ...news, at: this.time } }

  // ---- people come ----
  come(dt) {
    this.nextRead -= dt
    if (this.nextRead <= 0 && this.read > 0) {
      this.nextRead += 1 / this.read
      this.enter({ kind: 'read' }, this.shopToAsk())
    }
    this.nextWrite -= dt
    if (this.nextWrite <= 0 && this.write > 0) {
      this.nextWrite += 1 / this.write
      if (this.cfg.pair) return this.enterPair()
      const list = this.cfg.writeOn ?? [0, 1, 2, 3]
      const h = list[this.house++ % list.length]
      this.enter({ kind: 'write', h }, this.shopFor(h))
    }
  }
  // Some scenes say where people ask. Otherwise they go to the shortest line, and not always to the same shop.
  shopToAsk() {
    const order = this.cfg.readAt ?? [1, 0, 2]
    const k = this.turn++
    const list = order.map((_, i) => this.shops[order[(k + i) % order.length]]).filter((s) => s && this.open(s))
    if (!list.length) return this.openShops[0] ?? this.shops[0]
    return this.cfg.readAt ? list[0] : list.reduce((a, b) => (b.line.length < a.line.length ? b : a))
  }
  // Where a change is written: in the main shop, or in any shop when all may write.
  shopFor(h) {
    if (this.single) return this.shops[this.main]
    const own = this.shops[this.cfg.home?.[h] ?? [1, 0, 2, 0][h]]
    return this.open(own) ? own : this.openShops[0] ?? own
  }
  // Two people want the same free house at the same moment. Later the one who lives there moves out.
  enterPair() {
    const free = this.pairs++ % 2 === 0
    const h = this.cfg.pair.h
    const [a, b] = this.cfg.pair.at
    if (free) {
      this.enter({ kind: 'write', h, who: this.name() }, this.shops[a])
      this.enter({ kind: 'write', h, who: this.name() }, this.shops[b])
    } else this.enter({ kind: 'write', h, who: null }, this.shops[a])
  }
  name() { return NAMES[this.names++ % NAMES.length] }
  enter(p, s) {
    const one = { id: ++this.ids, look: this.ids, phase: 'line', shop: s.i, t: 0, place: s.line.length, from: null, age: 0, ...p }
    this.people.push(one)
    s.line.push(one)
  }
  leave(p, how) { // how: 'ok', 'old', 'nothing', or 'gone' when the own line is not in the book any more
    const s = this.shops[p.shop]
    p.from = still(p)
    s.line = s.line.filter((x) => x !== p)
    s.aside = s.aside.filter((x) => x !== p)
    // Two people who leave at the same moment walk side by side.
    p.lane = this.people.some((q) => q.phase === 'leave' && q.from.shop === p.shop && q.t < 0.6 && !q.lane) ? 1 : 0
    p.phase = 'leave'
    p.how = how
    p.t = 0
    if (how === 'nothing') this.lost++
    else if (how !== 'gone') this.done++
  }
  // The shop is closed or its book is gone, so its people walk to another one.
  moveOn(s) {
    const go = [...s.line, ...s.aside]
    for (const p of go) {
      const to = p.kind === 'write' && this.single ? this.shops[this.main] : this.openShops[(this.turn++) % Math.max(1, this.openShops.length)]
      if (!to || !this.open(to)) continue // nobody else is open: they stay and wait
      this.walkTo(p, s, to)
    }
  }
  walkTo(p, s, to) {
    p.from = still(p)
    s.line = s.line.filter((x) => x !== p)
    s.aside = s.aside.filter((x) => x !== p)
    Object.assign(p, { phase: 'line', shop: to.i, t: 0, place: to.line.length, at: 0, change: null, reply: null })
    to.line.push(p)
  }

  move(p, dt) {
    p.t += dt
    if (p.phase === 'leave') { if (p.t > LEAVE) this.people = this.people.filter((x) => x !== p); return }
    p.age += dt
    const s = this.shops[p.shop]
    const i = s.line.indexOf(p)
    if (i >= 0) p.place = Math.max(i, p.place - dt * 3.5)
    const first = i === 0 && this.open(s) && p.t > WALK
    if (p.nobody && p.t > 1.6) return this.leave(p, 'nothing')
    if (p.age > this.cfg.patience && !first && !p.again) {
      if (p.change) this.takeBack(p.change)
      this.gaveUp++
      if (p.phase === 'line' && this.open(s)) this.lastCrowd = this.time
      this.leave(p, 'nothing')
    }
  }

  // ---- at the desk ----
  serve(s, dt) {
    if (s.say && this.time > s.say.until) s.say = null
    const p = s.line[0]
    if (!p || p.t < WALK || p.place > 0.05) return
    if (!s.up) return
    if (!s.has) { if (this.openShops.length === 0) { p.vain = (p.vain ?? 0) + dt; if (p.vain > this.cfg.serve) this.answer(s, p, 'nothing') } return }
    if (p.kind === 'write' && this.single && s.i !== this.main) return
    if (!p.at) {
      // One change for a house at a time. This person came for another house.
      if (p.kind === 'write' && !this.cfg.pair && s.book[p.h].next) {
        const free = [1, 2, 3].map((k) => (p.h + k) % HOUSES).find((h) => !s.book[h].next)
        if (free === undefined) return
        p.h = free
      }
      p.at = 0
      if (p.kind === 'read' && p.h === undefined) p.h = this.question(s)
      if (p.kind === 'write' && p.who === undefined) p.who = s.book[p.h].who || s.book[p.h].next ? null : this.name()
    }
    p.at += dt
    if (p.at < this.cfg.serve) return
    if (this.cfg.who === 'none') return this.askOthers(s, p)
    if (p.kind === 'read') return this.answer(s, p)
    // Somebody lives there already, or somebody is just getting it.
    if (p.who && (s.book[p.h].who || s.book[p.h].next)) { this.no++; this.speak(s, p, 'no'); return this.leave(p, 'ok') }
    this.change(s, p)
  }
  speak(s, p, how, who) { s.say = { kind: p.kind, h: p.h, name: p.kind === 'write' ? p.who : null, how, who, until: this.time + 1.6 } }

  // Which house does this person ask about?
  question(s) {
    const all = this.cfg.readOn ?? [0, 1, 2, 3]
    const late = all.filter((h) => this.oldRow(s, h))
    if (this.cfg.askLate === s.i && late.length) return late[0]
    const list = all.map((_, k) => all[(this.asked = (this.asked ?? 0) + (k ? 0 : 1), this.asked + k) % all.length])
    if (this.trying) return list[0]
    const busy = (h) => late.includes(h) || this.shops.some((x) => x.book[h].next || this.oldRow(x, h)) || this.people.some((p) => p.kind === 'write' && p.phase !== 'leave' && p.h === h)
    return list.find((h) => !busy(h)) ?? list[0]
  }
  answer(s, p, how) {
    if (how === 'nothing' || s.wiped) { this.speak(s, p, 'nothing'); return this.leave(p, 'nothing') }
    const line = s.book[p.h]
    if (p.again) { this.speak(s, p, 'gone', p.again); return this.leave(p, 'gone') }
    const old = line.v < this.truth[p.h].v
    if (old) { this.old++; this.lastOld = this.time; this.tell({ kind: 'old', h: p.h, shop: s.i }) }
    if (p.own) this.owned++
    this.speak(s, p, old ? 'old' : p.own ? 'own' : 'ok', line.who)
    this.leave(p, old ? 'old' : 'ok')
  }

  // ---- a change ----
  change(s, p) {
    const c = { h: p.h, who: p.who, v: ++this.v, base: s.book[p.h].v, by: s.i, person: p, yes: [s.i] }
    p.change = c
    const others = this.shops.filter((x) => x !== s).reverse() // the helper with the longer way goes first
    const need = this.wait === 'all' ? others.length : this.wait === 'one' ? 1 : 0
    c.need = this.single ? need : 0
    if (c.need) {
      s.book[p.h].next = c // written with a pencil: it does not count yet
      this.stepAside(s, p)
      this.speak(s, p, 'wait')
    } else this.finish(s, c)
    others.forEach((x) => this.send(s, x, c))
  }
  stepAside(s, p) {
    s.line = s.line.filter((x) => x !== p)
    p.slot = [0, 1, 2, 3, 4, 5].find((k) => !s.aside.some((x) => x.slot === k))
    s.aside.push(p)
    p.phase = 'aside'
    p.t = 0
    p.age = 0 // the desk took the change, so the patience starts again
  }
  finish(s, c) {
    c.done = true
    this.apply(s, c)
    if (c.v > this.truth[c.h].v) this.truth[c.h] = { who: c.who, v: c.v, base: c.base, at: this.time }
    this.acks++
    this.wrote[s.i]++
    this.speak(s, c.person, 'done')
    if (this.crashAt !== null && this.acks === this.crashAt) { this.crashAt += this.cfg.crash.every; this.crashIn = 1.4 }
    if (this.cfg.own && c.who) { // look at the new line once more, in the main shop
      const p = c.person
      Object.assign(p, { kind: 'read', own: true, at: 0, age: 0, change: null })
      if (!s.line.includes(p)) { p.from = still(p); p.t = 0; s.aside = s.aside.filter((x) => x !== p); p.phase = 'line'; p.place = 0; s.line.unshift(p) }
      return
    }
    this.leave(c.person, 'ok')
  }
  apply(s, c) {
    if (c.wipe) { s.wiped = true; s.book = s.book.map(() => ({ who: null, v: c.v })); return }
    const row = s.book[c.h]
    if (c.v > row.v) s.book[c.h] = { who: c.who, v: c.v, by: c.by }
  }
  takeBack(c) {
    c.dead = true
    for (const s of this.shops) if (s.book[c.h].next === c) delete s.book[c.h].next
    this.drop(c)
    // A shop that has already written it gets the book of the main shop again.
    if (this.single) for (const s of this.openShops) if (s.i !== c.by && s.book[c.h].v === c.v) this.send(this.shops[c.by], s, null, 'full')
  }

  // Nobody brings this change any more.
  drop(c) {
    for (const r of this.rides) {
      if (r.more) r.more = r.more.filter((x) => x !== c)
      if (r.change === c && r.more?.length) r.change = r.more.shift()
    }
    this.rides = this.rides.filter((r) => r.change !== c)
  }

  // ---- the road ----
  send(a, b, change, kind = 'change') {
    if (!b.up && kind !== 'full') return
    // In "Try it yourself" there can be very many changes. A helper who has not left yet takes the next one too.
    const later = kind === 'yes' ? 0 : 0.6
    const mate = this.trying && ['change', 'yes'].includes(kind) && this.rides.find((r) => r.from === a.i && r.to === b.i && r.kind === kind && r.wait > later)
    if (mate) return mate.more.push(change)
    // On the same way they ride one behind the other, never side by side.
    const same = this.rides.filter((r) => r.from === a.i && side(r.from, r.to) === side(a.i, b.i))
    const across = a.i > 0 && b.i > 0 // from the left shop to the right one, or back: twice as far
    const secs = this.secs(a.i, b.i)
    const gap = (r) => (across && r.to === 0 && secs < 1.7 * r.secs ? 0.8 : across ? 0.18 : 0.32) * secs // the first case: this helper is faster and must not catch up
    const wait = Math.max(kind === 'change' ? this.cfg.pack : 0.1, ...same.map((r) => gap(r) + (r.wait > 0 ? r.wait : -r.t * r.secs)))
    const spot = same.filter((r) => r.wait > 0).length // the place in the line on the roof
    this.rides.push({ id: ++this.ids, kind, spot, from: a.i, to: b.i, change, more: [], wait, t: 0, secs })
  }
  fullCopy(s) {
    const from = this.boss && this.open(this.boss) && this.boss !== s ? this.boss : this.openShops.find((x) => x !== s)
    if (from) this.send(from, s, null, 'full')
  }
  // What the other shop wrote after the helper left with the copy comes with its own helper.
  catchUp(from, s) {
    if (!this.open(from) || from.wiped) return
    from.book.forEach((row, h) => {
      const c = row.next ?? { h, who: row.who, v: row.v, by: from.i, yes: [from.i], need: 0, done: true }
      if (c.v <= s.book[h].v) return
      // A yes from before counts no more when the new copy does not have the change.
      if (row.next) c.yes = c.yes.filter((i) => i !== s.i)
      const coming = this.rides.some((r) => r.to === s.i && r.kind === 'change' && [r.change, ...(r.more ?? [])].some((x) => x.h === h && x.v === c.v))
      if (!coming) this.send(from, s, c)
    })
  }
  ride(r, dt) {
    if (r.wait > 0) {
      const before = this.rides.filter((q) => q.wait > 0 && q.id < r.id && q.from === r.from && side(q.from, q.to) === side(r.from, r.to)).length
      r.spot = Math.max(before, r.spot - dt * 4)
      if (this.road) r.wait -= dt
      // The helper takes the book as it is at the moment he leaves.
      if (r.wait <= 0 && r.kind === 'full') {
        const a = this.shops[r.from]
        if (a.has) { r.book = a.book.map((row) => ({ ...row })); r.wiped = a.wiped } else this.rides = this.rides.filter((x) => x !== r)
      }
      return
    }
    r.t += dt / r.secs
    if (r.t < 1) return
    this.rides = this.rides.filter((x) => x !== r)
    for (const change of [r.change, ...(r.more ?? [])]) this.arrive({ ...r, change })
  }
  arrive(r) {
    const s = this.shops[r.to]
    const from = this.shops[r.from]
    if (!s.up) return
    if (r.kind === 'photo') {
      s.wiped = false
      this.v++
      s.book = r.book
      this.truth = r.book.map((x) => ({ ...x }))
      this.restored++
      this.tell({ kind: 'restored' })
      this.shops.filter((x) => x !== s && x.up).forEach((x) => this.send(s, x, null, 'full'))
      return
    }
    if (r.kind === 'full') {
      // The book of the main shop is the right one, not the book of any other shop.
      if (this.single && (s === this.boss ? s.has : from !== this.boss && this.open(this.boss))) return
      const had = s.has ? s.book : []
      // A change that was still waiting when the helper left, and that this shop has written already, stays.
      s.book = r.book.map(({ who, v, next }, h) => (next && !next.dead && had[h]?.v === next.v ? had[h] : { who, v }))
      s.has = true
      s.ruined = false
      s.wiped = r.wiped
      this.catchUp(from, s)
      return
    }
    const c = r.change
    if (r.kind === 'yes') return this.yes(c, r.from)
    if (r.kind === 'ask') return this.send(s, from, { person: c.person, who: s.book[c.h].who, v: s.book[c.h].v, h: c.h }, 'reply')
    if (r.kind === 'reply') return this.compare(s, c)
    if (!s.has || c.dead || (this.single && r.from !== this.main)) return // nobody listens to an old main shop
    // Every shop may write, and this one wrote about the same house without knowing the other change.
    const mine = !c.wipe && s.book[c.h]
    if (this.cfg.who === 'all' && mine.by === s.i && mine.v !== c.base && mine.v < c.v && mine.who && c.who) this.clash(s, mine, c)
    this.apply(s, c)
    if (c.need && !c.done) this.send(s, from, c, 'yes')
  }
  yes(c, i) {
    if (c.dead || c.done || c.yes.includes(i)) return // every shop counts only once
    const x = this.shops[i]
    if (x.up && (!x.has || x.book[c.h].v < c.v)) return // it opened again and gets a new copy, so it must write the change once more
    c.yes.push(i)
    if (c.yes.length - 1 < c.need) return
    const s = this.shops[c.by]
    delete s.book[c.h].next
    this.finish(s, c)
  }
  // Both heard "Done", but only the later line stays.
  clash(s, mine, c) {
    this.gone++
    this.lastGone = this.time
    this.tell({ kind: 'clash', who: mine.who, by: c.who, h: c.h })
    this.enter({ kind: 'read', h: c.h, again: mine.who }, s) // the one who loses the house comes back and hears it
  }

  // ---- no main shop at all: write to all, ask two ----
  askOthers(s, p) {
    const others = this.shops.filter((x) => x !== s && this.open(x))
    this.stepAside(s, p)
    if (!others.length) { p.nobody = true; this.speak(s, p, 'alone'); return }
    if (p.kind === 'write') {
      const c = { h: p.h, who: p.who, v: ++this.v, base: s.book[p.h].v, by: s.i, person: p, yes: [s.i], need: 1 }
      p.change = c
      s.book[p.h].next = c
      this.speak(s, p, 'wait')
      return others.forEach((x) => this.send(s, x, c))
    }
    this.speak(s, p, 'both')
    this.askSecond(s, p)
  }
  // The second shop is not always the same one. A shop whose book is old gets asked too.
  askSecond(s, p) {
    const others = this.shops.filter((x) => x !== s && this.open(x))
    if (!others.length) { p.nobody = true; this.speak(s, p, 'alone'); return }
    const x = others.find((o) => this.oldRow(o, p.h)) ?? others[this.turn % others.length]
    this.send(s, x, { person: p, h: p.h }, 'ask')
  }
  compare(s, c) {
    const p = c.person
    if (p.phase !== 'aside') return
    const mine = s.book[p.h]
    const best = c.v > mine.v ? c : mine
    p.two = [mine.v, c.v]
    if (c.v > mine.v) { s.book[p.h] = { who: c.who, v: c.v }; this.fixed++ } // the old line is corrected on the way
    const old = best.v < this.truth[p.h].v
    if (old) this.old++
    this.speak(s, p, old ? 'old' : 'ok', best.who)
    s.say.two = p.two
    this.leave(p, old ? 'old' : 'ok')
  }

  // ---- shops close and open ----
  close(s) {
    if (!s.up) return
    s.up = false
    this.shut = this.time
    if (this.news?.kind === 'main') this.news = null
    s.say = null
    // What has not left yet is lost with the shop. Who is on the way still arrives.
    const asked = this.rides.filter((r) => (r.kind === 'ask' && r.to === s.i) || (r.kind === 'reply' && r.from === s.i && r.wait > 0))
    this.rides = this.rides.filter((r) => !(r.from === s.i && r.wait > 0) && !(r.to === s.i && r.kind !== 'change'))
    for (const row of s.book) if (row.next) { this.drop(row.next); row.next.dead = true; delete row.next }
    if (this.single && s.i === this.main) { this.noMain = 0; this.noMainEver = true }
    for (const p of s.aside) p.change = null
    // Questions go to another shop at once. Changes must wait for a new main shop.
    for (const p of [...s.line, ...s.aside]) if (p.kind === 'read' || !this.single) { const to = this.openShops[this.turn++ % Math.max(1, this.openShops.length)]; if (to) this.walkTo(p, s, to) }
    // Who waited for the answer of this shop asks another one.
    for (const { change: { person: p } } of asked) if (p.phase === 'aside' && this.shops[p.shop].up) this.askSecond(this.shops[p.shop], p)
  }
  reopen(s) {
    if (s.up) return
    s.up = true
    if (this.cfg.who === 'none') return // it goes on with its own book, and that may be old
    if (this.single && s.i === this.main) { // the same main shop, its book still counts
      for (const p of [...s.aside]) if (!p.change) this.walkTo(p, s, s) // who was waiting asks once more
      return this.correct(s)
    }
    if (!this.openShops.some((x) => x !== s) || (this.single && !this.open(this.boss))) return
    s.has = false
    for (const x of this.shops) for (const { next } of x.book) if (next) next.yes = next.yes.filter((i) => i !== s.i) // its old book is gone, and so is its yes
    this.fullCopy(s)
  }
  // Every open shop with a different book gets the book of the main shop.
  correct(main) {
    const text = (s) => s.book.map((r) => r.v).join()
    this.openShops.reverse().filter((x) => x !== main && text(x) !== text(main)).forEach((x) => this.send(main, x, null, 'full'))
  }
  lead(dt) {
    if (this.crashIn > 0 && (this.crashIn -= dt) <= 0) { this.close(this.shops[this.main]); this.openIn = this.cfg.crash.open }
    if (this.openIn > 0 && (this.openIn -= dt) <= 0) this.shops.forEach((s) => this.reopen(s))
    // A shop that waits for a copy, and nobody has sent one yet
    for (const s of this.shops) if (s.up && !s.has && !s.ruined && this.time > 1 && !this.rides.some((r) => r.kind === 'full' && r.to === s.i)) this.openShops.length ? this.fullCopy(s) : (s.has = true)
    if (!this.single || this.open(this.shops[this.main]) || this.cfg.shops === 1) return
    this.noMain += dt
    if (this.noMain < ELECT || !this.openShops.length) return
    const before = this.shops[this.main]
    const sum = (s) => s.book.reduce((n, r) => n + r.v, 0)
    const next = this.openShops.reduce((a, b) => (sum(b) > sum(a) ? b : a))
    this.main = next.i
    this.led++
    this.noMain = 0
    this.tell({ kind: 'main', shop: next.i })
    // Changes that only the closed shop knew are gone, although somebody heard "Done".
    next.book.forEach((row, h) => {
      const real = this.truth[h]
      if (real.v <= row.v) return
      this.gone++
      this.lastGone = this.time
      this.goneWait = this.wait
      this.tell({ kind: 'gone', who: real.who, h })
      this.truth[h] = { who: row.who, v: row.v }
      if (real.who) this.enter({ kind: 'read', h, again: real.who }, next)
    })
    // The others take over the book of the new main shop.
    next.book = next.book.map(({ who, v }) => ({ who, v }))
    this.correct(next)
    this.moveOn(before)
    for (const p of this.people) if (p.kind === 'write' && p.phase === 'line' && p.shop !== next.i) this.walkTo(p, this.shops[p.shop], next)
  }

  // ---- "Try it yourself" ----
  toggle(i) { const s = this.shops[i]; s.up ? this.close(s) : this.reopen(s); this.moodSince = -99 }
  setWait(w) {
    this.wait = w
    this.moodSince = -99
    // The new choice also counts for the people who wait already.
    const s = this.boss
    if (!this.open(s)) return
    for (const c of s.book.map((r) => r.next).filter(Boolean)) {
      c.need = w === 'all' ? this.shops.length - 1 : w === 'one' ? 1 : 0
      if (c.yes.length - 1 < c.need) continue
      delete s.book[c.h].next
      this.finish(s, c)
    }
  }
  setRead(r) { this.read = r; this.nextRead = Math.min(this.nextRead, 1 / r) }
  setWrite(r) { this.write = r; this.nextWrite = Math.min(this.nextWrite, 1 / r) }
  // The main shop waits for a shop that is closed.
  get stuck() {
    if (!this.boss || !this.open(this.boss) || this.wait === 'no') return false
    const others = this.shops.filter((s) => s !== this.boss && s.up).length
    return others < (this.wait === 'all' ? 2 : 1)
  }
  get wants() {
    const ago = (t) => this.time - t
    if (!this.openShops.length) return this.shops.some((s) => s.up) ? 'copying' : 'closed'
    if (!this.open(this.shops[this.main])) return 'noMain'
    if (ago(this.lastGone) < 9 && this.goneWait === 'no' === (this.wait === 'no')) return this.wait === 'no' ? 'gone' : 'goneSafe'
    if (this.stuck) return 'stuck'
    if (ago(this.lastCrowd) < 7) return this.shops.every((s) => s.up) ? 'crowdAll' : 'crowd'
    if (this.shops.some((s) => s.up && !s.has)) return 'copying'
    if (ago(this.lastOld) < 7 && this.wait !== 'all') return 'old'
    if (this.openShops.length === 1) return 'alone'
    return this.wait === 'no' ? 'fine' : this.wait === 'one' ? 'fineOne' : 'fineAll'
  }
  setMood() {
    const id = this.wants
    if (id === this.moodId || this.time - this.moodSince < STAY) return
    this.moodId = id
    this.moodSince = this.time
  }
  get mood() { return this.moodId }
}
