// An old-book shop, and the notebooks that say where each book stands. No drawing code here.
// Every place on the shelf has a few copies of one book, so the place stays full when somebody takes one.
// People come one after the other. Whoever works there looks at one place after the other, and then answers.
// The number of places decides how long it takes. Every answer is read from the books and notebooks as they are now.
//
// `notebooks` says which lists exist:
//   titles, prices   pages in order, with a front page that says which page to open
//   pairs            one page for each writer, and on it the prices in order
//   writers, kinds   one box for each name, with all its places
//   words            one box for each word that is inside a book
//   drawers          a rule turns the title into the number of a drawer
//   racks            no notebook: the books themselves stand in order

import { READ, watch } from '../../liveMessage.js'

export const TITLES = ['Moon', 'Fish', 'Sun', 'Boat', 'Queen', 'Ink', 'Drum', 'Owl', 'Ant', 'Kite', 'River', 'Goat', 'Eagle', 'Lamp', 'Pearl', 'Crow', 'Tiger', 'House', 'Nest', 'Jug']
// In "Try it yourself" a family brings one of these and takes the old one with the same first letter.
const OTHER = { Moon: 'Mango', Fish: 'Fan', Sun: 'Star', Boat: 'Bell', Queen: 'Quiz', Ink: 'Ice', Drum: 'Door', Owl: 'Onion', Ant: 'Apple', Kite: 'King', River: 'Rose', Goat: 'Gold', Eagle: 'Egg', Lamp: 'Leaf', Pearl: 'Pot', Crow: 'Cake', Tiger: 'Tree', House: 'Hat', Nest: 'Nose', Jug: 'Jam' }
export const WRITERS = ['Anbu', 'Devi', 'Kumar', 'Meena', 'Ravi']
export const WORDS = ['bus', 'cake', 'farm', 'king', 'rain', 'road', 'school', 'song', 'train', 'tree'] // none of them is a title
export const KINDS = ['Cook', 'Map', 'Story']
export const PLACES = 24
export const FULL = 6 // books that fit in one rack, and lines that fit on one page
export const DRAWERS = 8
const PRICES = [90, 40, 160, 20, 130, 70, 200, 110, 50, 30, 180, 10, 150, 60, 120, 80, 190, 100, 140, 170]
const RANGES = [['A', 'E'], ['F', 'J'], ['K', 'O'], ['P', 'T']]
const VISITS = [9, 4, 15, 0, 11, 18, 6, 13, 2, 7] // which books people ask for, again and again
export const drawerOf = (title) => ([...title].reduce((n, c) => (n * 9 + c.charCodeAt(0)) % 97, 0) % DRAWERS) + 1
const byTitle = (a, b) => (a.title < b.title ? -1 : 1)
const newBook = (i, title = TITLES[i]) => ({
  place: i + 1, title, writer: WRITERS[(i * 2 + Math.floor(i / 5)) % 5], price: PRICES[i % 20],
  kind: [3, 9, 16].includes(i) ? 'Cook' : [5, 12, 18].includes(i) ? 'Map' : 'Story',
  words: [i % 10, (i + 3 + Math.floor(i / 10)) % 10].map((n) => WORDS[n]),
})
const HAND = 0.25 // seconds to give the answer
let nextId = 1

export class Sim {
  constructor(cfg) {
    this.cfg = cfg
    this.trying = Boolean(cfg.trying)
    this.step1 = cfg.scan ?? 0.2 // seconds for one book, when walking along the shelf
    this.look = cfg.look ?? 0.25 // seconds for one place that was looked up
    this.write = cfg.write ?? 0.5 // seconds to write in one place
    this.travel = cfg.travel ?? 1.2
    this.rate = cfg.rate ?? 0.5 // people in a second
    this.patience = cfg.patience ?? Infinity
    this.question = cfg.question ?? 'TITLE'
    this.time = 0
    this.done = this.lost = 0
    this.lastPlan = []
    this.recent = []
    this.begin()
  }

  // The start of a story, and the start of every new round of it.
  begin() {
    const { cfg } = this
    this.began = this.time
    this.books = Array.from({ length: cfg.books ?? 20 }, (_, i) => newBook(i))
    this.notebooks = [...(cfg.notebooks ?? [])]
    this.racks = cfg.racks ? RANGES.map(([from, to]) => ({ from, to, books: this.books.filter((b) => b.title[0] >= from && b.title[0] <= to).sort(byTitle) })) : null
    if (cfg.racks > 4) {
      this.racks.splice(3, 0, { from: null, to: null, books: [] }) // an empty rack
      this.racks[2].books = [...this.racks[2].books, newBook(20, 'King')].sort(byTitle)
    }
    this.jobs = []
    this.desk = null
    this.last = null // the last answer, which is still seen in the picture
    this.behind = null // the book that changed, while some notebooks do not know it yet
    this.wrote = 0
    this.queue = []
    this.untilNext = 0.3
    this.visitor = 0
    this.made = false
    this.answers = 0
  }

  get waiting() { return this.queue.length }
  get averageTime() { return this.recent.length ? this.recent.reduce((a, b) => a + b, 0) / this.recent.length : null }
  // Places that were looked at, or written, for one person: the one at the desk, or the last one.
  get looks() { return this.desk && !this.desk.own ? Math.min(this.desk.at + 1, this.desk.plan.length) : this.lastPlan.length }
  has(id) { return this.notebooks.includes(id) }

  // ---- What is written in the notebooks. A notebook learns about a changed book only when it is written there.
  known(list) {
    const { behind } = this
    if (!behind?.left.some((p) => p.includes(`:${list}`))) return this.books
    return this.books.flatMap((b) => (b.place !== behind.place ? [b] : behind.was ? [behind.was] : []))
  }
  // Writes on the shelf first. After that, all these places are still to be corrected.
  changeBook(place, left, run) {
    const was = this.books[place - 1]
    this.behind = { place, was: was && { ...was }, left: [...left] }
    run()
  }
  // Pages in order: [{ name, lines: [{ id, text, place }] }]
  pages(id) {
    const line = (b, text) => ({ id: b.place, text, place: b.place, title: b.title, price: b.price })
    if (id === 'titles') return RANGES.map(([a, z]) => ({ name: `${a}–${z}`, lines: this.known(id).filter((b) => b.title[0] >= a && b.title[0] <= z).sort(byTitle).map((b) => line(b, b.title)) }))
    if (id === 'prices') {
      const all = [...this.known(id)].sort((a, b) => a.price - b.price)
      return [0, 5, 10, 15].map((n) => { const part = all.slice(n, n + 5); return { name: `₹${part[0].price}–${part[4].price}`, lines: part.map((b) => line(b, `₹${b.price}`)) } })
    }
    return WRITERS.map((w) => ({ name: w, lines: this.books.filter((b) => b.writer === w).sort((a, b) => a.price - b.price).map((b) => line(b, `₹${b.price}`)) }))
  }
  // Boxes: [{ name, places }]
  boxes(id) {
    if (id === 'writers') return WRITERS.map((name) => ({ name, places: this.known(id).filter((b) => b.writer === name).map((b) => b.place) }))
    if (id === 'kinds') return KINDS.map((name) => ({ name, places: this.books.filter((b) => b.kind === name).map((b) => b.place) }))
    if (id === 'words') return WORDS.map((name) => ({ name, places: this.known(`words:${name}`).filter((b) => b.words.includes(name)).map((b) => b.place) }))
    return Array.from({ length: DRAWERS }, (_, i) => ({ name: i + 1, books: this.books.filter((b) => drawerOf(b.title) === i + 1) }))
  }

  // ---- The places to look at, one after the other. `run` is what gets written there, in the simulation that it gets.
  planFor({ ask }) {
    const { do: what } = ask
    const see = (place, more) => ({ place, secs: this.look, ...more })
    const pen = (place, run) => ({ place, secs: this.write, run, pen: true })
    const shelf = (b) => see(`b:${b.place}`)
    const walk = () => this.books.map((b) => ({ place: `b:${b.place}`, secs: this.step1, walk: true }))
    const find = (test) => this.books.filter(test)
    // Front page, then the right page, down to the line.
    const open = (id, test) => {
      const pages = this.pages(id)
      const page = pages.findIndex((p) => p.lines.some(test))
      const line = pages[page].lines.find(test)
      return { page, front: see(`f:${id}:${page}`, { front: pages[page].name }), line: see(`l:${id}:${line.id}`, { found: line.place }) }
    }

    if (this.racks) {
      const rackOf = (t) => this.racks.findIndex((r) => r.from && t[0] >= r.from && t[0] <= r.to)
      if (what === 'NEW') {
        const r = rackOf(ask.title)
        const empty = this.racks.findIndex((x) => !x.from)
        const plan = [see(`f:racks:${r}`, { front: this.racks[r].from })]
        if (this.racks[r].books.length >= FULL && empty > 0) {
          const half = this.racks[r].books.slice(FULL / 2)
          half.forEach((b) => plan.push({ ...pen(`r:${b.title}`, () => { this.racks[r].books = this.racks[r].books.filter((x) => x !== b); this.racks[empty].books.push(b) }), moving: b.title }))
          plan.push(pen(`f:racks:${r}`, () => {
            Object.assign(this.racks[empty], { from: half[0].title[0], to: this.racks[r].to })
            this.racks[r].to = String.fromCharCode(half[0].title.charCodeAt(0) - 1)
          }))
        }
        plan.push(pen(`new:${r}`, () => { const at = this.racks[rackOf(ask.title)]; at.books = [...at.books, { ...newBook(this.books.length, ask.title), alone: true }].sort(byTitle) }))
        return plan
      }
      const r = rackOf(ask.from ?? ask.title)
      const wanted = this.racks[r].books.filter((b) => (ask.from ? b.title[0] >= ask.from && b.title[0] <= ask.to : b.title === ask.title))
      return [see(`f:racks:${r}`, { front: this.racks[r].from }), ...wanted.map((b) => see(`r:${b.title}`))]
    }

    switch (what) {
      case 'MAKE': return [{ place: `make:${ask.id}`, secs: this.cfg.making ?? 4, pen: true, making: true, run: (s) => { s.notebooks.push(ask.id) } }]
      case 'TITLE': {
        const b = find((x) => x.title === ask.title)[0]
        if (this.has('titles')) { const at = open('titles', (l) => l.title === ask.title); return [at.front, at.line, shelf(b)] }
        if (this.has('drawers')) return [see(`d:${drawerOf(ask.title)}`, { drawer: drawerOf(ask.title) }), shelf(b)]
        return walk()
      }
      case 'WRITER': return this.has('writers') ? [see(`x:writers:${ask.writer}`), ...find((b) => b.writer === ask.writer).map(shelf)] : walk()
      case 'KIND': {
        // One line in the notebook, then the shelf, and back to the notebook for the next one.
        const first = this.cfg.compare && this.answers === 0
        return first ? find((b) => b.kind === ask.kind).flatMap((b) => [{ ...see(`x:kinds:${ask.kind}`), secs: this.step1 }, { ...shelf(b), secs: this.step1 }]) : walk()
      }
      case 'WORD': return [see(`x:words:${ask.word}`), ...find((b) => b.words.includes(ask.word)).map(shelf)]
      case 'PRICES': {
        if (!this.has('prices')) return walk()
        const at = open('prices', (l) => l.price === ask.from)
        const wanted = this.pages('prices').flatMap((p) => p.lines).filter((l) => l.price >= ask.from && l.price <= ask.to)
        return [at.front, ...wanted.flatMap((l) => [see(`l:prices:${l.id}`), see(`b:${l.place}`)])]
      }
      case 'PAIR': {
        const at = open('pairs', (l) => this.books[l.place - 1].writer === ask.writer)
        const wanted = this.pages('pairs')[at.page].lines.filter((l) => l.price <= ask.to)
        return [at.front, ...wanted.flatMap((l) => [see(`l:pairs:${l.id}`), see(`b:${l.place}`)])]
      }
      case 'COST': { const at = open('titles', (l) => l.title === ask.title); return [at.front, at.line] }
      case 'REPRICE': {
        const b = find((x) => x.title === ask.title)[0]
        const at = open('titles', (l) => l.title === ask.title)
        return [pen(`b:${b.place}`, () => this.changeBook(b.place, [at.line.place], () => { b.price = ask.price })), pen(at.line.place)]
      }
      case 'NEW': {
        const i = this.books.length
        const book = { ...newBook(i, ask.title), alone: true, ...(ask.words ? { words: ask.words } : {}) }
        if (this.has('writers')) ask.by = book.writer
        const lines = this.notebooks.flatMap((id) => (id === 'words' ? book.words.map((w) => `x:words:${w}`) : [id === 'titles' ? `new:titles:${RANGES.findIndex(([a, z]) => ask.title[0] >= a && ask.title[0] <= z)}` : `x:${id}:${book.writer}`]))
        return [pen(`b:${book.place}`, () => this.changeBook(book.place, lines, () => this.books.push(book))), ...lines.map((p) => pen(p))]
      }
      case 'SWAP': {
        // The new book takes the place of the old one. It has another title and another writer,
        // so every notebook must be corrected as well.
        const b = this.books[ask.i]
        const lines = this.notebooks.map((id) => (id === 'titles' ? `l:titles:${b.place}` : `x:writers:${ask.writer}`))
        return [pen(`b:${b.place}`, (s) => s.changeBook(b.place, lines, () => Object.assign(s.books[ask.i], { title: ask.to, writer: ask.writer }))), ...lines.map((p) => pen(p))]
      }
      default: return walk() // ENDS and FROM: no list is in an order that helps
    }
  }

  // Reads the answer from the books that were really looked at.
  answerFor({ ask, plan }) {
    const { do: what } = ask
    if (['NEW', 'SWAP', 'REPRICE'].includes(what)) return { written: plan.filter((p) => p.pen).length }
    if (what === 'COST') return { price: this.pages('titles').flatMap((p) => p.lines).find((l) => `l:titles:${l.id}` === plan[1].place).price }
    if (this.racks) return { titles: plan.slice(1).filter((p) => p.place.startsWith('r:')).map((p) => p.place.slice(2)) }
    const seen = [...new Set(plan.filter((p) => p.place.startsWith('b:')).map((p) => +p.place.slice(2)))].map((n) => this.books[n - 1])
    const found = seen.filter((b) => this.fits(b, ask))
    return { titles: found.map((b) => b.title), places: found.map((b) => b.place) }
  }

  // Is this one of the books that were asked for?
  fits(book, ask) {
    return Boolean({
      TITLE: (b) => b.title === ask.title, WRITER: (b) => b.writer === ask.writer, KIND: (b) => b.kind === ask.kind, WORD: (b) => b.words.includes(ask.word),
      PRICES: (b) => b.price >= (ask.from ?? 0) && b.price <= ask.to, PAIR: (b) => b.writer === ask.writer && b.price <= ask.to,
      ENDS: (b) => b.title.endsWith(ask.end), FROM: (b) => b.title[0] >= ask.from && b.title[0] <= ask.to,
    }[ask.do]?.(book))
  }

  nextAsk() {
    const n = this.visitor++
    if (this.cfg.asks) return this.cfg.asks[n % this.cfg.asks.length]
    if (this.question === 'WRITER') return { do: 'WRITER', writer: WRITERS[(n * 2) % 5] }
    const i = VISITS[n % VISITS.length]
    if (this.question === 'SWAP') return { do: 'SWAP', i }
    return { do: 'TITLE', i: i % this.books.length }
  }

  step(dt) {
    this.time += dt
    const { cfg } = this
    if (cfg.loop && this.time - this.began >= cfg.loop) this.begin()

    if (cfg.make && !this.made && this.time - this.began >= cfg.make.at) { this.made = true; this.make(cfg.make.id) }
    this.untilNext -= dt
    if (this.untilNext <= 0 && !(cfg.last && this.visitor >= cfg.last)) {
      this.untilNext += 1 / this.rate
      const ask = { ...this.nextAsk() }
      this.jobs.push({ id: nextId++, ask, look: this.visitor % 5, phase: 'go', t: 0, began: this.time, plan: null, at: 0, reply: null })
    }

    for (const j of this.jobs) {
      if (j.phase === 'wait' && !j.own && this.time - j.came > this.patience) {
        this.queue = this.queue.filter((q) => q !== j)
        Object.assign(j, { phase: 'left', t: 0 })
        this.lost++
        this.lostAt = this.time
      }
      if (!['go', 'back', 'left'].includes(j.phase)) continue
      j.t += dt / this.travel
      if (j.t < 1) continue
      if (j.phase === 'go') { Object.assign(j, { phase: 'wait', t: 0, came: this.time }); this.queue.push(j) } else j.phase = 'gone'
    }

    if (!this.desk && this.queue.length) {
      const j = this.queue.shift()
      // The title is chosen when it is asked, so nobody asks for a book that has just been swapped away.
      if (j.ask.i !== undefined && j.ask.do === 'TITLE') j.ask.title = this.books[j.ask.i].title
      if (j.ask.do === 'SWAP') {
        const b = this.books[j.ask.i]
        const old = Object.keys(OTHER).find((k) => OTHER[k] === b.title) // the first book comes back
        // The new book is by another writer: the one with the fewest books. So no list ever gets longer than five.
        const has = (w) => this.books.filter((x) => x.writer === w).length
        const writer = WRITERS.filter((w) => w !== b.writer).sort((x, y) => has(x) - has(y))[0]
        Object.assign(j.ask, { title: b.title, to: old ?? OTHER[b.title], writer })
      }
      this.desk = Object.assign(j, { phase: 'desk', at: 0, plan: this.planFor(j) })
      this.last = null
      this.left = j.plan[0].secs + Math.max(-0.05, Math.min(0, this.left ?? 0)) // the time left over from before is not lost
    }
    if (this.desk) {
      this.left -= dt
      const j = this.desk
      if (this.left <= 0) {
        const place = j.plan[j.at]
        if (place) {
          place.run?.(this)
          if (this.behind) this.behind.left = this.behind.left.filter((p) => p !== place.place)
          j.at++
          this.left += j.plan[j.at]?.secs ?? HAND
        } else {
          this.desk = null
          if (j.own) j.phase = 'gone'
          else {
            j.reply = this.answerFor(j)
            this.last = j
            this.lastPlan = j.plan
            this.behind = null
            this.wrote = j.reply.written ?? this.wrote
            this.done++
            this.answers++
            this.recent = [...this.recent, this.time - j.began].slice(-8)
            Object.assign(j, { phase: 'back', t: 0 })
          }
        }
      }
    }
    this.jobs = this.jobs.filter((j) => j.phase !== 'gone')
    if (this.trying) watch(this)
  }

  // Nila writes a new notebook. This is work too, so the others wait.
  make(id) {
    if (this.has(id) || this.making) return
    const j = { id: nextId++, own: true, ask: { do: 'MAKE', id }, phase: 'wait', t: 0, began: this.time, came: this.time, plan: null, at: 0 }
    this.jobs.push(j)
    this.queue.unshift(j)
    if (this.trying) watch(this, true)
  }
  get making() { return this.jobs.find((j) => j.own)?.ask.id ?? null }

  // ---- "Try it yourself"
  // After a big change everybody comes again, so nothing old is left in the picture.
  setQuestion(question) {
    if (question === this.question) return
    const { rate } = this
    const notebooks = [...this.notebooks, ...(this.making ? [this.making] : [])] // a notebook that was begun is ready now
    this.begin()
    Object.assign(this, { question, notebooks, rate, recent: [], lastPlan: [], done: 0, lost: 0, lostAt: undefined })
    watch(this, true)
  }
  setNotebook(id, on) {
    if (on) return this.make(id)
    const { question, rate } = this
    const notebooks = this.notebooks.filter((n) => n !== id)
    this.begin()
    Object.assign(this, { question, notebooks, rate, recent: [], lastPlan: [], lostAt: undefined, done: 0, lost: 0 })
    watch(this, true)
  }
  setRate(rate) {
    this.rate = rate
    this.untilNext = Math.min(this.untilNext, 1 / rate)
    watch(this, true)
  }

  get helps() { return this.has(this.question === 'WRITER' ? 'writers' : 'titles') }
  // Seconds of work for one person, and if that is more than one pair of hands can do.
  get work() {
    if (this.question === 'SWAP') return HAND + this.write * (1 + this.notebooks.length)
    if (!this.helps) return HAND + this.books.length * this.step1
    return HAND + this.look * (this.question === 'WRITER' ? 5 : 3)
  }
  get tooMany() { return this.rate * this.work > 1 }

  // Will everybody who is here now get an answer before the patience ends? Nobody overtakes, so this can be counted.
  get inTime() {
    const { desk, time } = this
    const come = this.jobs.filter((j) => j.phase === 'go').sort((a, b) => b.t - a.t)
    let free = desk ? this.left + desk.plan.slice(desk.at + 1).reduce((n, p) => n + p.secs, desk.at < desk.plan.length ? HAND : 0) : 0
    const next = { phase: 'go', t: -Math.max(0, this.untilNext) / this.travel } // the next one, who starts in a moment
    return [...this.queue, ...come, next].every((j) => {
      const there = j.phase === 'go' ? (1 - j.t) * this.travel : 0
      const start = Math.max(free, there)
      free = start + (j.own ? j.plan ? 0 : (this.cfg.making ?? 4) + HAND : this.work)
      return j.own || start - there + (j.phase === 'go' ? 0 : time - j.came) < this.patience - 0.2
    })
  }

  // The live messages that are true now, the best one first. liveMessage.js chooses one that can be read.
  get truths() {
    const { question, waiting } = this
    if (this.making) return ['making']
    if (this.tooMany) return [question === 'SWAP' ? (this.notebooks.length ? 'writeMany' : 'crowd') : this.helps ? 'crowd' : this.notebooks.length ? 'wrongBook' : 'noBook']
    const calm = question === 'SWAP' ? (this.notebooks.length ? 'writeSome' : 'writeOnce') : this.helps ? 'quick' : 'fewPeople'
    const ago = this.time - (this.lostAt ?? -Infinity)
    // No green message while somebody gives up, or will.
    if (!this.inTime || ago < READ) return ['late']
    const list = waiting >= 4 ? ['line', calm] : waiting ? [calm, 'line'] : [calm]
    return ago < 3 * READ ? [...list, 'late'] : list
  }
  get mood() { return this.message?.id ?? this.truths[0] }
}
