// A shop that keeps the savings of six families in one book. No drawing code here.
// A gift takes coins from one family and adds them to another, so two numbers must change together.
//
// cfg: workers   how many people work with the book (1 or 2)
//      slips     both changes are written on a slip first, and count only after the stamp (a transaction)
//      locks     who comes second to a number waits until the first one is finished
//      mess      each takes the numbers in their own order, so two can wait for each other
//      check     nobody waits, but before the stamp they look if a number has changed (optimistic)
//      photo     each works from a photo of the book, taken at the start (snapshot)
//      look      seconds to read one number, if they should read more slowly
//      peek      slips without a stamp are read too (read uncommitted)
//      box       stamped slips lie in an iron box (the log), `rule` shows the rule on the wall
//      cut       { when: 'half' | 'slip' | 'stamp', every } turns the lights off in the middle of every nth gift
export const NAMES = ['Ravi', 'Meena', 'Devi', 'Kumar', 'Latha', 'Mani']
export const START = 10 // coins of each family
export const TOTAL = START * NAMES.length
export const TOGETHER = 10 // Ravi and Meena must keep this many together, where that rule is used
const LOOK = 0.5 // seconds to read one number
const WRITE = 0.55 // seconds to write one line
const STAMP = 0.5
const SURE = 1 // before the stamp: to look at the rule, or once more at the numbers
const COPY = 0.6 // from the slip into the book
const TORN = 1 // a torn slip can be seen this long
const DARK = 1.9
const STUCK = 2.6 // so long they wait for each other before one slip is torn up
const FIX = 1.1 // to copy one stamped slip when the lights are back
let nextId = 1

const give = (from, to, n) => ({ do: 'GIVE', from, to, n })
// After these gifts every family has what it had at the start.
export const GIFTS = [give('Ravi', 'Meena', 3), give('Devi', 'Kumar', 2), give('Latha', 'Mani', 4), give('Meena', 'Ravi', 3), give('Kumar', 'Devi', 2), give('Mani', 'Latha', 4)]

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.trying = Boolean(cfg.trying)
    this.slips = Boolean(cfg.slips)
    this.locks = Boolean(cfg.locks)
    this.rate = cfg.rate ?? 0.27
    this.patience = cfg.patience ?? Infinity
    this.travel = cfg.travel ?? 1.2
    this.time = 0
    this.done = 0 // gifts and questions that got their answer
    this.lost = 0 // people who leave without what they wanted
    this.harmed = 0 // gifts that stopped after the first number
    this.torn = 0
    this.wrong = 0 // questions that got a wrong answer
    this.jobs = []
    this.queue = []
    this.workers = Array.from({ length: cfg.workers ?? 1 }, (_, i) => ({ i, task: null, rest: 0 }))
    this.dark = 0
    this.cuts = 0
    this.gifts = 0
    this.recent = []
    this.begin()
  }

  // A new round with a new book.
  begin() {
    this.book = Object.fromEntries(NAMES.map((n) => [n, { coins: START, version: 1 }]))
    this.box = [] // stamped slips that are not in the book yet
    this.kept = 0 // all slips in the iron box
    this.visitor = 0
    this.untilNext = 0.15
    this.idle = 0
    this.mixed = false // did somebody write over the change of another one?
    this.hurt = 0 // coins that the lights took out of this book
    this.freshAt = this.time || undefined
  }

  get total() { return NAMES.reduce((n, x) => n + this.book[x].coins, 0) }
  // Without a slip, the first number is already changed and the second one is not.
  get half() { return this.workers.some((w) => w.task?.half) }
  get missing() { return TOTAL - this.total }
  // Coins that are really wrong: a gift that is only half written at this moment does not count.
  get off() { return this.missing - this.workers.reduce((n, w) => n + (w.task?.half ? w.task.ask.n : 0), 0) }
  get waiting() { return this.queue.length }
  get averageTime() { return this.recent.length ? this.recent.reduce((a, b) => a + b) / this.recent.length : null }

  nextAsk() {
    const list = this.cfg.asks ?? GIFTS
    if (!this.trying) return { ...list[this.visitor % list.length] }
    // Mistakes stay in the book here, so take the next gift that the numbers still allow.
    const next = list.map((_, i) => list[(this.visitor + i) % list.length])
    const fits = next.find((g) => this.book[g.from].coins >= g.n + 3 && this.book[g.to].coins <= 18)
    if (fits) return { ...fits }
    const rich = [...NAMES].sort((x, y) => this.book[y].coins - this.book[x].coins)
    return give(rich[0], rich.at(-1), 2)
  }

  // Is a number in the book wrong? Two mistakes can also hide each other in the total.
  get bad() { return this.off !== 0 || this.mixed }

  step(dt) {
    this.time += dt
    this.come(dt)
    this.walk(dt)
    if (this.dark > 0) {
      this.dark -= dt
      if (this.dark <= 0) { this.dark = 0; this.litAt = this.time; this.fixing = this.box.length ? FIX : 0 }
      return
    }
    // After the lights come back, the stamped slips are finished before anything else.
    if (this.box.length) {
      this.fixing -= dt
      if (this.fixing <= 0) {
        this.copy(this.box.shift())
        this.fixed = this.time
        this.fixing = FIX
      }
      return
    }
    for (const w of this.workers) this.work(w, dt)
    this.untie(dt)
  }

  come(dt) {
    const { cfg } = this
    if (cfg.last && this.visitor >= cfg.last) {
      this.idle = this.jobs.length || this.dark || this.box.length || this.workers.some((w) => w.task) ? 0 : this.idle + dt
      if (this.idle > 1.5) this.begin()
      return
    }
    this.untilNext -= dt
    if (this.untilNext > 0) return
    // `pair` sends two people, one shortly after the other.
    if (cfg.pair) this.untilNext += this.visitor % 2 ? cfg.pair.every - cfg.pair.gap : cfg.pair.gap
    else if (this.trying && this.rate > 0.4) this.untilNext += this.visitor % 2 ? 2 / this.rate - 0.4 : 0.4 // in a big crowd, two come together
    else this.untilNext += 1 / this.rate
    this.jobs.push({ id: nextId++, ask: this.nextAsk(), look: this.visitor % 5, phase: 'go', t: 0, began: this.time })
    this.visitor++
  }

  walk(dt) {
    for (const j of this.jobs) {
      if (j.phase === 'wait' && this.time - j.came > this.patience) {
        this.queue = this.queue.filter((q) => q !== j)
        this.leave(j, 'left')
      }
      if (!['go', 'back', 'left', 'sad'].includes(j.phase)) continue
      j.t += dt / this.travel
      if (j.t < 1) continue
      if (j.phase === 'go') { Object.assign(j, { phase: 'wait', t: 0, came: this.time }); this.queue.push(j) } else j.phase = 'gone'
    }
    this.jobs = this.jobs.filter((j) => j.phase !== 'gone')
  }

  // 'back' has the answer. 'sad' was at the desk and leaves with nothing. 'left' waited too long.
  leave(j, phase) {
    Object.assign(j, { phase, t: 0 })
    if (phase === 'back') {
      this.done++
      this.recent = [...this.recent, this.time - j.began].slice(-8)
    } else {
      this.lost++
      if (phase === 'left') this.leftAt = this.time
    }
  }

  // ---- the work of one person at the book

  work(w, dt) {
    if (w.rest > 0) { w.rest -= dt; if (w.rest > 0) return }
    if (!w.task) {
      if (!this.queue.length) return
      const j = this.queue.shift()
      Object.assign(j, { phase: 'desk', worker: w.i })
      this.start(w, j)
    }
    const task = w.task
    if (task.torn) { // the pieces can be seen for a moment
      task.left -= dt
      if (task.left > 0) return
      if (task.again) this.start(w, task.job)
      else { w.task = null; w.rest = 0.2 }
      return
    }
    const now = task.plan[task.at]
    if (now.name && !this.take(w, now.name)) { task.waits = now.name; task.stuck = (task.stuck ?? 0) + dt; return }
    task.waits = null
    task.stuck = 0
    task.left ??= now.secs
    task.left -= dt
    if (this.cutsHere(task, now)) return this.lightsOut()
    if (task.left > 0) return
    task.at++
    task.left = null
    now.run?.()
    if (w.task === task && !task.torn && task.at >= task.plan.length) { w.task = null; w.rest = 0.25 }
  }

  start(w, job) {
    const { ask } = job
    const task = { job, ask, at: 0, left: null, plan: [], seen: {}, versions: {}, lines: [], stamped: false, half: false, sum: 0, count: 0, open: 0 }
    w.task = task
    w.last = null
    const look = (name, run) => ({ kind: 'look', name, secs: this.cfg.look ?? LOOK, run: () => { task.seen[name] = this.read(task, name); task.versions[name] = this.book[name].version; if (this.onSlip(task, name)?.open) task.open++; run?.() } })
    if (this.cfg.photo) task.plan.push({ kind: 'photo', secs: 0.7, run: () => { task.photo = Object.fromEntries(NAMES.map((n) => [n, this.read(task, n)])) } })
    if (ask.do === 'ASK') {
      task.plan.push(look(ask.who), { kind: 'say', secs: 0.4, run: () => this.answer(w, task.seen[ask.who]) })
      return
    }
    if (ask.do === 'COUNT') {
      task.plan.push(...NAMES.map((n) => look(n, () => { task.sum += task.seen[n]; task.count++ })), { kind: 'say', secs: 0.4, run: () => this.answer(w, task.sum) })
      return
    }
    // Which numbers must be read for this gift.
    const names = ask.all ? NAMES : [...new Set([...(this.cfg.together ? ['Ravi', 'Meena'] : []), ask.from, ask.to])]
    if (!this.cfg.mess) names.sort((a, b) => NAMES.indexOf(a) - NAMES.indexOf(b)) // always in the order of the book, so nobody waits in a circle
    if (!task.counted) { task.counted = true; job.nr ??= ++this.gifts }
    task.plan.push(...names.map((n) => look(n)))
    const line = (name, n) => ({ name, old: task.seen[name], now: task.seen[name] + n })
    if (this.slips) {
      task.plan.push(
        { kind: 'slip', secs: WRITE, run: () => task.lines.push(line(ask.from, -ask.n)) },
        { kind: 'slip', secs: WRITE, run: () => task.lines.push(line(ask.to, ask.n)) },
        { kind: 'stamp', secs: this.cfg.rule || this.cfg.check || this.cfg.peek ? SURE : STAMP, run: () => this.stamp(w) },
        { kind: 'copy', secs: COPY, run: () => { this.copy(task); this.free(w) } },
      )
    } else {
      // In "Try it yourself" the second number takes longer, so there is time to turn the lights off.
      const put = (name, n, half) => ({ kind: 'book', place: name, secs: this.trying && !half ? 2 : WRITE * 1.6, run: () => { this.copy({ lines: [line(name, n)] }); task.half = half; if (!half) this.leave(job, 'back') } }) // done with the second number
      task.plan.push(put(ask.from, -ask.n, true), put(ask.to, ask.n, false))
    }
  }

  // What somebody sees when they look at one number.
  read(task, name) {
    if (task.photo) return task.photo[name]
    return this.onSlip(task, name)?.line.now ?? this.book[name].coins
  }
  // The slip of somebody else on which the newest number stands, if this one may look at it. `open` means: no stamp yet.
  onSlip(task, name) {
    if (task.photo) return null
    for (const w of this.workers) {
      const t = w.task
      if (!t || t === task || t.torn || !(t.stamped || this.cfg.peek)) continue
      const row = t.lines.findIndex((l) => l.name === name)
      if (row >= 0) return { w, row, line: t.lines[row], open: !t.stamped }
    }
    return null
  }
  // Without locks, they look at both numbers once more before the stamp. This is the one they look at now.
  second(task) {
    const now = task.plan[task.at]
    if (!this.cfg.check || task.torn || now?.kind !== 'stamp') return null
    return (task.left ?? now.secs) > now.secs / 2 ? task.ask.from : task.ask.to
  }

  // Take a number, so that nobody else can work with it.
  take(w, name) {
    if (!this.locks) return true
    if (['ASK', 'COUNT'].includes(w.task.ask.do)) return true // only reading
    if (w.task.photo && ![w.task.ask.from, w.task.ask.to].includes(name)) return true // read from the photo
    const held = (w.task.held ??= new Set())
    if (held.has(name)) return true
    if (this.workers.some((x) => x !== w && x.task?.held?.has(name))) return false
    held.add(name)
    return true
  }
  free(w) { w.task?.held?.clear() }
  holder(name) { return this.workers.find((w) => w.task?.held?.has(name)) }

  broken(task) {
    const after = (n) => task.lines.find((l) => l.name === n)?.now ?? task.seen[n] ?? this.book[n].coins
    if (task.lines.some((l) => l.now < 0)) return true
    return Boolean(this.cfg.together) && after('Ravi') + after('Meena') < TOGETHER
  }

  stamp(w) {
    const { task } = w
    if (this.broken(task)) {
      this.tear(w, false, { kind: 'rule' })
      this.leave(task.job, 'sad')
      return
    }
    const other = this.cfg.check && Object.keys(task.versions).find((n) => this.versionOf(n, task) !== task.versions[n])
    if (other) this.tear(w, true, { kind: 'changed', was: task.seen[other], now: this.read(task, other), version: task.versions[other], next: this.versionOf(other, task) })
    else {
      task.stamped = true
      this.kept++
      this.leave(task.job, 'back')
    }
  }
  // A stamped slip counts as a change, even before it is in the book.
  versionOf(name, task) {
    return this.book[name].version + this.workers.filter((w) => w.task && w.task !== task && w.task.stamped && w.task.lines.some((l) => l.name === name)).length
  }

  tear(w, again, why) {
    this.torn++
    this.tornAt = this.time
    this.free(w)
    Object.assign(w.task, { torn: true, again, why, left: TORN, waits: null, stuck: 0 })
  }

  copy({ lines }) {
    for (const l of lines) { if (this.book[l.name].coins !== l.old) this.mixed = true; this.book[l.name].coins = l.now; this.book[l.name].version++; this.book[l.name].at = this.time }
  }

  answer(w, value) {
    const { job, ask, open } = w.task
    const right = ask.do === 'COUNT' ? TOTAL : this.book[ask.who].coins
    job.answer = value
    // For a rough question, a nearly right number is good enough.
    job.wrong = Math.abs(value - right) > (ask.rough ? 5 : 0)
    if (job.wrong) this.wrong++
    w.last = { ask, value, right, wrong: job.wrong, open, at: this.time }
    this.leave(job, 'back')
  }

  // Two people wait for each other, and nobody can go on: one slip is torn up and written again.
  untie() {
    const [a, b] = this.workers
    if (!b || !a.task?.waits || !b.task?.waits) return
    if (this.holder(a.task.waits) !== b || this.holder(b.task.waits) !== a) return
    if (Math.min(a.task.stuck, b.task.stuck) > STUCK) { this.knots = (this.knots ?? 0) + 1; this.tear(b, true, { kind: 'knot' }) }
  }

  // ---- the lights

  cutsHere(task, now) {
    const { cut } = this.cfg
    if (!cut || task.job.cut || task.ask.do !== 'GIVE' || task.job.nr % cut.every) return false
    const when = cut.when === 'both' ? (task.job.nr % (cut.every * 2) ? 'slip' : 'stamp') : cut.when
    const here = when === 'half' ? now.kind === 'book' && task.half : when === 'slip' ? now.kind === 'slip' && task.lines.length === 1 : now.kind === 'copy'
    if (!here || task.left > now.secs * 0.45) return false
    task.job.cut = true
    return true
  }

  // Everything that is only in somebody's head is gone. The book and the iron box stay.
  lightsOut() {
    if (this.dark) return
    this.dark = DARK
    this.cuts++
    this.tornInDark = 0
    this.news = this.slips ? 'nobody' : 'lucky' // what to say when the light is back
    for (const w of this.workers) {
      const { task } = w
      if (!task) continue
      if (task.torn) continue
      if (task.stamped) { this.news = null; this.box.push(task); this.free(w); w.task = null; continue }
      if (task.half) { this.news = null; this.harmed++; this.hurt += task.ask.n; this.leave(task.job, 'sad'); w.task = null; continue }
      if (task.lines.length) { this.news ??= 'torn'; this.tornInDark++; this.tear(w, true, { kind: 'dark' }); continue } // the pieces can be seen when the light is back
      this.free(w)
      this.start(w, task.job) // the person is still there and asks again
    }
  }

  // ---- "Try it yourself"

  setSlips(on) { this.slips = on; if (!on) this.locks = false; this.again() }
  setLocks(on) { this.locks = on && this.slips; this.again() }
  setRate(rate) { this.untilNext = Math.min(this.untilNext, 1 / rate); this.rate = rate }
  // Whoever is at the desk starts again in the new way. A gift that is half done is finished first.
  again() {
    this.news = null // it was about the old way of working
    for (const w of this.workers) if (w.task && !w.task.stamped && !w.task.half && !w.task.torn && w.task.job.phase === 'desk') this.start(w, w.task.job)
  }
  // A new book with the right numbers. Everybody at a desk asks again.
  newBook() {
    const { visitor } = this
    for (const w of this.workers) if (w.task) { if (w.task.job.phase === 'desk') this.start(w, w.task.job); else w.task = null }
    this.begin()
    this.visitor = visitor
    this.news = null
    this.fixed = undefined
  }
  get mood() {
    const soon = (at, secs) => at !== undefined && this.time - at < secs
    if (this.dark) return 'dark'
    if (this.bad) {
      if (this.locks) return 'oldMistake'
      if (this.mixed) return this.slips ? 'clash' : 'clashNoSlip' // two changed the same number
      return this.slips ? 'halfSafe' : 'missing'
    }
    if (this.box.length || soon(this.fixed, 4)) return 'fixed'
    if (soon(this.leftAt, 9) && !soon(this.litAt, 20)) return 'crowd' // after a blackout, the dark made them wait
    if (this.news && soon(this.litAt, 5)) return this.tornInDark ? 'torn' : this.news
    return this.slips ? (this.locks ? 'safe' : 'noWait') : 'noSlip'
  }
}
