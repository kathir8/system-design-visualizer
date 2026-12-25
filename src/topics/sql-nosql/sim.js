// A travel shop, and the ways it can keep its trips. No drawing code here.
// People come to a desk and ask. Whoever works there looks at one place after the other, and then answers.
// Every answer is read from what is really written, so an old copy gives a wrong answer, and more places take more time.
//
// `store` says how the trips are kept:
//   list       one long list that repeats the bus time on every line
//   tables     two lists, linked by the bus number
//   envelopes  one envelope for each family, with everything inside
//   both       a payment list, and envelopes for the trip plans
//   lockers    numbered lockers, opened with a token
//   strips     one strip for each bus, and every bus adds to the end of its own strip
//   towns      towns, joined by threads

export const FAMILIES = ['Asha', 'Bala', 'Chitra', 'Dinesh', 'Esha', 'Farook', 'Gita', 'Hari', 'Indu']
export const EXTRAS = ['boat', 'cake', 'pass'] // new kinds of things, for "Try it yourself"
export const STRIP = 5 // places that fit on the open part of a strip
const ROUTES = [['Salem', 'Erode'], ['Salem', 'Karur', 'Trichy'], ['Madurai', 'Trichy', 'Karur'], ['Erode', 'Salem', 'Ooty']] // where each bus goes, again and again
const VISITS = [0, 3, 6, 1, 4, 7, 2, 5, 8] // the order in which families come: each shelf gets its turn

// The threads between the towns. A town is a number here, and the picture gives it a name.
export const THREADS = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [6, 7], [5, 8], [6, 8]]
export const HOTELS = [0, 2, 3, 6, 7]
export const near = (n) => THREADS.filter((t) => t.includes(n)).map(([a, b]) => (a === n ? b : a))

const CELL = 0.18 // seconds for one box of a column: the eye only runs down the page
const HAND = 0.3 // seconds to say the answer
const copy = (x) => JSON.parse(JSON.stringify(x))
const sum = (list) => list.reduce((a, b) => a + b, 0)
let nextId = 1

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.kind = cfg.store
    this.trying = Boolean(cfg.trying)
    this.look = cfg.look ?? 0.5 // seconds for one place
    this.cell = cfg.cell ?? CELL
    this.draw = cfg.draw ?? 5 // seconds to draw a new column on every page
    this.travel = cfg.travel ?? 1.2
    this.rate = cfg.crowd?.rate ?? 0 // people in a second. 0: only the people with a name
    this.question = cfg.crowd?.ask ?? 'MINE'
    this.patience = cfg.crowd?.patience ?? Infinity
    this.time = 0
    this.done = this.wrong = this.refused = this.lost = 0
    this.recent = []
    this.lastLooks = 0
    this.begin()
  }

  // The start of a story, and the start of every new round of it.
  begin() {
    const { cfg } = this
    this.began = this.time
    this.buses = copy(cfg.buses ?? [])
    this.trips = copy(cfg.trips ?? [])
    this.columns = [...(cfg.columns ?? [])]
    this.payments = copy(cfg.payments ?? [])
    this.envelopes = copy(cfg.envelopes ?? [])
    this.lockers = [...(cfg.lockers ?? [])]
    this.strips = Array.from({ length: cfg.strips ?? 0 }, (_, i) => ({ places: (cfg.parked ? [0, 1, 2, 3, 4] : [0, 1, 2, 3]).map((k) => ({ id: nextId++, at: -9, stop: ROUTES[i][k % ROUTES[i].length] })), next: 0.4 + i * 0.08, total: 4 }))
    this.leaves = Object.fromEntries((cfg.real ?? cfg.buses ?? []).map((b) => [b.to, b.leaves])) // the true times
    this.changed = false
    this.corrected = 0
    this.people = (cfg.people ?? []).map((p, i) => ({ ...copy(p), at: 0, state: 'rest', reply: null, next: p.first ?? (cfg.first ?? 0.3) + i * 0.8 }))
    this.desks = Array.from({ length: cfg.desks ?? 1 }, () => ({ queue: [], job: null }))
    this.jobs = []
    this.untilNext = 0.3
    this.visitor = 0
    this.news = null // what the learner just saw happen, in "Try it yourself"
    this.longLine = false
  }

  get waiting() {
    return sum(this.desks.map((d) => d.queue.length))
  }
  get averageTime() {
    return this.recent.length ? sum(this.recent) / this.recent.length : null
  }
  // How many places are looked at for one answer: the one that is asked now, or the last one.
  get looks() {
    const now = this.desks.find((d) => d.job)?.job
    return now?.plan ? Math.min(now.at + 1, now.plan.length) : this.lastLooks
  }
  // Boxes that nobody needs, because only some trips have such a thing.
  get empty() {
    return sum(this.trips.map((t) => this.columns.filter((c) => t[c] === undefined).length))
  }

  // Which desk has the envelope of this family.
  deskOf({ ask }) {
    return this.desks.length > 1 ? Math.floor(((ask.i ?? 0) * this.desks.length) / this.envelopes.length) : 0
  }

  // The places to look at, one after the other. `run` is what happens there, `answer` is read at the end.
  planFor({ ask }) {
    const at = (place, more) => ({ place, secs: this.look, ...more })
    const cell = (place) => ({ place, secs: this.cell })
    const { do: what, name, i } = ask
    const trip = () => this.trips.find((t) => t.name === name)
    const busTo = (to) => this.buses.find((b) => b.to === to)

    if (what === 'FIX') {
      const right = this.leaves[ask.to]
      const fix = (place, row) => at(place, { secs: this.look * 1.6, run: () => { row.leaves = right; this.corrected++ } })
      if (this.kind === 'list') return ask.fix.map((no) => fix(`t:${no}`, this.trips.find((t) => t.no === no)))
      if (this.kind === 'tables') return [fix(`b:${busTo(ask.to).no}`, busTo(ask.to))]
      return ask.fix.map((k) => fix(`e:${k}`, this.envelopes[k]))
    }
    if (what === 'NEW') {
      if (this.kind === 'envelopes') return [at(`e:${i}`, { secs: this.look * 1.6, run: () => Object.assign(this.envelopes[i], ask.parts) })]
      const missing = Object.keys(ask.parts).filter((k) => !this.columns.includes(k) && !['no', 'name'].includes(k))
      const old = trip()
      const no = old?.no ?? this.trips.length + 1
      return [
        ...missing.map((column) => at('column', { secs: this.draw, column, run: () => this.columns.push(column) })),
        at(`t:${no}`, { secs: this.look * 1.6, run: () => (old ? Object.assign(old, ask.parts) : this.trips.push({ no, name, ...ask.parts })) }),
      ]
    }
    if (what === 'BOOK') {
      const bus = busTo(ask.to)
      const no = this.trips.length + 1
      const check = at(`b:${bus.no}`)
      if (bus.left < ask.seats) return [check]
      // The new line and the number of free seats change in the same moment.
      return [check, at(`t:${no}`, { run: () => { this.trips.push({ no, name, bus: bus.no, seats: ask.seats }); bus.left -= ask.seats } })]
    }
    switch (this.kind) {
      case 'list': return [at(`t:${trip().no}`)]
      case 'tables':
        if (what === 'MINE') return [at(`t:${trip().no}`), at(`b:${trip().bus}`)]
        if (what === 'LUNCHES') return this.trips.map((t) => cell(`t:${t.no}:lunch`))
        // Down the bus column. On each line that fits, also the box that the answer needs.
        return [at(`b:${busTo(ask.to).no}`), ...this.trips.flatMap((t) => [cell(`t:${t.no}:bus`), ...(t.bus === busTo(ask.to).no ? [cell(`t:${t.no}:${what === 'SEATS' ? 'seats' : 'name'}`)] : [])])]
      case 'both':
        if (what === 'MONEY') return this.payments.map((p) => cell(`p:${p.no}:pays`))
        return [at(`e:${i}`)]
      case 'envelopes':
        if (what === 'LUNCHES') return this.envelopes.map((_, k) => at(`e:${k}`))
        return [at(`e:${i}`)]
      case 'lockers':
        // Without the token, the only way is to open one locker after the other.
        return ask.token ? [at(`k:${ask.token}`)] : this.lockers.slice(0, this.lockers.indexOf(ask.thing) + 1).map((_, k) => at(`k:${k + 1}`))
      case 'strips': {
        const read = what === 'WHERE' ? [ask.bus] : this.strips.map((_, k) => k)
        return read.flatMap((k) => this.strips[k].places.slice(what === 'WHERE' ? -3 : 0).map((p) => ({ place: `s:${k}:${p.id}`, secs: this.look * 0.5, stop: p.stop, bus: k })))
      }
      default: {
        if (what === 'HOTELS') return Array.from({ length: 9 }, (_, n) => at(`n:${n}`))
        const first = near(ask.from)
        const second = [...new Set(first.flatMap(near))].filter((n) => n !== ask.from && !first.includes(n))
        return [ask.from, ...first, ...second].map((n) => at(`n:${n}`, { far: second.includes(n), n }))
      }
    }
  }

  // Reads the answer from what is written now.
  answerFor({ ask, plan }) {
    const { do: what, name, i } = ask
    if (what === 'FIX') return null
    if (what === 'NEW') return { ok: true, saved: true }
    if (what === 'BOOK') return plan.length > 1 ? { ok: true, seats: ask.seats } : { ok: false, full: true }
    if (what === 'LUNCHES') return { ok: true, count: sum((this.kind === 'tables' ? this.trips : this.envelopes).map((x) => x.lunch ?? 0)) }
    if (what === 'MONEY') return { ok: true, money: sum(this.payments.map((p) => p.pays)) }
    if (what === 'SEATS' || what === 'WHO') {
      const { no } = this.buses.find((b) => b.to === ask.to)
      const lines = this.trips.filter((t) => t.bus === no)
      return what === 'SEATS' ? { ok: true, count: sum(lines.map((t) => t.seats)) } : { ok: true, names: lines.map((t) => t.name) }
    }
    if (this.kind === 'lockers') return { ok: true, thing: this.lockers[ask.token ? ask.token - 1 : this.lockers.indexOf(ask.thing)] }
    if (what === 'WHERE') return { ok: true, stops: plan.map((p) => p.stop) }
    if (what === 'STOPPED') return { ok: true, buses: [...new Set(plan.filter((p) => p.stop === ask.stop).map((p) => p.bus + 1))] }
    if (what === 'HOTELS') return { ok: true, count: HOTELS.length }
    if (what === 'NEAR') return { ok: true, towns: plan.filter((p) => p.far).map((p) => p.n) }
    if (what === 'PLAN' || (what === 'MINE' && this.trying)) return { ok: true, all: true }
    // "When does my bus leave?"
    const line = this.kind === 'envelopes' ? this.envelopes[i] : this.trips.find((t) => t.name === name)
    const bus = this.kind === 'tables' ? this.buses.find((b) => b.no === line.bus) : line
    return { ok: bus.leaves === this.leaves[bus.to], time: bus.leaves }
  }

  send(job) {
    const full = { id: nextId++, phase: 'go', t: 0, began: this.time, plan: null, at: 0, reply: null, ...job }
    this.jobs.push(full)
    return full
  }

  finish(job) {
    this.lastLooks = job.plan.length
    this.recent = [...this.recent, this.time - job.began].slice(-8)
    if (job.reply.full) this.refused++
    else if (job.reply.ok) this.done++
    else this.wrong++
  }

  step(dt) {
    this.time += dt
    const { cfg } = this
    if (cfg.loop && this.time - this.began >= cfg.loop) this.begin()
    const now = this.time - this.began

    if (cfg.change && !this.changed && now >= cfg.change.at) {
      this.changed = true
      this.leaves[cfg.change.to] = cfg.change.time
      this.desks[0].queue.unshift(this.send({ ask: { do: 'FIX', to: cfg.change.to, fix: cfg.change.fix }, who: -1, phase: 'wait' }))
    }
    if (cfg.moreDesks && this.desks.length === 1 && now >= cfg.moreDesks) this.setDesks(3)

    this.people.forEach((p, who) => {
      if (p.state !== 'rest' || now < p.next || !p.script.length) return
      const ask = p.script[p.at % p.script.length]
      // The question comes just after the bus has written, so nothing new is written while Kavi reads that strip.
      if (ask.do === 'WHERE' && Math.abs(this.strips[ask.bus].next - 0.95) > 0.05) return
      if (ask.once) p.script.splice(p.at % p.script.length, 1)
      else p.at++
      Object.assign(p, { state: 'away', reply: null })
      this.send({ ask: { name: p.name, ...ask }, who })
    })
    if (this.rate) {
      this.untilNext -= dt
      if (this.untilNext <= 0) {
        this.untilNext += 1 / this.rate
        const n = this.visitor++
        const i = VISITS[n % 9]
        this.send({ ask: cfg.asks ? cfg.asks[n % cfg.asks.length] : { do: this.question, i, name: FAMILIES[i] }, look: n % 5 })
      }
    }
    if (!cfg.parked) this.strips.forEach((s, i) => {
      s.next -= dt
      if (s.next > 0) return
      s.next += 2.4
      s.places = [...s.places, { id: nextId++, at: this.time, stop: ROUTES[i][s.total++ % ROUTES[i].length] }].slice(-STRIP)
    })

    for (const j of this.jobs) {
      if (j.phase === 'wait' && j.who === undefined && !j.first && this.time - j.came > this.patience) {
        // They waited too long.
        this.desks.forEach((d) => { d.queue = d.queue.filter((q) => q !== j) })
        Object.assign(j, { phase: 'left', t: 0 })
        this.lost++
        this.lostAt = this.time
      }
      if (!['go', 'back', 'left'].includes(j.phase)) continue
      j.t += dt / this.travel
      if (j.t < 1) continue
      if (j.phase === 'go') {
        Object.assign(j, { phase: 'wait', t: 0, came: this.time })
        const { queue } = this.desks[this.deskOf(j)]
        if (j.first) queue.unshift(j)
        else queue.push(j)
      } else {
        if (j.phase === 'back' && j.who !== undefined) {
          const p = this.people[j.who]
          Object.assign(p, { state: 'rest', reply: { ...j.reply, do: j.ask.do }, next: now + (cfg.rest ?? 2.2) })
        }
        j.phase = 'gone'
      }
    }

    for (const d of this.desks) {
      if (!d.job && d.queue.length) {
        d.job = d.queue.shift()
        Object.assign(d.job, { phase: 'desk', at: 0, plan: this.planFor(d.job) })
        d.last = null
        d.left = d.job.plan[0].secs + Math.max(-0.05, Math.min(0, d.left ?? 0)) // the time left over from before is not lost
      }
      if (!d.job) continue
      d.left -= dt
      if (d.left > 0) continue
      const { job } = d
      const place = job.plan[job.at]
      if (place) {
        place.run?.()
        if (place.column) this.tell('drawn')
        else if (job.first && this.kind === 'envelopes') this.tell('putIn')
        job.at++
        d.left += job.plan[job.at]?.secs ?? HAND
        continue
      }
      job.reply = this.answerFor(job)
      d.job = null
      d.last = job
      d.ended = this.time
      if (job.who === -1) { job.phase = 'gone'; continue }
      this.finish(job)
      Object.assign(job, { phase: 'back', t: 0 })
    }
    this.jobs = this.jobs.filter((j) => j.phase !== 'gone')
    this.longLine = this.waiting >= 5 || (this.longLine && this.waiting > 1)
  }

  // The new column that is being drawn right now.
  get drawing() {
    const { job } = this.desks[0]
    return job?.plan[job.at]?.column ?? null
  }

  setDesks(n) {
    const old = this.desks
    this.desks = Array.from({ length: n }, () => ({ queue: [], job: null }))
    // The people who wait go to their new line. The one who is served now stays with the same envelope.
    for (const { job, left } of old) {
      if (!job) continue
      const d = this.desks[this.deskOf(job)]
      if (d.job) d.queue.unshift(Object.assign(job, { phase: 'wait' }))
      else Object.assign(d, { job, left })
    }
    for (const { queue } of old) for (const j of queue) this.desks[this.deskOf(j)].queue.push(j)
  }

  // "Try it yourself". After a big change everybody comes again, so nothing old is left in the picture.
  again(change) {
    const { rate, question, kind, desks } = this
    this.begin()
    Object.assign(this, { rate, question, kind, recent: [], lastLooks: 0, lostAt: undefined, done: 0, lost: 0 })
    change()
    if (this.kind === 'envelopes') this.setDesks(desks.length)
  }
  setKind(kind) { if (kind !== this.kind) this.again(() => { this.kind = kind; this.desks = [this.desks[0]] }) }
  setQuestion(question) { if (question !== this.question) this.again(() => { this.question = question }) }
  setRate(rate) {
    this.rate = rate
    this.untilNext = Math.min(this.untilNext, 1 / rate)
  }
  // The next new kind of thing that nobody had until now.
  get nextExtra() {
    const known = this.kind === 'tables' ? this.columns : this.envelopes.flatMap((e) => Object.keys(e))
    return EXTRAS.find((x) => !known.includes(x)) ?? null
  }
  get bringing() { return this.jobs.some((j) => j.first && j.phase !== 'back') }
  bring() {
    if (!this.nextExtra || this.bringing) return
    const i = [1, 4, 8][EXTRAS.indexOf(this.nextExtra)]
    this.send({ ask: { do: 'NEW', i, name: FAMILIES[i], parts: { [this.nextExtra]: 'Yes' } }, first: true, look: 4 })
  }
  tell(what) { this.news = { what, until: this.time + 7 } }

  // Seconds of work for one person, and if that is more than the desks can do.
  get work() {
    const count = this.question === 'LUNCHES'
    if (this.kind === 'tables') return HAND + (count ? this.trips.length * this.cell : 2 * this.look)
    return HAND + this.look * (count ? this.envelopes.length : 1)
  }
  get tooMany() { return (this.rate * this.work) / this.desks.length > 1 }

  // One word for how things are going, for the live message.
  get mood() {
    if (this.drawing) return 'drawing'
    const count = this.question === 'LUNCHES'
    const lists = this.kind === 'tables'
    if (this.news && this.time < this.news.until && !this.tooMany && !(this.time - this.lostAt < 3)) return this.news.what
    if (!lists && count) return 'openAll'
    if (this.tooMany) return !lists ? 'oneDesk' : count ? 'listsFullCount' : 'listsFull'
    if (this.time - this.lostAt < 5) return 'late'
    if (this.longLine) return 'line'
    return lists ? (count ? 'listsCount' : 'listsMine') : 'oneEnvelope'
  }
}
