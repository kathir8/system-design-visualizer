// A small, real simulation of a tea shop where every third tea is free. It knows nothing about drawing.
// Everybody comes again and again. Somebody must remember how many teas each person already had.
// The same thing in a computer: two requests fill a cart, and the third one buys it.

export const FREE = 2 // after so many teas the next one is free
export const COME = 2.1 // seconds to walk to a counter
export const BACK = 1.8 // seconds to walk back
export const SIT = 1.6 // seconds to drink
export const SERVE = 1.2 // seconds to make a tea
export const LOOK = 0.6 // seconds to look into the book, or at a card
export const ASIDE = 0.4 // seconds until the one before has stepped aside
export const TELL = 1 // seconds to tell one other tea master
export const SHIFT = 2.6 // seconds until the next tea master stands there
export const COUNTERS = 4
export const PEOPLE = 6
export const KEEPS = ['head', 'same', 'copy', 'book', 'card'] // where the counts are

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.keep = cfg.keep ?? 'head'
    this.slots = cfg.slots ?? cfg.counters // places that the picture keeps free
    this.shift = cfg.shift ?? null // { first, every } or { who }: a new tea master comes, `who` is about to get the free tea
    this.closing = cfg.closing ?? null // { counter, at, shut, again }
    this.plan = cfg.plan ?? null // { loop, parts: [{ at, counters, people }] }
    this.gone = cfg.gone ?? null // { at }: from then on the book is not there
    this.trying = Boolean(cfg.trying)
    this.sign = cfg.sign ?? null // what is special today, for the sign above the picture
    this.counters = Array.from({ length: cfg.counters }, (_, i) => this.counter(i))
    this.book = new Map()
    this.bookAway = false
    this.people = []
    this.places = Math.max(cfg.people, ...(cfg.plan?.parts.map((p) => p.people ?? 0) ?? [])) // stools in the shop
    this.seats = cfg.people // how many people are here now
    this.done = this.free = this.lost = this.copied = this.told = 0
    this.changes = [] // counters that still wait for their new tea master
    for (let i = 0; i < cfg.people; i++) this.arrive(i, cfg.fresh ? 0 : i % (FREE + 1))
    if (cfg.copier !== undefined) Object.assign(this.people[cfg.copier], { copier: true, card: FREE, cups: FREE })
    this.events()
  }

  counter(place) { return { place, closed: false, mind: new Map(), news: new Map(), line: [], at: null, tell: null, say: null, shifts: 0 } }
  get open() { return this.counters.filter((c) => !c.closed && !c.going) }

  // Somebody comes into the shop. `cups` teas were before our picture starts, so they are already counted.
  arrive(id, cups = 0) {
    const p = { id, phase: 'sit', left: 0.3 + id * 1.1, t: 0, cups, card: this.keep === 'card' ? cups : 0, face: 'ok', last: null, home: null, turned: 0, waited: 0 }
    this.people.push(p)
    p.home = this.fewest()
    for (let k = 0; k < cups; k++) {
      const c = this.keep === 'same' ? this.counters[p.home] : this.counters[(id + k) % this.counters.length]
      this.note(p, c, (this.keep === 'head' ? c.mind.get(id) ?? 0 : k) + 1)
      p.last = c.place
    }
  }

  // ---- who remembers what

  knows(p, c) {
    if (this.keep === 'book') return this.book.get(p.id) ?? 0
    if (this.keep === 'card') return p.card
    return c.mind.get(p.id) ?? 0
  }

  note(p, c, n) {
    if (this.keep === 'book') this.book.set(p.id, n)
    else if (this.keep === 'card') p.card = n
    else if (this.keep === 'copy' && !this.time) this.counters.forEach((o) => o.mind.set(p.id, n))
    else c.mind.set(p.id, n)
  }

  forget(p) {
    this.book.delete(p.id)
    this.counters.forEach((c) => c.mind.delete(p.id))
    if (!p.copier) p.card = 0
  }

  // ---- who goes where

  load(c) { return c.line.length + (c.at ? 1 : 0) + (c.tell ? 0.5 : 0) + this.people.filter((p) => p.phase === 'come' && p.counter === c).length }
  // For "always the same counter": a person who starts new gets the counter with the fewest people.
  fewest() {
    const list = this.open.length ? this.open : this.counters.filter((c) => !c.going)
    return list.reduce((a, b) => (this.regulars(b.place) < this.regulars(a.place) ? b : a)).place
  }
  regulars(place) { return this.people.filter((p) => p.home === place).length }

  choose(p) {
    let list = this.open.filter((c) => !c.change)
    if (!list.length) list = this.open.length ? this.open : this.counters.filter((c) => !c.going)
    if (this.keep === 'same') {
      const home = this.counters.find((c) => c.place === p.home && !c.going)
      if (home && (!home.closed || !this.open.length)) return home
      p.home = this.fewest()
      return this.counters.find((c) => c.place === p.home)
    }
    const least = Math.min(...list.map((c) => this.load(c)))
    const best = list.filter((c) => this.load(c) === least)
    // The helper looks only for a counter that is free or soon free, and that is often another one than before.
    return best.find((c) => c.place !== p.last) ?? list.find((c) => c.place !== p.last && this.load(c) <= 1) ?? best[0]
  }

  send(p) {
    p.counter = this.choose(p)
    Object.assign(p, { phase: 'come', t: 0 })
  }

  // The people of a closed counter go to another one, if there is one.
  moveOn(c) {
    if (!this.open.length && !c.going) return
    const all = [...(c.at ? [c.at] : []), ...c.line, ...this.people.filter((p) => p.phase === 'come' && p.counter === c)]
    c.at = null
    c.line = []
    all.forEach((p) => { p.phase = 'gone' })
    all.forEach((p, i) => { this.send(p); p.turned++; p.t = -0.12 * i })
  }

  // ---- counters close, open and get a new tea master

  close(c) {
    Object.assign(c, { closed: true, tell: null, say: null, change: 0 })
    c.mind = new Map() // what was in this head is gone
    this.moveOn(c)
  }

  reopen(c) {
    c.closed = false
    c.shifts++
    this.learn(c)
    for (const o of this.counters) if (o.closed) this.moveOn(o)
  }

  // Only with copies: a new tea master first hears all counts from another one.
  learn(c) {
    const other = this.keep === 'copy' && this.open.find((o) => o !== c && !o.change)
    if (!other) return
    c.mind = new Map(other.mind)
    c.news = new Map(other.news)
    // Whoever is telling something right now tells it here too.
    for (const o of this.counters) if (o.tell && o !== c && !o.tell.to.includes(c)) o.tell.to.push(c)
  }

  // A new tea master: the counter rests for a moment, and everything in the old head is gone.
  swap(c) {
    if (c.closed) return
    Object.assign(c, { change: SHIFT, tell: null, say: null, mind: new Map() })
    if (c.at) { c.at.phase = 'line'; c.line.unshift(c.at); c.at = null }
  }

  setCounters(n) {
    const staying = () => this.counters.filter((c) => !c.going)
    while (staying().length > n) {
      const c = staying().findLast((o) => o.closed) ?? staying().at(-1)
      c.going = true
      this.moveOn(c)
      this.counters = this.counters.filter((o) => o !== c)
      for (const o of this.counters) if (o.tell) { o.tell.to = o.tell.to.filter((t) => t !== c); if (!o.tell.to.length) o.tell = null }
    }
    while (staying().length < n) {
      const place = Array.from({ length: COUNTERS }, (_, i) => i).find((i) => !staying().some((c) => c.place === i))
      const c = this.counter(place)
      this.counters.push(c)
      this.counters.sort((a, b) => a.place - b.place)
      this.learn(c)
    }
    for (const c of this.counters) if (c.closed) this.moveOn(c)
  }

  events() {
    if (this.plan) {
      const now = this.time % this.plan.loop
      const latest = (key) => this.plan.parts.filter((p) => p.at <= now && p[key] !== undefined).at(-1)?.[key]
      if (latest('counters') !== this.counters.filter((c) => !c.going).length) this.setCounters(latest('counters'))
      this.rush = Boolean(latest('rush'))
      this.seats = latest('people')
      for (let i = 0; i < this.seats; i++) if (!this.people.some((p) => p.id === i)) this.arrive(i)
    }
    if (this.closing) {
      const { counter, at, shut, again } = this.closing
      const c = this.counters[counter]
      const closed = this.time >= at && (this.time - at) % (shut + again) < shut
      if (closed && !c.closed && !c.tell) this.close(c) // first tells the others what they must know
      if (!closed && c.closed) this.reopen(c)
    }
    if (this.shift?.who !== undefined) {
      const p = this.people[this.shift.who]
      const ready = this.time > 1 && p.phase === 'sit' && p.cups === FREE
      if (ready && !this.shiftDone) this.changes = [...this.counters]
      this.shiftDone = ready
    } else if (this.shift && this.time >= this.shift.first) {
      const n = Math.floor((this.time - this.shift.first) / this.shift.every) + 1
      if (n !== this.shiftDone) { this.shiftDone = n; this.changes = [...this.counters] }
    }
    if (this.gone) this.bookAway = this.time >= this.gone.at
    // One after the other, never all at the same moment.
    // Nobody goes home before the others know everything.
    const next = this.changes.findIndex((c) => !c.tell)
    if (next >= 0 && !this.counters.some((c) => c.change)) this.swap(this.changes.splice(next, 1)[0])
  }

  // ---- one moment

  step(dt) {
    if (dt <= 0) return // a browser can give its first picture a time from a moment ago
    this.time += dt
    this.events()
    for (const p of this.people) {
      if (p.phase === 'sit') {
        p.left -= dt
        // Whoever has finished a round may go home when the rush is over.
        if (p.left <= 0) { if (p.id >= this.seats && !p.cups) p.phase = 'home'; else this.send(p) }
      } else if (p.phase === 'come') {
        p.t += dt / COME
        if (p.t >= 1) { p.phase = 'line'; p.waited = 0; p.counter.line.push(p) }
      } else if (p.phase === 'line') p.waited += dt
      else if (p.phase === 'back') {
        p.t += dt / BACK
        if (p.t >= 1) Object.assign(p, { phase: 'sit', left: SIT })
      }
    }
    this.people = this.people.filter((p) => p.phase !== 'home')
    for (const c of this.counters) this.work(c, dt)
  }

  work(c, dt) {
    if (c.change) {
      c.change = Math.max(0, c.change - dt)
      if (c.change) return
      c.shifts++
      this.learn(c)
    }
    if (c.closed) return
    c.rest = Math.max(0, (c.rest ?? 0) - dt)
    if (c.tell) {
      c.tell.left -= dt
      if (c.tell.left > 0) return
      // A counter with nobody there right now is told later.
      if (c.tell.to[0].change && c.tell.to.length > 1) c.tell.to.push(c.tell.to.shift())
      if (c.tell.to[0].change) { c.tell.left = 0; return }
      const to = c.tell.to.shift()
      if (!to.closed && (to.news.get(c.tell.id) ?? 0) < c.tell.at) { // old news is not used
        to.news.set(c.tell.id, c.tell.at)
        if (c.tell.n) to.mind.set(c.tell.id, c.tell.n)
        else to.mind.delete(c.tell.id)
      }
      this.told++
      if (c.tell.to.length) c.tell.left = TELL
      else c.tell = null
      return
    }
    if (!c.at && c.line.length && !c.rest) {
      c.at = c.line.shift()
      Object.assign(c.at, { phase: this.keep === 'book' || this.keep === 'card' ? 'look' : 'serve', t: 0 })
    }
    const p = c.at
    if (!p) return
    if (this.keep === 'book' && this.bookAway && p.phase === 'serve') Object.assign(p, { phase: 'look', t: 0 }) // nowhere to write the new count
    if (p.phase === 'look') {
      if (this.keep === 'book' && this.bookAway) { p.waited += dt; return }
      p.t += dt / LOOK
      if (p.t >= 1) Object.assign(p, { phase: 'serve', t: 0 })
      return
    }
    p.t += dt / SERVE
    if (p.t >= 1) this.finish(c, p)
  }

  // The tea is ready. Is it the free one? Only what the shop remembers counts.
  finish(c, p) {
    const n = this.knows(p, c)
    const hope = p.cups === FREE
    this.done++
    p.face = 'ok'
    if (p.copier) {
      this.copied++
      p.face = 'happy'
      c.say = { kind: 'free', copy: true, at: this.time }
    } else if (hope) {
      const free = n === FREE
      if (free) this.free++
      else this.lost++
      p.face = free ? 'happy' : 'sad'
      c.say = { kind: free ? 'free' : 'lost', n, at: this.time }
      // A new round starts, so the old count is crossed out.
      this.forget(p)
      p.cups = 0
      // Only now this one may get another counter for good, if the own one has more people than another.
      const best = this.fewest()
      if (this.regulars(p.home) > this.regulars(best) + 1) p.home = best
    } else {
      this.note(p, c, n + 1)
      p.cups++
      c.say = { kind: 'count', n: n + 1, at: this.time }
    }
    c.at = null
    c.rest = ASIDE
    p.last = c.place
    Object.assign(p, { phase: 'back', t: 0 })
    const others = this.open.filter((o) => o !== c)
    c.news.set(p.id, this.time)
    if (this.keep === 'copy' && others.length) c.tell = { id: p.id, n: c.mind.get(p.id) ?? 0, at: this.time, to: others, left: TELL }
  }

  // ---- numbers

  get waiting() { return this.people.filter((p) => p.phase === 'line' || (p.phase === 'look' && this.bookAway)).length }
  get sad() { return this.people.some((p) => p.face === 'sad') }
  // Did the shop forget somebody, who does not know it yet?
  get forgotten() {
    return this.people.some((p) => {
      if (!p.cups || p.copier) return false
      if (this.keep === 'book' || this.keep === 'card') return this.knows(p) < p.cups
      // With copies, a new tea master hears all counts first.
      const told = this.keep === 'copy' ? this.open.filter((c) => !c.change) : []
      if (told.length) return told.every((c) => this.knows(p, c) < p.cups)
      const list = p.counter && ['come', 'line', 'serve'].includes(p.phase) ? [p.counter] : this.keep === 'same' ? this.counters.filter((c) => c.place === p.home) : this.open
      return !list.length || list.every((c) => this.knows(p, c) < p.cups)
    })
  }

  // ---- "Try it yourself"

  setKeep(keep) {
    // Another way to remember: everybody starts new, so nothing old is mixed in.
    if (keep === this.keep) return
    this.keep = keep
    this.done = this.free = this.lost = this.told = 0
    this.bookAway = false
    this.book = new Map()
    this.counters.forEach((c) => Object.assign(c, { mind: new Map(), tell: null, say: null }))
    this.people.forEach((p) => Object.assign(p, { cups: 0, card: 0, face: 'ok' }))
    this.people.forEach((p) => { p.home = p.counter && p.phase !== 'sit' ? p.counter.place : null })
    this.people.forEach((p) => { p.home ??= this.fewest() })
    for (const p of this.people) if (p.phase === 'look') Object.assign(p, { phase: 'serve', t: 0 })
  }
  setBroken(c, broken) { if (broken) this.close(c); else this.reopen(c) }
  swapAll() { this.changes = this.open.filter((c) => !c.change) }
  setBook(away) { this.bookAway = away }

  // One word for how things are going.
  get mood() {
    if (!this.open.length) return 'closed'
    if (this.keep === 'book' && this.bookAway) return 'noBook'
    if (this.keep === 'head' && this.open.length > 1) return 'split'
    if (this.sad || this.forgotten) return 'gone'
    if (this.changes.length || this.counters.some((c) => c.change)) return 'shift'
    if (this.keep !== 'head' && (this.keep === 'copy' ? this.open : this.counters).length === 1) return 'alone'
    if (this.keep === 'same' && this.open.length < this.counters.length) return 'moved'
    return this.keep
  }
}
