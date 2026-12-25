// The simulation of the market street, with no drawing code. step(seconds) moves it forward.
// Lorries bring boxes to the market office (a payment server gets payments). Shops (apps) must hear of it.
//   how      'poll'   somebody from the shop walks to the office and asks, again and again
//            'hook'   the shop left its address, so an office helper brings a note (a webhook)
//   every    seconds between two lorries for one shop. A list means that the gaps change, such as a rush and then a rest
//   work     seconds a shop needs for one note
//   wait     how long the helper stays at the door without an answer
//   okFirst  the shop says OK at once and works later. If not, it works first
//   numbers  the shop looks at the number of the note, and never writes the same one twice
//   marks    the shop checks the secret mark of the note
//   again    the office sends a note again if there was no OK, `tries` times at most
//   deaf     of so many OKs the helper does not hear the first one
//   cheat    every so many seconds a cheat comes with a fake note
//   closes   { from, long, every }: when this shop is closed
//   changes  after the note is written, one box is thrown away at the office
//   thin     the note only says that there is news, so the shop must go and ask what it is
//   batch    the helper goes only every so many seconds, with all notes together
//   ask      the helper asks a question, and the lorry waits for the answer. `think` lists how long the shop thinks
const TIMES = { road: 1.5, walk: 1.2, look: 0.5, desk: 0.4, rest: 0.4, shut: 0.7, change: 1.1, show: 1.3, hang: 0.7, drive: 1.5 }
const SHOP = { every: 9, work: 1.6, okFirst: true, numbers: true, marks: true, again: true }
let nextId = 1

export class Sim {
  constructor(cfg = {}) {
    this.cfg = cfg
    const { how = 'hook', pause = 1.6, wait = 2.6, tries = 99, deaf = 0, cheat = 0, changes = false, thin = false, batch = 0, ask = false, think = [0.5], shops = [{}, {}] } = cfg
    Object.assign(this, { how, pause, wait, tries, deaf, cheat, changes, thin, batch, ask, think })
    this.time = 0
    this.count = 0 // the number on the newest note
    this.came = 0
    this.heard = 0 // news that a shop has, maybe still on its nail
    this.done = 0 // news that is written on a board
    this.lost = 0 // news that no shop will ever hear
    this.walks = 0 // of the office helpers
    this.asks = 0 // of the shops
    this.empty = 0 // walks of the shops for nothing
    this.noOk = 0 // the helper went back without an answer
    this.shut = 0 // the helper stood at a closed door
    this.twice = 0 // the same news, written once more
    this.fooled = 0 // fake notes that were believed
    this.caught = 0 // fake notes that were refused
    this.known = 0 // notes that a shop had already, and did not write again
    this.said = { yes: 0, no: 0 }
    this.late = []
    this.shops = shops.map((s, i) => ({
      ...SHOP, ...Object.fromEntries(Object.keys(SHOP).filter((k) => k in cfg).map((k) => [k, cfg[k]])), ...s, i,
      next: s.first ?? 1.2 + i * 2.6, since: 99, // the lorry: seconds until the next one, and since the last one
      news: [], // what the office still has to tell
      open: cfg.open ?? true,
      helper: { at: 'office', t: 0, news: [], got: null, left: 0 },
      walker: { at: 'shop', t: 0, news: [], got: null, left: 0.3 + i * 0.9, job: null },
      cheat: { at: 'away', t: 0, news: [], got: null, left: this.cheat ? (cfg.early ?? 2.5) + i * 2 : Infinity },
      round: batch, desk: null, nail: [], hang: 0, // a new note hangs on the nail for a moment, before the work starts
      gaps: 0, rests: [], leaves: null, drove: 0, // `rests`: how long the helper really rested before the same note went out again
      job: null, seen: new Set(), oks: 0, asked: 0,
      board: 0, truth: 0, forgotten: 0, look: null, show: 0, thrown: 0,
    }))
  }

  // Settings of "Try it yourself". Opening and closing the shop goes on with the same day. All else starts a new one.
  set(change) {
    if ('open' in change && Object.keys(change).length === 1) {
      this.cfg = { ...this.cfg, ...change }
      this.shops.forEach((s) => { s.open = change.open })
      return
    }
    Object.assign(this, new Sim({ ...this.cfg, ...change }))
  }

  get lateBy() { return this.late.length ? this.late.reduce((a, b) => a + b, 0) / this.late.length : null }
  get wrong() { return this.shops.reduce((n, s) => n + s.board - s.truth, 0) }

  get mood() {
    const s = this.shops[0]
    if (!s.open) return s.again ? 'closedWait' : 'closedLost'
    if (!s.marks) return 'fooled'
    if (!s.again) return 'once'
    if (!s.okFirst) return s.numbers ? 'slow' : 'slowTwice'
    return s.numbers ? 'safe' : 'twice'
  }

  step(dt) {
    if (dt <= 0) return // the first frame of a browser can come a little before the start
    this.time += dt
    for (const s of this.shops) {
      s.show = Math.max(0, s.show - dt)
      s.thrown = Math.max(0, s.thrown - dt)
      if (s.closes) s.open = !(this.time >= s.closes.from && (this.time - s.closes.from) % s.closes.every < s.closes.long)
      this.moveLorry(s, dt)
      if (this.how === 'poll') this.moveAsker(s, dt)
      else {
        this.moveHelper(s, dt)
        this.moveCheat(s, dt)
        if (s.open) { this.moveDesk(s, dt); this.moveWork(s, dt) }
      }
    }
  }

  tell(s, look) { s.look = look; s.show = TIMES.show }

  moveLorry(s, dt) {
    s.next -= dt
    s.since += dt
    if (s.leaves && (s.leaves.t += dt / TIMES.drive) >= 1) { s.leaves = null; s.drove++ }
    for (const n of s.news) {
      if (!this.changes || n.changed || this.time - n.at < TIMES.change) continue
      n.changed = true
      n.boxes--
      s.thrown = 1.6
    }
    if (s.next > 0) return
    s.next += Array.isArray(s.every) ? s.every[s.gaps++ % s.every.length] : s.every
    s.since = 0
    this.came++
    const boxes = this.changes ? 2 : 1
    s.news.push({ id: ++this.count, at: this.time, boxes, sent: boxes, tries: 0, due: this.time + 0.3, known: false })
  }

  // Asking again and again.
  moveAsker(s, dt) {
    const w = s.walker
    if (w.at === 'shop') {
      w.left -= dt
      if (w.left > 0) return
      Object.assign(w, { at: 'go', t: 0, got: null })
      this.asks++
      return
    }
    if (w.at === 'desk') {
      w.left -= dt
      if (w.left > 0) return
      w.news = s.news
      s.news = []
      return Object.assign(w, { at: 'back', t: 0, got: w.news.length ? 'news' : 'none' })
    }
    w.t += dt / TIMES.road
    if (w.t < 1) return
    if (w.at === 'go') return Object.assign(w, { at: 'desk', t: 1, left: TIMES.desk })
    w.at = 'shop'
    w.left = this.pause
    if (w.got === 'none') this.empty++
    this.tell(s, w.got === 'none' ? 'none' : 'news')
    w.news.forEach((n) => { this.hear(n); this.write(s, n) })
    w.news = []
  }

  // The helper of the office, one for each shop.
  moveHelper(s, dt) {
    const h = s.helper
    if (h.at === 'office') {
      h.left -= dt
      s.round -= dt
      const due = this.batch ? (s.round <= 0 ? [...s.news] : []) : s.news.filter((n) => n.due <= this.time).sort((a, b) => a.due - b.due).slice(0, 1)
      if (h.left > 0 || !due.length) return
      s.round = this.batch
      this.walks++
      if (!this.batch && due[0].tries) s.rests.push({ id: due[0].id, long: this.time - h.home })
      return Object.assign(h, { at: 'go', t: 0, news: due, got: null })
    }
    if (h.at === 'door') return this.stand(s, h, dt, 'helper')
    h.t += dt / TIMES.road
    if (h.t < 1) return
    if (h.at === 'go') return Object.assign(h, { at: 'door', t: 1, left: 0 })
    Object.assign(h, { at: 'office', left: TIMES.rest, home: this.time })
    const good = ['ok', 'yes', 'no'].includes(h.got)
    for (const n of h.news) {
      n.tries++
      if (this.ask) {
        if (good) { this.said[h.got]++; if (h.got === 'yes') { s.board += n.sent; s.truth += n.sent } this.done++; this.late.push(this.time - n.at) } else this.lost++
        s.leaves = { t: 0, got: good ? h.got : 'none' } // now the lorry drives away
        n.gone = true
      } else if (good || !s.again || n.tries >= this.tries) {
        // Is there somebody who knows it? If not, nobody ever will.
        if (!good && !n.known && !n.taken) { this.lost++; s.forgotten += n.boxes }
        n.gone = true
      } else n.due = this.time + Math.min(10, 2.5 * 2 ** (n.tries - 1)) // each rest is longer
    }
    s.news = s.news.filter((n) => !n.gone)
    this.late = this.late.slice(-9)
    h.news = []
  }

  // Someone stands at the door and waits for an answer.
  stand(s, who, dt, name) {
    who.left += dt
    if (!s.open) {
      if (s.desk?.who === name) {
        // Work that was started and never finished does not count. A note that was only being looked at stays as it was.
        if (s.desk.looked) s.desk.news.forEach((n) => { s.seen.delete(n.id); n.taken = false; if (n.heard && !n.known) { n.heard = false; this.heard-- } })
        s.desk = null
      }
      if (who.left < TIMES.shut) return
      who.met = false
      if (name === 'helper') { this.shut++; this.noOk++ }
      return Object.assign(who, { at: 'back', t: 0, got: 'closed' })
    }
    if (!s.desk && !who.met) { who.met = true; s.desk = { who: name, news: who.news, left: this.ask ? this.think[s.asked++ % this.think.length] : TIMES.look, looked: false } }
    if (who.left < this.wait || (s.desk?.who === name && !s.desk.looked && !this.ask)) return
    who.met = false
    if (name === 'helper') this.noOk++
    if (s.desk?.who === name) s.desk.who = null // the shop works on, but nobody waits for the OK
    Object.assign(who, { at: 'back', t: 0, got: 'none' })
  }

  answer(s, name, got) {
    if (!name) return
    const who = s[name]
    who.met = false
    if (name === 'helper' && got === 'ok' && this.deaf && s.oks++ % this.deaf === 0) { got = 'deaf'; this.noOk++ }
    Object.assign(who, { at: 'back', t: 0, got })
  }

  // The desk at the door of the shop.
  moveDesk(s, dt) {
    const d = s.desk
    if (!d) return
    d.left -= dt
    if (d.left > 0) return
    if (this.ask) {
      s.desk = null
      const got = d.news[0].id % 3 === 0 ? 'no' : 'yes'
      this.tell(s, d.who ? got : 'tooLate')
      return this.answer(s, d.who, got)
    }
    if (d.looked) { // it worked first, and only now it wants to say OK
      d.news.forEach((n) => this.write(s, n))
      s.desk = null
      this.tell(s, d.who ? 'ok' : 'tooLate')
      return this.answer(s, d.who, 'ok')
    }
    d.looked = true
    if (s.marks && d.news[0].fake) {
      this.caught++
      s.desk = null
      this.tell(s, 'caught')
      return this.answer(s, d.who, 'caught')
    }
    const fresh = s.numbers ? d.news.filter((n) => !s.seen.has(n.id)) : d.news
    fresh.forEach((n) => { s.seen.add(n.id); n.taken = true; this.hear(n) })
    if (!fresh.length) {
      this.known++
      s.desk = null
      this.tell(s, 'known')
      return this.answer(s, d.who, 'ok')
    }
    if (!s.okFirst) { d.left = s.work; d.news = fresh; return }
    if (!s.nail.length) s.hang = TIMES.hang
    s.nail.push(fresh)
    s.desk = null
    this.tell(s, 'ok')
    this.answer(s, d.who, 'ok')
  }

  // The work after the OK: one note after the other from the nail.
  moveWork(s, dt) {
    s.hang -= dt
    if (!s.job) {
      if (!s.nail.length || s.hang > 0) return
      s.job = { news: s.nail.shift(), left: s.work }
      if (this.thin) { Object.assign(s.walker, { at: 'go', t: 0, got: null }); this.asks++ }
    }
    const w = s.walker
    if (w.at === 'desk') {
      w.left -= dt
      if (w.left <= 0) Object.assign(w, { at: 'back', t: 0, got: 'news', news: s.job.news })
      return
    }
    if (w.at !== 'shop') {
      w.t += dt / TIMES.walk
      if (w.t >= 1) Object.assign(w, w.at === 'go' ? { at: 'desk', t: 1, left: TIMES.desk } : { at: 'shop' })
      return
    }
    s.job.left -= dt
    if (s.job.left > 0) return
    s.job.news.forEach((n) => this.write(s, n))
    s.job = null
  }

  write(s, n) {
    s.board += this.thin ? n.boxes : n.sent
    if (n.fake) return void this.fooled++
    if (n.known) return void this.twice++
    n.known = true
    s.truth += n.boxes
    this.done++
  }

  // The shop has the news now. The work with it may come later.
  hear(n) {
    if (n.fake || n.heard) return
    n.heard = true
    this.heard++
    this.late.push(this.time - n.at)
    this.late = this.late.slice(-9)
  }

  moveCheat(s, dt) {
    const c = s.cheat
    if (c.at === 'away') {
      c.left -= dt
      if (c.left > 0) return
      return Object.assign(c, { at: 'go', t: 0, got: null, news: [{ id: 700 + nextId++ % 200, fake: true, boxes: 0, sent: 1 }] })
    }
    if (c.at === 'door') return this.stand(s, c, dt, 'cheat')
    c.t += dt / TIMES.road
    if (c.t < 1) return
    if (c.at === 'go') return Object.assign(c, { at: 'door', t: 1, left: 0 })
    Object.assign(c, { at: 'away', left: this.cheat })
  }
}
