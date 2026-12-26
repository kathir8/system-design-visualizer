import { useRef } from 'react'
import { FREE } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const TEA = '#b8651b'
const SKIN = '#8d5a3b'
const COLORS = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#c25e00', '#147a94']
const MASTERS = ['#ffc931', '#7fd1b9', '#ffab91', '#b9c4ff', '#f6a5c0', '#c8e08a', '#e6d3b3'] // every new tea master has another shirt
export const NAMES = ['Devi', 'Anu', 'Ravi', 'Kumar', 'Selvi', 'Mani']

const words = {
  shop: {
    rule: 'Every third tea is free', rush: 'Cricket final', counter: 'Counter', closed: 'Closed', change: 'Shift change', free: 'Free place',
    head: 'In the head', nothing: 'Nothing', book: 'The book', gone: 'The book is gone', count: (n) => (n === 1 ? '1 tea' : `${n} teas`), yes: 'Free!', gift: 'Free!', tell: 'Telling...',
    lost: (n, tall) => (n ? 'Only 1' : tall ? 'Who?' : 'Who are you?'),
  },
  computer: {
    rule: 'The third tap buys the cart', rush: 'Big online sale', counter: 'Server', closed: 'Stopped', change: 'Restarting', free: 'Free place',
    head: 'Memory', nothing: 'Nothing', book: 'Shared store', gone: 'The store stopped', count: (n) => `${n} in cart`, yes: 'Bought!', gift: 'A gift!', tell: 'Copying...',
    lost: (n, tall) => (n ? 'Only 1' : tall ? 'Empty' : 'Cart is empty'),
  },
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const between = (n, low, high) => Math.min(high, Math.max(low, n))

// A point on a path with corners, where t goes from 0 to 1.
function along(path, t) {
  const parts = path.slice(1).map((p, i) => Math.hypot(p.x - path[i].x, p.y - path[i].y))
  let left = between(t, 0, 1) * parts.reduce((a, b) => a + b, 0)
  for (let i = 0; i < parts.length; i++) {
    if (left <= parts[i] && parts[i] > 0) return mix(path[i], path[i + 1], left / parts[i])
    left -= parts[i]
  }
  return path.at(-1)
}

// The place of everything, wide for laptops and tall for phones.
// From top to bottom: what each counter knows, the counters, the lines, the helper, the people.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, sim) {
  const [W, H] = tall ? [380, 510] : [860, 480]
  const few = sim.slots <= 2 // only one or two counters: draw everything larger
  const withBook = sim.trying || sim.keep === 'book'
  const right = !tall && withBook ? 690 : W
  const n = sim.slots
  const w = Math.min((right - (tall ? 8 : 20)) / n, tall ? 168 : few ? 300 : 210)
  const x0 = (right - n * w) / 2 + (tall ? 0 : 4)
  const people = sim.places
  const helper = tall ? 44 : 100
  const seatW = Math.min((W - helper - 6) / people, tall ? 92 : 124)
  const seat0 = helper + (W - helper - people * seatW) / 2
  return {
    W, H, tall, few, w, s: tall ? (few ? 0.92 : 0.78) : few ? 1.3 : 1.1,
    rail: tall ? 107 : 41, mind: tall ? { y: 114, h: few ? 64 : 57 } : few ? { y: 50, h: 86 } : { y: 50, h: 70 },
    // The chips in a head: how many side by side, how wide and how high.
    chip: tall ? (few ? { cols: 2, w: 58, h: 19 } : { cols: 2, w: 39, h: 17 }) : few ? { cols: 2, w: 102, h: 21 } : w > 175 ? { cols: 3, w: 46, h: 21 } : { cols: 2, w: 50, h: 21 },
    master: tall ? (few ? 197 : 191) : few ? 163 : 146, table: tall ? (few ? 211 : 204) : few ? 181 : 163, tableH: tall ? 20 : few ? 28 : 26,
    at: tall ? (few ? 254 : 244) : few ? 239 : 213, row: tall ? (few ? 37 : 32) : few ? 45 : 42,
    lane: tall ? 366 : 345, seat: tall ? 412 : 397, plate: tall ? 440 : 424,
    x: (place) => x0 + (place + 0.5) * w,
    seatX: (id) => seat0 + (id + 0.5) * seatW, seatW,
    book: tall ? { x: 8, y: 30, w: 262, h: 68 } : { x: 700, y: 38, w: 150, h: 184 },
  }
}

// Three people side by side in each row of the line.
const lineSpot = (L, c, i) => ({ x: L.x(c.place) + ((i % 3) - 1) * 28 * L.s, y: L.at + L.row * (Math.floor(i / 3) + 1) })
const atSpot = (L, c) => ({ x: L.x(c.place), y: L.at })
const seatSpot = (L, p) => ({ x: L.seatX(p.id), y: L.seat })

const wayIn = (L, p, end) => [seatSpot(L, p), { x: L.seatX(p.id), y: L.lane - 12 }, end]
function wayBack(L, p, place) {
  const x = L.x(place) + Math.min(L.w / 2 - 2, 74 * L.s)
  return [{ x: L.x(place), y: L.at }, { x, y: L.at + 14 * L.s }, { x, y: L.lane - 26 }, { x: L.seatX(p.id) + (L.tall ? 8 : 14), y: L.lane + 6 }, seatSpot(L, p)]
}

const at0 = (L, d, o) => Math.min(d.at.y, o.at.y) < L.at + L.row

// Nobody walks through anybody: whoever walks makes room, one to each side of the way.
function makeRoom(L, drawn, before, playing) {
  const near = 27 * L.s
  for (const d of drawn) {
    const old = before.get(d.p.id)
    d.vx = old ? d.at.x - old.x : 0
    d.vy = old ? d.at.y - old.y : 0
  }
  // A few rounds, because making room for one can bring somebody close to another one.
  for (const d of drawn) d.want = { x: 0, y: 0 }
  for (let round = 0; round < 4; round++) {
    for (const d of drawn) for (const o of drawn) {
      if (o === d || !d.walks) continue
      const gap = { x: d.at.x + d.want.x - o.at.x - o.want.x, y: d.at.y + d.want.y - o.at.y - o.want.y }
      if (Math.abs(gap.x) >= near || Math.abs(gap.y) >= near) continue
      // Whoever leaves a counter goes to the right, whoever comes to it stays left.
      const leaves = (d.p.phase === 'back') !== (o.p.phase === 'back') && at0(L, d, o)
      const [to, other] = leaves ? ['x', 'y'] : Math.abs(d.vy - o.vy) > Math.abs(d.vx - o.vx) ? ['x', 'y'] : ['y', 'x']
      const need = Math.sqrt(near * near - gap[other] * gap[other])
      const low = round ? gap[to] < 0 : leaves ? d.p.phase !== 'back' : d.p.id < o.p.id
      const push = (low ? -need : need) - gap[to]
      if (low ? push < 0 : push > 0) d.want[to] += push / (o.walks ? 2 : 1)
    }
  }
  for (const d of drawn) {
    const { want } = d
    const old = playing && before.get(d.p.id)?.aside
    const ease = (key) => { const goal = between(want[key], -1.6 * near, 1.6 * near); return old ? old[key] + between(goal - old[key], -2.5, 2.5) : goal }
    d.aside = { x: ease('x'), y: ease('y') }
  }
}

// ---- how much somebody had: full marks, and a star when the next one is free

const Marks = ({ n, size, gap }) => (
  <g>
    {Array.from({ length: FREE }, (_, i) => <circle key={i} cx={i * gap} r={size} fill={i < n ? TEA : '#fff'} stroke={INK} strokeWidth="1.300" />)}
  </g>
)

// One person in the head, in the memory or in the book.
function Chip({ x, y, w, h, id, n, name, big, font = 14 }) {
  const r = h / 2 - 1
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={r} fill="#fff" stroke={COLORS[id]} strokeWidth="1.600" />
      <circle cx={r + 1} cy={h / 2} r={r} fill={COLORS[id]} />
      <text x={r + 1} y={h / 2 + r * 0.42} className="page-number" style={{ fontSize: r * 1.25, fill: '#fff' }}>{NAMES[id][0]}</text>
      {name && <text x={r * 2 + (big ? 6 : 4)} y={h / 2 + 5} className="s-small" style={{ textAnchor: 'start', fontSize: font }}>{NAMES[id]}</text>}
      <g transform={`translate(${w - (big ? 27 : 18)} ${h / 2})`}><Marks n={n} size={big ? 5.5 : 4} gap={big ? 15 : 10.5} /></g>
    </g>
  )
}

function Mind({ c, L, sim, skin }) {
  const say = words[skin]
  const { cols, w: cw, h: ch } = L.chip
  const title = !L.tall && (cols === 3 || L.few)
  const w = cols * (cw + 3) + 5
  const x = L.x(c.place) - w / 2
  const { y, h } = L.mind
  const away = c.closed || c.change
  const outside = sim.keep === 'book' || sim.keep === 'card'
  const list = [...c.mind.entries()].sort((a, b) => a[0] - b[0])
  const rows = cols === 3 ? 2 : 3
  const from = y + (title ? 18 : 2)
  return (
    <g opacity={away ? 0.35 : 1}>
      <rect x={x} y={y} width={w} height={h} rx={skin === 'shop' ? 14 : 4} fill={outside || away ? '#f5f7fd' : '#fff'} stroke={outside ? '#8c95b5' : INK} strokeWidth="1.800" strokeDasharray={outside ? '5 4' : undefined} />
      {skin === 'shop' && <><circle cx={L.x(c.place) - 14} cy={y + h + 3} r="3" fill="#fff" stroke={INK} strokeWidth="1.300" /></>}
      {!away && !list.length && <text x={L.x(c.place)} y={y + h / 2 + 5} className="s-small s-soft" style={{ fontSize: L.tall ? 11.5 : 14 }}>{outside ? say.nothing : ''}</text>}
      {title && list.length > 0 && <text x={L.x(c.place)} y={y + 14} className="s-small s-soft" style={{ fontSize: 12.5 }}>{say.head}</text>}
      {list.map(([id, n], i) => <Chip key={id} id={id} n={n} name={!L.tall && L.few} w={cw} h={ch} x={x + 4 + (i % cols) * (cw + 3)} y={from + Math.floor(i / cols) * ((h - (from - y) - 2) / rows)} />)}
    </g>
  )
}

function Book({ L, sim, skin }) {
  const say = words[skin]
  const { x, y, w, h } = L.book
  const cols = L.tall ? 3 : 1
  const head = L.tall ? 17 : 24
  const cw = (w - 8) / cols
  const ch = (h - head - 4) / (6 / cols)
  const away = sim.bookAway
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={skin === 'shop' ? 4 : 12} fill={away ? '#fdf1ef' : '#fff'} stroke={away ? RED : INK} strokeWidth="2.200" strokeDasharray={away ? '7 5' : undefined} />
      {!away && <path d={`M${x + 1} ${y + head}V${y + 8}q0-7 7-7h${w - 16}q7 0 7 7v${head - 8}z`} fill={skin === 'shop' ? '#ffb02e' : '#cbd6ff'} />}
      <text x={x + w / 2} y={away ? y + h / 2 + 5 : y + head - (L.tall ? 4 : 7)} className={`s-small ${away ? 's-bad' : ''}`} style={{ fontSize: L.tall ? (away ? 16 : 13) : 15 }}>{away ? say.gone : say.book}</text>
      {!away && sim.people.map((p) => <Chip key={p.id} id={p.id} n={sim.book.get(p.id) ?? 0} name={!L.tall || cw > 80} big={!L.tall} font={L.tall ? 11.5 : 14} w={cw - 4} h={ch - 4} x={x + 6 + (p.id % cols) * cw} y={y + head + 3 + Math.floor(p.id / cols) * ch} />)}
    </g>
  )
}

// ---- counters, or servers

function Counter({ c, L, sim, skin }) {
  const say = words[skin]
  const x = L.x(c.place)
  const w = Math.min(L.w - (L.tall ? 12 : 26), L.tall ? (L.few ? 124 : 104) : L.few ? 176 : 132)
  const k = L.s
  const away = c.closed || c.change
  const text = c.closed ? say.closed : c.change ? say.change : `${say.counter} ${c.place + 1}`
  const fresh = c.say && sim.time - c.say.at < (c.tell ? 0.9 : 1.5)
  const telling = !fresh && c.tell && say.tell
  const talk = telling || fresh && (c.say.kind === 'count' ? say.count(c.say.n) : c.say.kind === 'free' ? (c.say.copy ? say.gift : say.yes) : say.lost(c.say.n, L.tall))
  const kind = telling ? 'count' : c.say?.kind
  const font = L.tall ? (L.few ? 12.5 : 10.5) : L.few ? 16 : 14
  const tw = talk ? talk.length * font * 0.55 + (L.tall ? 8 : 12) : 0
  const mx = x - (L.tall ? (L.few ? 38 : 27) : L.few ? 58 : 36)
  return (
    <g>
      <g transform={`translate(${mx} ${L.master}) scale(${k})`} opacity={away ? 0.25 : 1}>
        {skin === 'shop' ? <>
          <path d="M-13 20v-7a13 13 0 0 1 26 0v7z" fill={MASTERS[c.shifts % MASTERS.length]} stroke={INK} strokeWidth="1.700" />
          <circle cy="-6" r="8.500" fill={SKIN} stroke={INK} strokeWidth="1.500" />
          <path d="M-9-8q9-12 18 0z" fill={c.shifts % 2 ? '#5b3a24' : INK} />
          <path d="M-3-6v1M3-6v1M-3-2q3 3 6 0" stroke="#fff" strokeWidth="1.400" fill="none" strokeLinecap="round" />
        </> : <>
          <rect x="-15" y="-15" width="30" height="34" rx="4" fill="#dbe3ff" stroke={INK} strokeWidth="2" />
          <path d="M-9-5h18M-9 3h18M-9 11h18" stroke={INK} strokeWidth="2" /><circle cx="-8" cy="-10.500" r="2.200" fill={away ? RED : '#1fae7a'} />
        </>}
      </g>
      <rect x={x - w / 2} y={L.table} width={w} height={L.tableH} rx="4" fill={c.closed ? RED : c.change ? '#ffe3a1' : skin === 'shop' ? '#7a4a21' : '#2b3052'} stroke={INK} strokeWidth="2" />
      <text x={x} y={L.table + L.tableH / 2 + font * 0.36} className="s-small" style={{ fontSize: Math.min(L.tall ? 13 : L.few ? 18 : 16, w / text.length * 1.7), fill: c.change ? INK : '#fff' }}>{text}</text>
      {talk && !away && <g>
        <rect x={mx + 17 * k} y={L.master - 18 * k} width={tw} height={font * 1.65} rx="7" fill={kind === 'lost' ? '#fde3e0' : kind === 'free' ? '#d9f3e9' : '#fff'} stroke={kind === 'lost' ? RED : kind === 'free' ? GREEN : INK} strokeWidth="1.500" />
        <text x={mx + 17 * k + tw / 2} y={L.master - 18 * k + font * 1.18} className={`s-small ${kind === 'lost' ? 's-bad' : kind === 'free' ? 's-good' : ''}`} style={{ fontSize: font }}>{talk}</text>
      </g>}
    </g>
  )
}

// A count on its way to another counter.
function Telling({ c, L }) {
  if (!c.tell) return null
  const a = L.x(c.place)
  const b = L.x(c.tell.to[0].place)
  const x = a + (b - a) * (1 - c.tell.left)
  const y = L.rail - (c.place % 2 ? 5 : 0) * (L.tall ? 0.6 : 1)
  const way = Math.sign(b - a)
  return (
    <g>
      <path d={`M${a} ${y}H${b}`} stroke={COLORS[c.tell.id]} strokeWidth="1.500" strokeDasharray="3 4" opacity=".7" />
      <circle cx={x} cy={y} r={L.tall ? 5 : 8} fill={COLORS[c.tell.id]} stroke="#fff" strokeWidth="1.500" />
      <path d={`M${x - way * 2} ${y - 3}l${way * 4} 3 ${way * -4} 3`} stroke="#fff" strokeWidth="1.500" fill="none" />
    </g>
  )
}

// ---- people, or phones and requests

const Gift = () => <g><rect x="-6" y="-3" width="12" height="8" rx="1" fill={YELLOW} stroke={INK} strokeWidth="1.200" /><path d="M0-3v8M0-3q-6-1-3-4 2 0 3 4 1-4 3-4 3 3-3 4" fill="none" stroke={RED} strokeWidth="1.400" /></g>

function Card({ n, copies, gift }) {
  return (
    <g>
      {copies && <rect x="-9" y="-10" width="26" height="15" rx="2.500" fill="#fff" stroke={RED} strokeWidth="1.500" transform="rotate(-9)" />}
      <rect x="-12" y="-7" width="26" height="15" rx="2.500" fill="#fff" stroke={copies ? RED : INK} strokeWidth="1.500" />
      {gift ? <g transform="translate(1 .5)"><Gift /></g> : <g transform="translate(-5 .5)"><Marks n={n} size={4} gap={12} /></g>}
    </g>
  )
}

function Person({ p, sim, skin, hidden }) {
  const color = COLORS[p.id]
  const letter = NAMES[p.id][0]
  const sad = p.face === 'sad'
  const card = sim.keep === 'card'
  if (skin === 'computer') {
    const back = p.phase === 'back'
    return (
      <g>
        <rect x="-15" y="-11" width="30" height="22" rx="4" fill={color} stroke={back && sad ? RED : '#fff'} strokeWidth={back && sad ? 3 : 1.5} />
        {!hidden && <text y="6" className="page-number" style={{ fontSize: 16, fill: '#fff' }}>{letter}</text>}
        {back && p.face !== 'ok' && <g transform="translate(14 -11)"><circle r="7" fill={sad ? RED : GREEN} stroke="#fff" strokeWidth="1.500" /><path d={sad ? 'M-2.500-2.500l5 5M2.500-2.500l-5 5' : 'M-3 0l2 2.500 4-5'} stroke="#fff" strokeWidth="2" fill="none" /></g>}
        {card && <g transform="translate(0 14) scale(.8)"><Card n={p.card} copies={p.copier} gift={p.copier} /></g>}
      </g>
    )
  }
  return (
    <g>
      <path d="M-13 19v-6a13 13 0 0 1 26 0v6z" fill={color} stroke={INK} strokeWidth="1.600" strokeLinejoin="round" />
      <circle cy="-8" r="8.500" fill={SKIN} stroke={INK} strokeWidth="1.400" />
      <path d="M-8.500-9q8.500-12 17 0" fill={INK} />
      <path d={sad ? 'M-3-7v1M3-7v1M-3-2q3-3 6 0' : 'M-3-7v1M3-7v1M-3-3.500q3 3 6 0'} stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" />
      <text y="15" className="page-number" style={{ fontSize: 13, fill: '#fff' }}>{letter}</text>
      {card && p.phase !== 'sit' && <g transform="translate(-19 9) scale(.7)"><Card n={p.card} copies={p.copier} /></g>}
      {['back', 'sit'].includes(p.phase) && p.last !== null && sim.done > 0 && p.drinks !== false && <g transform="translate(15 6)"><path d="M-4-5h8l-1.500 10h-5z" fill={TEA} stroke={INK} strokeWidth="1.200" /></g>}
    </g>
  )
}

// The place of a person, which is always there: a stool in the shop, a phone in the computer. Below it is what this person really had.
function Seat({ id, p, L, sim, skin }) {
  const x = L.seatX(id)
  const y = L.plate
  const k = L.tall ? 0.78 : Math.min(L.s, 1.12)
  const mood = p?.face === 'sad' ? RED : p?.face === 'happy' ? GREEN : null
  const w = Math.min(L.seatW - 5, L.tall ? 60 : 92)
  const h = L.tall ? 50 : 48
  return (
    <g opacity={p ? 1 : 0.45}>
      {skin === 'shop' ? <path d={`M${x - 15 * k} ${y - 7}h${30 * k}M${x - 10 * k} ${y - 6}v5M${x + 10 * k} ${y - 6}v5`} stroke="#7a4a21" strokeWidth="4" strokeLinecap="round" />
        : <g transform={`translate(${x} ${L.seat - (L.tall ? 0 : 3)}) scale(${L.tall ? 0.9 : Math.min(k, 1.05)})`}><rect x="-19" y="-24" width="38" height="50" rx="6" fill="#2b3052" stroke={INK} strokeWidth="1.500" /><rect x="-16" y="-19" width="32" height="38" rx="2" fill={p?.face === 'sad' ? '#fde3e0' : p?.face === 'happy' ? '#d9f3e9' : '#eef1fa'} /></g>}
      <rect x={x - w / 2} y={y} width={w} height={h} rx="7" fill={p?.face === 'sad' ? '#fde3e0' : p?.face === 'happy' ? '#d9f3e9' : '#fff'} stroke={mood ?? '#aab2cf'} strokeWidth={mood ? 2.2 : 1.5} />
      {p && <text x={x} y={y + (L.tall ? 18 : 19)} className="s-small" style={{ fontSize: L.tall ? 13.5 : 16 }}>{NAMES[id]}</text>}
      {p && (skin === 'shop' ? <Glasses x={x} y={y + (L.tall ? 35 : 34)} n={p.cups} k={k} /> : p.copier ? <g transform={`translate(${x} ${y + (L.tall ? 35 : 34)}) scale(${k * 1.5})`}><Gift /></g> : <Cart x={x} y={y + (L.tall ? 35 : 34)} n={p.cups} k={k} />)}
    </g>
  )
}
const Glasses = ({ x, y, n, k }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {[-24, -6].map((g, i) => <path key={g} d={`M${g}-7h12l-2 14h-8z`} fill={i < n ? TEA : '#fff'} stroke={i < n ? INK : '#aab2cf'} strokeWidth="1.400" />)}
    <path transform="translate(22 0) scale(.85)" d="M0-9l2.600 5.800 6.400.7-4.800 4.300 1.400 6.200L0 4.800-5.600 8l1.400-6.200L-9-2.500l6.400-.7z" fill={n >= FREE ? YELLOW : '#fff'} stroke={n >= FREE ? INK : '#aab2cf'} strokeWidth="1.400" strokeLinejoin="round" />
  </g>
)
const Cart = ({ x, y, n, k }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-26-9h6l4 15h24l5-12h-31" fill="none" stroke={INK} strokeWidth="1.800" strokeLinejoin="round" />
    <circle cx="-13" cy="10" r="2" fill={INK} /><circle cx="6" cy="10" r="2" fill={INK} />
    {[-13, 0].map((g, i) => <rect key={g} x={g} y="-6" width="10" height="10" rx="1.500" fill={i < n ? TEA : '#fff'} stroke={i < n ? INK : '#aab2cf'} strokeWidth="1.300" />)}
  </g>
)

// The helper stands at the side of the way and calls the number of the counter. A load balancer is a bar that every request goes through.
function Helper({ L, sim, skin }) {
  if (skin === 'computer') {
    const h = L.tall ? 20 : 24
    return <g><rect x="4" y={L.lane - h / 2} width={L.W - 8} height={h} rx="6" fill="#fff" stroke={INK} strokeWidth="2" /><text x={L.W / 2} y={L.lane + 5} className="s-small" style={{ fontSize: L.tall ? 13 : 16 }}>Load balancer</text></g>
  }
  const last = sim.people.filter((p) => p.phase === 'come').reduce((a, b) => (!a || b.t < a.t ? b : a), null)
  const x = L.tall ? 21 : 46
  const y = L.lane - 4
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${L.s * 1.05})`}>
        <path d="M8 6l17-9" stroke={SKIN} strokeWidth="5.500" strokeLinecap="round" />
        <path d="M-14 21v-8a14 14 0 0 1 28 0v8z" fill={YELLOW} stroke={INK} strokeWidth="1.800" />
        <circle cy="-9" r="9.500" fill={SKIN} stroke={INK} strokeWidth="1.500" />
        <path d="M-12-12h24M-9-13q9-12 18 0z" fill={GREEN} stroke={INK} strokeWidth="1.800" strokeLinejoin="round" />
        <path d="M-3-8v1M3-8v1M-3-4q3 3 6 0" stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" />
      </g>
      {last && <g transform={`translate(${x} ${y + (L.tall ? 34 : 42)})`}><rect x={L.tall ? -18 : -38} y="-11" width={L.tall ? 36 : 76} height="22" rx="8" fill="#fff" stroke={COLORS[last.id]} strokeWidth="2" /><text y="5" className="s-small" style={{ fontSize: 14 }}>{L.tall ? `${NAMES[last.id][0]}: ${last.counter.place + 1}` : `${NAMES[last.id]}: ${last.counter.place + 1}`}</text></g>}
    </g>
  )
}

function Sign({ L, sim, skin }) {
  const say = words[skin]
  const w = L.tall ? 266 : L.W - 8
  return (
    <g>
      <rect x="4" y="4" width={w} height={L.tall ? 22 : 28} rx="4" fill={skin === 'shop' ? '#ffb02e' : '#cbd6ff'} stroke={INK} strokeWidth="2" />
      <text x={L.tall && sim.rush ? 73 : L.tall ? 137 : 430} y={L.tall ? 20 : 24} className="s-small" style={{ fontSize: L.tall ? (sim.rush ? 10.5 : 14) : 17 }}>{say.rule}</text>
      {sim.rush && <text x={L.tall ? 211 : 770} y={L.tall ? 20 : 24} className="s-small" style={{ fontSize: L.tall ? 14 : 17, fill: '#a3231a' }}>{say.rush}</text>}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const L = layout(tall, sim)
  const before = seen.current
  const now = new Map()
  const drawn = []
  for (const p of sim.people) {
    const old = before.get(p.id)
    const c = p.counter
    let to
    let from = old?.from
    if (p.phase === 'come') {
      const ahead = sim.people.filter((o) => o.phase === 'come' && o.counter === c && (o.t > p.t || (o.t === p.t && o.id < p.id))).length
      const place = c.line.length + (c.at ? 1 : 0) + ahead
      const end = place ? lineSpot(L, c, place - 1) : atSpot(L, c)
      if (p.turned !== old?.turned && old) from = p.turned && old.phase !== 'sit' && old.phase !== 'back' ? { x: old.x, y: old.y } : null
      else if (old?.phase !== 'come') from = null
      to = from ? along([from, end], p.t) : along(wayIn(L, p, end), p.t)
    } else if (p.phase === 'line') to = lineSpot(L, c, c.line.indexOf(p))
    else if (p.phase === 'serve' || p.phase === 'look') to = atSpot(L, c)
    else if (p.phase === 'back') to = along(wayBack(L, p, p.last), p.t)
    else to = seatSpot(L, p)
    // Nobody jumps: when the place to go changes, people walk there.
    const far = old && playing ? Math.hypot(to.x - old.x, to.y - old.y) : 0
    const at = far ? mix(old, to, Math.min(p.phase === 'come' || p.phase === 'back' ? 0.35 : 0.2, (tall ? 9 : 14) / far)) : to
    now.set(p.id, { ...at, from, turned: p.turned, phase: p.phase })
    drawn.push({ p, at, walks: p.phase === 'come' || p.phase === 'back' || far > 1 })
  }
  makeRoom(L, drawn, before, playing)
  drawn.forEach((d) => { now.get(d.p.id).aside = d.aside })
  seen.current = now
  const helper = sim.slots > 1
  const book = sim.keep === 'book'
  const places = Array.from({ length: sim.slots }, (_, i) => i).filter((i) => !sim.counters.some((c) => c.place === i))
  const seats = Array.from({ length: sim.places }, (_, i) => i)
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role="img" aria-label={step.title}>
      <Sign {...{ L, sim, skin }} />
      {places.map((i) => <g key={i}><rect x={L.x(i) - (L.w - 14) / 2} y={L.table - 34} width={L.w - 14} height={34 + L.tableH} rx="8" fill="none" stroke="#aab2cf" strokeWidth="2" strokeDasharray="6 5" /><text x={L.x(i)} y={L.table - 3} className="s-small s-soft" style={{ fontSize: tall ? 11.5 : 14 }}>{words[skin].free}</text></g>)}
      {sim.keep === 'copy' && sim.counters.map((c) => <Telling key={c.place} {...{ c, L }} />)}
      {book && sim.counters.map((c) => {
        if (c.at?.phase !== 'look') return null
        // From the counter to the book, between two heads.
        const x = L.x(c.place) + Math.min(L.w / 2 - 3, tall ? 76 : 140)
        const up = tall ? between(x, 20, 262) : x
        return <path key={c.place} d={`M${L.x(c.place) + 40} ${L.table + 8}H${x}V${tall ? L.rail - 1 : L.rail}H${tall ? up : L.book.x + 6}${tall ? `V${L.book.y + L.book.h}` : ''}`} stroke={sim.bookAway ? RED : COLORS[c.at.id]} strokeWidth="2.500" strokeDasharray="5 4" fill="none" />
      })}
      {sim.counters.map((c) => <Mind key={c.place} {...{ c, L, sim, skin }} />)}
      {sim.counters.map((c) => <Counter key={c.place} {...{ c, L, sim, skin }} />)}
      {book && <Book {...{ L, sim, skin }} />}
      {seats.map((id) => <Seat key={id} id={id} p={sim.people.find((p) => p.id === id)} {...{ L, sim, skin }} />)}
      {helper && skin === 'shop' && <Helper {...{ L, sim, skin }} />}
      {drawn.sort((a, b) => a.at.y - b.at.y).map(({ p, at, aside }) => {
        if (skin === 'computer' && p.phase === 'sit') return null
        const y = Math.max(at.y + aside.y, L.at - 1) // nobody stands on the counter
        const hidden = helper && Math.abs(y - L.lane) < (tall ? 20 : 28) // inside the load balancer
        return <g key={p.id} transform={`translate(${between(at.x + aside.x, 15 * L.s, L.W - 21 * L.s)} ${y}) scale(${L.s})`}><Person {...{ p, sim, skin, hidden }} /></g>
      })}
      {helper && skin === 'computer' && <Helper {...{ L, sim, skin }} />}
    </svg>
  )
}
