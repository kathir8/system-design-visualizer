import { useRef } from 'react'
import { placesOf } from './walk.js'
import { FULL } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const PALE = '#fff0bf' // a place that was looked at just now
const PAPER = '#fff6dc'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const COVERS = ['#f3b6c6', '#b9c9f7', '#b7e0cf', '#d9c4f0', '#f6cfa6']

const words = {
  shop: {
    keeper: 'Nila', shelf: 'The shelf', racks: 'The racks', closed: 'closed', page: 'closed',
    lists: { titles: 'Titles notebook', prices: 'Prices notebook', pairs: 'Notebook: writer, then price', writers: 'Writers notebook', kinds: 'Kinds notebook', words: 'List of words', drawers: 'Drawers with cards' },
    front: 'front page',
    TITLE: (a) => `Do you have ${a.title}?`, WRITER: (a) => `All books by ${a.writer}?`, KIND: (a) => `All ${a.kind.toLowerCase()} books, please`, WORD: (a) => `Which books have “${a.word}”?`,
    PRICES: (a) => (a.from ? `Books from ₹${a.from} to ₹${a.to}?` : `All books up to ₹${a.to}?`), ENDS: (a) => `The title ends with “${a.end}”`, FROM: (a) => `All titles from ${a.from} to ${a.to}?`,
    PAIR: (a) => `By ${a.writer}, up to ₹${a.to}?`, COST: (a) => `How much is ${a.title}?`, NEW: (a) => `A new book: ${a.title}${a.by ? `, by ${a.by}` : ''}`, REPRICE: (a) => `${a.title} now costs ₹${a.price}`,
    SWAP: (a) => `${a.title} goes, ${a.to} by ${a.writer} comes`, MAKE: (a) => `Nila writes a notebook: ${a.id}`,
    at: (n) => `Here it is, from place ${n}`, here: 'Here it is', many: (n) => `Here are ${n} books`, wait: 'Waiting for the first person', drawer: (n) => `The rule says: drawer ${n}`, move: (t) => `Moving ${t} to the empty rack`,
  },
  computer: {
    keeper: 'Database', shelf: 'Table: books', racks: 'Table: books, on pages', closed: 'not used', page: 'not read',
    lists: { titles: 'Index on title', prices: 'Index on price', pairs: 'Index on writer, price', writers: 'Index on writer', kinds: 'Index on kind', words: 'Index on words', drawers: 'Hash index on title' },
    front: 'first page',
    TITLE: (a) => `Find title ${a.title}`, WRITER: (a) => `All rows with writer ${a.writer}`, KIND: (a) => `All rows with kind ${a.kind}`, WORD: (a) => `All rows with the word “${a.word}”`,
    PRICES: (a) => (a.from ? `Price from ₹${a.from} to ₹${a.to}` : `Price up to ₹${a.to}`), ENDS: (a) => `Title ends with “${a.end}”`, FROM: (a) => `Title from ${a.from} to ${a.to}`,
    PAIR: (a) => `Writer ${a.writer}, price up to ₹${a.to}`, COST: (a) => `Price of ${a.title}`, NEW: (a) => `New row: ${a.title}${a.by ? `, by ${a.by}` : ''}`, REPRICE: (a) => `New price of ${a.title}: ₹${a.price}`,
    SWAP: (a) => `Change ${a.title} to ${a.to}, by ${a.writer}`, MAKE: (a) => `Create an index on ${a.id.slice(0, -1)}`,
    at: (n) => `Found in row ${n}`, here: 'Found', many: (n) => `Found ${n} rows`, wait: 'Waiting for the first request', drawer: (n) => `The hash function says: bucket ${n}`, move: (t) => `Moving ${t} to the empty page`,
  },
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Text = ({ x, y, size = 13, start, end, tone = '', line, children }) => <text x={x} y={y} className={`s-small ${tone} ${line ? 's-line' : ''}`} style={{ fontSize: size, textAnchor: start ? 'start' : end ? 'end' : undefined }}>{children}</text>
const tone = (mark, base) => (mark === 'now' ? YELLOW : mark === 'seen' ? PALE : base)

// The place of everything, wide for laptops and tall for phones.
// On phones the top right corner stays empty, down to the first list, because Pause and Restart are there.
// away: some give up, and on phones they need one more row to walk home. In the story the rest moves up for it.
function layout(tall, away, up) {
  return tall ? {
    box: [380, (away ? 486 : 456) - up], tall, banner: { x: 4, y: 4, w: 268, h: 50 }, store: { x: 4, y: 58, w: 372, end: 366 - up },
    desk: { x: 38, y: 400 - up }, s: 0.95,
  } : {
    box: [860, 480], tall, banner: { x: 352, y: 8, w: 500, h: 50 }, store: { x: 352, y: 66, w: 500, end: 468 },
    desk: { x: 298, y: 273 }, s: 1.35,
  }
}

// ---- Where every place is drawn, so that the magnifier knows where to go.
const COLS = { words: [5, 3], writers: [5, 3], kinds: [1, 1], drawers: [4, 4] }
// The question never uses this notebook, so it lies there closed.
const isShut = (sim, id) => {
  if (sim.making === id) return false // it is open while Nila writes in it
  if (sim.trying) return (sim.question === 'TITLE' && id === 'writers') || (sim.question === 'WRITER' && id === 'titles')
  return Boolean(sim.cfg.shut?.includes(id)) || (id === 'kinds' && (sim.desk ?? sim.last)?.plan[0].walk)
}

function build(sim, L, skin) {
  const { store, tall } = L
  const { x, w } = store
  const boxes = {}
  if (sim.racks) {
    const top = tall ? 104 : 90
    const board = tall ? 54 : 84
    const h = (store.end - top) / (sim.cfg.racks > 4 ? 5 : 4)
    const cell = (w - board) / FULL
    const racks = sim.racks.map((r, i) => {
      const y = top + i * h
      boxes[`f:racks:${i}`] = { x, y: y + 4, w: board - 6, h: h - 12 }
      r.books.forEach((b, k) => { boxes[`r:${b.title}`] = { x: x + board + k * cell + 2, y: y + 4, w: cell - 4, h: h - 14 } })
      const job = sim.desk?.ask
      const before = job?.title ? r.books.filter((b) => b.title < job.title).length : 0
      boxes[`new:${i}`] = { x: x + board + Math.min(before, FULL - 1) * cell + 2, y: y + 4, w: cell - 4, h: h - 14 }
      return { ...r, y, i }
    })
    return { boxes, racks, h, board, top }
  }

  const ids = [...sim.notebooks, ...(sim.making && !sim.has(sim.making) && sim.desk?.ask.do === 'MAKE' ? [sim.making] : [])].sort((a, b) => (a === 'titles' ? -1 : b === 'titles' ? 1 : 0))
  const paged = (id) => ['titles', 'prices', 'pairs'].includes(id)
  const label = tall ? 13 : 18
  let y = store.y
  const lists = ids.map((id, n) => {
    const list = { id, shut: isShut(sim, id), making: id === sim.making && !sim.has(id) }
    if (n === 0 && (!paged(id) || list.shut)) y = Math.max(y, tall ? 96 : y) // it goes up to the right edge, so it starts below Restart
    list.label = { x: x + 2, y: y + label - 4 }
    y += label
    if (list.shut) {
      list.cover = { x, y, w, h: tall ? 22 : 30 }
      y += list.cover.h + (tall ? 5 : 8)
      return list
    }
    if (paged(id)) {
      list.pages = sim.pages(id)
      const all = list.pages.length
      const gap = tall ? 5 : 8
      const strip = { x, y, w: tall ? 274 : w, h: tall ? 21 : 26 }
      list.strip = strip
      list.pages.forEach((_, i) => { boxes[`f:${id}:${i}`] = { x: strip.x + (strip.w / all) * i, y: strip.y, w: strip.w / all, h: strip.h } })
      y += strip.h + (tall ? (sim.trying ? 10 : 14) : 14)
      const most = Math.max(sim.cfg.asks?.some((a) => a.do === 'NEW') ? 6 : 0, ...list.pages.map((p) => p.lines.length))
      list.font = tall ? 12 : 14
      list.head = tall ? 0 : 0
      list.line = Math.min(tall ? 14.5 : 20, tall && ids.length > 1 ? 13 : 20)
      const pw = (w - gap * (all - 1)) / all
      const high = list.line * most + 6
      list.pages.forEach((p, i) => {
        const at = { x: x + i * (pw + gap), y, w: pw, h: high }
        p.box = at
        p.lines.forEach((l, k) => { boxes[`l:${id}:${l.id}`] = { x: at.x + 1, y: at.y + 3 + k * list.line, w: pw - 2, h: list.line } })
        const job = sim.desk?.ask
        const before = job?.title ? p.lines.filter((l) => l.title < job.title).length : 0
        boxes[`new:${id}:${i}`] = { x: at.x + 1, y: at.y + 3 + before * list.line, w: pw - 2, h: list.line }
      })
      y += high + (tall ? 5 : 8)
      return list
    }
    list.boxes = sim.boxes(id)
    const cols = COLS[id][tall ? 1 : 0]
    const rows = Math.ceil(list.boxes.length / cols)
    const h = id === 'drawers' ? (tall ? 52 : 74) : tall ? 19 : id === 'kinds' ? 24 : 40
    list.two = !tall && id !== 'kinds'
    list.boxes.forEach((b, i) => {
      b.box = { x: x + (i % cols) * (w / cols), y: y + Math.floor(i / cols) * h, w: w / cols, h }
      boxes[`${id === 'drawers' ? 'd' : `x:${id}`}:${b.name}`] = b.box
    })
    y += rows * h + (tall ? 5 : 8)
    return list
  })
  if (!lists.length) y = tall ? 96 : y

  // The rest of the space is for the shelf, or for the table.
  const books = sim.books.length
  const places = sim.cfg.asks?.some((a) => a.do === 'NEW') ? 24 : books
  const shelf = { label: { x: x + 2, y: y + label - 4 }, both: sim.cfg.show === 'both' }
  y += label
  const open = lists.filter((l) => !l.shut).length
  shelf.second = sim.cfg.show && !(open > 1 && (tall || skin === 'shop'))
  if (skin === 'shop') {
    const rows = books === 5 ? 1 : 4
    const cols = places / rows
    const h = Math.min((store.end - y) / rows, tall ? (rows === 1 ? 86 : 56) : rows === 1 ? 120 : 84)
    shelf.rows = Array.from({ length: rows }, (_, r) => ({ x, y: y + (r + 1) * h, w }))
    for (let i = 0; i < places; i++) boxes[`b:${i + 1}`] = { x: x + (i % cols) * (w / cols) + (tall ? 2 : 4), y: y + Math.floor(i / cols) * h + (tall ? 2 : 5), w: w / cols - (tall ? 4 : 8), h: h - (tall ? 5 : 11) }
  } else {
    const blocks = books === 5 ? 1 : shelf.both ? (tall ? 2 : 3) : tall && (shelf.second || sim.has('words')) ? 3 : 4
    const rows = Math.ceil(places / blocks)
    const head = tall ? 16 : 22
    const h = Math.min((store.end - y - head) / rows, tall ? 24 : 34)
    const bw = Math.min(w / blocks, tall ? 372 : 320)
    shelf.blocks = Array.from({ length: blocks }, (_, b) => ({ x: x + b * bw, y, w: bw - (blocks > 1 ? 4 : 0), h: head + rows * h, head }))
    for (let i = 0; i < places; i++) boxes[`b:${i + 1}`] = { x: x + Math.floor(i / rows) * bw, y: y + head + (i % rows) * h, w: bw - (blocks > 1 ? 4 : 0), h }
  }
  return { boxes, lists, shelf }
}

// ---- small drawings

const Face = ({ sad, r = 9 }) => (
  <g>
    <circle r={r} fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={sad ? 'M-3-2v1M3-2v1M-3 5q3-4 6 0' : 'M-3-2v1M3-2v1M-3 3q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)
const Book = ({ color = '#b9c9f7' }) => <g><rect x="-7" y="-9" width="14" height="18" rx="1.5" fill={color} stroke={INK} strokeWidth="1.5" /><path d="M-4-9v18" stroke={INK} strokeWidth="1.2" /></g>
// A place has a few copies of one book: they stand behind the first one.
// A book that somebody just brought is alone, and so is every book while people exchange.
const Copies = ({ b }) => <path d={`M${b.x + 3} ${b.y - 2.500}h${b.w - 0.500}v${b.h - 1}`} fill="none" stroke={INK} strokeWidth="1.6" />
const Eye = () => <g><circle r="9" fill="#fff" fillOpacity=".55" stroke={INK} strokeWidth="3" /><path d="M7 7l8 8" stroke={INK} strokeWidth="5" strokeLinecap="round" /></g>
const Pen = () => <g transform="rotate(35)"><path d="M-3-20h6v20l-3 7-3-7z" fill={YELLOW} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" /><path d="M-3-15h6" stroke={INK} strokeWidth="1.4" /></g>
const Tick = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r="7" fill={GREEN} stroke="#fff" strokeWidth="1.4" /><path d="M-3.4 0l2.6 2.8 4.4-5.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>

// Nila with a bun and round glasses, or a server.
function Keeper({ L, name, skin, busy, time }) {
  return (
    <g transform={`translate(${L.desk.x} ${L.desk.y})`}>
      <g transform={`scale(${L.tall ? 0.85 : 1.25})`}>
        {skin === 'shop' ? <>
          <circle cy="-21" r="7" fill={INK} />
          <path d="M-19 26a19 24 0 0 1 38 0z" fill="#0f8a67" stroke={INK} strokeWidth="1.8" />
          <circle cy="-6" r="14" fill={INK} />
          <circle cy="-3" r="12" fill="#8d5a3b" />
          <g fill="none" stroke="#fff" strokeWidth="1.6"><circle cx="-5" cy="-3" r="4" /><circle cx="5" cy="-3" r="4" /><path d="M-1-3h2M-3 4.500q3 2.500 6 0" strokeLinecap="round" /></g>
          <rect x="-26" y="20" width="52" height="11" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.6" />
        </> : [-22, -4, 14].map((y, k) => <g key={y}><rect x="-22" y={y} width="44" height="16" rx="3" fill="#dbe3ff" stroke={INK} strokeWidth="1.8" /><circle cx="-14" cy={y + 8} r="3.4" fill={busy && Math.floor(time * 6) % 3 === k ? YELLOW : GREEN} /><path d={`M-6 ${y + 8}h${20 - k * 4}`} stroke={INK} strokeWidth="2" /></g>)}
      </g>
      <Text x={0} y={L.tall ? 43 : 58} size={L.tall ? 13 : 15} line>{name}</Text>
    </g>
  )
}

function Traveller({ j, x, y, L, skin }) {
  const back = j.phase === 'back'
  const gone = j.phase === 'left'
  const color = CLOTHES[j.look % 5]
  const { do: what } = j.ask
  const brings = what === 'NEW' || what === 'SWAP'
  const holds = back ? !['NEW', 'COST', 'REPRICE'].includes(what) : brings
  return (
    <g transform={`translate(${x} ${y})`} opacity={gone ? 1 - Math.max(0, j.t - 0.5) * 2 : 1}>
      <g transform={`scale(${L.s})`}>
        {skin === 'shop' ? <>
          <path d="M-10 14a10 12 0 0 1 20 0z" fill={gone ? RED : color} /><g transform="translate(0 -4) scale(.85)"><Face sad={gone} /></g>
          {holds && <g transform="translate(11 6) scale(.75)"><Book color={back === brings ? '#f6cfa6' : '#b9c9f7'} /></g>}
        </> : <>
          <rect x="-13" y="-9" width="26" height="19" rx="3" fill={gone ? RED : back ? GREEN : color} stroke="#fff" strokeWidth="1.2" />
          {gone ? <path d="M-5-4l10 10M5-4l-10 10" stroke="#fff" strokeWidth="2.4" /> : back ? <path d="M-6 0l4 4 8-8" stroke="#fff" strokeWidth="2.4" fill="none" /> : <path d="M-12-8l12 10 12-10" stroke="#fff" strokeWidth="1.8" fill="none" />}
        </>}
      </g>
    </g>
  )
}

function Banner({ sim, L, skin }) {
  const { x, y, w, h } = L.banner
  const { tall } = L
  const say = words[skin]
  const job = sim.desk ?? sim.last
  const place = sim.desk?.plan[Math.min(sim.desk.at, sim.desk.plan.length - 1)]
  const r = !sim.desk && sim.last?.reply
  let below = ''
  if (r) below = r.price ? `₹${r.price}` : r.written ? `Written in ${r.written} ${r.written === 1 ? 'place' : 'places'}` : r.titles.length === 1 ? (r.places ? say.at(r.places[0]) : say.here) : r.titles.length > (tall ? 5 : 7) ? say.many(r.titles.length) : r.titles.join(', ')
  else if (place?.drawer) below = say.drawer(place.drawer)
  else if (place?.moving) below = say.move(place.moving)
  else if (place?.making) below = 'Writing …'
  else if (place) below = place.pen ? `Writing … ${sim.desk.plan.slice(0, sim.looks).filter((p) => p.pen).length}` : `Looking … ${sim.looks}`
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={INK} />
      <text x={x + 12} y={y + (tall ? 20 : 21)} style={{ textAnchor: 'start', fontSize: tall ? 13.5 : 17, fontWeight: 600, fill: '#fff' }}>{job ? say[job.ask.do](job.ask) : say.wait}</text>
      <text x={x + 12} y={y + (tall ? 40 : 42)} style={{ textAnchor: 'start', fontSize: tall ? 13.5 : 16, fontWeight: 600, fill: r ? '#7fe3c0' : '#c9d2f5' }}>{below}</text>
    </g>
  )
}

// ---- the notebooks

function Pages({ list, parts, sim, skin, mark, L }) {
  const { tall } = L
  const shopView = skin === 'shop'
  const { strip, id, font } = list
  const cover = sim.cfg.cover
  const total = list.pages.reduce((n, p) => n + p.lines.length, 0)
  const part = list.making ? 1 - Math.max(0, sim.left) / sim.desk.plan[0].secs : 1
  let count = 0
  const cheap = id === 'pairs' && sim.cfg.asks[0].do === 'PRICES' && (sim.desk ?? sim.last)?.ask
  return (
    <g>
      {list.pages.map((p, i) => {
        const tab = parts.boxes[`f:${id}:${i}`]
        const m = mark(`f:${id}:${i}`)
        const used = p.lines.some((l) => mark(`l:${id}:${l.id}`)) || mark(`new:${id}:${i}`)
        const closed = sim.cfg.closed && !used
        const b = p.box
        return (
          <g key={p.name}>
            {/* The front page points to the pages. On phones the last line stays left of Restart. */}
            <path d={`M${tab.x + tab.w / 2} ${tab.y + tab.h}L${tall ? Math.min(b.x + b.w / 2, 287) : b.x + b.w / 2} ${b.y}`} stroke={m ? RED : '#8a93b8'} strokeWidth={m ? 4 : 1.6} />
            <rect x={tab.x} y={tab.y} width={tab.w} height={tab.h} fill={tone(m, shopView ? '#f7dfae' : '#dbe3ff')} stroke={INK} strokeWidth="1.8" />
            <Text x={tab.x + tab.w / 2} y={tab.y + tab.h / 2 + 4.500} size={tall ? 12 : 15}>{p.name}</Text>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={shopView ? 2 : 0} fill={closed ? (shopView ? '#8a4bd0' : '#c9d1e8') : shopView ? PAPER : '#fff'} stroke={INK} strokeWidth="1.8" />
            {closed ? <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 5} style={{ fontSize: tall ? 13 : 16, fontWeight: 600, fill: shopView ? '#fff' : INK }}>{words[skin].page}</text>
              : p.lines.map((l) => {
                if (++count > part * total) return null
                const c = parts.boxes[`l:${id}:${l.id}`]
                const lm = mark(`l:${id}:${l.id}`)
                const y = c.y + c.h / 2 + font * 0.36
                return (
                  <g key={l.id}>
                    {lm && <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={tone(lm)} />}
                    {cheap && l.price <= cheap.to && <rect x={c.x + 1} y={c.y + 1} width={c.w - 2} height={c.h - 2} fill="none" stroke={RED} strokeWidth="1.8" />}
                    <Text x={c.x + (tall ? 4 : 8)} y={y} size={font} start>{l.text}</Text>
                    {cover && <Text x={c.x + c.w - (tall ? 20 : 32)} y={y} size={font} end tone="s-good">₹{l.price}</Text>}
                    <Text x={c.x + c.w - (tall ? 3 : 8)} y={y} size={font} end tone="s-soft">{cover ? '' : '→ '}{l.place}</Text>
                  </g>
                )
              })}
          </g>
        )
      })}
      <rect x={strip.x} y={strip.y} width={strip.w} height={strip.h} rx="2" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
  )
}

function Boxes({ list, sim, skin, mark, L }) {
  const { tall } = L
  const { id } = list
  const part = list.making ? 1 - Math.max(0, sim.left) / sim.desk.plan[0].secs : 1
  const total = list.boxes.reduce((n, b) => n + (b.places?.length ?? 0), 0)
  let count = 0
  if (id === 'drawers') return list.boxes.map((d) => {
    const b = d.box
    const m = mark(`d:${d.name}`)
    return (
      <g key={d.name}>
        <rect x={b.x + 2} y={b.y + 2} width={b.w - 4} height={b.h - 5} rx="3" fill={tone(m, skin === 'shop' ? '#d9a05b' : '#dbe3ff')} stroke={INK} strokeWidth="2" />
        {m ? <>
          <Text x={b.x + 12} y={b.y + (tall ? 17 : 22)} size={tall ? 13 : 16}>{d.name}</Text>
          {d.books.map((k, i) => <Text key={k.title} x={b.x + (tall ? 21 : 28)} y={b.y + (tall ? 16 : 22) + i * (tall ? 14 : 19)} size={tall ? 12 : 14} start>{k.title} → {k.place}</Text>)}
        </> : <>
          <Text x={b.x + b.w / 2} y={b.y + b.h / 2 - (skin === 'shop' ? 2 : -5)} size={tall ? 15 : 20}>{d.name}</Text>
          {skin === 'shop' && <circle cx={b.x + b.w / 2} cy={b.y + b.h - (tall ? 14 : 20)} r={tall ? 4 : 5} fill={YELLOW} stroke={INK} strokeWidth="1.4" />}
        </>}
      </g>
    )
  })
  return list.boxes.map((c) => {
    const b = c.box
    const m = mark(`x:${id}:${c.name}`)
    const shown = c.places.filter(() => ++count <= part * total)
    const size = tall ? 12 : 14
    const y = b.y + (list.two ? 16 : b.h / 2 + size * 0.36)
    return (
      <g key={c.name}>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={tone(m, skin === 'shop' ? PAPER : '#fff')} stroke={INK} strokeWidth="1.6" />
        <Text x={b.x + (tall ? 4 : 8)} y={y} size={size} start>{c.name}</Text>
        <Text x={list.two ? b.x + 8 : b.x + (tall ? 47 : 60)} y={list.two ? y + 17 : y} size={size} start tone="s-soft">{shown.join(' ')}</Text>
      </g>
    )
  })
}

function Shelf({ parts, sim, skin, mark, right, L }) {
  const { shelf, boxes } = parts
  const { tall } = L
  const shopView = skin === 'shop'
  const { show } = sim.cfg
  const ask = (sim.desk ?? sim.last)?.ask
  const second = (b) => {
    if (ask?.do === 'WORD') return mark(`b:${b.place}`) && b.words.includes(ask.word) ? ask.word : null
    if (!shelf.second) return null
    return show === 'price' ? `₹${b.price}` : show === 'kind' ? b.kind : b.writer
  }
  const big = sim.books.length === 5
  return (
    <g>
      <Text {...shelf.label} size={tall ? 12.5 : 15} start line>{words[skin].shelf}</Text>
      {shelf.rows?.map((r, i) => <rect key={i} x={r.x - 2} y={r.y - (tall ? 4 : 7)} width={r.w + 4} height={tall ? 4 : 6} fill="#a86a2c" />)}
      {shelf.blocks?.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#fff" />
          <rect x={b.x} y={b.y} width={b.w} height={b.head} fill={INK} />
          <text x={b.x + (tall ? 26 : 30)} y={b.y + b.head / 2 + 4.500} style={{ fontSize: tall ? 12 : 14, fontWeight: 600, fill: '#fff', textAnchor: 'start' }}>title</text>
          {shelf.second && <text x={b.x + b.w - (shelf.both ? (tall ? 52 : 44) : 5)} y={b.y + b.head / 2 + 4.500} style={{ fontSize: tall ? 12 : 14, fontWeight: 600, fill: '#fff', textAnchor: 'end' }}>{show === 'both' ? 'writer' : show}</text>}
          {shelf.both && <text x={b.x + b.w - 5} y={b.y + b.head / 2 + 4.500} style={{ fontSize: tall ? 12 : 14, fontWeight: 600, fill: '#fff', textAnchor: 'end' }}>price</text>}
        </g>
      ))}
      {sim.books.map((k) => {
        const b = boxes[`b:${k.place}`]
        const m = mark(`b:${k.place}`)
        const ok = right.has(k.place)
        const more = second(k)
        if (shopView) {
          const spine = tall ? 17 : 24
          const size = big ? (tall ? 14 : 18) : tall ? 12.5 : 15
          const mid = b.x + spine + (b.w - spine) / 2
          const rows = [k.title, ...(more ? [more] : []), ...(shelf.both ? [`₹${k.price}`] : [])]
          const step = Math.min(size * 1.15, (b.h - 3) / rows.length)
          const y = b.y + b.h / 2 - (step * (rows.length - 1)) / 2 + size * 0.34
          return (
            <g key={k.place}>
              {!k.alone && !(sim.trying && sim.question === 'SWAP') && <Copies b={b} />}
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={tone(m, COVERS[(k.place * 3) % 5])} stroke={ok ? GREEN : INK} strokeWidth={ok ? 3.4 : 1.6} />
              <path d={`M${b.x + spine} ${b.y}v${b.h}`} stroke={INK} strokeWidth="1.2" />
              <Text x={b.x + spine / 2} y={b.y + b.h / 2 + 4.500} size={tall ? 12 : 14} tone="s-soft">{k.place}</Text>
              {rows.map((t, i) => <Text key={i} x={mid} y={y + i * step} size={i ? size - (tall ? 1 : 2) : size}>{t}</Text>)}
              {ok && <Tick x={b.x + b.w - (tall ? 5 : 7)} y={b.y + (tall ? 5 : 7)} s={tall ? 0.8 : 1} />}
            </g>
          )
        }
        const size = big ? (tall ? 14 : 17) : tall ? 12 : Math.min(14, b.h * 0.8)
        const y = b.y + b.h / 2 + size * 0.36
        return (
          <g key={k.place}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={tone(m, ok ? '#d9f3e9' : '#fff')} stroke="#cfd5e8" strokeWidth="1" />
            {ok && <rect x={b.x + 1.500} y={b.y + 1.500} width={b.w - 3} height={b.h - 3} fill="none" stroke={GREEN} strokeWidth="2.6" />}
            <Text x={b.x + (tall ? 20 : 24)} y={y} size={size} end tone="s-soft">{k.place}</Text>
            <Text x={b.x + (tall ? 26 : 30)} y={y} size={size} start>{k.title}</Text>
            {more && <Text x={b.x + b.w - (shelf.both ? (tall ? 52 : 44) : 5)} y={y} size={size - (tall ? 0.5 : 1)} end>{more}</Text>}
            {shelf.both && <Text x={b.x + b.w - 5} y={y} size={size - (tall ? 0.5 : 1)} end>₹{k.price}</Text>}
          </g>
        )
      })}
      {shelf.blocks?.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={INK} strokeWidth="2" />)}
    </g>
  )
}

function Racks({ parts, skin, mark, right, L }) {
  const { boxes, racks, h, board } = parts
  const { store, tall } = L
  const shopView = skin === 'shop'
  return (
    <g>
      <Text x={store.x + 2} y={parts.top - (tall ? 5 : 7)} size={tall ? 12.5 : 15} start line>{words[skin].racks}</Text>
      {racks.map((r) => {
        const f = boxes[`f:racks:${r.i}`]
        return (
          <g key={r.i}>
            {shopView ? <rect x={store.x} y={r.y + h - 10} width={store.w} height={tall ? 5 : 7} fill="#a86a2c" /> : <rect x={store.x + board - 3} y={r.y + 1} width={store.w - board + 3} height={h - 7} fill="#e9edfb" stroke={INK} strokeWidth="1.6" />}
            <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="4" fill={r.from ? tone(mark(`f:racks:${r.i}`), shopView ? '#f7dfae' : '#dbe3ff') : '#fff'} stroke={INK} strokeWidth="2" strokeDasharray={r.from ? undefined : '5 4'} />
            <Text x={f.x + f.w / 2} y={f.y + f.h / 2 + 5} size={tall ? 14 : 19}>{r.from ? `${r.from}–${r.to}` : 'empty'}</Text>
            {r.books.map((k) => {
              const b = boxes[`r:${k.title}`]
              const ok = right.has(k.title)
              return <g key={k.title}>
                {shopView && !k.alone && <Copies b={b} />}
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={shopView ? 2 : 0} fill={tone(mark(`r:${k.title}`), shopView ? COVERS[k.title.charCodeAt(0) % 5] : '#fff')} stroke={ok ? GREEN : INK} strokeWidth={ok ? 3.4 : 1.6} />
                {shopView && <path d={`M${b.x + 7} ${b.y}v${b.h}`} stroke={INK} strokeWidth="1.2" />}
                <Text x={b.x + b.w / 2 + (shopView ? 3 : 0)} y={b.y + b.h / 2 + 5} size={tall ? 12.5 : 16}>{k.title}</Text>
                {ok && <Tick x={b.x + b.w - 7} y={b.y + 7} s={tall ? 0.8 : 1.1} />}
              </g>
            })}
          </g>
        )
      })}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const eye = useRef(null)
  const away = sim.patience < Infinity
  const up = tall && away && !sim.trying ? 30 : 0
  const L = layout(tall, away, up)
  const parts = build(sim, L, skin)

  // What is looked at now, and what was looked at for the same answer.
  const marks = new Map()
  const job = sim.desk ?? sim.last
  job?.plan.forEach((p, i) => { if (!sim.desk || i < job.at) marks.set(p.place, 'seen'); else if (i === job.at) marks.set(p.place, 'now') })
  const mark = (id) => marks.get(id)
  // A book that fits is green as soon as it was looked at.
  const all = sim.racks ? sim.racks.flatMap((r) => r.books) : sim.books
  const right = new Set(job ? all.filter((b) => mark(sim.racks ? `r:${b.title}` : `b:${b.place}`) === 'seen' && sim.fits(b, job.ask)).map((b) => (sim.racks ? b.title : b.place)) : [])

  const ease = (from, to) => (from && playing ? mix(from, to, 0.3) : to)
  const places = placesOf(sim, tall, seen.current, playing, up)
  seen.current = places

  // The magnifier or the pen, at the place that is looked at now.
  const place = sim.desk?.plan[sim.desk.at]
  let box = place && parts.boxes[place.place]
  if (place?.making) {
    const list = parts.lists.find((l) => l.making)
    const all = list.pages ? list.pages.flatMap((p) => p.lines.map((l) => parts.boxes[`l:${list.id}:${l.id}`])) : list.boxes.map((b) => b.box)
    box = all[Math.min(all.length - 1, Math.floor((1 - Math.max(0, sim.left) / place.secs) * all.length))]
  }
  const target = box && { x: Math.min(box.x + box.w - (tall ? 8 : 12), L.box[0] - 16), y: box.y + box.h - (tall ? 6 : 10) }
  const hand = target ? ease(eye.current, target) : null
  eye.current = hand

  return (
    <svg viewBox={`0 0 ${L.box.join(' ')}`} role="img" aria-label={step.title}>
      <Banner {...{ sim, L, skin }} />
      {parts.lists?.map((list) => (
        <g key={list.id}>
          <Text {...list.label} size={tall ? 12.5 : 15} start line>{words[skin].lists[list.id]}{list.pages ? `: ${words[skin].front}` : ''}</Text>
          {list.shut ? <g>
            <rect {...{ x: list.cover.x, y: list.cover.y, width: list.cover.w, height: list.cover.h }} rx="3" fill={skin === 'shop' ? '#8a4bd0' : '#c9d1e8'} stroke={INK} strokeWidth="2" />
            <text x={list.cover.x + list.cover.w / 2} y={list.cover.y + list.cover.h / 2 + 5} style={{ fontSize: tall ? 13 : 16, fontWeight: 600, fill: skin === 'shop' ? '#fff' : INK }}>{words[skin].closed}</text>
          </g> : list.pages ? <Pages {...{ list, parts, sim, skin, mark, L }} /> : <Boxes {...{ list, sim, skin, mark, L }} />}
        </g>
      ))}
      {parts.racks ? <Racks {...{ parts, skin, mark, right, L }} /> : <Shelf {...{ parts, sim, skin, mark, right, L }} />}
      <Keeper {...{ L, skin }} name={words[skin].keeper} busy={Boolean(sim.desk)} time={sim.time} />
      <g pointerEvents="none">
        {sim.jobs.filter((j) => places.has(j.id)).sort((a, b) => (a.phase === 'left') - (b.phase === 'left')).map((j) => <Traveller key={j.id} j={j} {...places.get(j.id)} {...{ L, skin }} />)}
        {hand && <g transform={`translate(${hand.x} ${hand.y}) scale(${tall ? 0.75 : 1.05})`}>{place.pen ? <Pen /> : <Eye />}</g>}
      </g>
    </svg>
  )
}
