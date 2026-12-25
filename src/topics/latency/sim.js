// A small, real simulation of an ironing shop. It knows nothing about drawing.
// Every bundle of clothes goes: road, handing over, waiting, ironing, road. The time of each part is measured.

export const NEAR = 1.2 // seconds for one way
export const FAR = 3.2
export const LONG = 6 // a home that waits longer than this is not happy
export const WINDOW = 10 // the shop counts what it finished in the last 10 seconds
export const SHORT = 20 // seconds in the time bar of "Try it yourself" at the start
export const PEOPLE = 4 // the most people who can iron in "Try it yourself"
export const MOST = 27 // the most that can be sent in 10 seconds there
export const WORK = { cotton: 1.2, silk: 4 } // seconds, only for "Try it yourself"
const PARTS = ['road', 'hand', 'wait', 'work']

let nextId = 1
const around = (n, by = 0.05) => n * (1 - by + Math.random() * 2 * by)
const sum = (list) => list.reduce((a, b) => a + b, 0)
const mean = (list) => (list.length ? sum(list) / list.length : null)

export class Sim {
  constructor(cfg) {
    this.time = 0
    this.travel = cfg.travel ?? NEAR
    this.hand = cfg.hand ?? 0 // seconds to count one piece at the counter
    this.show = cfg.show ?? 'one' // which numbers the picture tells: one, tail, two or count
    this.early = cfg.early ?? false // the word "throughput" is not explained yet
    this.size = cfg.size ?? 1 // MB in one piece, for the computer view
    this.scale = cfg.scale ?? 10 // seconds that fit in the time bar
    this.keep = cfg.keep ?? 6 // the average looks at so many bundles
    this.homes = cfg.homes.map((h, i) => ({
      name: h.name ?? 'home', crowd: h.crowd ?? false, every: h.every ?? 0.6, cap: h.cap ?? 8, kind: h.kind ?? 'cotton', pieces: h.pieces ?? 1, work: h.work ?? 1.2, patience: h.patience ?? LONG,
      next: 0.2 + i * (h.crowd ? h.every / cfg.homes.length : 1.1), out: 0, last: null,
    }))
    this.stations = cfg.stations?.map((s) => ({ ...s, items: [], left: 0, length: 1, busy: false })) ?? this.tables(cfg.people ?? 1)
    this.trips = []
    this.queue = []
    this.rope = [] // what was finished in the last 10 seconds
    this.recent = []
    this.asked = this.done = this.lost = 0
    if (cfg.start) {
      this.trying = true
      this.clothes = 'cotton'
      this.changed = -9
      this.settling = false
      this.setSend(cfg.start.send)
    }
  }

  tables(n) {
    return Array.from({ length: n }, () => ({ kind: 'table', size: 1, items: [], left: 0, length: 1, busy: false }))
  }

  leave(h) {
    h.out++
    h.sent = (h.sent ?? 0) + 1
    this.asked++
    this.trips.push({ id: nextId++, nth: h.sent, who: this.homes.indexOf(h), kind: h.kind, pieces: h.pieces, work: h.work, phase: 'go', t: 0, way: this.travel, began: this.time, parts: { road: 0, hand: 0, wait: 0, work: 0 } })
  }

  receive(t) {
    const h = this.homes[t.who]
    const seconds = sum(Object.values(t.parts))
    // Clothes that come home together count as one: their average time stands under the home.
    h.together = h.at === this.time ? [...h.together, seconds] : [seconds]
    Object.assign(h, { out: h.out - 1, last: mean(h.together), at: this.time })
    if (!h.crowd) h.next = this.time + around(h.every)
    this.done++
    this.recent = [...this.recent, { who: t.who, seconds, parts: t.parts, began: t.began }].slice(-40)
  }

  arrive(t) {
    t.phase = 'wait'
    t.t = 0
    this.queue.push(t)
  }

  // Free places take the first bundle that they may take.
  fill() {
    for (const s of this.stations) {
      while (!s.busy && !s.going) {
        const room = s.size - sum(s.items.map((t) => t.pieces))
        const i = this.queue.findIndex((t) => (!s.who || s.who.includes(t.who)) && (s.kind === 'table' ? !s.items.length : t.pieces <= room))
        if (i >= 0) {
          const [t] = this.queue.splice(i, 1)
          t.phase = 'load'
          t.station = s
          s.items.push(t)
        }
        const loaded = sum(s.items.map((t) => t.pieces))
        const ready = s.kind === 'table' || s.eager ? loaded > 0 : loaded === s.size
        if (ready) {
          Object.assign(s, { busy: true, length: s.seconds ?? around(s.items[0].work, 0.03) })
          s.left = s.length
          s.items.forEach((t) => { t.phase = 'work' })
        } else if (i < 0) break
      }
    }
  }

  step(dt) {
    this.time += dt
    for (const h of this.homes) {
      if (this.time < h.next || (h.crowd ? h.out >= h.cap : h.out)) continue
      this.leave(h)
      if (this.trying) {
        // Each home keeps its own rhythm, so the homes never slowly come to send all at the same moment.
        do h.due = (h.due ?? this.time) + h.every; while (h.due < this.time)
        h.next = h.due + h.every * 0.24 * (Math.random() - 0.5)
      } else if (h.crowd) h.next = this.time + around(h.every)
    }
    for (const t of this.trips) {
      if (t.phase === 'go' || t.phase === 'back') {
        t.parts.road += dt
        t.t += dt / t.way
        if (t.t < 1) continue
        if (t.phase === 'back') { t.phase = 'home'; this.receive(t) } else if (this.hand) Object.assign(t, { phase: 'hand', t: 0 })
        else this.arrive(t)
      } else if (t.phase === 'hand') {
        t.parts.hand += dt
        t.t += dt / (this.hand * t.pieces)
        if (t.t >= 1) this.arrive(t)
      } else t.parts[t.phase === 'work' ? 'work' : 'wait'] += dt
    }
    for (const s of this.stations) {
      if (!s.busy) continue
      s.left -= dt
      if (s.left > 0) continue
      for (const t of s.items) {
        Object.assign(t, { phase: 'back', t: 0, way: this.travel, station: null })
        this.rope.push({ id: t.id, at: this.time, who: t.who, kind: t.kind, pieces: t.pieces })
      }
      Object.assign(s, { items: [], busy: false })
    }
    this.fill()
    // The time bar gets longer when the times do, and shorter again.
    if (this.trying && this.averageTime > this.scale) this.scale *= 2
    if (this.trying && this.scale > SHORT && this.averageTime < this.scale * 0.4) this.scale /= 2
    if (this.trying) this.piled = this.over && (this.piled ? this.queue.length > 2 : this.high && this.time - this.changed > 4)
    // A person who was sent home first finishes the shirt on the table.
    if (this.stations.some((s) => s.going && !s.busy)) this.stations = this.stations.filter((s) => !s.going || s.busy)
    this.trips = this.trips.filter((t) => t.phase !== 'home')
    this.rope = this.rope.filter((r) => this.time - r.at < WINDOW)
    if (this.settling && this.time - this.changed > 3 && !this.trips.some((t) => t.began < this.changed) && this.calmNow) this.settling = false
  }

  // How far the work of one place is, from 0 to 1.
  progress(s) { return s.busy ? 1 - Math.max(0, s.left) / s.length : 0 }

  lastOf(who) { return this.recent.filter((r) => who === undefined || r.who === who).slice(-this.keep) }
  averageOf(who) { return mean(this.lastOf(who).map((r) => r.seconds)) }
  get averageTime() { return this.averageOf() }
  get slowest() { return this.recent.length ? this.lastOf().reduce((a, b) => (b.seconds > a.seconds ? b : a)) : null }

  // The average seconds of each part, for the time bar.
  partsOf(who) {
    const list = this.lastOf(who)
    // Until the first one is back, show the one that is still away.
    if (!list.length) return this.trips.find((t) => who === undefined || t.who === who)?.parts ?? null
    return Object.fromEntries(PARTS.map((p) => [p, mean(list.map((r) => r.parts[p]))]))
  }

  // Finished in the last 10 seconds: pieces of clothing, or whole bundles.
  rate(who) { return sum(this.rope.filter((r) => who === undefined || r.who === who).map((r) => r.pieces)) }
  get bundles() { return this.rope.length }

  // Clothes that lie in the shop, and nobody works on them.
  get waiting() { return this.trips.filter((t) => t.phase === 'wait' || t.phase === 'load').length }
  get busy() { return this.stations.filter((s) => s.busy).length }
  // A home is sad if its last bundle, or the one that is away now, takes too long.
  sad(who) {
    const h = this.homes[who]
    return (h.last ?? 0) > h.patience || (!h.crowd && (this.away(who) ?? 0) > h.patience)
  }

  // How long the oldest bundle of this home is away.
  away(who) {
    const mine = this.trips.filter((t) => t.who === who)
    return mine.length ? this.time - mine[0].began : null
  }

  // "Try it yourself"
  get people() { return this.stations.filter((s) => !s.going).length }
  get can() { return (this.people * WINDOW) / WORK[this.clothes] } // what these people can iron in 10 seconds
  // Nothing is left from the time before the last change. A long road or slow work keeps every home waiting, so there only the pile counts.
  get calmNow() {
    const long = this.travel === FAR || this.clothes === 'silk'
    if (this.queue.length > 2) return false
    // A shirt that lay in the pile for long is still late, also when it is already on its way home.
    const late = this.send / this.can <= 0.85 && this.trips.some((t) => t.parts.wait > 1.5)
    return long || (!late && this.homes.every((h) => h.last === null || h.last <= LONG))
  }

  change(fn) {
    fn()
    this.piled = this.over && this.high
    this.changed = this.time
    this.settling = this.trips.length > 0 && !this.calmNow
  }

  setSend(n) {
    this.change(() => {
      this.send = n
      const every = (WINDOW * this.homes.length) / n
      this.homes.forEach((h, i) => {
        // Each home keeps its place in its rhythm. Only the rest of the wait gets shorter or longer.
        const rest = (at) => this.time + (Math.max(0, at - this.time) * every) / h.every
        if (h.due) Object.assign(h, { due: rest(h.due), next: rest(h.next) })
        else h.due = h.next = h.sent ? rest(h.next) : this.time + ((i + 1) * every) / this.homes.length
        h.every = every
      })
    })
  }

  setPeople(n) {
    this.change(() => {
      const now = this.stations.filter((s) => !s.going)
      if (n > now.length) this.stations.push(...this.tables(n - now.length))
      now.slice(n).forEach((s) => { s.going = true })
      this.stations = this.stations.filter((s) => !s.going || s.busy)
    })
  }

  // The bundles that are already on the way still go to the place where the shop was, so everyone starts again.
  setFar(far) {
    this.travel = far ? FAR : NEAR
    this.homes.forEach((h) => { h.cap = far ? 11 : 8 }) // more are on the road at the same time
    this.again()
  }

  setClothes(kind) {
    this.clothes = kind
    this.homes.forEach((h) => { h.kind = kind; h.work = WORK[kind] })
    this.again()
  }

  again() {
    this.trips = []
    this.queue = []
    this.recent = []
    this.rope = []
    this.stations = this.tables(this.people)
    this.homes.forEach((h, i) => Object.assign(h, { out: 0, last: null, due: null, next: this.time + 0.2 + (i * h.every) / this.homes.length }))
    this.settling = this.piled = false
    this.scale = SHORT
  }

  get over() { return this.send > this.can }
  // The pile is there, and it can be felt at home.
  get high() { return this.queue.length >= 6 && this.partsOf().wait > 4 }

  // One word for how things are going.
  get mood() {
    const load = this.send / this.can
    if (this.over) return !this.piled ? 'more' : this.people === PEOPLE ? 'full' : 'over'
    if (this.settling) return 'settling'
    if (this.travel === FAR) return 'far'
    if (this.clothes === 'silk') return 'slow'
    if (load > 0.85) return 'tight'
    // One person less would still be enough.
    if (this.people > 1 && this.send / (((this.people - 1) * WINDOW) / WORK.cotton) <= 0.85) return 'spare'
    return this.send >= MOST ? 'most' : 'good'
  }
}
