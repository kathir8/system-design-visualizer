import { useRef } from 'react'
import { FAMILIES, HOTELS, STRIP, THREADS } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const PALE = '#fff0bf' // a place that was looked at just now
const PAPER = '#fff6dc'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const TOWNS = ['Salem', 'Erode', 'Coimbatore', 'Ooty', 'Karur', 'Trichy', 'Madurai', 'Theni', 'Karaikudi']

const words = {
  shop: {
    who: { Cook: 'Cook', Driver: 'Driver', Guide: 'Guide', Cashier: 'Cashier' },
    keeper: 'Kavi', desks: ['Kavi', 'Helper', 'Helper'],
    titles: { list: 'All trips', trips: 'Trips', buses: 'Buses', payments: 'Money' },
    cols: { no: 'No', name: 'Name', to: 'Bus to', leaves: 'Leaves', bus: 'Bus', seats: 'Seats', lunch: 'Lunch', left: 'Free', boat: 'Boat', cake: 'Cake', pass: 'Pass', pays: 'Pays' },
    part: { to: (v) => `${v} bus`, leaves: (v) => `Leaves ${v}`, lunch: (v) => (v === 1 ? '1 lunch' : `${v} lunches`), boat: () => 'Boat ride', cake: () => 'Birthday cake', pass: () => 'Temple pass', guide: (v) => `${v} guide`, wheelchair: () => 'Wheelchair' },
    late: 'too late', here: 'Here it is', all: 'The whole plan', saved: 'It is written', full: 'Only 1 left', soon: 'No box for this. Wait.',
    ask: { token: (n) => `Here is token ${n}`, thing: 'The bag with a red shirt?', NEAR: (n) => `From ${TOWNS[n]}, with one change?`, HOTELS: 'How many towns have a hotel?', new: 'A trip' }, places: 'towns',
    now: 'New time', bus: 'Bus',
  },
  computer: {
    who: { Cook: 'Kitchen app', Driver: 'Driver app', Guide: 'Guide app', Cashier: 'Billing app' },
    keeper: 'Database', desks: ['Server 1', 'Server 2', 'Server 3'],
    titles: { list: 'trips', trips: 'trips', buses: 'buses', payments: 'payments' },
    cols: { no: 'no', name: 'name', to: 'to', leaves: 'leaves', bus: 'bus', seats: 'seats', lunch: 'lunch', left: 'free', boat: 'boat', cake: 'cake', pass: 'pass', pays: 'pays' },
    part: { to: (v) => `bus: ${v}`, leaves: (v) => `leaves: ${v}`, lunch: (v) => `lunch: ${v}`, boat: () => 'boat: yes', cake: () => 'cake: yes', pass: () => 'pass: yes', guide: (v) => `guide: ${v}`, wheelchair: () => 'wheelchair: 1' },
    late: 'old copy', here: 'Found', all: 'The whole plan', saved: 'Saved', full: 'Only 1 left', soon: 'No such column. Wait.',
    ask: { token: (n) => `Get key ${n}`, thing: 'Which cart has a red shirt?', NEAR: (n) => `Friends of the friends of ${FAMILIES[n]}?`, HOTELS: 'How many people have a photo?', new: 'Save a trip' }, places: 'people',
    now: 'New time', bus: 'Bus',
  },
}
const EXTRA = { boat: 'with a boat ride', cake: 'with a birthday cake', pass: 'with a temple pass' }

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Text = ({ x, y, size = 13, start, end, tone = '', line, children }) => <text x={x} y={y} className={`s-small ${tone} ${line ? 's-line' : ''}`} style={{ fontSize: size, textAnchor: start ? 'start' : end ? 'end' : undefined }}>{children}</text>

// What is asked, and what the answer is.
function question(sim, { ask }, skin) {
  const say = words[skin].ask
  switch (ask.do) {
    case 'MINE': return sim.trying ? 'What is in my trip?' : 'When does my bus leave?'
    case 'FIX': return `The ${ask.to} bus now leaves at ${sim.leaves[ask.to]}`
    case 'LUNCHES': return 'How many lunches in total?'
    case 'SEATS': return `How many seats to ${ask.to}?`
    case 'WHO': return `Who goes to ${ask.to}?`
    case 'BOOK': return `${ask.seats} ${ask.seats === 1 ? 'seat' : 'seats'} to ${ask.to}`
    case 'PLAN': return 'What is in my trip?'
    case 'MONEY': return 'How much money in total?'
    case 'GET': return ask.token ? say.token(ask.token) : say.thing
    case 'WHERE': return `Where did Bus ${ask.bus + 1} go?`
    case 'STOPPED': return `Which buses were in ${ask.stop}?`
    case 'NEAR': return say.NEAR(ask.from)
    case 'HOTELS': return say.HOTELS
    default: return `${say.new} ${Object.keys(ask.parts).map((k) => EXTRA[k]).filter(Boolean)[0] ?? 'like the others'}`
  }
}
const nodeName = (n, skin) => (skin === 'shop' ? TOWNS : FAMILIES)[n]
function answer(r, skin, short) {
  const say = words[skin]
  if (r.time) return r.ok ? `At ${r.time}` : short ? `${r.time}, ${skin === 'shop' ? 'late' : 'old'}` : `At ${r.time}, ${say.late}`
  if (r.full) return short ? say.full : 'Only 1 seat is left'
  if (r.saved) return short ? 'Saved' : say.saved
  if (r.all) return short ? 'All here' : say.all
  if (r.money) return `₹${r.money}`
  if (r.names) return r.names.join(', ')
  if (r.seats) return `${r.seats} ${r.seats === 1 ? 'seat' : 'seats'}`
  if (r.stops) return short ? 'Got it' : r.stops.join(', ')
  if (r.buses) return short ? 'Got it' : r.buses.map((b) => `Bus ${b}`).join(' and ')
  if (r.towns) return short ? 'Got it' : r.towns.map((n) => nodeName(n, skin)).join(', ')
  if (r.thing) return short ? say.here : r.thing
  return r.do === 'HOTELS' && !short ? `${r.count} ${say.places}` : `${r.count}`
}

// The place of everything, wide for laptops and tall for phones.
// On phones the top right corner stays empty, down to the tables, because Pause and Restart are there.
function layout(tall, sim) {
  const crowd = Boolean(sim.cfg.crowd)
  const n = sim.desks.length
  if (tall) {
    const bottom = crowd ? 304 : 312
    const sheet = ['tables', 'list', 'both'].includes(sim.kind)
    const top = sheet ? 104 : 96 // lists go up to the right edge, so they start below Restart
    return {
      box: [380, 460], tall, crowd,
      banner: { x: 4, y: 4, w: 268, h: 50 }, store: { x: 4, y: top, w: sheet ? 364 : 372, h: bottom - top }, title: 78,
      desk: (i) => (crowd ? { x: 52 + i * 125, y: 332 } : { x: 38, y: 366 }),
      front: (d) => (crowd ? { x: d.x, y: n === 3 ? 388 : 416 } : { x: 88, y: 350 }),
      slot: (d, i) => (crowd ? (n === 3 ? { x: d.x + [0, -32, 32][i % 3] + (i > 2 ? 12 : 0), y: 431 + (i > 2 ? 14 : 0) } : { x: 90 + i * 32, y: 416 }) : { x: 119 + i * 31, y: 350 }),
      enter: (d, i) => (n === 3 ? { x: d.x + (i % 3) * 8, y: 482 } : { x: 404, y: 416 }), exit: (d) => (n === 3 ? { x: d.x + 62, y: 484 } : { x: d.x - 30, y: 484 }),
      tile: (i, all) => ({ x: 124 + (252 / all) * (i + 0.5), y: 400 }), s: 0.95,
      sign: { x: 150, y: 74 },
    }
  }
  const rows = [138, 273, 408]
  return {
    box: [860, 480], tall, crowd,
    banner: { x: 352, y: 8, w: 500, h: 50 }, store: { x: 352, y: 86, w: ['tables', 'list', 'both'].includes(sim.kind) ? 484 : 500, h: 378 }, title: 78,
    desk: (i) => ({ x: 304, y: n === 3 ? rows[i] : 273 }),
    front: (d) => ({ x: 246, y: d.y }),
    slot: (d, i) => ({ x: 204 - (i % 5) * 38, y: d.y + Math.floor(i / 5) * (crowd ? 62 : 46) }),
    enter: (d) => ({ x: -26, y: d.y }), exit: (d) => ({ x: -30, y: d.y - 62 }),
    tile: (i, all) => ({ x: 62, y: 480 / all * (i + 0.5) - 12 }), s: 1.35,
    sign: { x: 268, y: 60 },
  }
}

// ---- the ways to keep the trips. Each one gives its boxes, so that the eye knows where to go.

const WEIGHT = { no: 30, name: 66, to: 74, leaves: 58, bus: 40, seats: 50, lunch: 54, left: 46, boat: 46, cake: 46, pass: 46, pays: 54 }

function table({ id, title, keys, rows, lines, x, y, w, h, tall, most, open }) {
  const head = tall ? 21 : 30
  const rowH = Math.min(most ?? (tall ? 27 : 42), (h - head) / lines)
  const all = keys.reduce((n, k) => n + WEIGHT[k], 0)
  let at = x
  const cols = keys.map((key) => { const c = { key, x: at, w: (WEIGHT[key] / all) * w }; at += c.w; return c })
  const boxes = {}
  for (let i = 0; i < lines; i++) {
    const no = rows[i]?.no ?? i + 1
    const top = y + head + i * rowH
    boxes[`${id}:${no}`] = { x, y: top, w, h: rowH, cell: true }
    cols.forEach((c) => { boxes[`${id}:${no}:${c.key}`] = { x: c.x, y: top, w: c.w, h: rowH, cell: true } })
  }
  const last = cols.find((c) => c.key === open) ?? cols.at(-1)
  boxes.column = { x: last.x, y, w: last.w, h: head + rowH * lines }
  return { id, title, cols, rows, lines, x, y, w, head, rowH, tall, boxes }
}

function storeParts(sim, L, skin) {
  const { store, tall } = L
  const say = words[skin]
  const { kind } = sim
  if (kind === 'list') {
    const t = table({ id: 't', title: say.titles.list, keys: ['no', 'name', 'to', 'leaves'], rows: sim.trips, lines: 4, ...store, tall, most: tall ? 36 : 56 })
    return { tables: [t], boxes: t.boxes }
  }
  if (kind === 'tables') {
    const alone = !sim.buses.length
    const pending = sim.drawing
    const extra = [...sim.columns.filter((c) => c !== 'bus'), ...(pending ? [pending] : [])]
    const busW = alone ? 0 : tall ? 130 : 186
    const gap = alone ? 0 : tall ? 14 : 30
    const many = sim.trips.length > 7
    const trips = table({
      id: 't', title: say.titles.trips, keys: [...(many ? [] : ['no']), 'name', ...(alone ? ['bus', ...extra] : [...extra, 'bus'])],
      rows: sim.trips, lines: alone ? 7 : Math.max(4, sim.trips.length), x: store.x, y: store.y, w: store.w - busW - gap, h: store.h, tall, open: pending,
    })
    if (alone) return { tables: [trips], boxes: trips.boxes }
    const buses = table({ id: 'b', title: say.titles.buses, keys: ['bus', 'to', sim.buses[0].left === undefined ? 'leaves' : 'left'], rows: sim.buses.map((b) => ({ ...b, bus: b.no })), lines: sim.buses.length, x: store.x + store.w - busW, y: store.y, w: busW, h: store.h, tall })
    return { tables: [trips, buses], boxes: { ...buses.boxes, ...trips.boxes } }
  }
  if (kind === 'both') {
    const half = tall ? 112 : 190
    const t = table({ id: 'p', title: say.titles.payments, keys: ['no', 'name', 'pays'], rows: sim.payments, lines: 4, x: store.x, y: store.y, w: store.w, h: half, tall })
    const top = store.y + half + (tall ? 8 : 18)
    const cards = grid(sim, { ...store, y: top, h: store.y + store.h - top }, 4, 1, false, tall)
    return { tables: [t], cards, boxes: { ...t.boxes, ...cards.boxes } }
  }
  if (kind === 'envelopes') {
    const n = sim.envelopes.length
    const cards = n === 9 ? grid(sim, { ...store, y: store.y - (tall ? 0 : 16), h: store.h + (tall ? 0 : 16) }, 3, 3, tall, tall) : grid(sim, store, n === 4 ? 2 : 3, 2, false, tall)
    return { cards, boxes: cards.boxes }
  }
  if (kind === 'lockers') {
    const cols = tall ? 4 : 4
    const [w, h] = [store.w / cols, store.h / 3]
    return { boxes: Object.fromEntries(sim.lockers.map((_, i) => [`k:${i + 1}`, { x: store.x + (i % cols) * w + 3, y: store.y + Math.floor(i / cols) * h + 3, w: w - 6, h: h - 6 }])) }
  }
  if (kind === 'strips') {
    const label = tall ? 48 : 92
    const h = store.h / 4
    const w = (store.w - label) / STRIP
    const boxes = {}
    sim.strips.forEach((s, i) => s.places.forEach((p, k) => { boxes[`s:${i}:${p.id}`] = { x: store.x + label + k * w, y: store.y + i * h + h * 0.18, w, h: h * 0.64 } }))
    return { label, h, w, boxes }
  }
  const spots = tall ? [[165, 112], [58, 134], [50, 200], [72, 268], [248, 142], [326, 178], [222, 214], [160, 276], [318, 258]]
    : [[560, 116], [440, 170], [408, 288], [450, 410], [668, 172], [788, 232], [660, 312], [572, 418], [790, 392]]
  return { spots, boxes: Object.fromEntries(spots.map(([x, y], n) => [`n:${n}`, { x: x - 22, y: y - 20, w: 44, h: 40, round: true }])) }
}

// `down`: the first three envelopes are in the first column, because on phones the desks stand side by side.
function grid(sim, area, cols, rows, down, tall) {
  const gap = tall ? 6 : 12
  const shelf = sim.envelopes.length === 9 ? (tall ? 5 : 10) : 0
  const w = area.w / cols
  const h = area.h / rows
  const boxes = {}
  sim.envelopes.forEach((_, i) => {
    const [c, r] = down ? [Math.floor(i / rows), i % rows] : [i % cols, Math.floor(i / cols)]
    boxes[`e:${i}`] = { x: area.x + c * w + gap / 2 + (down ? shelf / 2 : 0), y: area.y + r * h + gap / 2 + (down ? 0 : shelf / 2), w: w - gap - (down ? shelf : 0), h: h - gap - (down ? 0 : shelf) }
  })
  return { boxes, area, down, w, h }
}

// ---- small drawings

const Face = ({ sad, r = 9 }) => (
  <g>
    <circle r={r} fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={sad ? 'M-3-2v1M3-2v1M-3 5q3-4 6 0' : 'M-3-2v1M3-2v1M-3 3q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)
const Mark = ({ ok, s = 1 }) => <path transform={`scale(${s})`} d={ok ? 'M-7 0l5 5 9-10' : 'M-6-6l12 12M6-6l-12 12'} fill="none" stroke={ok ? GREEN : RED} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
const Case = () => <g><path d="M-4-7v-4h8v4" fill="none" stroke={INK} strokeWidth="1.8" /><rect x="-8" y="-7" width="16" height="13" rx="2" fill="#d9a05b" stroke={INK} strokeWidth="1.4" /><path d="M-4-7v13M4-7v13" stroke={INK} strokeWidth="1" /></g>
const Bus = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x="-17" y="-11" width="34" height="19" rx="4" fill={RED} stroke={INK} strokeWidth="1.6" /><path d="M-13-7h7v7h-7zM-3-7h7v7h-7zM7-7h7v7h-7z" fill="#fff" />{[-9, 9].map((x) => <circle key={x} cx={x} cy="9" r="4" fill={INK} stroke="#fff" strokeWidth="1" />)}</g>
const Eye = () => <g><circle r="9" fill="#fff" fillOpacity=".55" stroke={INK} strokeWidth="3" /><path d="M7 7l8 8" stroke={INK} strokeWidth="5" strokeLinecap="round" /></g>
const Pen = () => <g transform="rotate(35)"><path d="M-3-20h6v20l-3 7-3-7z" fill={YELLOW} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" /><path d="M-3-15h6" stroke={INK} strokeWidth="1.4" /></g>

function Person({ color, sad, s = 1 }) {
  return <g transform={`scale(${s})`}><path d="M-10 14a10 12 0 0 1 20 0z" fill={color} /><g transform="translate(0 -4) scale(.85)"><Face sad={sad} /></g></g>
}

// Kavi with a travel cap, or a server.
function Keeper({ at, L, name, skin, busy, time }) {
  const s = L.tall ? 0.9 : 1.25
  const beside = L.tall && L.crowd
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${s})`}>
        {skin === 'shop' ? <>
          <path d="M-19 26a19 24 0 0 1 38 0z" fill="#8a4bd0" stroke={INK} strokeWidth="1.8" />
          <circle cy="-5" r="13" fill="#8d5a3b" />
          <path d="M-14-8a14 12 0 0 1 28 0h6v3h-34z" fill="#2340c7" stroke={INK} strokeWidth="1.4" />
          <path d={busy ? 'M-4-2v2M5-2v2M-3 4q4 3 7 0' : 'M-6-1h4M3-1h4M-3 4q4 3 7 0'} stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <rect x="-26" y="20" width="52" height="11" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.6" />
        </> : [-22, -4, 14].map((y, k) => <g key={y}><rect x="-22" y={y} width="44" height="16" rx="3" fill="#dbe3ff" stroke={INK} strokeWidth="1.8" /><circle cx="-14" cy={y + 8} r="3.4" fill={busy && Math.floor(time * 6) % 3 === k ? YELLOW : GREEN} /><path d={`M-6 ${y + 8}h${20 - k * 4}`} stroke={INK} strokeWidth="2" /></g>)}
      </g>
      {beside ? <Text x={24} y={8} size={13} start line>{name}</Text> : <Text x={0} y={L.tall ? 44 : 58} size={L.tall ? 13 : 15} line>{name}</Text>}
    </g>
  )
}

function Tile({ p, i, at, L, skin, sim }) {
  const say = words[skin]
  const { reply } = p
  const sad = Boolean(reply && !reply.ok)
  const s = L.tall ? 0.78 : 1.12
  const color = CLOTHES[i % 5]
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${s})`}>
        {skin === 'shop' ? <><Person color={color} sad={sad} s={2} />{!say.who[p.name] && p.script[0]?.do !== 'STOPPED' && <g transform="translate(26 16) scale(1.25)"><Case /></g>}</>
          : <g transform="translate(0 -2)"><rect x="-18" y="-30" width="36" height="58" rx="7" fill={INK} /><rect x="-14" y="-24" width="28" height="44" rx="2" fill={sad ? '#fde3e0' : '#fff'} /><rect x="-14" y="-24" width="28" height="8" fill={color} />{!reply && <g fill="#aab2cf">{[-7, 0, 7].map((x) => <circle key={x} cx={x} cy="2" r="2.4" />)}</g>}</g>}
        {reply && <g transform={skin === 'shop' ? 'translate(-24 -8)' : 'translate(0 2)'}>{skin === 'shop' && <rect x="-10" y="-11" width="20" height="22" rx="2" fill="#fff" stroke={INK} strokeWidth="1.4" />}<Mark ok={reply.ok} s={0.85} /></g>}
      </g>
      <Text x={0} y={L.tall ? 36 : 48} size={L.tall ? 13 : 15} line>{say.who[p.name] ?? p.name}</Text>
      {reply && <Text x={0} y={L.tall ? 51 : 65} size={L.tall ? 12 : 14} line tone={sad ? 's-bad' : 's-good'}>{answer(reply, skin, true)}</Text>}
    </g>
  )
}

// ---- how each store looks

const tone = (mark, base) => (mark === 'now' ? YELLOW : mark === 'seen' ? PALE : base)

function TableView({ t, sim, skin, mark, font }) {
  const say = words[skin]
  const shopView = skin === 'shop'
  const high = t.head + t.rowH * t.lines
  const changed = sim.changed
  return (
    <g>
      <Text x={t.x + 2} y={t.y - 6} size={t.tall ? 13 : 16} start line>{t.title}</Text>
      <rect x={t.x} y={t.y} width={t.w} height={high} fill={shopView ? PAPER : '#fff'} />
      <rect x={t.x} y={t.y} width={t.w} height={t.head} fill={shopView ? '#2340c7' : INK} />
      {t.cols.map((c) => {
        const open = sim.drawing === c.key
        const part = open ? 1 - sim.desks[0].left / sim.draw : 1
        return <g key={c.key}>
          {open && <rect x={c.x} y={t.y} width={c.w} height={high} fill="#fff" />}
          {open && <rect x={c.x} y={t.y} width={c.w} height={high * part} fill={YELLOW} />}
          <text x={c.x + c.w / 2} y={t.y + t.head / 2 + font * 0.36} style={{ fontSize: font, fontWeight: 600, fill: open ? INK : '#fff' }}>{say.cols[c.key]}</text>
        </g>
      })}
      {Array.from({ length: t.lines }, (_, i) => {
        const row = t.rows[i]
        const no = row?.no ?? i + 1
        const top = t.y + t.head + i * t.rowH
        const whole = mark(`${t.id}:${no}`)
        return (
          <g key={i}>
            {whole && <rect x={t.x} y={top} width={t.w} height={t.rowH} fill={tone(whole)} />}
            {t.cols.map((c) => {
              const m = mark(`${t.id}:${no}:${c.key}`)
              const value = row?.[c.key]
              const old = c.key === 'leaves' && changed && row && row.leaves !== sim.leaves[row.to]
              const right = c.key === 'leaves' && changed && row && !old && row.to === sim.cfg.change.to
              if (sim.drawing === c.key) return null
              return <g key={c.key}>
                {m && <rect x={c.x} y={top} width={c.w} height={t.rowH} fill={tone(m)} />}
                {row && value === undefined && <rect x={c.x + 4} y={top + 4} width={c.w - 8} height={t.rowH - 8} rx="2" fill="none" stroke="#a9b2cd" strokeWidth="1.4" strokeDasharray="3 4" />}
                {value !== undefined && <text x={c.x + c.w / 2} y={top + t.rowH / 2 + font * 0.36} className={old ? 's-bad' : right ? 's-good' : ''} style={{ fontSize: font, fontWeight: old || right || c.key === 'name' ? 600 : 400 }}>{c.key === 'pays' ? `₹${value}` : value}</text>}
              </g>
            })}
            <path d={`M${t.x} ${top}h${t.w}`} stroke={shopView ? '#cdbf95' : '#cfd5e8'} strokeWidth="1" />
          </g>
        )
      })}
      {t.cols.slice(1).map((c) => <path key={c.key} d={`M${c.x} ${t.y}v${high}`} stroke={shopView ? '#cdbf95' : '#cfd5e8'} strokeWidth="1" />)}
      <rect x={t.x} y={t.y} width={t.w} height={high} rx="3" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
  )
}

function CardsView({ cards, sim, skin, mark, L }) {
  const say = words[skin]
  const shopView = skin === 'shop'
  const nine = sim.envelopes.length === 9
  const kindBoth = sim.kind === 'both'
  const { area, down } = cards
  const n = sim.desks.length
  // The shelves: one frame around everything, or one for each desk.
  const frames = !nine ? [] : Array.from({ length: n }, (_, i) => (down ? { x: area.x + (area.w / n) * i + 1, y: area.y - 3, w: area.w / n - 2, h: area.h + 5 } : { x: area.x - 3, y: area.y + (area.h / n) * i + 2, w: area.w + 6, h: area.h / n - 4 }))
  return (
    <g>
      {frames.map((f, i) => <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} rx="6" fill={shopView ? '#f0e2cb' : '#e3e8f8'} stroke={INK} strokeWidth="2" />)}
      {sim.envelopes.map((e, i) => {
        const b = cards.boxes[`e:${i}`]
        const m = mark(`e:${i}`)
        const size = L.tall ? 12 : nine ? 14 : sim.envelopes.length === 4 && kindBoth ? 15 : 17
        const drop = nine && L.tall ? 1 : shopView ? (L.tall ? 7 : 11) : 6
        const step = L.tall ? (nine ? (Object.keys(e).length > 3 ? 12 : 13.5) : 15.5) : size * 1.42
        const flap = Math.min(b.h * 0.2, L.tall ? (nine ? 9 : 11) : nine ? 16 : 26)
        const { name, to, leaves, lunch, ...rest } = e
        const extra = Object.keys(rest).filter((k) => say.part[k]).map((k) => [k, say.part[k](rest[k])])
        const lines = nine ? [['to', leaves ? `${to} ${leaves}` : say.part.to(to)], ...(lunch === undefined ? [] : [['lunch', say.part.lunch(lunch)]]), ...extra]
          : [...(to ? [['to', say.part.to(to)]] : []), ...(leaves ? [['leaves', say.part.leaves(leaves)]] : []), ...(lunch ? [['lunch', say.part.lunch(lunch)]] : []), ...extra]
        const old = leaves && sim.changed && leaves !== sim.leaves[to]
        const right = leaves && sim.changed && !old && to === sim.cfg.change.to
        const top = b.y + (shopView ? flap : 0)
        return (
          <g key={i}>
            {shopView ? <>
              <path d={m === 'now' ? `M${b.x} ${top}L${b.x + b.w / 2} ${b.y - 1}L${b.x + b.w} ${top}z` : `M${b.x} ${top}h${b.w}`} fill="#e2b26f" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
              <rect x={b.x} y={top} width={b.w} height={b.h - flap} rx="3" fill={tone(m, '#f7dfae')} stroke={INK} strokeWidth="1.8" />
              {m !== 'now' && !(nine && L.tall) && <path d={`M${b.x + 1} ${top + 1}L${b.x + b.w / 2} ${top + (L.tall ? 6 : 9)}L${b.x + b.w - 1} ${top + 1}`} fill="none" stroke="#b98b45" strokeWidth="1.8" />}
            </> : <>
              <path d={`M${b.x} ${b.y}h${b.w - 14}l14 14v${b.h - 14}h${-b.w}z`} fill={tone(m, '#fff')} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
              <path d={`M${b.x + b.w - 14} ${b.y}v14h14`} fill="#dbe3ff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            </>}
            <Text x={b.x + b.w / 2} y={top + size + drop} size={size + 1}>{name}</Text>
            {lines.map(([k, text], j) => <text key={k} x={b.x + b.w / 2} y={top + size + drop + (j + 1) * step} className={(k === 'leaves' || nine) && old ? 's-bad' : k === 'leaves' && right ? 's-good' : ''} style={{ fontSize: size, fontWeight: k === 'leaves' && (old || right) ? 600 : 400 }}>{text}</text>)}
          </g>
        )
      })}
    </g>
  )
}

function LockersView({ sim, skin, parts, mark, tall }) {
  return sim.lockers.map((thing, i) => {
    const b = parts.boxes[`k:${i + 1}`]
    const m = mark(`k:${i + 1}`)
    const open = Boolean(m)
    return (
      <g key={i}>
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="4" fill={open ? tone(m) : skin === 'shop' ? '#8fb3d9' : '#dbe3ff'} stroke={INK} strokeWidth="2" />
        <Text x={b.x + 12} y={b.y + (tall ? 16 : 24)} size={tall ? 14 : 19}>{i + 1}</Text>
        {open ? <g transform={`translate(${b.x + b.w / 2} ${b.y + b.h / 2 - 3}) scale(${tall ? 1 : 1.7})`}>{skin === 'shop' ? <Case /> : <path d="M-12-8h4l3 11h11l3-8H-6" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />}</g>
          : skin === 'shop' ? <><path d={`M${b.x + b.w * 0.3} ${b.y + b.h * 0.42}h${b.w * 0.4}M${b.x + b.w * 0.3} ${b.y + b.h * 0.54}h${b.w * 0.4}`} stroke={INK} strokeWidth="2" opacity=".5" /><circle cx={b.x + b.w - 14} cy={b.y + b.h / 2} r="3.4" fill={YELLOW} stroke={INK} strokeWidth="1.2" /></>
            : <Text x={b.x + b.w / 2 + 4} y={b.y + b.h / 2 + 5} size={tall ? 13 : 17} tone="s-soft">key {i + 1}</Text>}
        {open && <Text x={b.x + b.w / 2} y={b.y + b.h - (tall ? 6 : 14)} size={tall ? 12 : 14}>{thing}</Text>}
      </g>
    )
  })
}

function StripsView({ sim, skin, parts, L, mark }) {
  const { store, tall } = L
  return sim.strips.map((s, i) => {
    const y = store.y + i * parts.h + parts.h * 0.18
    const h = parts.h * 0.64
    return (
      <g key={i}>
        <rect x={store.x + parts.label} y={y} width={parts.w * STRIP} height={h} fill={skin === 'shop' ? PAPER : '#fff'} stroke={INK} strokeWidth="2" />
        <g transform={`translate(${store.x + (tall ? 22 : 36)} ${y + h / 2 - (tall ? 6 : 10)})`}><Bus s={tall ? 0.85 : 1.25} /></g>
        <Text x={store.x + (tall ? 22 : 36)} y={y + h / 2 + (tall ? 18 : 26)} size={tall ? 12 : 14}>Bus {i + 1}</Text>
        {s.places.map((p) => {
          const id = `s:${i}:${p.id}`
          const b = parts.boxes[id]
          const m = mark(id)
          const fresh = sim.time - p.at < 0.8
          return <g key={p.id}>
            <rect x={b.x + 1} y={b.y + 1} width={b.w - 2} height={b.h - 2} fill={m ? tone(m) : fresh ? '#d9f3e9' : 'none'} />
            <path d={`M${b.x + b.w} ${b.y}v${b.h}`} stroke="#cdbf95" strokeWidth="1.2" />
            <Text x={b.x + b.w / 2} y={b.y + b.h / 2 + 5} size={tall ? 13 : 16}>{p.stop}</Text>
            {fresh && <g transform={`translate(${b.x + b.w - (tall ? 12 : 16)} ${b.y + (tall ? 8 : 12)}) scale(${tall ? 0.8 : 1})`}><Pen /></g>}
          </g>
        })}
      </g>
    )
  })
}

function TownsView({ sim, skin, parts, mark, tall }) {
  const { spots } = parts
  const counting = sim.people.some((p) => p.script[0].do === 'HOTELS')
  return (
    <g>
      {THREADS.map(([a, b]) => { const on = !counting && mark(`n:${a}`) && mark(`n:${b}`); return <path key={`${a}-${b}`} d={`M${spots[a].join(' ')}L${spots[b].join(' ')}`} stroke={on ? RED : skin === 'shop' ? '#c98744' : '#8ea2f0'} strokeWidth={on ? 5 : 3} strokeLinecap="round" /> })}
      {spots.map(([x, y], n) => {
        const m = mark(`n:${n}`)
        const has = counting && HOTELS.includes(n)
        return (
          <g key={n} transform={`translate(${x} ${y})`}>
            <circle r={tall ? 13 : 19} fill={tone(m, '#fff')} stroke={INK} strokeWidth="2.4" />
            <g transform={`scale(${tall ? 1 : 1.45})`}>
              {!counting ? (skin === 'shop' ? <circle r="4.5" fill={RED} stroke={INK} strokeWidth="1.2" /> : <path d="M-7 8a7 8 0 0 1 14 0zM0-8a4 4 0 0 1 0 8 4 4 0 0 1 0-8" fill="#8ea2f0" stroke={INK} strokeWidth="1" />)
                : has && (skin === 'shop' ? <g><path d="M-6 7V-6H6V7z" fill="#8ea2f0" stroke={INK} strokeWidth="1.3" /><path d="M-3-3h2M1-3h2M-3 1h2M1 1h2M0 7V4" stroke={INK} strokeWidth="1.6" /></g> : <g transform="translate(0 1)"><Face r={8} /></g>)}
            </g>
            <Text x={0} y={tall ? 27 : 38} size={tall ? 12 : 15} line>{nodeName(n, skin)}</Text>
          </g>
        )
      })}
    </g>
  )
}

function Banner({ sim, L, skin }) {
  const { x, y, w, h } = L.banner
  const { tall } = L
  const say = words[skin]
  const d = sim.desks[0]
  const many = sim.desks.length > 1
  const job = d.job ?? d.last
  const said = !d.job && job?.reply
  const crowdAsk = many && sim.jobs.find((j) => j.ask.do !== 'NEW')
  const text = !job && !crowdAsk ? 'Waiting for the first question' : many ? (crowdAsk ? question(sim, crowdAsk, skin) : '') : job ? question(sim, job, skin) : ''
  const who = !many && job && job.who >= 0 ? say.who[sim.people[job.who].name] ?? sim.people[job.who].name : !many && job && job.who === undefined && job.ask.name
  const below = sim.drawing ? say.soon : said ? answer({ ...said, do: job.ask.do }, skin) : d.job ? (d.job.plan[d.job.at]?.run ? 'Writing …' : 'Looking …') : ''
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={INK} />
      <text x={x + 12} y={y + (tall ? 20 : 21)} style={{ textAnchor: 'start', fontSize: tall ? 13.5 : 17, fontWeight: 600, fill: '#fff' }}>{who ? `${who}: ` : ''}{text}</text>
      <text x={x + 12} y={y + (tall ? 40 : 42)} style={{ textAnchor: 'start', fontSize: tall ? 13.5 : 16, fontWeight: 600, fill: sim.drawing || (said && !said.ok) ? '#ff9a92' : said ? '#7fe3c0' : '#c9d2f5' }}>{below}</text>
    </g>
  )
}

function Traveller({ j, x, y, L, skin, tag, bag }) {
  const back = j.phase === 'back'
  const gone = j.phase === 'left'
  const ok = j.reply?.ok
  const color = CLOTHES[(j.who ?? j.look ?? 0) % 5]
  const [bw, bh] = L.box
  const inside = x > 24 && x < bw - 24 && y > 30 && y < bh - 16
  return (
    <g transform={`translate(${x} ${y})`} opacity={gone ? 1 - Math.max(0, j.t - 0.5) * 2 : 1}>
      <g transform={`scale(${L.s})`}>
        {skin === 'shop' ? <>
          <Person color={gone ? RED : color} sad={gone || (back && !ok)} />
          {back && !(ok && j.ask.do === 'GET') ? <g transform="translate(12 4) scale(.8)"><rect x="-7" y="-9" width="14" height="18" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.5" /><Mark ok={ok} s={0.6} /></g> : bag && <g transform="translate(12 7) scale(.72)"><Case /></g>}
        </> : <>
          <rect x="-13" y="-9" width="26" height="19" rx="3" fill={gone || (back && !ok) ? RED : back ? GREEN : color} stroke="#fff" strokeWidth="1.2" />
          {gone || (back && !ok) ? <path d="M-5-4l10 10M5-4l-10 10" stroke="#fff" strokeWidth="2.4" /> : back ? <path d="M-6 0l4 4 8-8" stroke="#fff" strokeWidth="2.4" fill="none" /> : <path d="M-12-8l12 10 12-10" stroke="#fff" strokeWidth="1.8" fill="none" />}
        </>}
      </g>
      {tag && inside && !back && !gone && <g transform={`translate(0 ${-19 * L.s})`}><rect x="-10" y="-8" width="20" height="15" rx="4" fill={tag === '?' ? RED : YELLOW} stroke={INK} strokeWidth="1.2" /><text y="4" style={{ fontSize: 12, fontWeight: 600, fill: tag === '?' ? '#fff' : INK }}>{tag}</text></g>}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const eyes = useRef({})
  const L = layout(tall, sim)
  const say = words[skin]
  const parts = storeParts(sim, L, skin)
  const { kind, desks } = sim

  // What is looked at now, and what was looked at for the same answer.
  const marks = new Map()
  desks.forEach((d) => {
    // A strip moves on, so there the marks go away soon after the answer.
    const job = d.job ?? (kind === 'strips' && !sim.cfg.parked && sim.time - d.ended > 0.9 ? null : d.last)
    job?.plan.forEach((p, i) => { if (!d.job || i < job.at) marks.set(p.place, 'seen'); else if (i === job.at) marks.set(p.place, 'now') })
  })
  const mark = (id) => marks.get(id)

  const ease = (from, to) => (from && playing ? mix(from, to, 0.3) : to)
  const before = seen.current
  const places = new Map()
  for (const j of sim.jobs) {
    if (j.who === -1) continue // Kavi's own work
    const at = sim.deskOf(j)
    const d = L.desk(at)
    const tile = j.who !== undefined && L.tile(j.who, sim.people.length)
    const start = tile ? (tall ? { x: tile.x, y: tile.y - 40 } : { x: tile.x + 52, y: tile.y }) : L.enter(d, j.ask.i ?? 4)
    const end = tile ? start : L.exit(d)
    const line = desks[at].queue
    const free = !line.length && !desks[at].job
    let to
    if (j.phase === 'go') to = mix(start, free ? L.front(d) : L.slot(d, j.first ? 0 : line.length), j.t)
    else if (j.phase === 'wait') to = L.slot(d, Math.max(0, line.indexOf(j)))
    else if (j.phase === 'desk') to = L.front(d)
    else if (j.phase === 'back') {
      // Up and out of the line first, then home.
      const out = tall ? (tile ? { x: L.front(d).x, y: L.front(d).y - 28 } : desks.length > 1 ? { x: L.front(d).x + 44, y: L.front(d).y + 16 } : { x: L.front(d).x - 34, y: L.front(d).y + 22 }) : { x: L.front(d).x - 6, y: L.front(d).y - (!tile ? 62 : tile.y > 273 ? -48 : 48) }
      const turn = tall && tile ? { x: end.x, y: out.y } : out // on phones: over the line, and then down
      to = j.t < 0.12 ? mix(L.front(d), out, j.t / 0.12) : j.t < 0.75 && turn !== out ? mix(out, turn, (j.t - 0.12) / 0.63) : turn === out ? mix(out, end, (j.t - 0.12) / 0.88) : mix(turn, end, (j.t - 0.75) / 0.25)
    } else to = { x: (before.get(j.id) ?? L.slot(d, 3)).x - (tall ? 0 : 0.8), y: (before.get(j.id) ?? L.slot(d, 3)).y + (tall ? 0.7 : 2) }
    places.set(j.id, j.phase === 'left' ? to : ease(before.get(j.id), to))
  }
  seen.current = places

  const link = kind === 'tables' && sim.buses.length && desks[0].job?.ask.do === 'MINE' && desks[0].job.at >= 1 && sim.trips.find((t) => t.name === desks[0].job.ask.name)
  const linkFrom = link && parts.boxes[`t:${link.no}:bus`]
  const linkTo = link && parts.boxes[`b:${link.bus}`]
  const tagOf = (j) => (j.who !== undefined ? null : kind === 'lockers' ? j.ask.token ?? '?' : j.ask.name?.[0])
  const keeperName = (i) => (desks.length > 1 ? say.desks[i] : skin === 'computer' && (kind === 'list' || kind === 'both') ? 'App' : say.keeper)
  const [bw, bh] = L.box

  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      <Banner {...{ sim, L, skin }} />
      {parts.cards && <CardsView cards={parts.cards} {...{ sim, skin, mark, L }} />}
      {parts.tables?.map((t) => <TableView key={t.id} t={t} {...{ sim, skin, mark }} font={tall ? 12.5 : kind === 'list' ? 18 : t.rows.length > 7 ? 14.5 : 15.5} />)}
      {linkTo && <g fill="none" stroke={RED} strokeWidth="4" strokeLinecap="round"><path d={`M${linkFrom.x + linkFrom.w - 3} ${linkFrom.y + linkFrom.h / 2}L${linkTo.x + 1} ${linkTo.y + linkTo.h / 2}`} /></g>}
      {kind === 'lockers' && <LockersView {...{ sim, skin, parts, mark, tall }} />}
      {kind === 'strips' && <StripsView {...{ sim, skin, parts, L, mark }} />}
      {kind === 'towns' && <TownsView {...{ sim, skin, parts, mark, tall }} />}

      {sim.cfg.change && sim.changed && <g transform={`translate(${L.sign.x} ${L.sign.y})`}>
        <rect x={tall ? -78 : -62} y={tall ? -17 : -44} width={tall ? 156 : 124} height={tall ? 34 : 66} rx="6" fill={YELLOW} stroke={INK} strokeWidth="2" />
        <Text x={tall ? -42 : 0} y={tall ? 5 : -26} size={tall ? 13 : 14}>{say.now}</Text>
        <g transform={tall ? 'translate(12 0)' : 'translate(-34 0)'}><Bus s={tall ? 0.72 : 1.1} /></g>
        <Text x={tall ? 50 : 22} y={6} size={tall ? 16 : 20}>{sim.leaves[sim.cfg.change.to]}</Text>
      </g>}

      {sim.people.map((p, i) => <Tile key={p.name} {...{ p, i, L, skin, sim }} at={L.tile(i, sim.people.length)} />)}
      {desks.map((d, i) => <Keeper key={i} at={L.desk(i)} name={keeperName(i)} busy={Boolean(d.job)} time={sim.time} {...{ L, skin }} />)}
      <g pointerEvents="none">
        {sim.jobs.filter((j) => places.has(j.id)).sort((a, b) => (a.phase === 'left') - (b.phase === 'left')).map((j) => <Traveller key={j.id} j={j} {...places.get(j.id)} {...{ L, skin }} tag={tagOf(j)} bag={!words.shop.who[sim.people[j.who]?.name] && j.ask.do !== 'STOPPED' && !(kind === 'lockers' && j.phase !== 'back')} />)}
        {desks.map((d, i) => {
          const p = d.job?.plan[d.job.at]
          const box = p && parts.boxes[p.place]
          if (!box) { eyes.current[i] = null; return null }
          const small = tall ? 0.75 : 1.1
          const at = ease(eyes.current[i], { x: box.x + box.w - (box.round ? 4 : box.cell ? 1 : tall ? 8 : 14), y: box.y + box.h - (box.round ? 6 : box.cell ? 4 : tall ? 7 : 12) })
          eyes.current[i] = at
          return <g key={i} transform={`translate(${at.x} ${at.y}) scale(${small})`}>{p.run ? <Pen /> : <Eye />}</g>
        })}
      </g>
    </svg>
  )
}
