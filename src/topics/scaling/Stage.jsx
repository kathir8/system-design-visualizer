import { useRef } from 'react'
import { GO } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const WATER = '#2f9be8'
const TANK = '#2b3052'
const COLORS = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#c25e00', '#147a94']

const words = {
  shop: { place: 'Water shop', tank: 'Tank', job: { pot: 'Pots', tub: 'Tubs' }, street: 'Street', closed: 'Closed', change: 'New size', free: 'Free place', festival: 'Temple festival', book: 'Book', day: 'Day', line: 'Line', all: 'One book' },
  computer: { place: 'Servers', tank: 'Server', job: { pot: 'Small', tub: 'Reports' }, street: 'Group', closed: 'Stopped', change: 'New size', free: 'Free place', festival: 'Exam results', book: 'Memory', day: 'Day', line: 'Line', all: 'Database' },
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const between = (n, low, high) => Math.min(high, Math.max(low, n))

const lengthOf = (path) => path.slice(1).reduce((n, p, i) => n + Math.hypot(p.x - path[i].x, p.y - path[i].y), 0)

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

// The place of everything, wide for laptops and tall for phones. Every tank has its own field:
// the tank on top, then the people at the taps, then the way out, then the line.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, sim) {
  const n = sim.slots
  const cols = tall ? Math.min(n, 2) : n
  const rows = Math.ceil(n / cols)
  const [W, H] = tall ? [380, 510] : [860, 480]
  const few = Boolean(sim.homes) // only a few people: draw everything larger
  const top = tall ? (few && rows === 1 ? 130 : 100) : 40
  const gate = tall ? 486 : 454
  const w = W / cols
  const lane = gate - (tall ? 32 : 46) // from the helper to the tanks
  const h = (n === 1 ? gate - 20 - top : lane - (tall ? 10 : 16) - top) / rows
  const tankH = tall ? (rows > 1 ? 50 : 96) : few ? 142 : 108
  // The book stands beside its tank, and both together are in the middle of the field.
  const bookW = sim.book === 'own' ? (tall ? 60 : n > 2 ? 74 : 92) : 0
  const aside = bookW && bookW + (tall ? 8 : 14)
  const room = w - (tall ? 46 : 44) - aside
  const most = Math.max(sim.trying ? 4 : 1, ...sim.tanks.map((t) => t.taps))
  const s = Math.min(tall ? (rows > 1 ? 0.58 : n > 1 && !few ? 0.8 : 0.95) : few ? 1.25 : 1.15, room / most / 40)
  const gap = Math.min(46 * s, room / most)
  const small = tall ? (n > 2 ? 62 : 66) : 82 // no tank is narrower than its name
  const wideTank = Math.max(most * gap + 6, small)
  const cells = Array.from({ length: n }, (_, i) => {
    const x0 = (i % cols) * w
    const y0 = top + Math.floor(i / cols) * h
    const cx = x0 + w / 2 - aside / 2
    const tapY = y0 + tankH
    const spotY = tapY + 25 * s + 4
    const outY = spotY + 40 * s
    const side = n === 1 ? 0 : i % cols < cols / 2 ? -1 : 1
    const wide = Math.min(w - (tall && rows > 1 ? 40 : 30), 620)
    const step = 38 * s
    const per = Math.floor(wide / step)
    const lineY = outY + 40 * s
    // In two columns the line stays at the outer side, so the way in the middle is free.
    const lineX = x0 + w / 2 - ((per - 1) * step) / 2 + (rows > 1 ? side * 9 : 0)
    const deep = Math.max(1, Math.floor((y0 + h - lineY - 14 * s) / (40 * s)) + 1)
    return { x0, y0, w, h, cx, bookX: x0 + w / 2 + (wideTank + aside - bookW) / 2, tapY, spotY, outY, side, per, step, lineX, lineY, rowH: 40 * s, most: per * deep, outer: i % cols === 0 || i % cols === cols - 1, below: Math.floor(i / cols) < rows - 1, col: i % cols }
  })
  return { W, H, tall, n, cols, s, tankH, gap, cells, gate, lane, top, small, bookW, speed: (tall ? (few ? 110 : 200) : few ? 170 : 240) * GO }
}

const lineSpot = (c, i) => {
  const row = Math.floor(i / c.per)
  const k = i % c.per
  return { x: c.lineX + (row % 2 ? c.per - 1 - k : k) * c.step, y: c.lineY + row * c.rowH }
}
const tapSpot = (L, c, taps, i) => ({ x: c.cx + (i - (taps - 1) / 2) * L.gap, y: c.spotY })

// How far people stay from the helper, who stands in the middle.
const apart = (L) => (L.tall ? 17 : 22) + 28 * L.s
const isRight = (L, c) => c.col >= L.cols / 2

function wayIn(L, c, end, skin) {
  const mid = L.W / 2
  if (L.n === 1) return [{ x: mid, y: L.gate }, end]
  const right = isRight(L, c)
  // Requests go through the load balancer. People stop beside the helper, and the ones for the right side walk past.
  const first = skin === 'computer'
    ? [{ x: mid, y: L.gate }, { x: mid + (right ? 1 : -1) * (L.tall ? 26 : 38), y: L.lane }]
    : [{ x: mid - apart(L), y: L.gate }, ...(right ? [{ x: mid + apart(L), y: L.gate }] : []), { x: mid + (right ? 1 : -1) * apart(L), y: L.lane }]
  // The upper tanks on a phone are reached through the middle, each side in its own lane.
  const up = mid + (right ? 9 : -15)
  // The way to a tank behind the helper goes up beside the helper first, and then over.
  const behind = skin === 'shop' && !c.below && (right ? end.x < mid + apart(L) : end.x > mid - apart(L))
  if (behind) return [...first, { x: first.at(-1).x, y: L.lane - 62 * L.s }, end]
  return c.below ? [...first, { x: first.at(-1).x, y: L.lane - 14 }, { x: up, y: L.lane - 46 }, { x: up, y: end.y }, end] : [...first, { x: end.x, y: L.lane }, end]
}
// Everybody walks the first half of the way together, all with the same speed.
function comeAt(L, c, end, t, skin) {
  const way = wayIn(L, c, end, skin)
  if (t < 0.5) return mix({ x: L.tall ? 20 : 110, y: L.gate }, way[0], t * 2)
  // A short way and a long way are walked with the same speed, so nobody walks through anybody.
  const own = lengthOf(way)
  const longest = Math.max(own, ...L.cells.map((o) => lengthOf(wayIn(L, o, lineSpot(o, 0), skin))))
  return along(way, (t * 2 - 1) * longest / own)
}

// From a closed tank to another one. On a phone the way to the other row goes through the middle, not over a tank.
// When people stand in a line there, the way goes around the line and joins it at its end.
function wayOver(L, from, end, low) {
  const row = (y) => L.cells.findLastIndex((c) => y > c.tapY && c.col === 0)
  if (!L.tall || row(from.y) === row(end.y)) return low ? [from, { x: from.x, y: low }, { x: end.x, y: low }, end] : [from, end]
  const x = L.W / 2 - 3
  const y = low || end.y
  return [from, { x, y: from.y }, { x, y }, { x: end.x, y }, end]
}

// Nobody walks through anybody: whoever walks makes room, one to each side of the way.
function makeRoom(L, drawn, before, playing) {
  const near = 25 * L.s
  const all = drawn.filter((d) => d.shown > 0.3)
  for (const d of all) {
    const old = before.get(d.p.id)
    d.vx = old ? d.at.x - old.x : 0
    d.vy = old ? d.at.y - old.y : 0
  }
  for (const d of drawn) {
    const want = { x: 0, y: 0 }
    if (d.walks && d.shown > 0.3) {
      for (const o of all) {
        const gap = { x: d.at.x - o.at.x, y: d.at.y - o.at.y }
        if (o === d || Math.abs(gap.x) >= near || Math.abs(gap.y) >= near) continue
        // People who meet from the top and the bottom step to the left and right, all others up and down.
        const [to, other] = Math.abs(d.vy - o.vy) > Math.abs(d.vx - o.vx) ? ['x', 'y'] : ['y', 'x']
        const need = Math.sqrt(near * near - gap[other] * gap[other])
        want[to] += ((d.p.id < o.p.id ? -need : need) - gap[to]) / (o.walks ? 2 : 1)
      }
    }
    const old = playing && before.get(d.p.id)?.aside
    const ease = (key) => { const goal = between(want[key], -1.6 * near, 1.6 * near); return old ? old[key] + between(goal - old[key], -3 * L.s, 3 * L.s) : goal }
    d.aside = { x: ease('x'), y: ease('y') }
  }
}

function wayOut(L, c, from, way) {
  const side = c.side || way // out at the outer side
  const down = { x: from.x, y: c.outY }
  if (c.outer) return [from, down, { x: side < 0 ? 18 : L.W - 18, y: c.outY }]
  // The tanks in the middle: out between two tanks, to the back.
  const x = side < 0 ? c.x0 + 3 : c.x0 + c.w - 3
  return [from, down, { x, y: c.outY }, { x, y: L.top + 6 }]
}

// ---- people, or requests

function Pot({ kind, fill, color }) {
  if (kind === 'drum') return <g transform="translate(20 0)"><rect x="-15" y="-16" width="30" height="38" rx="4" fill="#fff" stroke={INK} strokeWidth="2" /><rect x="-13" y={20 - 34 * fill} width="26" height={34 * fill} fill={WATER} /><path d="M-15-4h30M-15 9h30" stroke={INK} strokeWidth="2" /></g>
  if (kind === 'tub') return <g transform="translate(15 7)"><path d="M-13-8h26l-4 17H-9z" fill="#fff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />{fill > 0 && <path d={`M${-9 - 4 * fill} ${9 - 15 * fill}h${18 + 8 * fill}L9 8H-9z`} fill={WATER} />}</g>
  // A kudam: a round pot with a narrow neck.
  return (
    <g transform="translate(13 6)">
      <path d="M-4-9h8l-1.5 4C8-3 9 1 8 4 7 8 4 9 0 9S-7 8-8 4C-9 1-8-3-2.500-5z" fill={fill ? '#cfe8fb' : '#fff'} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      {fill > 0 && <path d={`M-7 ${7 - 9 * fill}h14L6 6Q3 8 0 8T-6 6z`} fill={color ?? WATER} />}
    </g>
  )
}

function Person({ p, sim, skin, sad }) {
  const color = COLORS[(p.who ? p.who - 1 : sim.route === 'street' ? p.street : p.id) % (p.who ? 6 : sim.route === 'street' ? 3 : 6)]
  const fill = sim.progress(p)
  const number = p.who && <text y={skin === 'shop' ? 12 : 5} x={skin === 'shop' ? -4 : 0} className="page-number" style={{ fontSize: skin === 'shop' ? 13 : 15, fill: '#fff' }}>{p.who}</text>
  if (skin === 'computer') {
    const big = p.kind !== 'pot'
    const r = p.kind === 'drum' ? 19 : 14
    return (
      <g>
        {big ? <rect x={-r + 2} y={-r - 1} width={r * 2 - 4} height={r * 2 + 2} rx="3" fill={color} stroke={sad ? RED : '#fff'} strokeWidth={sad ? 2.4 : 1.4} />
          : <rect x="-15" y="-11" width="30" height="22" rx="3" fill={color} stroke={sad ? RED : '#fff'} strokeWidth={sad ? 2.4 : 1.4} />}
        {p.phase === 'go' && !p.who ? <path d={p.full ? 'M-6 0l4 5 8-9' : 'M-5-5l10 10M5-5L-5 5'} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
          : !p.who && <path d={big ? `M${6 - r} ${-r / 2}h${r * 2 - 12}M${6 - r} 0h${r * 2 - 12}M${6 - r} ${r / 2}h${r - 6}` : 'M-13-9l13 11 13-11'} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />}
        {number}
        {p.phase === 'fill' && <><rect x={-r} y={r + 3} width={r * 2} height="6" rx="3" fill="#dbe3ff" stroke={INK} strokeWidth="1" /><rect x={-r} y={r + 3} width={r * 2 * fill} height="6" rx="3" fill={YELLOW} stroke={INK} strokeWidth="1" /></>}
        <Mark p={p} />
      </g>
    )
  }
  return (
    <g>
      <path d="M-16 20v-7a12 12 0 0 1 24 0v7z" fill={color} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="-4" cy="-9" r="8.5" fill="#8d5a3b" stroke={INK} strokeWidth="1.4" />
      <path d="M-12.500-10q8.500-12 17 0" fill={INK} />
      <path d={sad ? 'M-7-8v1M-1-8v1M-7-3q3-3 6 0' : 'M-7-8v1M-1-8v1M-7-4q3 3 6 0'} stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {number}
      {/* The first pot is already full when somebody comes a second time. */}
      {p.again && <g transform="translate(-34 0)"><Pot kind="pot" fill={1} /></g>}
      <Pot kind={p.kind} fill={fill} />
      <Mark p={p} />
    </g>
  )
}

// Only with a book: did this one get something, or not?
function Mark({ p }) {
  if (!p.who || p.phase !== 'go') return null
  const good = p.full && !p.again
  return <g transform="translate(0 -28)"><circle r="8.5" fill={good ? GREEN : p.full ? RED : '#fff'} stroke={p.full ? '#fff' : RED} strokeWidth="2" />{p.full ? (good ? <path d="M-4 0l3 3 5-6" stroke="#fff" strokeWidth="2.4" fill="none" /> : <text y="4.500" className="page-number" style={{ fontSize: 12, fill: '#fff' }}>2</text>) : <path d="M-3.500-3.500l7 7M3.500-3.500l-7 7" stroke={RED} strokeWidth="2.600" />}</g>
}

// ---- tanks, or servers

function Tank({ t, c, L, sim, skin }) {
  const say = words[skin]
  const { tall, gap } = L
  const w = Math.max(t.taps * gap + 6, L.small)
  const h = L.tankH * (tall && L.n > 2 ? 0.8 + 0.04 * (t.taps - 1) : 0.62 + 0.076 * (t.taps - 1)) - 8
  const y = c.tapY - h
  const band = sim.route === 'street' ? COLORS[t.only] : null
  const name = sim.route === 'job' ? say.job[t.only] : `${band ? say.street : say.tank} ${t.place + 1}`
  const text = t.closed ? (t.closed === 'change' ? say.change : say.closed) : name
  const font = tall ? 12 : 17
  const board = text.length * font * 0.56 + 12
  const chips = skin === 'computer' ? 10 * L.s + 4 : 0
  const mid = y + (h - chips - (band ? 4 : 0)) * 0.5
  return (
    <g>
      {skin === 'shop' ? (
        <g opacity={t.closed ? 0.55 : 1}>
          <rect x={c.cx - w * 0.17} y={y - 6} width={w * 0.34} height="9" rx="3" fill={TANK} stroke={INK} strokeWidth="1.5" />
          <rect x={c.cx - w / 2} y={y} width={w} height={h} rx={Math.min(14, h * 0.24)} fill={TANK} stroke={INK} strokeWidth="2" />
          <path d={[0.2, 0.8].map((k) => `M${c.cx - w / 2 + 3} ${y + h * k}h${w - 6}`).join('')} stroke="#565d85" strokeWidth="2.500" />
          {band && <rect x={c.cx - w / 2 + 2} y={y + h * 0.84} width={w - 4} height="6" fill={band} />}
        </g>
      ) : (
        <g opacity={t.closed ? 0.6 : 1}>
          <rect x={c.cx - w / 2} y={y - 4} width={w} height={h + 4} rx="6" fill={t.closed ? '#c7cede' : '#dbe3ff'} stroke={INK} strokeWidth="2.200" />
          <circle cx={c.cx - w / 2 + 7} cy={y + 2.5} r="3" fill={t.closed ? RED : '#1fae7a'} stroke={INK} strokeWidth="1" />
          {band && <rect x={c.cx - w / 2 + 2} y={c.tapY - chips - 5} width={w - 4} height="4" fill={band} />}
        </g>
      )}
      {t.closed === 'broken' && <path d={`M${c.cx + w * 0.28} ${y + 3}l-7 ${h * 0.2} 9 ${h * 0.2}-8 ${h * 0.25}`} stroke={RED} strokeWidth="3" fill="none" strokeLinejoin="round" />}
      {t.closed && <rect x={c.cx - board / 2} y={mid - font * 0.85} width={board} height={font * 1.5} rx="3" fill={RED} stroke="#fff" strokeWidth="1.500" />}
      <text x={c.cx} y={mid + font * 0.32} className="s-small" style={{ fontSize: font, fill: skin === 'shop' || t.closed ? '#fff' : INK }}>{text}</text>
      {t.spots.map((p, i) => {
        const x = c.cx + (i - (t.taps - 1) / 2) * gap
        const k = L.s
        if (skin === 'computer') return <rect key={i} x={x - gap * 0.36} y={c.tapY - 10 * k - 3} width={gap * 0.72} height={10 * k} rx="2" fill={t.closed ? '#8c95b5' : p ? YELLOW : '#fff'} stroke={INK} strokeWidth="1.300" />
        const spout = x + 13 * k
        const runs = p?.phase === 'fill' && p.left < p.length - 0.3 // when the person stands there
        return (
          <g key={i}>
            {runs && <path d={`M${spout} ${c.tapY + 5 * k}V${c.spotY - 3 * k}`} stroke={WATER} strokeWidth={4 * k} strokeLinecap="round" />}
            <path d={`M${spout - 6 * k} ${c.tapY}h${8 * k}v${7 * k}h${-5 * k}v${-3 * k}h${-3 * k}z`} fill={t.closed ? '#8c95b5' : YELLOW} stroke={INK} strokeWidth="1.200" />
          </g>
        )
      })}
    </g>
  )
}

const FreePlace = ({ c, L, skin }) => (
  <g>
    <rect x={c.cx - c.w * 0.3} y={c.tapY - L.tankH * 0.72} width={c.w * 0.6} height={L.tankH * 0.72} rx="8" fill="none" stroke="#aab2cf" strokeWidth="2" strokeDasharray="6 5" />
    <text x={c.cx} y={c.tapY - L.tankH * 0.36 + 5} className="s-small s-soft" style={{ fontSize: L.tall ? 11 : 15 }}>{words[skin].free}</text>
  </g>
)

// The ticks of one day. The row that was just looked at gets a ring.
function Book({ x, y, w, h, book, homes, look, sim, skin, title }) {
  const cols = homes.length > 3 ? 2 : 1
  const rows = Math.ceil(homes.length / cols)
  const head = 17
  const cell = { w: (w - 6) / cols, h: (h - head - 4) / rows }
  const size = Math.min(w > 70 ? 17 : 13, cell.h * 0.86)
  const fresh = look && sim.time - look.at < 1.4
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={h} rx="4" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d={`M${x - w / 2 + 1} ${y + 4}q0-3 3-3h${w - 8}q3 0 3 3v${head - 4}h${2 - w}z`} fill={skin === 'shop' ? '#ffb02e' : '#cbd6ff'} />
      <text x={x} y={y + 13} className="s-small" style={{ fontSize: w > 70 ? 13.5 : 11.5 }}>{title}</text>
      {homes.map((n, i) => {
        const cx = x - w / 2 + 3 + cell.w * (Math.floor(i / rows) + 0.5)
        const cy = y + head + 2 + cell.h * ((i % rows) + 0.5)
        const mine = fresh && look.who === n
        return (
          <g key={n}>
            {mine && <rect x={cx - cell.w / 2 + 1} y={cy - cell.h / 2 + 0.5} width={cell.w - 2} height={cell.h - 1} rx="4" fill={look.known ? '#fde3e0' : '#dff5ea'} stroke={look.known ? RED : GREEN} strokeWidth="1.500" />}
            <text x={cx - cell.w * 0.2} y={cy + size * 0.35} className="s-small" style={{ fontSize: size, fill: COLORS[n - 1] }}>{n}</text>
            {book.includes(n) ? <path d={`M${cx + 3} ${cy}l3 3.500 6-7.500`} stroke={GREEN} strokeWidth="2.600" fill="none" strokeLinecap="round" /> : <path d={`M${cx + 4} ${cy}h7`} stroke="#c9d1e8" strokeWidth="2" />}
          </g>
        )
      })}
    </g>
  )
}

function Helper({ L, sim, skin }) {
  const x = L.W / 2
  const y = L.gate - (L.tall ? 0 : 2)
  if (skin === 'computer') {
    const w = L.tall ? 84 : 128
    return <g><rect x={x - w / 2} y={y - 12} width={w} height="24" rx="5" fill="#fff" stroke={INK} strokeWidth="2" /><text x={x} y={y + 4.5} className="s-small" style={{ fontSize: L.tall ? 11.5 : 16 }}>Load balancer</text></g>
  }
  const last = sim.people.filter((p) => p.phase === 'come').at(-1)
  const c = last && L.cells[last.tank.place]
  const way = c ? Math.sign(c.x0 + c.w / 2 - x) || 1 : 1
  const k = L.tall ? 0.62 : 0.8
  return (
    <g transform={`translate(${x} ${y - 38 * k - 7}) scale(${k})`}>
      <path d={`M${way * 8} 4l${way * 19}-7`} stroke="#8d5a3b" strokeWidth="6" strokeLinecap="round" />
      <path d="M-14 21v-8a14 14 0 0 1 28 0v8z" fill={YELLOW} stroke={INK} strokeWidth="1.800" />
      <circle cy="-9" r="9.500" fill="#8d5a3b" stroke={INK} strokeWidth="1.500" />
      <path d="M-12-12h24M-9-13q9-12 18 0z" fill={GREEN} stroke={INK} strokeWidth="1.800" strokeLinejoin="round" />
      <path d="M-3-8v1M3-8v1M-3-4q3 3 6 0" stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" />
    </g>
  )
}

// On a phone: everything that got done in the last 10 seconds, one small mark for each.
function Done({ sim, skin }) {
  const per = 22
  return (
    <g>
      <text x="6" y="49" className="s-small" style={{ textAnchor: 'start', fontSize: 13 }}>Done in the last 10 seconds: {sim.rate()}</text>
      {sim.finished.map((f, i) => (
        <g key={i} transform={`translate(${11 + (i % per) * 11.7} ${62 + Math.floor(i / per) * 16}) scale(.55)`}>
          {skin === 'shop' ? <g transform={{ pot: 'translate(-13 -6)', tub: 'scale(.8) translate(-15 -7)', drum: 'scale(.6) translate(-20 -3)' }[f.kind]}><Pot kind={f.kind} fill={1} /></g> : <><rect x="-9" y="-9" width="18" height="18" rx="3" fill={GREEN} /><path d="M-5 0l4 4 6-8" stroke="#fff" strokeWidth="3" fill="none" /></>}
        </g>
      ))}
    </g>
  )
}

function Sign({ L, sim, skin }) {
  const say = words[skin]
  const w = L.tall ? 268 : 852
  const party = sim.festival
  const today = party ? say.festival : sim.sign?.[skin]
  return (
    <g>
      <rect x="4" y="4" width={w} height="26" rx="4" fill={skin === 'shop' ? '#ffb02e' : '#cbd6ff'} stroke={INK} strokeWidth="2" />
      <text x="16" y="22" className="s-small" style={{ textAnchor: 'start', fontSize: L.tall ? 15 : 18 }}>{say.place}</text>
      {today && <text x={L.tall ? 184 : 430} y="22" className="s-small" style={{ fontSize: L.tall ? 15 : 18, fill: '#a3231a' }}>{today}</text>}
      {sim.homes && <text x={L.tall ? 236 : 820} y="22" className="s-small" style={{ fontSize: L.tall ? 15 : 18 }}>{say.day} {sim.day}</text>}
      {party && skin === 'shop' && <path d={`M6 31${' q9 12 18 0'.repeat(Math.floor((w - 4) / 18))}`} fill="none" stroke="#f08a00" strokeWidth="4" strokeLinecap="round" strokeDasharray=".1 5.500" />}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const L = layout(tall, sim)
  const before = seen.current
  const now = new Map()
  const drawn = []
  const more = new Map()
  const helper = sim.slots > 1
  // How far everybody who leaves still has to go. Nobody comes closer than one step to the one in front.
  const outs = new Map()
  const last = {}
  sim.people.filter((p) => p.phase === 'go').map((p) => {
    const c = L.cells[p.tank.place]
    return { p, key: `${p.tank.place} ${c.side || p.way}`, left: lengthOf(wayOut(L, c, tapSpot(L, c, p.of, p.spot), p.way)) - p.t * L.speed } // below 0: already gone
  }).sort((a, b) => a.left - b.left).forEach(({ p, key, left }) => {
    last[key] = Math.max(left, (last[key] ?? -999) + 40 * L.s)
    outs.set(p, last[key])
  })
  for (const p of sim.people) {
    const c = L.cells[p.tank.place]
    const old = before.get(p.id)
    let to
    let from = old?.from
    let low = old?.low
    let shown = 1
    const turns = (p.moved ?? 0) + (p.turned ?? 0)
    if (p.phase === 'come') {
      const ahead = sim.people.filter((o) => o.phase === 'come' && o.tank === p.tank && (o.t > p.t || (o.t === p.t && o.id < p.id))).length
      const place = p.tank.line.length + ahead
      const end = lineSpot(c, Math.min(place, c.most - 1))
      if (turns) {
        // From the closed tank straight over to the other one.
        if (old && old.turns !== turns) {
          from = { x: old.x, y: old.y }
          const deep = Math.max(...sim.tanks.map((t) => Math.ceil(t.line.length / L.cells[t.place].per)))
          low = deep && Math.min(c.lineY + deep * c.rowH, tall ? c.y0 + c.h - 12 * L.s : L.lane - 14)
        }
        if (old?.hidden) shown = between(p.t * 12, 0, 1) // comes out of "+N more"
        to = along(wayOver(L, from ?? lineSpot(c, 0), end, low), p.t)
      } else {
        to = comeAt(L, c, end, p.t, skin)
        shown = between(p.t * 12, 0, 1)
        if (skin === 'computer' && helper && Math.abs(to.x - L.W / 2) < (tall ? 44 : 66) + 15 * L.s && Math.abs(to.y - L.gate) < 14 + 15 * L.s) shown = 0 // inside the load balancer
      }
      // The line is full: this one becomes a part of "+N more".
      if (place >= c.most) shown *= between((1 - p.t) * 4, 0, 1)
    } else if (p.phase === 'line') {
      const i = p.tank.line.indexOf(p)
      if (i >= c.most) {
        // Not drawn, but when this one walks to another tank, the way starts here.
        more.set(p.tank, i - c.most + 1)
        now.set(p.id, { ...lineSpot(c, c.most - 1), hidden: true, turns })
        continue
      }
      to = lineSpot(c, i)
    } else if (p.phase === 'go') {
      // Everybody leaves with the same speed, and is gone at the end of the way.
      const way = wayOut(L, c, tapSpot(L, c, p.of, p.spot), p.way)
      const long = lengthOf(way)
      const far = 1 - Math.min(long, outs.get(p)) / long
      if (far >= 1) continue
      to = along(way, far)
      shown = between((1 - Math.max(far, p.t)) * 8, 0, 1)
    } else to = tapSpot(L, c, p.tank.taps, p.spot)
    // In the line and at the tap people walk to their place, they do not jump.
    const walk = old && playing && !(p.phase === 'come' && !turns)
    // Nobody moves more than a small step in one picture, also when the place they walk to changes.
    const far = old && playing ? Math.hypot(to.x - old.x, to.y - old.y) : 0
    const at = far ? mix(old, to, Math.min(walk ? (p.phase === 'go' ? 0.3 : 0.2) : 1, (tall ? 16 : 26) / far)) : to
    now.set(p.id, { ...at, from, low, turns, hidden: old?.hidden && p.phase === 'come' })
    drawn.push({ p, at, shown, walks: p.phase === 'come' || p.phase === 'go' || far > 1 })
  }
  makeRoom(L, drawn, before, playing)
  drawn.forEach((d) => { now.get(d.p.id).aside = d.aside })
  seen.current = now
  const homesOf = (t) => [1, 2, 3, 4, 5, 6].filter((n) => sim.route !== 'street' || (n - 1) % 3 === t.only)
  const say = words[skin]
  const bookH = L.tankH - (tall ? 2 : 6)
  const shared = sim.book === 'one' && { x: L.W / 2, y: L.cells[0].tapY - bookH, w: tall ? 66 : 104, h: bookH }
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role="img" aria-label={step.title}>
      <Sign {...{ L, sim, skin }} />
      {L.cells.map((c, i) => !sim.tanks.some((t) => t.place === i) && <FreePlace key={i} {...{ c, L, skin }} />)}
      {shared && sim.tanks.map((t) => { const c = L.cells[t.place]; return <path key={t.place} d={`M${c.cx} ${c.tapY - 24}H${shared.x}`} stroke={INK} strokeWidth="2" strokeDasharray="4 4" /> })}
      {sim.tanks.map((t) => <Tank key={t.place} t={t} c={L.cells[t.place]} {...{ L, sim, skin }} />)}
      {sim.book === 'own' && sim.tanks.map((t) => { const c = L.cells[t.place]; return <Book key={t.place} x={c.bookX} y={c.tapY - bookH} w={L.bookW} h={bookH} book={t.book} homes={homesOf(t)} look={t.look} title={say.book} {...{ sim, skin }} /> })}
      {shared && <Book {...shared} book={sim.shared} homes={homesOf()} look={sim.tanks.map((t) => t.look).filter(Boolean).sort((a, b) => b.at - a.at)[0]} title={say.all} {...{ sim, skin }} />}
      {helper && skin === 'shop' && <Helper {...{ L, sim, skin }} />}
      {!sim.homes && tall && <Done {...{ sim, skin }} />}
      {drawn.filter((d) => d.shown > 0).map(({ p, at, shown, aside }) => <g key={p.id} transform={`translate(${at.x + aside.x} ${at.y + aside.y}) scale(${L.s})`} opacity={shown}><Person {...{ p, sim, skin }} sad={sim.sad(p)} /></g>)}
      {helper && skin === 'computer' && <Helper {...{ L, sim, skin }} />}
      {[...more].map(([t, n]) => { const c = L.cells[t.place]; const at = lineSpot(c, c.most - 1); return <text key={t.place} x={between(at.x, 40, L.W - 40)} y={at.y + c.rowH * 0.85} className="s-small s-bad s-line">+{n} more</text> })}
    </svg>
  )
}
