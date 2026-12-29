// A small, real simulation of a newspaper. It knows nothing about drawing.
// The city shop has the pages. Homes in three towns far away order a page, and a bike brings it.
// A town can have a small shop of its own, which keeps the pages and prints them for its homes.
// The same thing in a computer: users, a server far away, and the machines of a CDN near the users.

import { watch } from '../../liveMessage.js'

export const NEAR = 0.5 // seconds from a home to the shop of its town
export const FAR = 1.5 // seconds from a town to the city
export const NEXT = 0.9 // seconds from a home to the shop of the next town
export const PRINT = 0.4 // seconds to print one page in a town
export const PRESS = 0.55 // seconds for one order in the city, one after the other
export const LOOK = 0.4 // seconds in front of a closed door
export const STOP = 0.5 // seconds to look for a page in the bigger shop on the way
export const MEMORY = 12 // seconds a home remembers an address from the address book
export const SIGNS = 0.6 // seconds until the road signs show another way
export const LONG = 6 // whoever waits longer than this is not happy
export const TOWNS = 3
export const HOMES = 4
export const PAGES = ['News', 'Sport', 'Cinema', 'Jobs', 'Weather', 'Puzzle', 'Letter']
export const [N, S, C, J, W, Z, L] = PAGES.keys() // a Letter is only for one home, so nobody may keep it

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.lineAt = -99 // when somebody stood in line in the city the last time
    this.cfg = cfg
    this.homes = []
    this.each = cfg.homes ?? 3 // homes in each town
    this.gap = cfg.gap ?? 1.6 // seconds from one page to the next order
    this.wants = cfg.wants ?? [N]
    if (cfg.local) this.wants = cfg.local.flat() // each town wants other pages
    this.ttl = cfg.ttl ?? 0 // seconds a town shop keeps a page, 0 is for ever
    this.numbers = cfg.numbers ?? false // every order says the number of the page
    this.route = cfg.route ?? 'signs' // how a home finds its shop: 'book' or 'signs'
    this.push = cfg.push ?? null // pages that are sent to every town before anybody asks
    this.mid = cfg.mid ? { copies: [], waiting: new Set(), last: {} } : null // a bigger shop between the towns and the city
    this.room = cfg.room ?? 4 // pages a town shop has place for
    this.show = cfg.show ?? 'trips'
    this.shops = Array.from({ length: TOWNS }, (_, town) => ({ town, there: cfg.shops?.[town] ?? false, open: true, copies: [], waiting: new Set(), last: {} })) // last: when somebody asked for each page
    this.latest = PAGES.map(() => 1)
    this.changed = PAGES.map(() => -99)
    this.news = [] // every change, and how many got the old page after it
    this.brought = [] // every page that a rider brought: what happened to the next one who wanted it
    this.turn = [0, 0, 0] // orders of each town, for pages that are wanted several times in a row
    this.closings = [] // every closed door, and how many got nothing there
    this.nextChange = cfg.changes?.first
    this.nextClose = cfg.close?.first
    for (let town = 0; town < TOWNS; town++) for (let i = 0; i < HOMES; i++) this.homes.push({ town, i, order: null, rest: (cfg.late ?? 0) + 0.4 + i * 0.5 + town * 0.23, page: null, count: town * 2 + i * 5, book: town, bookAt: -99 })
    this.orders = [] // one order of one home
    this.trips = [] // a town shop, or the shop in the middle, asks for a page
    this.city = [] // who waits in the city, the first one is served
    this.press = 0
    this.asked = [] // did the town have it? The last 12
    this.took = [] // seconds of the last 9 orders
    this.nr = 0
    this.done = this.old = this.lost = this.hits = this.misses = this.cityWork = this.sent = this.midLooks = this.midHits = 0
    if (this.push) this.bring(this.push)
    if (cfg.have) for (const shop of this.shops) for (const page of cfg.have) this.keep(shop, page, 1, 0) // already there from this morning
  }

  // ---- the shops

  living(home) { return home.i < this.each }
  copyIn(shop, page, v) { return shop.copies.find((c) => c.page === page && (!this.numbers || c.v === v)) }
  isOld(c) { return c.v < this.latest[c.page] }
  // `at` is when the page left the city, so its time also runs on the road and in the shop in the middle.
  keep(shop, page, v, at) {
    shop.had = { ...shop.had, [page]: Math.max(v, shop.had?.[page] ?? 0) }
    const have = shop.copies.find((c) => c.page === page)
    if (have) { if (v >= have.v) Object.assign(have, { v, at }) } else shop.copies.push({ page, v, at, place: [0, 1, 2, 3, 4].find((k) => !shop.copies.some((c) => c.place === k)) })
    if (shop.copies.length <= this.room) return
    // No place: the page that nobody wanted for the longest time goes.
    const last = [...shop.copies].sort((a, b) => (shop.last[a.page] ?? 0) - (shop.last[b.page] ?? 0))[0]
    shop.copies = shop.copies.filter((c) => c !== last)
    const more = shop.copies.find((c) => c.place >= this.room)
    if (more) more.place = last.place
  }
  bring(pages) { for (const page of pages) for (const shop of this.shops) if (shop.there) { this.ask(shop, null, page, this.latest[page], null, true); this.sent++ } }
  change(page) {
    this.latest[page]++
    this.changed[page] = this.time
    this.news.push({ at: this.time, page, old: 0 })
    if (this.push?.includes(page) && !this.cfg.forget) this.bring([page])
  }

  // Which shop does this home go to? null is the city itself.
  shopFor(home) {
    const own = this.shops[home.town]
    if (!this.shops.some((s) => s.there)) return null
    const works = (s) => s.there && s.open
    const near = (from) => this.shops.filter((s) => works(s) && !(this.route === 'book' && this.closesSoon(s))).sort((a, b) => Math.abs(a.town - from) - Math.abs(b.town - from))[0] ?? null
    if (!own.there) return null
    if (this.route === 'book') {
      // The address is looked up once, and remembered for a while.
      if (this.time - home.bookAt > MEMORY) { home.book = near(home.town)?.town ?? null; home.bookAt = this.time }
      return home.book === null ? null : this.shops[home.book]
    }
    // Signs on the road: they need a moment to change, and then everybody is led to an open shop.
    if (!own.open && this.time - own.closedAt < SIGNS) return own
    if (this.cfg.detour?.town === home.town && home.i > 0) return near(this.cfg.detour.to) // these signs count crossings, not minutes
    return near(home.town)
  }
  // A planned holiday: the address book stops naming the shop early enough.
  closesSoon(shop) {
    const c = this.cfg.close
    if (!c?.plan || shop.town !== c.town) return false
    return this.nextClose - this.time < MEMORY + 1
  }
  way(home, shop) { return !shop ? NEAR + FAR : shop.town === home.town ? NEAR : NEXT * Math.abs(shop.town - home.town) + NEAR }

  // ---- one moment

  step(dt) {
    if (dt <= 0) return
    this.time += dt
    this.events()
    for (const home of this.homes) this.live(home, dt)
    for (const o of [...this.orders]) this.move(o, dt)
    for (const t of [...this.trips]) this.ride(t, dt)
    this.work(dt)
    if (this.waiting) this.lineAt = this.time
    if (this.cfg.trying) watch(this)
  }

  events() {
    const { changes, close } = this.cfg
    if (changes && this.time >= this.nextChange && this.goodMoment(changes.page)) {
      this.change(changes.page)
      this.nextChange = this.time + changes.every
    }
    if (close) {
      const shop = this.shops[close.town]
      if (shop.open && this.time >= this.nextClose && (close.plan || this.busyDoor(shop))) {
        this.setOpen(close.town, false)
        this.nextClose = this.time + close.every
      } else if (!shop.open && this.time - shop.closedAt >= close.long) this.setOpen(close.town, true)
    }
    if (this.ttl) for (const s of [...this.shops, ...(this.mid ? [this.mid] : [])]) s.copies = s.copies.filter((c) => this.time - c.at < this.ttl)
  }
  // A page changes while the town shops still have the old one for some seconds.
  // If the city sends it at once, it changes while two homes are just about to leave for it.
  goodMoment(page) {
    if (this.push) { const n = this.homes.filter((h) => this.living(h) && !h.order && h.rest < 1.2 && this.next(h) === page).length; return n === 2 }
    return !this.ttl || this.shops.every((s) => s.copies.some((c) => c.page === page && this.ttl - (this.time - c.at) > 5))
  }
  // A shop closes while people are on their way to it. With the address book, they have looked into it not long ago.
  busyDoor(shop) {
    if (this.route === 'book') return this.homes.every((h) => h.town !== shop.town || !this.living(h) || (h.book === shop.town && MEMORY - (this.time - h.bookAt) > 6))
    return this.orders.filter((o) => o.shop === shop && ['go', 'wait', 'print'].includes(o.phase)).length >= 2
  }
  setOpen(town, open) {
    const shop = this.shops[town]
    shop.open = open
    shop.closedAt = this.time
    if (open) return
    this.closings.push({ at: this.time, lost: 0 })
    // The pages stay inside, but whoever stands at the door gets nothing now.
    for (const o of this.orders) if (o.shop === shop && ['wait', 'print'].includes(o.phase)) this.shut(o)
  }
  shut(o) { Object.assign(o, { phase: 'shut', t: 0 }) }

  next(home) {
    const list = this.cfg.local?.[home.town] ?? this.wants
    if (this.cfg.turns) return list[(Math.floor(this.turn[home.town] / this.cfg.turns) + home.town * 2) % list.length]
    return list[home.count % list.length]
  }
  live(home, dt) {
    if (home.order || !this.living(home)) return
    home.rest -= dt
    if (home.rest > 0) return
    const page = this.next(home)
    home.count++
    this.turn[home.town]++
    const shop = this.shopFor(home)
    home.order = { id: this.nr++, home, page, want: this.latest[page], shop, long: this.way(home, shop), phase: 'go', t: 0, began: this.time, v: null, key: null }
    this.orders.push(home.order)
  }

  move(o, dt) {
    if (o.phase === 'go') {
      o.t += dt / o.long
      if (o.t < 1) return
      if (!o.shop) { Object.assign(o, { phase: 'line', t: 0 }); this.city.push(o); return }
      if (o.shop.open) this.enter(o)
      else this.shut(o)
    } else if (o.phase === 'print') {
      o.t += dt / PRINT
      if (o.t >= 1) Object.assign(o, { phase: 'back', t: 0 })
    } else if (o.phase === 'shut') {
      o.t += dt / LOOK
      if (o.t >= 1) Object.assign(o, { phase: 'back', t: 0, v: null })
    } else if (o.phase === 'back') {
      o.t += dt / o.long
      if (o.t >= 1) this.arrive(o)
    }
  }

  // An order stands in a town shop.
  enter(o) {
    if (o.page === L) { this.misses++; this.note(false); Object.assign(o, { phase: 'wait', t: 0 }); this.ask(o.shop, o, L, o.want, null); return }
    const c = this.copyIn(o.shop, o.page, o.want)
    o.shop.last[o.page] = this.time
    const came = this.brought.findLast((b) => b.shop === o.shop && b.page === o.page)
    if (came && came.next === null) came.next = Boolean(c)
    this.note(Boolean(c))
    if (c) { this.hits++; Object.assign(o, { phase: 'print', t: 0, v: c.v }); return }
    this.misses++
    Object.assign(o, { phase: 'wait', t: 0 })
    if (this.push && this.cfg.forget) return this.shut(o) // nobody sent it, and this shop does not ask
    o.key = `${o.page}-${this.numbers ? o.want : ''}`
    if (!o.shop.waiting.has(o.key)) { o.shop.waiting.add(o.key); this.ask(o.shop, null, o.page, o.want, o.key) } // one trip for all who wait
  }
  note(had) { this.asked = [...this.asked, had].slice(-12) }

  // A shop asks for a page. With a shop in the middle the way has two parts.
  ask(shop, order, page, want, key, pushed = false) {
    this.trips.push({ id: this.nr++, shop, order, page, want, key, pushed, number: this.numbers, stop: this.mid && !pushed ? 'mid' : 'city', at: 'shop', phase: pushed ? 'line' : 'out', t: 0, v: null })
    if (pushed) this.city.push(this.trips.at(-1))
  }
  ride(t, dt) {
    if (t.phase === 'out') {
      t.t += dt / (t.stop === 'mid' || t.at === 'mid' ? FAR / 2 : FAR)
      if (t.t < 1) return
      if (t.stop === 'mid') { Object.assign(t, { phase: 'look', at: 'mid', t: 0 }); return }
      Object.assign(t, { phase: 'line', t: 0 })
      this.city.push(t)
    } else if (t.phase === 'look') {
      t.t += dt / STOP
      if (t.t >= 1) this.atMid(t)
    } else if (t.phase === 'back') {
      t.t += dt / (t.at === 'mid' ? FAR / 2 : FAR)
      if (t.t < 1) return
      if (t.at === 'mid' && t.leg === 'city') return this.toMid(t)
      this.home(t)
    }
  }
  // The bigger shop on the way: it has the page, or it asks the city once for everybody.
  atMid(t) {
    const c = t.page === L ? null : this.copyIn(this.mid, t.page, t.want)
    this.midLooks++
    this.mid.last[t.page] = this.time
    if (c) this.midHits++
    if (c) return Object.assign(t, { phase: 'back', at: 'mid', leg: 'town', t: 0, v: c.v, made: c.at })
    Object.assign(t, { phase: 'mid', at: 'mid', stop: 'city', t: 0 })
    if (t.page !== L && this.mid.waiting.has(t.page)) return
    if (t.page !== L) this.mid.waiting.add(t.page)
    Object.assign(t, { phase: 'out', leg: 'city' })
  }
  toMid(t) {
    if (t.page !== L) { this.keep(this.mid, t.page, t.v, t.made); this.mid.waiting.delete(t.page) }
    for (const o of this.trips) if (o === t || (o.phase === 'mid' && o.page === t.page && t.page !== L)) Object.assign(o, { phase: 'back', at: 'mid', leg: 'town', t: 0, v: t.v, made: t.made, far: o === t })
  }
  // The page is in the town now.
  home(t) {
    this.trips = this.trips.filter((o) => o !== t)
    if (t.order) { Object.assign(t.order, { phase: 'back', t: 0, v: t.v }); return }
    this.keep(t.shop, t.page, t.v, t.made)
    if (!t.key) return
    this.brought = [...this.brought, { at: this.time, shop: t.shop, page: t.page, next: null }].slice(-30)
    t.shop.waiting.delete(t.key)
    for (const o of this.orders) if (o.phase === 'wait' && o.shop === t.shop && o.key === t.key) Object.assign(o, { phase: 'print', t: 0, v: t.v })
  }

  // The city serves one after the other.
  work(dt) {
    const o = this.city[0]
    if (!o) return
    this.press += dt / PRESS
    if (this.press < 1) return
    this.press = 0
    this.city.shift()
    this.cityWork++
    // A page with a number stays the same for ever, so the city still has the one that was asked for.
    Object.assign(o, { phase: 'back', t: 0, v: o.number ? o.want : this.latest[o.page], made: this.time })
  }

  arrive(o) {
    const { home } = o
    this.orders = this.orders.filter((x) => x !== o)
    home.order = null
    home.rest = this.gap * (0.7 + ((o.id * 0.618) % 1) * 0.6) // not everybody at the same moment
    home.page = o.v === null ? { nothing: true, at: this.time } : { page: o.page, v: o.v, old: o.v < o.want, at: this.time, took: this.time - o.began }
    if (o.v === null) { this.lost++; if (this.closings.length) this.closings.at(-1).lost++; return }
    this.done++
    if (home.page.old) { this.old++; if (this.news.length) this.news.at(-1).old++ }
    this.took = [...this.took, home.page.took].slice(-9)
  }

  // ---- numbers

  get waiting() { return this.city.length }
  get near() { return this.asked.length ? Math.round((this.asked.filter(Boolean).length / this.asked.length) * 100) : 0 }
  get time2get() { return this.took.length ? this.took.reduce((a, b) => a + b, 0) / this.took.length : 0 }
  sad(home) { return Boolean((home.order && this.time - home.order.began > LONG) || (home.page && !home.order && (home.page.nothing || home.page.old))) }

  // ---- "Try it yourself"

  click(fn) { fn(); watch(this, true) }
  setShop(town, there) {
    this.click(() => {
      const shop = this.shops[town]
      shop.there = there
      shop.copies = []
      if (there) return
      // Whoever wanted this shop rides on to the city.
      const door = NEAR / (NEAR + FAR)
      for (const o of this.orders) {
        if (o.shop !== shop || !['go', 'wait', 'print'].includes(o.phase)) continue
        Object.assign(o, { t: o.phase === 'go' ? o.t * door : door, phase: 'go', shop: null, long: NEAR + FAR })
      }
    })
  }
  setCrowd(on) { this.click(() => { this.crowd = on; this.each = on ? HOMES : 2; this.gap = on ? 0.4 : 1.6 }) }
  setTtl(n) { this.click(() => { this.ttl = n }) }
  setNumbers(on) { this.click(() => { this.numbers = on }) }
  clickChange() { this.click(() => this.change(N)) }

  // The live messages that are true now, the best one first. liveMessage.js chooses one that can be read.
  get truths() {
    const shops = this.shops.filter((s) => s.there)
    if (!shops.length) return !this.crowd || this.time - this.lineAt > 3 ? ['none'] : this.waiting > 1 ? ['line', 'none'] : ['none', 'line']
    const old = !this.numbers && shops.some((s) => s.copies.some((c) => this.isOld(c)))
    const list = old ? [this.ttl ? 'oldShort' : 'old'] : []
    if (shops.length < TOWNS) return [...list, 'some']
    const sad = this.time2get > LONG || this.homes.some((h) => this.living(h) && this.sad(h))
    const here = shops.every((s) => this.copyIn(s, N, this.latest[N]))
    const before = shops.every((s) => s.had?.[N] === this.latest[N]) // then the page is only away because its time was over
    if (!here && !before) list.push('cold')
    if (here && sad) list.push('soon')
    if (!old && !sad && before) list.push(this.numbers ? 'numbers' : this.ttl ? 'ttl' : 'good')
    if (!here && before) list.push('cold')
    return list
  }
  get mood() { return this.message?.id ?? this.truths[0] }
}
