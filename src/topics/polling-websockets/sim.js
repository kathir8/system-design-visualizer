// The simulation of the cycle repair shop, with no drawing code. step(seconds) moves it forward.
// Homes (apps) wait for news from one mechanic (a server): "your cycle is ready".
// The mechanic has two hands: on the phone there is no repairing.
//   how     'once'    asks one time and never again
//           'poll'    calls again and again, with a rest of `every` seconds
//           'long'    calls and stays on the line until there is news (long polling)
//           'stream'  one call stays open, and only the shop talks (Server-Sent Events)
//           'open'    one call stays open, and both sides talk (WebSocket)
//   fix     seconds for one cycle
//   wish    every so many seconds a home wants to say something too
//   lines   how many calls the shop can hold at the same time
//   cut     every so many seconds an open line breaks
const TIMES = { road: 0.7, answer: 0.8, tell: 0.35, listen: 0.35, again: 1.2, busy: 1.8, notice: 2.6, glad: 1.5 }
const MOST = 2 // ready cycles of one home that can stand in the shop
let nextId = 1

export class Sim {
  constructor(cfg = {}) {
    this.cfg = cfg
    const { how = 'poll', every = 2.5, fix = 5, wish = 0, lines = 99, cut = 0, homes = [{}, {}, {}] } = cfg
    Object.assign(this, { how, every, fix, wish, lines, cut })
    this.time = 0
    this.done = 0 // news that was heard
    this.lost = 0 // news that nobody heard
    this.calls = 0
    this.empty = 0 // answers with no news
    this.busyTones = 0
    this.wishes = 0 // wishes that the shop heard
    this.refused = 0 // wishes that heard the busy tone
    this.repaired = 0
    this.phoneTime = 0
    this.late = []
    this.homes = homes.map((h, i) => ({
      how: this.how, every: this.every, wish: this.wish, ...h, i, line: 'none', left: 0.4 + i * 0.7, next: (h.wish ?? this.wish) * (0.7 + i * 0.4),
      glad: 0, heard: null, show: 0, asked: 0, got: false, second: null, cutIn: this.cut * (0.6 + i * 0.5), brought: 0,
      bell: false, // has asked for a bell, so the next cycles get one
    }))
    this.jobs = [] // what the mechanic must do on the phone
    this.ready = [] // repaired cycles that still stand in the shop
    this.words = [] // what travels along the lines
    this.turn = 0
    this.work = null
  }

  // Settings of "Try it yourself". Every change starts the day again. Another way of asking puts its own switches back.
  set(change) {
    const other = change.how && change.how !== this.how
    const clean = other && change.how === 'poll' ? { wish: 0, lines: 99 } : {}
    Object.assign(this, new Sim({ ...this.cfg, ...clean, ...change }))
  }

  get lateBy() { return this.late.length ? this.late.reduce((a, b) => a + b, 0) / this.late.length : null }
  get onPhone() { return this.jobs.length > 0 }
  // A broken line still takes its place, because the shop does not know that it is dead.
  get used() { return this.homes.reduce((n, h) => n + (['ring', 'held', 'open', 'cut'].includes(h.line) ? 1 : 0) + (h.second === 'ring' ? 1 : 0), 0) }
  waits(i) { return this.ready.filter((r) => r.home === i) }

  get mood() {
    const { how } = this
    if (how === 'poll') return this.every < 1 ? 'often' : this.every > 6 ? 'rarely' : 'sometimes'
    if (this.lines < this.homes.length) {
      if (how === 'long') return this.wish ? 'longNoRoom' : 'fewLong'
      return this.wish && how === 'stream' ? 'noRoom' : 'few'
    }
    if (this.wish) return how === 'open' ? 'bothWays' : 'secondCall'
    return how
  }

  step(dt) {
    this.time += dt
    for (const h of this.homes) this.moveHome(h, dt)
    for (const w of [...this.words]) this.moveWord(w, dt)
    this.moveShop(dt)
  }

  say(home, way, kind, more = {}) { this.words.push({ id: nextId++, home, way, kind, t: 0, ...more }) }

  dial(h) {
    this.calls++
    h.asked++
    h.heard = null
    h.glad = 0
    h.line = 'in'
    this.say(h.i, 'in', h.how === 'open' || h.how === 'stream' ? 'hello' : 'ask')
  }

  moveHome(h, dt) {
    h.glad = Math.max(0, h.glad - dt)
    // “Not yet” and the busy tone stay until the next call. All else is shown for a moment.
    h.show = Math.max(0, h.show - dt)
    if (!h.show && ['news', 'ok', 'full'].includes(h.heard)) h.heard = null
    if (h.line === 'none' && !(h.how === 'once' && h.asked)) {
      h.left -= dt
      if (h.left <= 0) this.dial(h)
    }
    if (h.line === 'cut') {
      h.left -= dt
      if (h.left <= 0) { h.line = 'none'; h.left = 0.3; h.heard = null }
    }
    if (this.cut && h.line === 'open') {
      h.cutIn -= dt
      if (h.cutIn <= 0) this.breakLine(h)
    }
    // A wish. On an open line it goes at once. In all other ways it needs a call of its own.
    if (h.wish && ['held', 'open'].includes(h.line)) {
      h.next -= dt
      if (h.next > 0 || h.second) return
      h.next = h.wish
      if (h.how === 'open') return this.say(h.i, 'in', 'wish')
      h.second = 'in'
      this.calls++
      this.say(h.i, 'in', 'wish', { second: true })
    }
  }

  breakLine(h) {
    h.line = 'cut'
    h.heard = null
    h.cutIn = this.cut
    h.left = TIMES.notice
    for (const w of this.words.filter((x) => x.home === h.i)) this.lose(w)
  }

  lose(w) {
    if (w.kind === 'news') this.lost += w.count
    this.words.splice(this.words.indexOf(w), 1)
  }

  moveWord(w, dt) {
    const h = this.homes[w.home]
    w.t += dt / TIMES.road
    // Into a dead line: half of the way, and then it is gone.
    if (w.dead && w.t > 0.5) return this.lose(w)
    if (w.t < 1) return
    this.words.splice(this.words.indexOf(w), 1)
    if (w.way === 'in') {
      if ((w.kind !== 'wish' || w.second) && this.used >= this.lines) return this.say(w.home, 'out', 'busy', { second: w.second })
      if (w.second) h.second = 'ring'
      else if (w.kind !== 'wish') h.line = 'ring'
      const short = w.kind === 'hello' || (w.kind === 'wish' && !w.second)
      return this.jobs.push({ home: w.home, kind: w.kind, second: w.second, left: short ? TIMES.listen : TIMES.answer })
    }
    if (w.kind === 'busy') this.busyTones++
    if (w.kind === 'busy' && w.second) this.refused++
    if (w.second) h.second = null
    h.heard = w.second && w.kind === 'busy' ? 'full' : w.kind
    h.show = TIMES.glad
    if (w.kind === 'ok' || w.second) return
    if (w.kind === 'busy') { h.line = 'none'; h.left = TIMES.busy; return }
    if (w.kind === 'none') this.empty++
    if (w.kind === 'news') {
      this.done += w.count
      h.glad = TIMES.glad
      h.got = w.bell
      for (const at of w.since) this.late.push(this.time - at)
      this.late = this.late.slice(-9)
    }
    if (h.line === 'out') { h.line = 'none'; h.left = h.how === 'long' ? TIMES.again : h.every }
  }

  // Everything that is ready for this home goes with one answer.
  tell(h) {
    const mine = this.waits(h.i)
    this.ready = this.ready.filter((r) => r.home !== h.i)
    this.say(h.i, 'out', 'news', { count: mine.length, since: mine.map((r) => r.at), bell: mine.at(-1).bell, dead: h.line === 'cut' })
    if (h.line === 'held') h.line = 'out'
  }

  moveShop(dt) {
    const job = this.jobs[0]
    if (job) {
      this.phoneTime += dt
      job.left -= dt
      if (job.left > 0) return
      this.jobs.shift()
      return this.finish(job, this.homes[job.home])
    }
    if (!this.work) {
      for (let k = 0; k < this.homes.length && !this.work; k++) {
        const home = (this.turn + k) % this.homes.length
        const once = this.homes[home].how === 'once' && this.homes[home].brought > 0
        if (this.waits(home).length < MOST && !once) this.work = { home, left: this.fix, all: this.fix, bell: this.homes[home].bell }
      }
      if (!this.work) return
      this.turn = this.work.home + 1
    }
    this.work.left -= dt
    if (this.work.left > 0) return
    const h = this.homes[this.work.home]
    this.repaired++
    if (h.how === 'once') h.brought++
    this.ready.push({ id: nextId++, home: h.i, at: this.time, bell: this.work.bell })
    this.work = null
    if (['held', 'open', 'cut'].includes(h.line)) this.jobs.push({ home: h.i, kind: 'tell', left: TIMES.tell })
  }

  finish(job, h) {
    const has = this.waits(h.i).length > 0
    switch (job.kind) {
      case 'tell': if (has && ['held', 'open', 'cut'].includes(h.line)) this.tell(h); return
      case 'wish':
        if (h.line === 'cut') return
        this.wishes++
        h.bell = true
        if (this.work?.home === h.i) this.work.bell = true
        if (job.second) h.second = 'out'
        return this.say(h.i, 'out', 'ok', { second: job.second })
      case 'hello': h.line = 'open'; if (has) this.tell(h); return
      case 'ask':
        if (h.how === 'long') { h.line = 'held'; if (has) this.tell(h); return }
        h.line = 'out'
        if (has) this.tell(h)
        else this.say(h.i, 'out', 'none')
    }
  }
}
