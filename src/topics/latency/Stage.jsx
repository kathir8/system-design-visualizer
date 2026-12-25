import { useRef } from 'react'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0']
// The colour of each part of the time. Waiting is red, because nobody wants it.
const PART = { road: '#7f93e6', hand: '#8a4bd0', wait: RED, work: YELLOW }
const SLOTS = 30 // places on the rope

const words = {
  shop: {
    place: 'Iron shop', pile: 'Pile', count: 'Clothes in the last 10 seconds', rope: 'Done in the last 10 seconds', of: 'of',
    parts: { road: 'Road', hand: 'Counting', wait: 'Waiting', work: 'Ironing' },
    names: { home: 'Home', one: 'Home 1', many: 'Wedding hall' }, average: 'Average', slowest: 'Slowest',
  },
  computer: {
    place: 'Server', pile: 'Line', count: 'Data in the last 10 seconds', rope: 'Done in the last 10 seconds', of: 'of',
    parts: { road: 'Network', hand: 'Sending', wait: 'Waiting', work: 'Work' },
    names: { home: 'Phone', one: 'Video call', many: 'Film' }, average: 'Average', slowest: 'Slowest',
  },
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Left = ({ x, y, size = 13, soft, bad, children }) => <text x={x} y={y} className={`s-small ${soft ? 's-soft' : ''} ${bad ? 's-bad' : ''}`} style={{ textAnchor: 'start', fontSize: size }}>{children}</text>
const seconds = (n) => `${n.toFixed(1)}s`

// The place of everything, wide for laptops and tall for phones. The road is as long as the trip takes,
// so a shop that is near has more room for the people inside.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, sim) {
  const n = sim.homes.length
  if (tall) {
    const gap = 372 / n
    const lane = sim.travel * 46
    const top = 150
    const floor = 408 - lane
    const roomy = lane < 80
    return {
      box: [380, 510], tall, roomy, size: Math.min(0.62, (gap - 8) / 104), body: n > 3 ? 0.5 : 0.63, lane,
      bar: { x: 4, y: 4, w: 268, h: 64, font: 11, total: 40, thick: 13, legend: 15 },
      rope: { x: 4, w: 268, title: 84, rows: [92, 115], per: 15, font: 12, s: 0.68 },
      house: { x: 4, y: top, w: 372, h: floor - top, roof: 20 },
      homes: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: 446 })),
      door: (at) => ({ x: at.x, y: 402 }), wall: (at) => ({ x: at.x, y: floor + 17 }), side: [n > 3 ? 21 : n === 2 ? 36 : 28, 0], pair: [n > 3 ? 10 : n === 2 ? 21 : 14, 0],
      pile: roomy ? { x: 12, y: top + 42, cols: 5, w: 20, h: 23, s: 0.76 } : { x: 12, y: top + 40, cols: 7, w: 14.8, h: 13.6, s: 0.5 },
      pileName: { x: 62, y: top + 35, font: 12 },
      place: { x: 118, y: top + 24, w: 254, h: floor - top - 28 },
    }
  }
  const gap = 292 / n
  const lane = sim.travel * 147
  const roomy = lane < 300
  const w = roomy ? 440 : 268
  const left = (860 - 104 - lane - w) / 2
  const house = { x: left + 104 + lane, y: 102, w, h: 292, roof: 30 }
  return {
    box: [860, 480], tall, roomy, size: [1.05, 1.05, 0.72, 0.5][n - 1], body: n > 3 ? 0.7 : n > 2 ? 0.9 : 1, lane,
    bar: { x: 10, y: 8, w: 840, h: 82, font: 14, total: 60, thick: 18, legend: 19 },
    rope: { x: 10, w: 840, title: 418, rows: [427], per: SLOTS, font: 14, s: 1 },
    house,
    homes: Array.from({ length: n }, (_, i) => ({ x: left + 50, y: 102 + gap * (i + 0.5) - 16 })),
    door: (at) => ({ x: left + (n === 2 ? 130 : 112), y: at.y + 6 }), wall: (at) => ({ x: house.x - 26, y: at.y + 6 }), side: [0, n > 3 ? 16 : 21], pair: [0, 0],
    pile: roomy ? { x: house.x + 12, y: house.y + 60, cols: 5, w: 29, h: 32, s: 1.08 } : { x: house.x + 10, y: house.y + 60, cols: 4, w: 25, h: 28, s: 0.92 },
    pileName: { x: house.x + (roomy ? 84 : 60), y: house.y + 50, font: 14 },
    place: roomy ? { x: house.x + 168, y: house.y + 38, w: 264, h: 248 } : { x: house.x + 118, y: house.y + 38, w: 144, h: 248 },
  }
}

// Where each place of work is, and how large it is drawn. Tables come first, a big machine takes the rest.
function placesOf(L, sim) {
  const { x, y, w, h } = L.place
  const list = sim.stations
  const tables = list.filter((s) => s.kind === 'table').length
  const press = list.length > tables
  // A person with a table needs 130 x 62, or 60 x 82 if the person stands behind the table.
  const behind = L.tall && !L.roomy
  const cols = behind ? 4 : L.roomy ? (tables > 1 ? 2 : 1) : 1
  const rows = Math.ceil(tables / cols)
  const free = press && !behind ? h * 0.36 : h
  const cell = { w: w / (behind ? 4 : cols), h: free / Math.max(rows, 1) }
  const s = behind ? 1 : Math.min(cell.w / 132, cell.h / 66, L.tall ? 1.25 : 1.5)
  let k = 0
  return list.map((p) => {
    if (p.kind === 'table') {
      const i = k++
      const at = { x: x + ((i % cols) + 0.5) * cell.w, y: y + (Math.floor(i / cols) + 0.5) * cell.h }
      return { at, s, behind, spot: behind ? { x: at.x, y: at.y + 17 } : { x: at.x + 27 * s, y: at.y + 2 * s } }
    }
    if (behind) return { box: { x: x + tables * cell.w, y, w: w - tables * cell.w, h } }
    const top = tables ? y + free + 4 : y + h * 0.1
    return { box: { x, y: top, w, h: tables ? h - free - 4 : h * 0.8 } }
  })
}

// The places inside the big machine.
function slotsOf(s, { box }) {
  const cols = Math.ceil(s.size / 2)
  const cw = (box.w - 20) / cols
  const ch = (box.h - 42) / 2
  return Array.from({ length: s.size }, (_, i) => ({ x: box.x + 10 + cw * ((i % cols) + 0.5), y: box.y + 28 + ch * (Math.floor(i / cols) + 0.5), w: cw - 5, h: ch - 5 }))
}

const Face = ({ sad, r = 9 }) => (
  <g>
    <circle r={r} fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={sad ? 'M-3-2v1M3-2v1M-3 5q3-4 6 0' : 'M-3-2v1M3-2v1M-3 3q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)

// A shirt or a folded silk saree. In the computer: a small request, or a request for a big report.
function Item({ kind, who, skin, done }) {
  const color = CLOTHES[who]
  if (skin === 'computer') {
    // The question is an envelope. The report itself comes only after the work.
    if (kind === 'silk' && done) return <g><rect x="-10" y="-11" width="20" height="22" rx="2" fill="#fff" stroke={color} strokeWidth="3" /><path d="M-5 6v-5M0 6v-11M5 6v-8" stroke={INK} strokeWidth="3" /></g>
    return (
      <g transform={kind === 'small' ? 'scale(.6)' : undefined}>
        <rect x="-12" y="-8" width="24" height="17" rx="3" fill={color} stroke="#fff" strokeWidth="1" />
        <path d={done ? 'M-5 0l4 4 7-7' : 'M-11-7l11 9 11-9'} stroke="#fff" strokeWidth={done ? 2.6 : 1.7} fill="none" strokeLinecap="round" />
      </g>
    )
  }
  // A handkerchief with its own paper slip.
  if (kind === 'small') return <g><path d="M-8-6H6V8H-8z" fill={color} stroke={INK} strokeWidth="1.4" /><path d={done ? 'M-1-6V8' : 'M-6-3l4 3-3 4M3-3L1 1l3 3'} stroke="#fff" strokeWidth="1.4" fill="none" /><rect x="3" y="-11" width="8" height="8" fill="#fff" stroke={INK} strokeWidth="1.2" /></g>
  if (kind === 'silk') return <g><rect x="-11" y="-10" width="22" height="20" rx="3" fill={color} stroke={INK} strokeWidth="1.4" /><path d="M-10 5h20M-10-5h20" stroke={YELLOW} strokeWidth="3" /><path d="M-7 0h.1M0 0h.1M7 0h.1" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />{!done && <path d="M-7-8l4 3-4 4M7 8L3 4l4-4" fill="none" stroke="#fff" strokeWidth="1.6" />}</g>
  return (
    <g>
      <path d="M-5-10L-12-5l3 6 3-2V10H6V-1l3 2 3-6L5-10Q0-6-5-10z" fill={color} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      {/* Lines are creases. After ironing they are gone. */}
      {!done && <path d="M-3-2l3 2-3 3M3 1l-2 2 2 3" fill="none" stroke="#fff" strokeWidth="1.3" />}
    </g>
  )
}
const Badge = ({ n, left }) => <g transform={`translate(${left ? -11 : 11} -9)`}><circle r="7.5" fill="#fff" stroke={INK} strokeWidth="1.4" /><text y="4" className="page-number" style={{ fontSize: 11 }}>{n}</text></g>

const Cycle = ({ color, back }) => (
  <g transform={`scale(${back ? -1 : 1} 1)`} strokeLinecap="round" strokeLinejoin="round">
    <g fill="none" stroke={INK} strokeWidth="1.8"><circle cx="-11" cy="10" r="6.5" /><circle cx="11" cy="10" r="6.5" /><path d="M-11 10L-4 1H7L0 10H-11M7 1l4 9M7 1l1-4h3" /></g>
    <path d="M-5 1L-1-10 7-4M-4 1l5 5-1 4" fill="none" stroke={color} strokeWidth="4.5" />
    <g transform="translate(0 -15) scale(.62)"><Face /></g>
  </g>
)

// Clothes that are ready at the same moment go back to one home together, with one cycle.
function together(trips) {
  const out = []
  for (const t of trips) {
    const same = t.phase === 'back' && out.find(([o]) => o.phase === 'back' && o.who === t.who && o.t === t.t)
    if (same) same[1] += t.pieces
    else out.push([t, t.pieces])
  }
  return out
}

// The person at the door who counts, only in the pictures about counting.
function Counter({ x, y, s, busy }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-17 26a17 20 0 0 1 34 0z" fill={busy ? '#8a4bd0' : '#e3d9c0'} stroke={INK} strokeWidth="1.6" />
      <circle cy="-3" r="11" fill="#8d5a3b" /><path d="M-11-6q11-13 22 0" fill="none" stroke={INK} strokeWidth="4" />
      <path d={busy ? 'M-4-2v2M4-2v2M-3 4q3 2 6 0' : 'M-6-1h4M2-1h4M-3 4q3 3 6 0'} stroke="#fff" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    </g>
  )
}

function Traveller({ t, n, x, y, skin, L }) {
  const back = t.phase === 'back'
  const { shopView } = L
  const badge = n > 1 && <Badge n={n} left={shopView && !back} />
  if (t.phase !== 'go' && !back && t.phase !== 'hand') return null
  const count = t.phase === 'hand' && `${Math.min(t.pieces, Math.floor(t.t * t.pieces) + 1)} ${words[skin].of} ${t.pieces}`
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`scale(${L.body})`}>
        {shopView ? <><Cycle color={CLOTHES[t.who]} back={back} /><g transform={`translate(${back ? 15 : -15} -8) scale(.85)`}><Item {...{ skin }} kind={t.kind} who={t.who} done={back} />{badge}</g></>
          : <g transform="scale(1.25)"><Item {...{ skin }} kind={t.kind} who={t.who} done={back} />{badge}</g>}
      </g>
      {count && <text x={L.tall ? 28 : 0} y={L.tall ? 5 : -30} className="s-small s-line" style={L.tall ? { textAnchor: 'start' } : { fontSize: 15 }}>{count}</text>}
    </g>
  )
}

function Home({ i, at, L, sim, skin }) {
  const h = sim.homes[i]
  const sad = sim.sad(i)
  const away = h.crowd ? null : sim.away(i)
  const time = away ?? h.last
  const color = CLOTHES[i]
  const below = 42 * L.size + (L.tall ? 13 : 16)
  const names = words[skin].names
  const beside = !L.tall && sim.homes.length > 3 // no room for a second line
  const wide = h.name === 'many' // the wedding hall, or the laptop with the film
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size}) translate(-50 -42)`}>
        {skin === 'computer' ? (wide
          ? <><rect x="8" y="8" width="84" height="60" rx="5" fill={INK} /><rect x="13" y="13" width="74" height="50" rx="2" fill="#fff" /><path d="M42 26v24l20-12z" fill={color} /><path d="M2 74h96" stroke={INK} strokeWidth="6" strokeLinecap="round" /></>
          : <><rect x="24" y="0" width="52" height="84" rx="9" fill={INK} /><rect x="29" y="8" width="42" height="66" rx="2" fill={sad ? '#fde3e0' : '#fff'} /><rect x="29" y="8" width="42" height="9" fill={color} /><g transform="translate(50 44) scale(1.3)"><Face sad={sad} /></g></>)
          : <>
            {wide
              // A hall: a flat roof, pillars, and marigold flowers over the front.
              ? <><rect x="2" y="22" width="96" height="62" fill="#fff" stroke={INK} strokeWidth="2" /><path d="M-2 22V10h104v12z" fill={color} stroke={INK} strokeWidth="2" strokeLinejoin="round" /><path d="M34 10Q50-10 66 10" fill={color} stroke={INK} strokeWidth="2" />
                <path d="M9 26v58M91 26v58" stroke={color} strokeWidth="7" /><path d="M14 27q12 15 24 0 12 15 24 0 12 15 24 0" fill="none" stroke="#f08a00" strokeWidth="5" strokeLinecap="round" strokeDasharray=".1 6" /></>
              : <><rect x="12" y="32" width="76" height="52" fill="#fff" stroke={INK} strokeWidth="2" /><path d="M4 34L50 0l46 34z" fill={color} stroke={INK} strokeWidth="2" strokeLinejoin="round" /></>}
            <rect x="19" y="46" width="30" height="28" rx="2" fill={sad ? '#fde3e0' : '#dbe3ff'} stroke={INK} strokeWidth="1.6" />
            <g transform="translate(34 61)"><Face sad={sad} /></g>
            <rect x="60" y="52" width="20" height="32" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.6" />
          </>}
      </g>
      <text x={beside ? -26 : 0} y={below} className={L.tall ? 's-small s-line' : 's-label'}>{h.name === 'home' ? `${names.home} ${i + 1}` : names[h.name]}</text>
      {time !== null && <text x={beside ? 30 : 0} y={below + (beside ? 0 : L.tall ? 14 : 16)} className={`s-small s-line ${time > h.patience ? 's-bad' : away !== null ? 's-soft' : 's-good'}`} style={{ fontVariantNumeric: 'tabular-nums' }}>{seconds(time)}</text>}
    </g>
  )
}

// One person with a table and an iron. In the computer: one worker, a small program.
function Table({ p, place, sim, skin }) {
  const { at, s, behind } = place
  const spot = { x: (place.spot.x - at.x) / s, y: (place.spot.y - at.y) / s }
  const who = behind ? { x: 0, y: -23, s: 0.78 } : { x: -40, y: -2, s: 1 }
  const half = behind ? 25 : 36
  if (skin === 'computer') {
    const [w, h] = behind ? [54, 72] : [124, 52]
    return (
      <g transform={`translate(${at.x} ${at.y}) scale(${s})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="5" fill={p.busy ? '#fff' : '#eef1fa'} stroke={INK} strokeWidth="1.8" strokeDasharray={p.busy ? undefined : '5 4'} />
        <circle cx={12 - w / 2} cy={12 - h / 2} r="4.5" fill={p.busy ? YELLOW : '#aab2cf'} stroke={INK} strokeWidth="1.2" />
        <rect x={8 - w / 2} y={h / 2 - 13} width={w - 16} height="7" rx="3.5" fill="#dbe3ff" />
        {p.busy && <rect x={8 - w / 2} y={h / 2 - 13} width={(w - 16) * sim.progress(p)} height="7" rx="3.5" fill={YELLOW} stroke={INK} strokeWidth="1" />}
      </g>
    )
  }
  return (
    <g transform={`translate(${at.x} ${at.y}) scale(${s})`}>
      <g transform={`translate(${who.x} ${who.y}) scale(${who.s})`}>
        <path d="M-17 26a17 20 0 0 1 34 0z" fill={p.busy ? '#ffb02e' : '#e3d9c0'} stroke={INK} strokeWidth="1.6" />
        <circle cy="-3" r="11" fill="#8d5a3b" /><path d="M-11-6q11-13 22 0" fill="none" stroke={INK} strokeWidth="4" />
        <path d={p.busy ? 'M-4-2v2M4-2v2M-3 4q3 2 6 0' : 'M-6-1h4M2-1h4M-3 4q3 3 6 0'} stroke="#fff" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      </g>
      <path d={`M${spot.x - half} ${spot.y + 12}h${half * 2}M${spot.x - half + 7} ${spot.y + 12}l5 13M${spot.x + half - 7} ${spot.y + 12}l-5 13`} stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  )
}

const Iron = ({ p, place, sim }) => {
  const { s, behind, spot } = place
  const x = spot.x + s * (p.busy ? Math.sin(sim.time * 7) * (behind ? 7 : 10) : behind ? 15 : 22)
  return <g transform={`translate(${x} ${spot.y + s * (p.busy ? 0 : 3)}) scale(${s * (behind ? 0.62 : 0.85)})`}><path d="M-13 8h25q-3-13-15-13h-3q-5 5-7 13z" fill="#c7cede" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" /><path d="M-6-5q0-8 6-8h6q4 0 4 5" fill="none" stroke={INK} strokeWidth="3" /></g>
}

function Press({ p, place, sim, skin }) {
  const { box } = place
  const loaded = p.items.reduce((n, t) => n + t.pieces, 0)
  const shopView = skin === 'shop'
  return (
    <g>
      <rect x={box.x + 2} y={box.y} width={box.w - 4} height={box.h} rx="8" fill={shopView ? '#8a4bd0' : '#dbe3ff'} stroke={INK} strokeWidth="2.4" />
      <text x={box.x + box.w / 2} y={box.y + 20} className="s-small" style={{ fontSize: 15, fill: shopView ? '#fff' : INK }}>{loaded} {words[skin].of} {p.size}</text>
      {slotsOf(p, place).map((c, i) => <rect key={i} x={c.x - c.w / 2} y={c.y - c.h / 2} width={c.w} height={c.h} rx="3" fill={p.busy ? '#ffe9a8' : '#fff'} stroke={INK} strokeWidth="1.2" />)}
      {/* The line at the bottom runs only while the machine works. */}
      <rect x={box.x + 12} y={box.y + box.h - 11} width={box.w - 24} height="5" rx="2.5" fill="#fff" opacity=".6" />
      {p.busy && <rect x={box.x + 12} y={box.y + box.h - 11} width={(box.w - 24) * sim.progress(p)} height="5" rx="2.5" fill={shopView ? YELLOW : '#2340c7'} />}
    </g>
  )
}

function House({ L, sim, skin, places }) {
  const say = words[skin]
  const { house, pileName } = L
  const shopView = skin === 'shop'
  const n = sim.queue.length
  return (
    <g>
      <rect x={house.x} y={house.y} width={house.w} height={house.h} fill="#fff" stroke={INK} strokeWidth="3.5" />
      <rect x={house.x + 1.7} y={house.y + 1.7} width={house.w - 3.4} height={house.roof} fill={shopView ? '#ffb02e' : '#dbe3ff'} />
      <text x={house.x + house.w / 2} y={house.y + house.roof / 2 + 6} className="s-small" style={{ fontSize: L.tall ? 13 : 15 }}>{say.place}</text>
      <text x={pileName.x} y={pileName.y} className={`s-small ${n > 3 ? 's-bad' : 's-soft'}`} style={{ fontSize: pileName.font }}>{say.pile}: {n}</text>
      {places.map((place, i) => { const p = sim.stations[i]; const Place = p.kind === 'press' ? Press : Table; return <Place key={i} {...{ p, place, sim, skin }} /> })}
    </g>
  )
}

// How long one bundle takes, and which part of the time goes where.
function TimeBar({ L, sim, skin }) {
  const say = words[skin]
  const b = L.bar
  const rows = sim.show === 'tail' ? [[say.average, sim.partsOf()], [say.slowest, sim.slowest?.parts]]
    : sim.show === 'two' ? sim.homes.map((h, i) => [say.names[h.name], sim.partsOf(i)]) : [[null, sim.partsOf()]]
  const two = rows.length > 1
  const name = two ? Math.max(...rows.map(([n]) => n.length)) * b.font * 0.56 + 8 : 0
  const x = b.x + name + 10
  const w = b.w - name - b.total - 14
  const px = w / sim.scale
  const thick = two ? b.thick * 0.72 : b.thick
  const top = b.y + b.legend + (L.tall ? 7 : 9)
  const bottom = top + (two ? thick * 2 + 4 : thick)
  const shown = ['road', 'hand', 'wait', 'work'].filter((p) => p !== 'hand' || sim.hand)
  const tick = sim.scale > 12 ? 5 : 1
  let at = b.x + 12
  return (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill="#fff" stroke="#c9d1e8" strokeWidth="1.5" />
      {shown.map((p) => {
        const here = at
        at += say.parts[p].length * b.font * 0.56 + (L.tall ? 24 : 40)
        return <g key={p}><rect x={here} y={b.y + b.legend - 9} width="10" height="10" rx="2" fill={PART[p]} stroke={INK} strokeWidth="1" /><Left x={here + 14} y={b.y + b.legend} size={b.font}>{say.parts[p]}</Left></g>
      })}
      <path d={`M${x} ${bottom + 3}h${w}${Array.from({ length: Math.floor(sim.scale / tick) + 1 }, (_, i) => `M${x + i * tick * px} ${bottom + 3}v4`).join('')}`} stroke="#8c95b5" strokeWidth="1.3" fill="none" />
      {[0, sim.scale / 2, sim.scale].map((n) => <text key={n} x={x + n * px} y={bottom + (L.tall ? 17 : 20)} className="s-small s-soft" style={{ fontSize: L.tall ? 10 : 12, textAnchor: n ? 'middle' : 'start' }}>{n}s</text>)}
      {rows.map(([title, parts], k) => {
        const y = top + k * (thick + 4)
        let from = x
        const total = parts ? shown.reduce((n, p) => n + parts[p], 0) : 0
        return (
          <g key={k}>
            {title && <Left x={b.x + 8} y={y + thick * 0.8} size={b.font}>{title}</Left>}
            <rect x={x} y={y} width={w} height={thick} rx="2" fill="#eef1fa" />
            {parts && shown.map((p) => {
              const wide = Math.min(parts[p] * px, x + w - from)
              const here = from
              from += wide
              return wide > 0.5 && <rect key={p} x={here} y={y} width={wide} height={thick} fill={PART[p]} stroke={INK} strokeWidth="1" />
            })}
            {parts && <Left x={x + w + 7} y={y + thick * 0.8} size={L.tall ? 12 : 15}>{seconds(total)}</Left>}
          </g>
        )
      })}
    </g>
  )
}

// Every piece that was finished in the last 10 seconds hangs here. The longer the row, the more the shop does.
export const megabytes = (sim) => `${+(sim.rate() * sim.size).toFixed(1)} MB`

function Rope({ L, sim, skin }) {
  const r = L.rope
  const all = sim.rope.flatMap((d) => Array.from({ length: d.pieces }, () => d)).slice(-SLOTS)
  const cell = r.w / r.per
  return (
    <g>
      <Left x={r.x + 4} y={r.title} size={r.font}>{words[skin][sim.show === 'count' ? 'count' : 'rope']}: {sim.show === 'count' && skin === 'computer' ? megabytes(sim) : sim.rate()}</Left>
      {r.rows.map((y) => <path key={y} d={`M${r.x} ${y + (L.tall ? 1 : 3)}h${r.w}`} stroke={INK} strokeWidth="1.6" opacity=".55" />)}
      {all.map((d, i) => (
        <g key={i} transform={`translate(${r.x + cell * ((i % r.per) + 0.5)} ${r.rows[Math.floor(i / r.per)] + 11 * r.s + (L.tall ? 1 : 5)}) scale(${r.s})`}><Item kind={d.kind} who={d.who} skin={skin} done /></g>
      ))}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const L = layout(tall, sim)
  L.shopView = skin === 'shop'
  const places = placesOf(L, sim)
  const { house, pile } = L
  if (sim.hand && !tall) pile.y += 55 // the people who count stand above it
  const before = seen.current
  const now = new Map()
  const pileSpot = (i) => ({ x: pile.x + pile.w * ((i % pile.cols) + 0.5), y: pile.y + pile.h * (Math.floor(i / pile.cols) + 0.5) })
  for (const t of sim.trips) {
    const home = L.homes[t.who]
    const door = L.door(home)
    const wall = L.wall(home)
    // The way there and the way back are apart.
    const out = { x: -L.side[0], y: -L.side[1] }
    const side = t.phase === 'back' ? { x: -out.x, y: -out.y } : out
    // Where many come close together, they use the left and the right half of their side.
    if (sim.homes[t.who].crowd) side.x += L.pair[0] * (t.nth % 2 ? 1 : -1)
    const a = { x: door.x + side.x, y: door.y + side.y }
    const b = { x: wall.x + side.x, y: wall.y + side.y }
    let to
    if (t.phase === 'go') to = mix(a, b, t.t)
    else if (t.phase === 'back') to = mix(b, a, t.t)
    else if (t.phase === 'hand') to = b
    else if (t.phase === 'wait') to = pileSpot(sim.queue.indexOf(t))
    else {
      const k = sim.stations.indexOf(t.station)
      if (t.station.kind === 'table') to = places[k].spot
      else {
        const first = t.station.items.slice(0, t.station.items.indexOf(t)).reduce((n, o) => n + o.pieces, 0)
        to = slotsOf(t.station, places[k])[first]
      }
    }
    // Clothes move to their place in the shop, they do not jump. On the road they are where the simulation says.
    const old = before.get(t.id)
    const inside = t.phase === 'wait' || t.phase === 'load' || t.phase === 'work'
    now.set(t.id, old && playing && inside ? mix(old, to, 0.3) : to)
  }
  seen.current = now
  const [bw, bh] = L.box
  const inShop = sim.trips.filter((t) => t.station || t.phase === 'wait')
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      <TimeBar {...{ L, sim, skin }} />
      <Rope {...{ L, sim, skin }} />
      {L.homes.map((h, i) => {
        const d = L.door(h)
        const w = tall ? { x: h.x, y: house.y + house.h } : { x: house.x, y: d.y }
        return <path key={i} d={`M${d.x} ${d.y}L${w.x} ${w.y}`} stroke="#d5dbec" strokeWidth={(L.side[0] + L.side[1]) * 2 + (tall ? L.pair[0] * 2 + 26 : 40)} />
      })}
      {L.homes.map((at, i) => <Home key={i} {...{ i, at, L, sim, skin }} />)}
      <House {...{ L, sim, skin, places }} />
      {sim.hand > 0 && skin === 'shop' && L.homes.map((at, i) => {
        const w = L.wall(at)
        return <Counter key={i} {...(tall ? { x: w.x - 72, y: w.y + 2, s: 0.8 } : { x: house.x + 28, y: Math.max(w.y - L.side[1], house.y + 54), s: 1.05 })} busy={sim.trips.some((t) => t.who === i && t.phase === 'hand')} />
      })}
      {inShop.map((t) => {
        const at = now.get(t.id)
        const place = t.station && places[sim.stations.indexOf(t.station)]
        if (place?.box) {
          // A bundle in the big machine lies there piece by piece.
          const slots = slotsOf(t.station, place)
          const first = t.station.items.slice(0, t.station.items.indexOf(t)).reduce((n, o) => n + o.pieces, 0)
          const size = Math.min(slots[0].w / 26, slots[0].h / 25, 1.4)
          return (t.pieces > 1 ? slots.slice(first, first + t.pieces) : [at]).map((c, i) => <g key={`${t.id}-${i}`} transform={`translate(${c.x} ${c.y}) scale(${size})`}><Item kind={t.kind} who={t.who} skin={skin} /></g>)
        }
        const y = skin === 'computer' && place ? (place.behind ? -20 : -8 * place.s) : 0
        return <g key={t.id} transform={`translate(${at.x} ${at.y + y}) scale(${place ? place.s * (place.behind ? 1 : 1.15) : pile.s})`}><Item kind={t.kind} who={t.who} skin={skin} />{t.pieces > 1 && <Badge n={t.pieces} />}</g>
      })}
      {skin === 'shop' && places.map((place, i) => place.spot && <Iron key={i} p={sim.stations[i]} {...{ place, sim }} />)}
      {together(sim.trips).map(([t, n]) => <Traveller key={t.id} t={t} n={n} {...now.get(t.id)} {...{ skin, L }} />)}
    </svg>
  )
}
