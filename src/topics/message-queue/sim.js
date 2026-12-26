// The simulation of a photo shop, with no drawing code. step(seconds) moves it forward.
// Customers (people who book) come to the counter (web server). A slip (message) goes into the tray (queue),
// and the workers in the print room (worker servers) take the slips out.
//   queue    false: there is no tray, and the counter waits until the photo is ready
//   come     seconds between two customers. A list means that the gaps change, such as a rush and then a rest
//   work     seconds for one photo, or a list of them, one for each slip
//   workers  how many work. `speed` makes one of them slower or quicker, and `joins` brings more of them later
//   keep     the slip stays in the tray, with a clip on it, until the photo is ready
//   leaves   { from, every }: when a worker goes home in the middle of the work
//   closed   { from, long, every }: when nobody is in the print room
//   bad      { first, every }: slips that nobody can read. `box`: after three tries they go into another box
//   order    'line', 'strict' (one slip at a time) or 'urgent' (urgent slips first; `urgent` says which are urgent)
//   pair     each customer gives two slips, first for 10 photos, and then for 20 instead
//   dry      seconds before the work on a slip may start. `opens`: all slips wait for the same moment
const TIMES = { ask: 0.9, fly: 0.5, take: 0.6, put: 0.6, look: 1.4, clip: 2.2, out: 2.2, news: 7 }
const TRIES = 3
const pick = (list, k) => (Array.isArray(list) ? list[k % list.length] : list)

export class Sim {
  constructor(cfg = {}) {
    this.cfg = cfg
    const { queue = true, come = 5, work = 3, workers = 1, places = workers, speed = [], joins = null, keep = true, box = true, order = 'line', pair = false, urgent = [0], dry = 0, opens = 0, patience = 999, rest = 5, rate = 0 } = cfg
    Object.assign(this, { queue, come, work, workers, joins, keep, box, order, pair, urgent, dry, opens, patience, rest, rate })
    this.time = 0
    this.next = 0.6
    this.came = 0
    this.count = 0 // slips
    this.line = [] // customers, the first one stands at the counter
    this.out = [] // customers on their way home
    this.desk = null // what the counter does now
    this.tray = []
    this.ready = [] // the newest one first
    this.odd = [] // slips in the other box
    this.done = 0
    this.lost = 0 // people who get nothing
    this.gaveUp = 0
    this.gone = [] // slips that nobody will ever see again
    this.wrong = 0 // customers who got the old number of photos
    this.peak = 0
    this.saved = 0 // slips that got free again, after their worker went home
    this.waits = [] // seconds at the counter
    this.started = [] // slips whose work began: how long they waited
    this.leaveAt = cfg.leaves?.from ?? Infinity
    this.armed = false // in "Try it yourself": the next worker who works goes home
    this.news = null
    this.emptying = false
    this.staff = Array.from({ length: Math.max(places, joins?.workers ?? 0) }, (_, i) => ({ i, on: i < workers, at: 'idle', t: 0, left: 0, slip: null, since: 0, speed: speed[i] ?? 1, did: 0 }))
    this.shown = { kind: this.now, since: 0 }
  }

  // Settings of "Try it yourself". The day goes on, nothing starts again.
  set(change) {
    this.cfg = { ...this.cfg, ...change }
    Object.assign(this, change)
    if ('workers' in change) this.staff.forEach((w) => { w.on = w.i < change.workers })
    if ('rate' in change) this.next = Math.min(this.next, 60 / this.rate)
    this.show(true)
  }

  sendHome() { this.armed = true; this.show(true) }
  addBad() { this.toTray(this.slip(++this.came, { bad: true })); this.show(true) }

  get waitTime() { return this.waits.length ? this.waits.reduce((a, b) => a + b, 0) / this.waits.length : null }
  get cycle() { return pick(this.work, 0) + TIMES.take + TIMES.put }
  // Seconds that the oldest slip without a clip has waited.
  oldest(test = () => true) { return Math.max(0, ...this.tray.filter((s) => !s.clip && test(s)).map((s) => this.time - s.born)) }

  // The live message. A click or some news changes it at once, everything else only after there was time to read it.
  get mood() { return this.shown.kind }
  show(atOnce) {
    const kind = this.now
    if (kind !== this.shown.kind && (atOnce || kind === this.news?.kind || this.time - this.shown.since >= 2.5)) this.shown = { kind, since: this.time }
  }
  get now() {
    if (this.news && this.time < this.news.until) return this.news.kind
    if (!this.workers) return 'nobody'
    if (this.tray.some((s) => s.bad) || this.staff.some((w) => w.slip?.bad)) return this.box ? 'odd' : 'round'
    if ((this.rate * this.cycle) / 60 > this.workers) return 'grows'
    return this.emptying ? 'empties' : 'calm'
  }

  tell(kind) { this.news = { kind, until: this.time + TIMES.news } }

  step(dt) {
    if (dt <= 0) return
    this.time += dt
    if (this.joins && this.time >= this.joins.at) { this.staff.forEach((w) => { w.on = w.i < this.joins.workers }); this.joins = null }
    this.moveLine(dt)
    this.moveDesk(dt)
    this.moveSlips(dt)
    this.moveHome()
    for (const w of this.staff) this.moveWorker(w, dt)
    this.giveWork()
    this.peak = Math.max(this.peak, this.waiting)
    this.emptying = this.waiting >= 5 || (this.emptying && this.waiting > 1)
    this.show()
  }

  get waiting() { return this.tray.filter((s) => !s.clip).length }

  moveLine(dt) {
    this.next -= dt
    if (this.next <= 0) {
      this.next += this.rate ? 60 / this.rate : pick(this.come, this.came)
      this.line.push({ id: ++this.came, born: this.time, spot: this.line.length + 3 })
    }
    // Somebody just left: the others wait a moment, so that nobody walks into them.
    const gap = this.out.some((c) => c.t < 0.17) ? 0.8 : 0
    this.line.forEach((c, i) => { c.spot = Math.min(c.spot, Math.max(i + gap, c.spot - dt * 5)) })
    for (const c of this.line.filter((x, i) => i && this.time - x.born > this.patience)) {
      this.lost++
      this.gaveUp++
      this.goHome(c, 'none')
    }
    this.out.forEach((c) => { c.t += dt / TIMES.out })
    this.out = this.out.filter((c) => c.t < 1)
  }

  goHome(c, got) {
    this.line = this.line.filter((x) => x !== c)
    this.out.push({ id: c.id, got, spot: c.spot, t: 0 })
    if (got !== 'none') this.waits = [...this.waits, this.time - c.born].slice(-6)
  }

  slip(who, more) {
    this.count++
    const id = this.pair ? this.count : who // a slip has the number of its customer
    const { bad } = this.cfg
    return {
      id, who, part: 0, born: this.time, tries: 0, clip: null, fly: 0,
      work: pick(this.work, id - 1), urgent: Boolean(pick(this.urgent, id - 1)),
      bad: Boolean(bad && id >= bad.first && (id - bad.first) % bad.every === 0),
      due: this.opens ? Math.ceil(this.time / this.opens) * this.opens : this.time + this.dry, ...more,
    }
  }

  toTray(slip) { this.tray.push(slip) }

  moveDesk(dt) {
    const first = this.line[0]
    if (!this.desk) {
      if (first && first.spot <= 0.02) this.desk = { left: TIMES.ask, part: 1 }
      return
    }
    if (this.desk.waits) return // no tray: the counter waits for the photo
    this.desk.left -= dt
    if (this.desk.left > 0) return
    if (!this.queue) {
      const slip = this.slip(first.id)
      Object.assign(this.staff[0], { at: 'take', t: 0, slip })
      this.desk.waits = true
      return
    }
    this.toTray(this.slip(first.id, this.pair ? { part: this.desk.part, work: this.work } : {}))
    if (this.pair && this.desk.part === 1) { this.desk = { left: TIMES.ask, part: 2 }; return }
    this.desk = null
    this.goHome(first, 'token')
  }

  moveSlips(dt) {
    for (const s of this.tray) {
      s.fly = Math.min(1, s.fly + dt / TIMES.fly)
      // The worker of this slip went home. After a short time the clip comes off.
      if (s.clip?.alone && (s.clip.left -= dt) <= 0) { s.clip = null; this.saved++ }
    }
    this.gone.forEach((g) => { g.t += dt })
  }

  // A worker goes home in the middle of the work.
  moveHome() {
    if (this.armed && !this.workers && !this.staff.some((x) => x.slip)) this.armed = false // nobody is there to go home
    if (this.time < this.leaveAt && !this.armed) return
    const w = this.staff.find((x) => x.at === 'work' && !x.slip.bad && x.left < x.slip.work * x.speed - 0.9 && x.left > 0.5)
    if (!w) return
    if (this.armed) this.tell(w.slip.clip ? 'saved' : 'lost')
    this.armed = false
    if (this.time >= this.leaveAt) this.leaveAt += this.cfg.leaves.every
    const { slip } = w
    if (slip.clip) slip.clip = { alone: true, left: TIMES.clip }
    else { this.lost++; this.gone.push({ id: slip.id, i: w.i, t: 0 }) }
    Object.assign(w, { at: 'home', left: this.rest, slip: null })
  }

  get shut() {
    const { closed } = this.cfg
    return Boolean(closed) && this.time >= closed.from && (this.time - closed.from) % closed.every < closed.long
  }

  moveWorker(w, dt) {
    if (w.at === 'home') { if ((w.left -= dt) <= 0) Object.assign(w, { at: 'idle', since: this.time }); return }
    if (w.at === 'idle') return
    if (w.at === 'work') {
      w.left -= dt
      if (w.left > 0) return
      const s = w.slip
      if (!s.bad) return Object.assign(w, { at: 'put', t: 0 })
      s.tries++
      Object.assign(w, { at: this.box && s.tries >= TRIES ? 'throw' : 'back', t: 0 })
      return
    }
    w.t += dt / TIMES[w.at === 'take' ? 'take' : 'put']
    if (w.t < 1) return
    const s = w.slip
    if (w.at === 'take') return Object.assign(w, { at: 'work', left: s.bad ? TIMES.look : s.work * w.speed })
    this.tray = this.tray.filter((x) => x !== s)
    if (w.at === 'put') this.finish(s, w)
    if (w.at === 'throw') this.odd.push(s)
    if (w.at === 'back') { s.clip = null; this.toTray(s) } // to the end of the line
    Object.assign(w, { at: 'idle', slip: null, since: this.time })
  }

  finish(s, w) {
    this.done++
    w.did++
    const old = s.part === 1 && this.ready.some((r) => r.who === s.who)
    if (old) this.wrong++
    this.ready = [{ id: s.id, who: s.who, part: s.part, old }, ...this.ready].slice(0, 6)
    if (this.queue) return
    this.desk = null
    this.goHome(this.line[0], 'photo')
  }

  giveWork() {
    if (!this.queue || this.shut) return
    for (const w of this.staff.filter((x) => x.on && x.at === 'idle').sort((a, b) => (this.order === 'strict' ? a.since - b.since : 0) || a.i - b.i)) {
      if (this.staff.some((x) => x.at === 'take') || this.tray.some((s) => s.fly < 1)) return // one hand after the other in the tray
      if (this.order === 'strict' && this.staff.some((x) => x.slip)) return
      const free = this.tray.filter((s) => !s.clip && s.fly >= 1 && s.due <= this.time)
      const s = (this.order === 'urgent' && free.find((x) => x.urgent)) || free[0]
      if (!s) return
      this.started = [...this.started, { id: s.id, urgent: s.urgent, waited: this.time - s.born, late: this.time - s.due, over: free[0] !== s }].slice(-8)
      if (this.keep) s.clip = { alone: false }
      else this.tray = this.tray.filter((x) => x !== s)
      Object.assign(w, { at: 'take', t: 0, slip: s })
    }
  }
}
