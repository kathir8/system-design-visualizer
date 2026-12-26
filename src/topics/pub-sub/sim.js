// The simulation of a magazine shop, with no drawing code. step(seconds) moves it forward.
// Writers (publishers) write pages (messages). Homes (subscribers) want to read them.
//   shop     false: there is no shop, and the writer walks from home to home with the page
//   writers  the topic of each writer, such as 'cricket'. `starts` is when each of them begins
//   every    seconds between two pages of a writer. A list has one number for each writer
//   wants    for each home, the topics it asked for. 'cricket.*' fits every topic that begins with 'cricket.'
//   how      'topic', 'all' (every page goes to every home) or 'read' (the shop reads each page and looks who wants it)
//   teams    what the pages are about, in turn. `likes` says which homes care about only one of them
//   dull     topics that nobody wants to read
//   check    seconds the shop needs to read one page for one home
//   keep     a copy for a home that is away waits in its box in the shop. `room` is how many go into one box
//   away     { home, from, long, every }: when nobody is at home
//   slow     { home, more }: this home opens the door late
//   off      homes that are not on the list at first. `lists` [{ at, home, on }] changes it, `again` repeats that
const TIMES = { write: 1.2, bring: 1, walk: 1.6, give: 0.5, knock: 3.2, sort: 0.5, ride: 1.4, read: 0.5, drop: 1.4 }
const fits = (want, topic) => want === topic || (want.endsWith('.*') && topic.startsWith(want.slice(0, -1)))

export class Sim {
  constructor(cfg = {}) {
    this.cfg = cfg
    const { shop = true, writers = ['cricket'], starts = [], every = 6, wants = Array(4).fill([writers[0]]), how = 'topic', teams = null, likes = {}, dull = [], check = 0, keep = false, room = Infinity, away = null, slow = null, off = [], lists = [], again = Infinity, rate = 0 } = cfg
    Object.assign(this, { shop, how, teams, likes, dull, check, keep, room, away, slow, lists, again, every, rate })
    this.time = 0
    this.count = 0
    this.writers = writers.map((topic, i) => ({ i, topic, at: 'rest', t: 0, left: starts[i] ?? 0.4 + i * 1.7, page: null, route: [], stop: 0, made: 0, opened: !starts[i] }))
    this.homes = wants.map((list, i) => ({ i, wants: list, on: !off.includes(i), open: true, shut: false, got: [], count: 0, box: [], missed: 0, unwanted: 0, flash: 0, joined: 0 }))
    this.desk = [] // pages that the shop still has to send
    this.trips = [] // copies on the way
    this.done = 0 // copies that arrived
    this.lost = 0 // copies that a home on the list never gets
    this.full = 0 // copies thrown out of a full box
    this.times = {} // for each topic: seconds from the writer to the last home, for the newest page that everybody has
    this.mood = 'calm'
    this.since = 0
    this.moveHomes(0)
  }

  // Settings of "Try it yourself". The day goes on, nothing starts again.
  set(change) {
    if (change.shop === false && this.shop) this.closeShop()
    if (change.shop && !this.shop) this.openShop()
    if (change.keep === false) this.dropBoxes()
    Object.assign(this, change)
    this.since = -9
  }
  // Without the shop, everything it still had is lost. The writers must walk with the pages in their hands.
  closeShop() {
    const never = (n) => { this.lost += n }
    for (const { page } of this.desk) never(this.homes.filter((h) => this.sends(h, page)).length)
    never(this.trips.filter((x) => x.at !== 'drop').length)
    this.dropBoxes()
    Object.assign(this, { desk: [], trips: [] })
    for (const w of this.writers) if (w.at === 'bring') this.startWalk(w)
  }
  // Without the boxes, the copies in them are lost.
  dropBoxes() { for (const h of this.homes) while (h.box.pop()) this.miss(h) }
  // With the shop again, the writers bring their page there. Homes that have it already do not get it twice.
  openShop() {
    for (const w of this.writers) {
      if (w.at === 'home') Object.assign(w, { at: 'rest', page: null, left: 0.3 })
      if (!['walk', 'give', 'knock'].includes(w.at)) continue
      w.page.had = [...(w.page.had ?? []), ...w.route.slice(0, w.stop)]
      Object.assign(w, { at: 'bring', t: 0 })
    }
  }
  leave(home, shut) { this.homes[home].shut = shut; this.since = -9 }

  asked(h, topic) { return h.wants.some((w) => fits(w, topic)) }
  reads(h, page) { return this.asked(h, page.topic) && !this.dull.includes(page.topic) && !(this.likes[h.i] && page.team !== this.likes[h.i]) }
  sends(h, page) { return h.on && !page.had?.includes(h.i) && (this.how === 'all' || (this.how === 'read' ? this.reads(h, page) : this.asked(h, page.topic))) }
  get late() { const all = Object.values(this.times); return all.length ? Math.max(...all) : null }
  get waiting() { return this.homes.reduce((n, h) => n + h.box.length, 0) }
  get unwanted() { return this.homes.reduce((n, h) => n + h.unwanted, 0) }

  step(dt) {
    if (dt <= 0) return
    this.time += dt
    this.moveHomes(dt)
    for (const w of this.writers) this.moveWriter(w, dt)
    this.moveShop(dt)
    this.moveTrips(dt)
    if (this.rate) this.look()
  }

  moveHomes(dt) {
    const now = this.again === Infinity ? this.time : this.time % this.again
    for (const l of this.lists) if (now >= l.at && now - dt < l.at) Object.assign(this.homes[l.home], { on: l.on, joined: this.time })
    const a = this.away
    for (const h of this.homes) {
      const gone = a?.home === h.i && this.time >= a.from && (this.time - a.from) % a.every < a.long
      h.open = !gone && !h.shut
      h.flash = Math.max(0, h.flash - dt)
      // Somebody is back: the copies in the box come, one after the other.
      if (h.box.length && h.open && !this.trips.some((x) => x.home === h.i && x.at === 'ride' && x.t < 0.5)) this.trips.push({ page: h.box.shift(), home: h.i, at: 'ride', t: 0, box: true })
    }
  }

  gap(w) { return this.rate ? (60 * this.writers.length) / this.rate : Array.isArray(this.every) ? this.every[w.i] : this.every }

  moveWriter(w, dt) {
    w.left -= dt
    if (w.at === 'rest') {
      if (w.left <= 0) Object.assign(w, { at: 'write', left: TIMES.write, opened: true })
    } else if (w.at === 'write') {
      if (w.left > 0) return
      w.page = { id: ++this.count, topic: w.topic, team: this.teams?.[w.made % this.teams.length], born: this.time, open: 0 }
      w.made++
      if (this.shop) Object.assign(w, { at: 'bring', t: 0 })
      else this.startWalk(w)
    } else if (w.at === 'bring') {
      if ((w.t += dt / TIMES.bring) < 1) return
      this.desk.push({ page: w.page, t: 0, looks: 0 })
      Object.assign(w, { at: 'rest', page: null, left: Math.max(0.1, this.gap(w) - TIMES.write - TIMES.bring) })
    } else if (w.at === 'walk') { // no shop: from home to home
      if ((w.t += dt / TIMES.walk) < 1) return
      const h = this.homes[w.route[w.stop]]
      Object.assign(w, h.open ? { at: 'give', left: TIMES.give + this.waits(h) } : { at: 'knock', left: TIMES.knock })
    } else if (w.at === 'give' || w.at === 'knock') {
      const h = this.homes[w.route[w.stop]]
      if (w.at === 'knock' && h.open) return Object.assign(w, { at: 'give', left: TIMES.give })
      if (w.left > 0) return
      if (w.at === 'give') this.arrive(h, w.page)
      else this.miss(h)
      if (w.stop + 1 < w.route.length) return Object.assign(w, { at: 'walk', t: 0, stop: w.stop + 1 })
      this.times[w.topic] = this.time - w.page.born
      Object.assign(w, { at: 'home', t: 0 })
    } else if ((w.t += dt / TIMES.walk) >= 1) Object.assign(w, { at: 'rest', page: null, left: 0.3 })
  }
  // To each home that wants this topic, and does not have the page yet.
  startWalk(w) {
    const route = this.homes.filter((h) => h.on && this.asked(h, w.topic) && !w.page.had?.includes(h.i)).map((h) => h.i)
    Object.assign(w, route.length ? { at: 'walk', t: 0, route, stop: 0 } : { at: 'rest', page: null, left: 0.3 })
  }
  waits(h) { return this.slow?.home === h.i ? this.slow.more : 0 }

  // The shop takes the first page, and makes one copy for each home that gets it.
  moveShop(dt) {
    const first = this.desk[0]
    if (!first) return
    first.t += dt
    first.looks = this.check ? Math.min(this.homes.length, Math.floor(first.t / this.check)) : this.homes.length
    if (first.t < TIMES.sort || first.looks < this.homes.length) return
    this.desk.shift()
    const list = this.homes.filter((h) => this.sends(h, first.page))
    first.page.open = list.length
    for (const h of list) {
      if (this.keep && (!h.open || h.box.length)) this.toBox(h, first.page)
      else this.trips.push({ page: first.page, home: h.i, at: 'ride', t: 0 })
    }
  }

  toBox(h, page) {
    h.box.push(page)
    h.box.sort((a, b) => a.id - b.id)
    if (h.box.length <= this.room) return
    h.box.shift() // no room: the oldest copy goes
    this.full++
    this.miss(h)
  }
  miss(h) {
    h.missed++
    this.lost++
  }

  moveTrips(dt) {
    for (const x of this.trips) {
      const h = this.homes[x.home]
      if (x.at === 'ride') {
        x.t = Math.min(1, x.t + dt / TIMES.ride)
        if (x.t < 1) continue
        if (h.open) Object.assign(x, { at: 'door', left: TIMES.read + this.waits(h) })
        else if (this.keep) Object.assign(x, { at: 'back', t: 0 })
        else { this.miss(h); Object.assign(x, { at: 'drop', t: 0 }) }
      } else if (x.at === 'door') {
        if ((x.left -= dt) > 0) continue
        this.arrive(h, x.page)
        x.over = true
      } else if ((x.t += dt / (x.at === 'back' ? TIMES.ride : TIMES.drop)) >= 1) {
        if (x.at === 'back' && this.keep) this.toBox(h, x.page)
        else if (x.at === 'back') this.miss(h)
        x.over = true
      }
    }
    this.trips = this.trips.filter((x) => !x.over)
  }

  arrive(h, page) {
    this.done++
    h.count++
    h.flash = 0.9
    if (!this.reads(h, page)) h.unwanted++
    h.got = [page, ...h.got].slice(0, 4)
    if (page.open && --page.open === 0) this.times[page.topic] = this.time - page.born
  }

  // The live message. It stays for some seconds, so that people can read it.
  look() {
    const shut = this.homes.some((h) => h.shut)
    const mood = !this.shop ? (shut ? 'knocks' : 'walks')
      : shut && !this.keep ? 'missed'
        : shut ? (this.homes.some((h) => h.box.length >= this.room) ? 'full' : 'kept')
          : this.waiting ? 'comes'
            : this.how === 'all' ? 'all' : 'calm'
    if (mood === this.mood || this.time - this.since < 3) return
    this.mood = mood
    this.since = this.time
  }
}
