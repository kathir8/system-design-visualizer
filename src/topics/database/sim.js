// A tailor shop, and how it keeps its orders. No drawing code here.
// People come in, stand in a line, say something at the counter, get a reply and leave.
// The time for one person is real: the tailor looks at one thing after the other (`looks`), and then writes.
//
// `store` says how the orders are kept:
//   head      in the tailor's head: a night wipes it
//   slips     loose slips in a box: look at slip after slip
//   register  one table with numbered lines: go straight to a line
//   two       two tables that point at each other      columns  one table that needs new columns
//   folders   one folder for each order                copies   folders that repeat the same street
//   hooks     bags on hooks with a token number        streets  one notebook for each street
//   family    people joined by strings

export const NAMES = ['Meena', 'Ravi', 'Anu', 'Kumar', 'Latha']
const DRESSES = ['Shirt', 'Blouse', 'Kurta', 'Frock']
export const SPECIALS = ['Lace', 'Buttons', 'Mirrors']
export const STREETS = ['Car Street', 'Lake Road', 'Hill Road', 'Mill Street']
const COLOURS = ['Red', 'Blue', 'Green', 'Yellow']
export const HOOKS = 12
const ASIDE = 0.3 // seconds until the next person can stand at the counter
const SHOWN = 8 // lines on the open page

// People and the strings between them. The first five are one family, the others are another one.
export const FAMILY = {
  people: { Meena: 34, Ravi: 40, Latha: 36, Anu: 28, Kumar: 40, Selvam: 42, Divya: 34, Arun: 40, Priya: 30 },
  strings: [['Meena', 'Ravi'], ['Meena', 'Latha'], ['Meena', 'Anu'], ['Ravi', 'Kumar'], ['Selvam', 'Divya'], ['Selvam', 'Arun'], ['Divya', 'Priya']],
}

export const order = (no) => ({
  no, name: NAMES[(no - 1) % NAMES.length], dress: DRESSES[(no * 3 + 1) % 4], size: 28 + ((no * 5) % 8) * 2, ready: no % 3 !== 0, many: 1,
})
const shuffle = (list) => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

// The orders in the notebooks of the streets. Everybody lives in one street, and every street wants all kinds of dresses.
export const LIVES = [['Meena', 'Selvam'], ['Divya', 'Arun'], ['Ravi', 'Kumar'], ['Anu', 'Latha']]
const note = (no) => ({ ...order(no), name: LIVES[(no - 1) % 4][Math.floor((no - 1) / 4) % 2], dress: DRESSES[(no + (no >> 2)) % 4] })

let nextId = 1

// What the people of each scene say, one after the other.
const SAYS = {
  // Is my dress ready? About any order that was given before.
  find: (s) => {
    let o = s.known[s.count % s.known.length]
    if (s.store === 'slips') {
      // The slip that was just used lies on top. Nobody asks for the same dress again so soon.
      const free = s.known.filter((k) => !s.onTop.includes(k.no))
      o = free[Math.floor(Math.random() * free.length)]
      s.onTop = [...s.onTop, o.no].slice(1)
    }
    return { do: 'find', no: o.no, name: o.name, dress: o.dress }
  },
  // On a busy day people ask about one of the last orders.
  latest: (s) => { const o = s.known.at(-1 - (s.count % 4)); return { do: 'find', no: o.no, name: o.name, dress: o.dress } },
  questions: (s) => [{ do: 'ask', by: 'ready', value: true }, { do: 'ask', by: 'name', value: 'Meena' }, { do: 'ask', by: 'dress', value: 'Shirt' }, { do: 'ask', by: 'name', value: 'Ravi' }][s.count % 4],
  rules: (s) => [
    { do: 'add', name: 'Meena', dress: 'Blouse', size: 34 }, { do: 'add', name: 'Ravi', dress: 'Shirt', size: 'Big' }, { do: 'add', name: '', by: 'Anu', dress: 'Frock', size: 28 },
    { do: 'add', name: 'Ravi', dress: 'Shirt', size: 40 }, { do: 'add', name: 'Anu', dress: 'Frock', size: 28 },
  ][s.count % 5],
  add: (s) => { const o = order(++s.given); return { do: 'add', name: o.name, dress: o.dress, size: o.size } },
  // Two people come together, both for the same line.
  more: (s) => ({ do: 'more', no: [1, 2, 6][Math.floor(s.count / 2) % 3], name: s.count % 2 ? 'Ravi' : 'Meena' }),
  rush: (s) => [SAYS.latest, SAYS.add, SAYS.latest, () => ({ do: 'newest' }), SAYS.add][s.count % 5](s),
  two: (s) => [{ do: 'where', no: 1 }, { do: 'where', no: 3 }, { do: 'move', name: 'Meena' }, { do: 'where', no: 6 }, { do: 'where', no: 1 }, { do: 'where', no: 2 }][s.count % 6],
  columns: (s) => (s.count % 3 === 1 ? { do: 'special', key: SPECIALS[Math.floor(s.count / 3) % 3], name: NAMES[Math.floor(s.count / 3) % 5], dress: 'Blouse' } : SAYS.find(s)),
  folders: (s) => { const o = order(++s.given); const k = s.count % 4; return { do: 'special', key: k < 3 ? SPECIALS[k] : null, name: o.name, dress: o.dress } },
  copies: (s) => [{ do: 'move', name: 'Meena', no: 1 }, { do: 'where', no: 3 }, { do: 'where', no: 6 }, { do: 'where', no: 1 }, { do: 'repair', name: 'Meena' }][s.count % 5],
  // First somebody takes a bag, then a helper brings the next finished dress for the same hook.
  tokens: (s) => {
    if (s.count % 2) return { do: 'hang', hook: s.lastHook, ...newBag(s.hooks, s.bags++) }
    s.lastHook = pickBag(s)
    return { do: 'take', hook: s.lastHook }
  },
  noToken: (s) => { const b = s.hooks[pickBag(s) - 1]; return { do: 'search', hook: s.hooks.indexOf(b) + 1, colour: b.colour, dress: b.dress } },
  streets: (s) => ({ do: 'note', street: s.count % 4, ...note(s.count + 13) }),
  all: (s) => ({ do: 'count', dress: DRESSES[s.count % 4] }),
  family: (s) => ({ do: 'family', name: ['Meena', 'Selvam'][s.count % 2] }),
  sizes: (s) => ({ do: 'sizes', size: [40, 34][s.count % 2] }),
}
// A bag that nobody in the line has asked for yet.
function pickBag(s) {
  const asked = s.people.filter((p) => !p.reply).map((p) => p.ask.hook)
  const free = s.hooks.map((b, i) => (b.gone ? 0 : i + 1)).filter((n) => n && !asked.includes(n))
  return free[(s.count * 5) % free.length]
}
// The next finished dress. No two bags in the shop are alike.
function newBag(hooks, n) {
  for (let i = n; ; i++) {
    const bag = { colour: COLOURS[(i * 3 + (i >> 2)) % 4], dress: DRESSES[i % 4] }
    if (!hooks.some((b) => b.colour === bag.colour && b.dress === bag.dress)) return bag
  }
}

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.store = cfg.store
    this.time = 0
    this.every = cfg.every ?? 2.6 // seconds between two people
    this.talk = cfg.talk ?? 0.8 // seconds to say it
    this.look = cfg.look ?? 0.35 // seconds to look at one thing
    this.write = cfg.write ?? 1.2 // seconds to write
    this.tell = cfg.tell ?? 1 // seconds to hear the reply
    this.travel = 0.9
    this.most = cfg.most ?? 6 // not more people than this in the shop
    this.group = cfg.group ?? 0 // so many people come together, after the last ones have gone
    this.trying = Boolean(cfg.trying)
    this.says = cfg.says
    this.dark = 0 // seconds of night, or without light, that are left
    this.nights = 0
    this.next = 0.3
    this.count = 0 // people who came so far
    this.people = []
    this.desks = Array.from({ length: cfg.desks ?? 1 }, (_, i) => ({ i, who: null, rest: 0 }))
    this.asked = this.done = this.lost = this.refused = this.wrong = 0
    this.recent = []
    this.looked = [] // how many things the tailor looked at, for the last people
    this.batch = 0
    this.rewritten = [] // lines that were written again after the light went out
    this.left = cfg.days ? [...cfg.days[0]] : null
    this.cutAt = cfg.cuts ?? null
    this.fill(cfg.lines ?? 0)
  }

  // Puts the first orders in.
  fill(n) {
    this.known = Array.from({ length: n }, (_, i) => order(i + 1)) // what people gave to the shop
    this.lines = this.known.map((o) => ({ ...o }))
    if (this.store === 'slips') this.lines = shuffle(this.lines)
    this.onTop = this.lines.slice(0, Math.floor(n / 3)).map((o) => o.no).reverse()
    this.open = 0 // the first line of the open page
    this.number = n
    this.given = n // orders that people brought so far
    this.columns = []
    this.confirmed = this.lines.map((o) => o.no) // orders that got a "Done"
    this.streetOf = { Meena: 0, Ravi: 2, Anu: 3, Kumar: 2, Latha: 3 }
    if (this.store === 'copies') this.lines.forEach((o) => { o.street = this.streetOf[o.name] })
    if (this.store === 'folders') this.lines.forEach((o, i) => { o.extra = i % 4 < 3 ? SPECIALS[i % 4] : null })
    this.hooks = []
    for (let i = 0; i < HOOKS; i++) this.hooks.push(newBag(this.hooks, i))
    this.bags = HOOKS
    this.notes = STREETS.map((_, s) => Array.from({ length: 3 }, (_, i) => note(i * 4 + s + 1)))
    this.noted = STREETS.map(() => 3)
    this.changes = {} // how many finished "one more" each line has
    this.fresh = 0
  }

  // In "Try it yourself" the tailor turns to the right page. In the story the newest lines are shown.
  get page() { return this.trying ? this.lines.slice(this.open, this.open + SHOWN) : this.lines.slice(-SHOWN) }
  get pages() { return Math.max(1, Math.ceil(this.lines.length / SHOWN)) }
  get older() { return this.trying ? 0 : Math.max(0, this.lines.length - SHOWN) } // lines on earlier pages
  get queue() { return this.people.filter((p) => p.phase === 'wait') }
  get looking() { return this.desks.flatMap((d) => (d.who && d.stage === 'look' ? [d.looks[d.at]] : [])) }
  get hits() { return this.desks.flatMap((d) => (d.who ? d.hits.slice(0, d.stage === 'look' ? d.hits.filter((h) => d.looks.indexOf(h) <= d.at).length : undefined) : [])) }
  get averageLooks() { return this.looked.length ? this.looked.reduce((a, b) => a + b, 0) / this.looked.length : null }
  get averageTime() { return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : null }

  // What the tailor has to look at, and what happens then.
  plan(ask) {
    // The table that grows columns does not say what is ready, so there people ask what is in an order.
    const found = (o) => (this.store === 'columns' ? { ok: true, order: o } : { ok: true, ready: o.ready })
    const line = (no) => `line:${no}`
    switch (ask.do) {
      case 'give': return { looks: [], write: true, end: () => { const o = { ...order(ask.no), ready: true }; this.lines.push(o); this.number = Math.max(this.number, ask.no); return { ok: true, kept: true } } }
      case 'find': {
        const at = this.lines.findIndex((o) => o.no === ask.no)
        if (at < 0) return { looks: [], hits: [], end: () => ({ ok: false, why: 'forgot' }) }
        if (this.trying) this.open = Math.floor(at / SHOWN) * SHOWN
        // Loose slips have no order: one after the other. A numbered line: straight to it.
        const looks = this.store === 'slips' ? this.lines.slice(0, at + 1).map((o) => line(o.no)) : [line(ask.no)]
        return { looks, hits: [line(ask.no)], end: () => { const o = this.lines[at]; if (this.store === 'slips') this.lines = [o, ...this.lines.filter((l) => l !== o)]; return found(o) } }
      }
      case 'ask': {
        const match = this.page.filter((o) => o[ask.by] === ask.value).map((o) => line(o.no))
        return { looks: this.page.map((o) => line(o.no)), hits: match, end: () => ({ ok: true, lines: match.length }) }
      }
      case 'newest': {
        // The numbers are in order, so the newest order is the last line. No other line is read.
        const last = this.lines.at(-1)
        return { looks: [line(last.no)], hits: [line(last.no)], end: () => ({ ok: true, newest: { no: last.no, name: last.name } }) }
      }
      case 'add': {
        const why = !ask.name ? 'name' : typeof ask.size !== 'number' ? 'size' : null
        if (why) return { looks: [], end: () => ({ ok: false, why }) }
        return { looks: [], write: true, draft: true, end: (d) => { this.lines.push({ ...order(d.no), name: ask.name, dress: ask.dress, size: ask.size, ready: false }); this.known.push(this.lines.at(-1)); this.confirmed.push(d.no); if (this.says === 'rush') this.lines.at(-4).ready = this.known.at(-4).ready = true; return { ok: true, no: d.no } } }
      }
      case 'more': return { looks: [line(ask.no)], hits: [line(ask.no)], pen: ask.no, write: true, count: () => this.lines.find((o) => o.no === ask.no).many, end: (d) => { const o = this.lines.find((l) => l.no === ask.no); o.many = d.read + 1; this.changes[ask.no] = (this.changes[ask.no] ?? 0) + 1; return { ok: true, many: o.many } } }
      case 'where': {
        const o = this.lines.find((l) => l.no === ask.no)
        const looks = this.store === 'two' ? [line(ask.no), `cust:${o.name}`] : [line(ask.no)]
        return { looks, hits: looks, end: () => { const street = this.store === 'two' ? this.streetOf[o.name] : o.street; return { ok: street === this.streetOf[o.name], why: 'street', street } } }
      }
      case 'move': {
        const to = (this.streetOf[ask.name] + 1) % 2 // Meena moves between two streets
        const looks = [this.store === 'two' ? `cust:${ask.name}` : line(ask.no)]
        return { to, looks, hits: looks, write: true, end: () => { this.streetOf[ask.name] = to; if (this.store !== 'two') this.lines.find((l) => l.no === ask.no).street = to; return { ok: true, saved: true } } }
      }
      case 'repair': {
        const mine = this.lines.filter((o) => o.name === ask.name)
        return { looks: mine.map((o) => line(o.no)), hits: mine.map((o) => line(o.no)), end: () => { mine.forEach((o) => { o.street = this.streetOf[ask.name] }); return { ok: true, saved: true } } }
      }
      case 'special': {
        const draw = this.store === 'columns' && !this.columns.includes(ask.key)
        return { looks: [], draw, write: true, end: (d) => {
          if (draw) this.columns.push(ask.key)
          this.lines.push({ ...order(d.no), name: ask.name, dress: ask.dress, extra: ask.key, ready: false })
          return { ok: true, no: d.no }
        } }
      }
      case 'take': return { looks: [`hook:${ask.hook}`], hits: [`hook:${ask.hook}`], end: () => { const bag = this.hooks[ask.hook - 1]; bag.gone = true; return { ok: true, bag: bag.colour } } }
      case 'hang': return { looks: [`hook:${ask.hook}`], hits: [`hook:${ask.hook}`], end: () => { this.hooks[ask.hook - 1] = { colour: ask.colour, dress: ask.dress }; return { ok: true, hung: ask.hook } } }
      case 'search': {
        const at = this.hooks.findIndex((b) => !b.gone && b.colour === ask.colour && b.dress === ask.dress)
        return { looks: this.hooks.slice(0, at + 1).map((_, i) => `hook:${i + 1}`), hits: [`hook:${at + 1}`], end: () => { this.hooks[at].gone = true; return { ok: true, bag: ask.colour } } }
      }
      case 'note': return { looks: [], write: true, end: () => { const { street } = ask; this.notes[street] = [...this.notes[street], { ...ask }].slice(-4); this.noted[street]++; return { ok: true, saved: true } } }
      case 'count': {
        const all = this.notes.flatMap((n, s) => n.map((o, i) => ({ o, id: `note:${s}:${i}` })))
        const hits = all.filter(({ o }) => o.dress === ask.dress).map((x) => x.id)
        return { looks: all.map((x) => x.id), hits, end: () => ({ ok: true, found: hits.length }) }
      }
      case 'family': {
        const seen = [ask.name]
        for (const p of seen) for (const [a, b] of FAMILY.strings) { const other = a === p ? b : b === p ? a : null; if (other && !seen.includes(other)) seen.push(other) }
        return { looks: seen.map((p) => `person:${p}`), hits: seen.map((p) => `person:${p}`), end: () => ({ ok: true, people: seen.length }) }
      }
      case 'sizes': {
        const all = Object.keys(FAMILY.people)
        const hits = all.filter((p) => FAMILY.people[p] === ask.size).map((p) => `person:${p}`)
        return { looks: all.map((p) => `person:${p}`), hits, end: () => ({ ok: true, people: hits.length }) }
      }
    }
  }

  come() {
    const ask = this.left ? this.left.shift() : SAYS[this.says](this)
    const name = ask.by && ask.do === 'add' ? ask.by : ask.name
    const who = Math.max(0, NAMES.indexOf(name))
    // In "one more" and with a notebook for each street, everybody has a counter of their own.
    const desk = ask.do === 'more' ? this.count % 2 : ask.do === 'note' ? ask.street : null
    this.people.push({ id: nextId++, ask, who: ask.do === 'note' ? ask.street : name && !['questions', 'family'].includes(this.says) ? who : this.count % 5, desk, phase: 'in', t: 0, reply: null, began: this.time })
    this.count++
    this.asked++
  }

  // A new day, or the light goes out for a moment.
  night(seconds = 2.6) {
    this.dark = seconds
    if (this.store === 'head') this.lines = []
  }

  step(dt) {
    this.time += dt
    if (this.fresh > 0) this.fresh = Math.max(0, this.fresh - dt)
    if (this.dark > 0) {
      this.dark = Math.max(0, this.dark - dt)
      if (this.dark === 0) this.wake()
      return
    }
    this.arrivals()
    for (const p of this.people) {
      if (p.phase === 'in' || p.phase === 'out') {
        p.t = Math.min(1, p.t + dt / this.travel)
        if (p.t === 1) p.phase = p.phase === 'in' ? 'wait' : 'gone'
      }
    }
    for (const d of this.desks) this.serve(d, dt)
    this.people = this.people.filter((p) => p.phase !== 'gone')
    if (this.cfg.days && !this.left.length && !this.people.length) {
      // Everybody of this day was here. A night, and the next day.
      this.batch = (this.batch + 1) % this.cfg.days.length
      this.left = [...this.cfg.days[this.batch]]
      this.night()
      this.next = this.time + 3.1
    }
  }

  arrivals() {
    if (this.time < this.next) return
    if (this.left && !this.left.length) return
    if (this.group) {
      // Without `every`, the next ones come when the last ones have gone.
      if (!this.cfg.every && this.people.length) return
      for (let i = 0; i < this.group; i++) this.come()
      // The second group comes early, so the next four are already there when the first four go.
      this.next = this.time + (this.count === this.group ? this.every * 0.35 : this.every)
      return
    }
    const here = this.people.filter((p) => p.phase !== 'out').length
    if (here >= this.most) return
    this.come()
    this.next = this.time + this.every
  }

  serve(d, dt) {
    if (!d.who) {
      // First the last person steps aside.
      if (d.rest > 0) { d.rest -= dt; return }
      const p = this.people.find((x) => x.phase === 'wait' && (x.desk === null || x.desk === d.i))
      if (!p) return
      p.phase = 'desk'
      p.at = d.i
      const plan = this.plan(p.ask)
      Object.assign(d, { who: p, hits: [], write: false, draw: false, pen: null, count: null, ...plan, stage: 'talk', left: this.talk, at: 0, no: null, crossed: false, again: false })
      return
    }
    d.left -= dt
    if (d.left > 0) {
      // The light goes out while the tailor is writing.
      if (this.cutAt !== null && d.stage === 'write' && this.time > this.cutAt && 1 - d.left / this.write > 0.55) {
        d.crossed = true
        this.dark = 2.6
        this.nights++
      }
      return
    }
    if (d.stage === 'talk') return d.looks.length ? this.go(d, 'look', this.look) : this.afterLooking(d)
    if (d.stage === 'look') {
      if (d.at < d.looks.length - 1) { d.at++; d.left = this.look; return }
      return this.afterLooking(d)
    }
    if (d.stage === 'pen') return this.afterLooking(d)
    if (d.stage === 'draw') return this.startWriting(d)
    if (d.stage === 'write') return this.finish(d)
    // The person has heard the reply.
    const p = d.who
    Object.assign(p, { phase: 'out', t: 0 })
    d.who = null
    d.rest = ASIDE
    // On the bad day an empty hook gets the same kind of dress again.
    if (this.says === 'noToken') this.hooks.forEach((b) => { b.gone = false })
    if (this.store === 'columns' && this.columns.length === 3 && p.ask.do === 'special') this.newRegister()
  }

  go(d, stage, left) { Object.assign(d, { stage, left }) }

  afterLooking(d) {
    if (!d.write) return this.finish(d)
    // Only one person at a time may change the same line.
    if (d.pen && this.desks.some((x) => x !== d && x.who && x.stage === 'write' && x.pen === d.pen)) return this.go(d, 'pen', 0)
    if (d.draw) return this.go(d, 'draw', 6.5)
    this.startWriting(d)
  }

  startWriting(d) {
    // Read the line only now, when nobody else is changing it.
    if (d.count) d.read = d.count()
    if (d.no === null && ['add', 'special'].includes(d.who.ask.do)) d.no = ++this.number
    d.since = this.time
    this.go(d, 'write', this.write)
  }

  finish(d) {
    const p = d.who
    p.reply = d.end(d)
    if (d.again) this.rewritten.push({ no: d.no, seconds: this.time - d.since })
    if (p.reply.ok) this.done++
    else if (p.reply.why === 'forgot') this.lost++
    else if (p.reply.why === 'street') this.wrong++
    else this.refused++
    this.recent = [...this.recent, this.time - p.began].slice(-6)
    this.looked = [...this.looked, d.looks.length].slice(-8)
    this.go(d, 'tell', this.tell)
  }

  // The light is back. A line that was only half written does not count.
  // The order must be given again, and the line is written from the start.
  wake() {
    for (const d of this.desks) if (d.crossed) Object.assign(d, { crossed: false, again: true, stage: 'talk', left: this.talk * 1.5 })
    if (this.cutAt !== null) this.cutAt = this.time + this.cfg.cuts
    else this.nights++ // the night is over
  }

  // The register has too many columns now, so the tailor starts a new one.
  newRegister() {
    this.fill(this.cfg.lines)
    this.fresh = 2
  }

  // "Try it yourself". Everybody starts again after a change, so no old answer is left in the picture.
  again() {
    this.people = []
    this.desks.forEach((d) => { d.who = null; d.rest = 0 })
    this.asked = this.done = this.lost = this.refused = this.wrong = 0
    this.recent = []
    this.looked = []
    this.dark = 0
    this.open = 0
    this.next = this.time + 0.2
  }

  setStore(store) {
    this.store = store
    this.nights = 0
    this.fill(this.known.length)
    this.again()
  }

  setLines(n) {
    this.nights = 0
    this.fill(n)
    this.again()
  }

  // How many people come in one minute.
  get perMinute() { return Math.round(60 / this.every) }
  setPerMinute(n) {
    if (this.dark > 0) this.wake() // a change in the night ends it, and then it counts
    this.every = 60 / n
    this.again()
  }

  sleep() {
    this.again()
    this.night()
  }

  // One word for how things are going. Apart from the short night, it depends only on what the learner has set, so it stays long enough to read.
  get mood() {
    if (this.dark > 0) return 'night'
    if (this.store === 'head') return this.nights ? 'forgot' : 'head'
    if (this.store === 'register') return this.nights ? 'safe' : 'good'
    // One person takes this long. The slips that were just used lie on top, and nobody asks for those.
    const n = this.known.length
    const one = ASIDE + this.talk + this.tell + (this.look * (Math.floor(n / 3) + 1 + n)) / 2
    return one > this.every ? 'slow' : 'small'
  }
}
