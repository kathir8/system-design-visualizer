// A small, real simulation of a copy shop near a college. It knows nothing about drawing.
// Students want a copy of a paper. The originals are in the college office, and the way there is long.
// The shop can keep a few copies on a tray. The same thing in a computer: requests, a database and a cache.

import { watch } from '../../liveMessage.js'

export const COME = 1.6 // seconds to walk in
export const GO = 1.8 // seconds to walk out
export const STEP = 0.4 // seconds until the next one stands at the counter
export const LOOK = 0.5 // seconds to look at the tray
export const WALK = 1.5 // seconds from the shop to the office, or back
export const FIND = 0.9 // seconds until the office has the paper
export const PRINT = 0.8 // seconds to make the copy for the student
export const LATER = 5 // seconds until a new paper on the tray is taken to the office
export const LONG = 8 // whoever stands there longer than this is not happy
export const HELPERS = 3
export const LINE = 4 // people in one line
export const PLACES = 4 // the biggest tray
export const PAPERS = ['Timetable', 'Maths', 'Physics', 'English', 'History', 'Chemistry', 'Biology', 'Geography']
export const [T, M, P, E, H, C, B, G] = PAPERS.keys()
const DOOR = 0.6 // seconds between two people at the door
const PAST = 3 // so many seconds after a long wait, the picture still shows it

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.size = cfg.tray ?? 0 // places on the tray
    this.places = cfg.places ?? this.size // places that the picture keeps free
    this.ttl = cfg.ttl ?? 0 // seconds a copy may stay on the tray, 0 is for ever
    this.drop = cfg.drop ?? 'lru' // who goes when the tray is full: 'lru' not used for the longest time, 'lfu' used the fewest times
    this.write = cfg.write ?? 'aside' // what happens with a new paper: 'aside', 'through', 'behind' or 'around'
    this.call = cfg.call ?? false // the office calls when it changes a paper
    this.every = cfg.every ?? 1.3 // seconds between two people
    this.wants = cfg.wants // what the students ask for, one after the other, again and again
    this.before = cfg.before ?? [] // what they ask for before that, only once
    this.teachers = cfg.teachers ?? null // { first, every, papers }: somebody brings a new version
    this.changes = cfg.changes ?? null // { paper, first, every }: the office changes a paper by itself
    this.spill = cfg.spill ?? null // { first, every }: everything on the tray is gone
    this.away = cfg.away ?? null // { at }: from then on the keeper is not there
    this.trying = Boolean(cfg.trying)
    this.sign = cfg.sign ?? null
    this.show = cfg.show ?? 'walks' // the last number under the picture
    this.office = PAPERS.map(() => 1) // the version of each original
    this.latest = PAPERS.map(() => 1) // the newest version that is finished
    this.changed = PAPERS.map(() => -99)
    this.moved = PAPERS.map(() => -99) // when the original in the office got a new version
    // { paper, v, put, used, uses, dirty }, each with its own place. `yesterday`: copies from the day before, and how often they were wanted
    this.tray = (cfg.yesterday ?? []).map(([paper, uses], place) => ({ paper, uses, place, v: 1, put: 0, used: 0, dirty: false }))
    this.gone = [] // copies that just left the tray
    this.asked = [] // was it on the tray? The last 12 answers
    this.took = [] // how long the last 8 people were in the shop
    this.helpers = Array.from({ length: HELPERS }, (_, i) => ({ i, phase: 'free', t: 0, rest: 0, p: null, line: [] }))
    this.keeper = cfg.keeper || this.write === 'behind' ? { i: -1, phase: 'home', t: 0, load: [], reads: Boolean(cfg.keeper) } : null
    this.pending = new Set() // papers that the keeper must bring
    this.desk = [] // who stands at the office, the first one is served
    this.people = []
    this.count = this.nth = this.taught = 0
    this.next = 0.3
    this.outside = 0 // teachers who are still outside
    this.entered = -9 // when somebody came in last
    this.done = this.old = this.lost = this.walks = this.hits = this.misses = this.dropped = this.written = 0
    this.called = -99 // when a copy was thrown away because of a change
    this.spills = 0
    this.redone = 0 // walks that were needed again, because the paper changed on the way
    this.low = true // the helpers walk a lot
    this.missAt = -99 // when many papers were not found on the tray, the last time
    this.calmAt = -99 // when most papers came from the tray and nobody waited long, the last time
    this.longAt = -99 // when somebody waited too long the last time
  }

  // ---- the tray

  // Does the shop hear of a change?
  get told() { return this.call || Boolean(this.teachers && this.write !== 'around') }
  freePlace() { return [...Array(PLACES).keys()].find((i) => !this.tray.some((e) => e.place === i)) }
  onTray(paper) { return this.tray.find((e) => e.paper === paper) }
  isOld(e) { return e.v < this.latest[e.paper] }
  remove(e, why) {
    this.tray = this.tray.filter((o) => o !== e)
    this.gone.push({ ...e, why, at: this.time })
  }

  put(paper, v, dirty = false) {
    if (!this.size) return
    const have = this.onTray(paper)
    if (v < this.latest[paper] || (have && have.v > v)) return // somebody was faster with a newer one
    if (have) return Object.assign(have, { v, put: this.time, dirty: dirty || have.dirty })
    if (this.tray.length >= this.size) {
      const free = this.tray.filter((e) => !e.dirty) // what the office does not have yet must stay
      if (!free.length) return
      const worst = free.reduce((a, b) => (this.drop === 'lfu' && a.uses !== b.uses ? (b.uses < a.uses ? b : a) : b.used < a.used ? b : a))
      this.remove(worst, 'full')
      this.dropped++
    }
    this.tray.push({ paper, v, place: this.freePlace(), put: this.time, used: this.time, uses: 1, dirty })
  }

  empty() {
    for (const e of this.tray) {
      if (e.dirty) {
        this.lost++
        // The newest one that is left is in the office, or in the hands of the keeper.
        this.latest[e.paper] = Math.max(this.office[e.paper], ...(this.keeper?.load ?? []).filter((l) => l.takes && l.paper === e.paper).map((l) => l.v))
      }
      this.remove(e, 'spill')
    }
    this.spilled = this.time
  }

  // ---- things that happen by themselves

  change(paper) {
    this.office[paper]++
    this.moved[paper] = this.time
    this.latest[paper] = this.office[paper]
    this.changed[paper] = this.time
    if (this.call) this.forget(paper)
  }

  // The old copy goes, also the one that a helper is just holding.
  forget(paper) {
    const e = this.onTray(paper)
    if (e && this.isOld(e)) { this.remove(e, 'call'); this.called = this.time; this.calledFor = paper }
    this.again(paper)
  }
  again(paper) {
    for (const h of this.helpers) {
      if (h.phase !== 'print' || h.p.paper !== paper || h.v >= this.latest[paper]) continue
      const e = this.onTray(paper)
      if (e && !this.isOld(e)) Object.assign(h, { t: 0, v: e.v, from: e.place })
      else this.go(h, true)
    }
  }

  // Did something with this rhythm just happen?
  due(what, key) {
    if (!what || this.time < what.first) return false
    if (what.fresh) { // it happens while the copy on the tray is still fresh, and not too often
      const e = this.onTray(what.paper ?? what.papers[0])
      if (!e || this.isOld(e) || this.time - e.put < what.fresh || this.time - e.put > what.fresh + 1 || this.time - (this[key] ?? -99) < what.every) return false
      this[key] = this.time
      return true
    }
    const n = Math.floor((this.time - what.first) / (what.every ?? Infinity)) + 1
    if (this[key] === n) return false
    this[key] = n
    return true
  }

  clocks() {
    if (this.ttl) for (const e of this.tray) if (!e.dirty && this.time - e.put >= this.ttl) this.remove(e, 'time')
  }

  events() {
    if (this.due(this.changes, 'nthChange')) this.change(this.changes.paper)
    if (this.due(this.spill, 'nthSpill')) this.tea = true
    if (this.tea && this.tray.some((e) => e.dirty)) { this.tea = false; this.spills++; this.empty() }
    this.clocks()
    this.gone = this.gone.filter((g) => this.time - g.at < 1)
  }

  arrivals() {
    if (this.due(this.teachers, 'nthTeacher')) this.outside++
    if (this.time - this.entered < DOOR) return
    if (this.outside && this.enter(this.teachers.papers[this.taught % this.teachers.papers.length], true)) { this.outside--; this.taught++; return }
    if (this.time < this.next) return
    const paper = this.nth < this.before.length ? this.before[this.nth] : this.wants[(this.nth - this.before.length) % this.wants.length]
    if (this.enter(paper, false)) this.nth++
    this.next = Math.max(this.next + this.every, this.time)
  }

  enter(paper, writes) {
    const load = (h) => h.line.length + this.people.filter((p) => p.phase === 'come' && p.h === h).length
    const h = this.helpers.reduce((a, b) => (load(b) < load(a) ? b : a))
    if (load(h) >= LINE) return false
    this.people.push({ id: this.count++, paper, writes, h, phase: 'come', t: 0, waited: 0, v: null, old: false })
    this.entered = this.time
    return true
  }

  // ---- one moment

  step(dt) {
    if (dt <= 0) return // a browser can give its first picture a time from a moment ago
    this.time += dt
    this.events()
    this.arrivals()
    for (const p of this.people) {
      if (p.phase === 'come') {
        p.t += dt / COME
        if (p.t >= 1) { p.phase = 'line'; p.h.line.push(p) }
      } else if (p.phase === 'line') p.waited += dt
      else p.t += dt / GO
    }
    this.people = this.people.filter((p) => p.phase !== 'go' || p.t < 1)
    this.atDesk(dt)
    for (const h of this.helpers) this.work(h, dt)
    if (this.keeper) this.keep(this.keeper, dt)
    if (!this.trying) return
    const n = this.asked.length
    if (n < 3 || this.found < (n < 6 ? 100 : 83)) this.missAt = this.time
    const miss = this.time - this.missAt < 2.5
    this.low = n < 6 || (!this.low ? this.found < 51 : this.size < PLACES ? miss : this.found < 70)
    if (this.longest > LONG || this.waiting > 4) this.longAt = this.time
    else if (this.found >= 60) this.calmAt = this.time
    watch(this)
  }

  // The office serves one after the other.
  atDesk(dt) {
    const h = this.desk[0]
    if (!h) return
    h.t += dt / (h.long ?? FIND)
    if (h.t < 1) return
    this.desk.shift()
    if (h.i < 0) {
      for (const l of h.load) {
        if (!l.takes) l.v = this.office[l.paper]
        else if (l.v > this.office[l.paper]) { this.office[l.paper] = l.v; this.moved[l.paper] = this.time }
      }
    } else if (h.p.writes) {
      const { paper } = h.p
      h.v = ++this.office[paper]
      this.moved[paper] = this.time
      this.finishWrite(paper, h.v)
      if (this.write === 'through') { this.put(paper, h.v); this.again(paper) } else if (this.write === 'aside') this.forget(paper)
    }
    else h.v = this.office[h.p.paper]
    Object.assign(h, { phase: 'back', t: 0 })
  }

  go(h, again) { Object.assign(h, { phase: 'out', t: 0 }); this.walks++; if (again) this.redone++ }

  walk(h, dt, home) {
    h.t += dt / WALK
    if (h.t < 1) return
    if (h.phase === 'out') { Object.assign(h, { phase: 'desk', t: 0 }); this.desk.push(h) } else home()
  }

  work(h, dt) {
    if (h.phase === 'free') {
      h.rest = Math.max(0, h.rest - dt)
      if (h.rest || !h.line.length) return
      h.p = h.line[0]
      h.v = null
      if (h.p.writes && this.write === 'behind') Object.assign(h, { phase: 'lay', t: 0 })
      else if (h.p.writes || (!this.size && !this.keeper?.reads)) this.go(h)
      else Object.assign(h, { phase: 'look', t: 0 })
    } else if (h.phase === 'look') {
      h.t += dt / LOOK
      if (h.t < 1) return
      // Whoever may only ask the keeper gets nothing while the keeper is not there.
      if (this.keeper?.reads && this.keeperAway) { h.phase = 'hold'; return }
      const e = this.onTray(h.p.paper)
      if (e && this.keeper?.reads && this.keeper.phase !== 'home') return // only the keeper may give it
      this.asked = [...this.asked, Boolean(e)].slice(-12)
      if (e) {
        this.hits++
        e.used = this.time
        e.uses++
        Object.assign(h, { phase: 'print', t: 0, v: e.v, from: e.place })
        return
      }
      this.misses++
      if (this.keeper?.reads) {
        if (!this.keeper.load.some((l) => l.paper === h.p.paper)) this.pending.add(h.p.paper) // one walk is enough for all who wait
        h.phase = 'hold'
      } else this.go(h)
    } else if (h.phase === 'out' || h.phase === 'back') {
      this.walk(h, dt, () => {
        if (h.p.writes) return this.leave(h)
        if (h.v < this.latest[h.p.paper] && this.size && this.told) { // it changed on the way
          const e = this.onTray(h.p.paper)
          if (!e || this.isOld(e)) return this.go(h, true)
          h.v = e.v
        }
        this.put(h.p.paper, h.v)
        Object.assign(h, { phase: 'print', t: 0, from: null })
      })
    } else if (h.phase === 'lay') {
      h.t += dt / LOOK
      if (h.t < 1) return
      this.finishWrite(h.p.paper, this.latest[h.p.paper] + 1)
      this.put(h.p.paper, this.latest[h.p.paper], true)
      this.again(h.p.paper)
      this.leave(h)
    } else if (h.phase === 'print') {
      h.t += dt / PRINT
      if (h.t < 1) return
      h.p.v = h.v
      h.p.old = h.v < this.latest[h.p.paper]
      if (h.p.old) this.old++
      this.leave(h)
    }
  }

  finishWrite(paper, v) {
    this.latest[paper] = Math.max(v, this.latest[paper])
    this.changed[paper] = this.time
    this.written++
  }

  leave(h) {
    const { p } = h
    h.line.shift()
    Object.assign(p, { phase: 'go', t: 0 })
    Object.assign(h, { phase: 'free', t: 0, p: null, rest: STEP })
    this.done++
    if (!p.writes) this.took = [...this.took, p.waited].slice(-8)
  }

  // The keeper of the tray brings what is missing, or takes new papers to the office later.
  keep(k, dt) {
    if (k.phase === 'home') {
      if (this.keeperAway) return
      if (k.reads && this.pending.size) k.load = [...this.pending].map((paper) => ({ paper }))
      else if (!k.reads) {
        const first = Math.min(...this.tray.filter((e) => e.dirty).map((e) => (e.wrote ??= this.time)))
        if (this.time - first < LATER) return
        k.load = this.tray.filter((e) => e.dirty).map((e) => ({ paper: e.paper, v: e.v, takes: true }))
        for (const e of this.tray) if (e.dirty) Object.assign(e, { dirty: false, wrote: undefined })
      }
      if (!k.load.length) return
      this.pending.clear()
      k.long = FIND * (1 + 0.3 * (k.load.length - 1))
      this.go(k)
    } else if (k.phase === 'out' || k.phase === 'back') {
      this.walk(k, dt, () => {
        for (const l of k.load) {
          if (l.takes) continue
          this.put(l.paper, l.v)
          for (const h of this.helpers) if (h.phase === 'hold' && h.p.paper === l.paper) Object.assign(h, { phase: 'print', t: 0, v: l.v, from: this.onTray(l.paper)?.place ?? null })
        }
        Object.assign(k, { phase: 'home', t: 0, load: [] })
      })
    }
  }
  get keeperAway() { return Boolean(this.away && this.time >= this.away.at && (!this.keeper || this.keeper.phase === 'home')) }

  // ---- numbers

  get waiting() { return this.people.filter((p) => p.phase === 'line' && p.h.p !== p).length }
  get found() { return this.asked.length ? Math.round((this.asked.filter(Boolean).length / this.asked.length) * 100) : 0 }
  get time2get() {
    const now = Math.max(0, ...this.people.filter((p) => p.phase === 'line').map((p) => p.waited))
    const before = this.took.length ? this.took.reduce((a, b) => a + b, 0) / this.took.length : 0
    return !this.took.length || (now > LONG && now > before) ? now : before // whoever waits very long counts too
  }
  sad(p) { return p.old || (p.phase === 'line' && p.waited > LONG) }
  // How many helpers are on the way for this paper right now.
  running(paper) { return this.helpers.filter((h) => ['out', 'desk', 'back'].includes(h.phase) && h.p.paper === paper && !h.p.writes).length }

  // ---- "Try it yourself"

  click(fn) {
    fn()
    watch(this, true)
  }
  setSize(n) {
    this.click(() => {
      if (!this.size || !n) this.asked = []
      this.size = n
      while (this.tray.length > n) this.remove(this.tray.reduce((a, b) => (b.used < a.used ? b : a)), 'full')
      for (const e of this.tray) if (e.place >= n) e.place = this.freePlace()
    })
  }
  setTtl(n) { this.click(() => { this.ttl = n; this.clocks() }) }
  setCall(on) { this.click(() => { this.call = on; if (on) for (const paper of PAPERS.keys()) this.forget(paper) }) }
  clickChange() { this.click(() => this.change(T)) }
  clickEmpty() { this.click(() => { this.empty(); this.asked = [] }) }

  get longest() { return Math.max(this.time2get, ...this.people.filter((p) => p.phase === 'line').map((p) => p.waited)) }
  // The live messages that are true now, the best one first. liveMessage.js chooses one that can be read.
  // For each it is written when it comes first, and how long it is still true.
  get truths() {
    if (!this.size) return ['none']
    const yes = []
    const say = (id, first, still) => { if (first) yes.unshift(id); else if (still) yes.push(id) }
    const { call, ttl, size, found, longest } = this
    const low = this.low || this.asked.length < 6
    const old = !call && this.tray.some((e) => this.isOld(e))
    const taken = this.people.some((p) => p.old) // somebody still walks out with the old one
    const full = this.tray.length >= size
    const big = size === PLACES
    const known = this.asked.length >= 6
    const long = longest > LONG || this.waiting > 4
    const again = !this.onTray(this.calledFor)
    const green = !low && !old && !taken
    say(call ? 'call' : ttl ? 'ttl' : 'good', green && found >= 60 && !long, false)
    // These two say nothing about lines, so one long wait may pass by.
    if (green && !yes.length && (call || ttl) && this.time - this.calmAt < 2.5) yes.push(call ? 'call' : 'ttl')
    say('soon', false, found > 50)
    say('line', !low && long && !yes.length, long || this.time - this.longAt < PAST)
    say('filled', low && big && full, found < 84 && big && full)
    say('small', low && !big && this.time - this.missAt < 2.5 && (full || this.asked.length === 12), !big && this.time - this.missAt < 2.5)
    say('cold', low && !full && (this.asked.length < 12 || big), !full)
    say('short', low && known && ttl && ((ttl < 10 && size > 2) || (this.asked.length === 12 && big)), known && found < 83 && ttl && ((ttl < 10 && size > 2) || big))
    say('calls', call && ((this.time - this.called < 8 && again && low) || taken), call && (this.time - this.called < 6 || (again && this.time - this.called < 12)))
    if (old || (taken && !call)) yes.unshift(ttl ? 'oldShort' : 'old')
    return yes
  }
  get mood() { return this.message?.id ?? this.truths[0] }
}
