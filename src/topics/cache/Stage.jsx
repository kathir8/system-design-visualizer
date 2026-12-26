import { useRef } from 'react'
import { COME, GO, PAPERS } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const SKIN = '#8d5a3b'
const PAPER = ['#2340c7', '#c25e00', '#0f8a67', '#8a4bd0', '#a3254f', '#147a94', '#5a7a12', '#7a4a21'] // one colour for each paper
const SHIRTS = ['#e0457b', '#5b7be0', '#3aa583', '#a274d8', '#e08a3c', '#4b9db3']

const words = {
  shop: {
    office: 'College office', tray: 'The tray', sign: 'Exam tomorrow', away: 'Keeper went home', none: 'No tray', free: 'Free',
    look: 'Looking', trip: 'Walking', write: 'Walking', miss: 'Not there', hit: 'On the tray', print: 'Copying', hold: 'Waiting', lay: 'To the tray', call: 'It changed!', spill: 'Tea spilled!',
  },
  computer: {
    office: 'Database', tray: 'Cache', sign: 'Results day', away: 'Cache stopped', none: 'No cache', free: 'Free',
    look: 'Looking', trip: 'Asking', write: 'Saving', miss: 'Miss', hit: 'Hit', print: 'Answering', hold: 'Waiting', lay: 'Saving', call: 'It changed!', spill: 'Restarted!',
  },
}

const ASIDE = 0.25 // seconds to step out of the line
const between = (n, low, high) => Math.min(high, Math.max(low, n))
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })

// The place of everything, wide for laptops and tall for phones.
// The office is far away on top, the tray is on the left, the helpers stand behind the counter, the students in front of it.
// On phones the top right corner stays empty, because Pause and Restart are there.
const layout = (tall) => (tall
  ? {
      W: 380, H: 510, tall, k: 0.95, office: { x: 6, y: 5, w: 266, h: 66 }, tray: { x: 6, y: 100, w: 92, head: 22, row: 46 },
      x: [148, 233, 318], desk: [162, 212, 258], deskY: 104, helper: 238, counter: 256, counterH: 24, cw: 80, front: 312, row: 46, lane: 43,
      keeper: { x: 115, y: 212 }, keeperDesk: { x: 115, y: 104 },
    }
  : {
      W: 860, H: 480, tall, k: 1.06, office: { x: 262, y: 6, w: 590, h: 82 }, tray: { x: 14, y: 92, w: 214, head: 30, row: 56 },
      x: [360, 545, 730], desk: [360, 545, 730], deskY: 124, helper: 252, counter: 274, counterH: 30, cw: 156, front: 330, row: 40, lane: 62,
      keeper: { x: 254, y: 236 }, keeperDesk: { x: 254, y: 124 },
    })

const small = (size, more) => ({ fontSize: size, ...more })

// A sheet of paper. The letter says which paper it is, the number says how new it is.
function Sheet({ paper, v, k = 1, wish, old, fresh, plain }) {
  return (
    <g transform={`scale(${k})`}>
      <rect x="-13" y="-15" width="26" height="30" rx="2.500" fill={wish ? '#fff' : old ? '#fde3e0' : fresh ? '#fff3c9' : '#fff'} stroke={old ? RED : wish ? '#8c95b5' : INK} strokeWidth={old ? 2.6 : 1.6} strokeDasharray={wish ? '3 3' : undefined} />
      {!wish && <rect x="-13" y="-15" width="26" height="16" rx="2.500" fill={PAPER[paper]} />}
      {!plain && <text y={wish ? 6 : -2.5} className="page-number" style={small(wish ? 17 : 13.5, { fill: wish ? PAPER[paper] : '#fff' })}>{PAPERS[paper][0]}</text>}
      {!plain && !wish && <text y="12.500" className="page-number" style={small(12.5, { fill: old ? RED : INK })}>{v}</text>}
    </g>
  )
}

function Office({ L, sim, skin }) {
  const say = words[skin]
  const { x, y, w, h } = L.office
  const gap = (w - (L.tall ? 8 : 20)) / PAPERS.length
  const top = L.tall ? 18 : 24
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={skin === 'shop' ? 5 : 14} fill="#e7ebf8" stroke={INK} strokeWidth="2" />
      <text x={x + w / 2} y={y + top - 4} className="s-small" style={small(L.tall ? 14 : 17)}>{say.office}</text>
      {sim.office.map((v, paper) => {
        const cx = x + (L.tall ? 4 : 10) + (paper + 0.5) * gap
        const cy = y + top + (h - top) / 2 - 1
        const changed = v > 1 && sim.time - (sim.moved?.[paper] ?? -9) < 2
        return (
          <g key={paper} transform={`translate(${cx} ${cy})`}>
            {changed && <circle r={L.tall ? 23 : 28} fill={YELLOW} opacity=".75" />}
            <Sheet paper={paper} v={v} k={L.tall ? 1.05 : 1.45} />
          </g>
        )
      })}
    </g>
  )
}

// How much of its time a copy still has.
function Clock({ left, r }) {
  const a = between(left, 0.001, 0.999) * Math.PI * 2
  return (
    <g>
      <circle r={r} fill="#fff" stroke={INK} strokeWidth="1.500" />
      <path d={`M0 0V${-r + 1.5}A${r - 1.5} ${r - 1.5} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * (r - 1.5)} ${-Math.cos(a) * (r - 1.5)}Z`} fill={left < 0.25 ? RED : '#8fb0ff'} />
    </g>
  )
}

const slot = (L, place) => ({ x: L.tray.x + (L.tall ? 26 : 36), y: L.tray.y + L.tray.head + (place + 0.5) * L.tray.row })

function Tray({ L, sim, skin }) {
  const say = words[skin]
  const { x, y, w, head, row } = L.tray
  const h = head + sim.places * row + 5
  const away = sim.keeperAway
  if (!sim.places) return null
  const news = sim.spilled !== undefined && sim.time - sim.spilled < 2 ? say.spill : sim.call && sim.time - sim.changed[0] < 1.6 ? say.call : null
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={skin === 'shop' ? 6 : 14} fill={!sim.size ? 'none' : news === say.spill ? '#f3dcc0' : away ? '#f3f4fa' : skin === 'shop' ? '#ffe9b8' : '#dbe3ff'} stroke={away ? RED : sim.size ? INK : '#8c95b5'} strokeWidth="2.200" strokeDasharray={away || !sim.size ? '7 5' : undefined} />
      <text x={x + w / 2} y={y + head - (L.tall ? 6 : 9)} className={`s-small ${away || news ? 's-bad' : ''}`} style={small(L.tall ? (away ? 11 : 13) : 17)}>{away ? (L.tall && skin === 'shop' ? 'Keeper left' : say.away) : news ?? (sim.size ? say.tray : say.none)}</text>
      {Array.from({ length: sim.places }, (_, i) => {
        const e = sim.tray.find((o) => o.place === i)
        const c = slot(L, i)
        if (!sim.size) return null
        const real = i < sim.size
        const old = e && sim.isOld(e)
        const mark = L.tall ? x + w - 21 : x + w - 32
        const info = e && (old ? 'Old' : e.dirty ? 'New' : null)
        return (
          <g key={i} opacity={away ? 0.4 : 1}>
            <rect x={x + 5} y={c.y - row / 2 + 2} width={w - 10} height={row - 4} rx="5" fill={real ? '#fff' : 'none'} stroke={old ? RED : '#8c95b5'} strokeWidth={old ? 2.4 : 1.3} strokeDasharray={e ? undefined : '5 4'} />
            {e && <g transform={`translate(${c.x} ${c.y})`}><Sheet paper={e.paper} v={e.v} old={old} fresh={e.dirty} k={L.tall ? 1.15 : 1.4} /></g>}
            {e && !L.tall && <text x={c.x + 28} y={c.y + (info ? -3 : 6)} className="s-small" style={small(16, { textAnchor: 'start' })}>{PAPERS[e.paper]}</text>}
            {info && <text x={L.tall ? mark : c.x + 28} y={c.y + (L.tall ? (sim.ttl ? -6 : 5) : 16)} className={`s-small ${old ? 's-bad' : 's-slow'}`} style={small(L.tall ? 13 : 15, { textAnchor: L.tall ? 'middle' : 'start' })}>{info}</text>}
            {e && sim.ttl > 0 && !e.dirty && <g transform={`translate(${mark} ${c.y + (L.tall && info ? 9 : 0)})`}><Clock left={1 - (sim.time - e.put) / sim.ttl} r={L.tall ? (info ? 9 : 13) : 15} /></g>}
            {e && sim.drop === 'lfu' && <text x={mark} y={c.y + 6} className="s-small" style={small(L.tall ? 15 : 18)}>{e.uses}×</text>}
          </g>
        )
      })}
      {sim.gone.map((g) => {
        const t = (sim.time - g.at) / 1
        const c = slot(L, g.place)
        return <g key={`${g.paper}-${g.at}`} transform={`translate(${L.tray.x + w + 14 - 6 * (1 - t)} ${c.y + t * 14})`} opacity={1 - t}><Sheet paper={g.paper} plain k={0.75} /><path d="M-8-9l16 18M8-9l-16 18" stroke={RED} strokeWidth="3" /></g>
      })}
    </g>
  )
}

// ---- people, or requests

const Face = ({ sad }) => <path d={sad ? 'M-3-7v1M3-7v1M-3-2q3-3 6 0' : 'M-3-7v1M3-7v1M-3-3.500q3 3 6 0'} stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" />

// `quiet`: half outside of the picture, where a letter would be cut.
function Visitor({ p, sim, skin, quiet, tall }) {
  const sad = sim.sad(p)
  const has = p.phase === 'go'
  if (skin === 'computer') {
    const text = p.writes ? `+${PAPERS[p.paper][0]}` : has && p.v ? `${PAPERS[p.paper][0]}${p.v}` : `${PAPERS[p.paper][0]}?`
    return (
      <g>
        <rect x="-19" y="-13" width="38" height="27" rx="5" fill={p.writes ? YELLOW : has ? (p.old ? '#fde3e0' : '#d9f3e9') : '#fff'} stroke={sad ? RED : PAPER[p.paper]} strokeWidth={sad ? 3.2 : 2.4} />
        {!quiet && <text y="7" className="page-number" style={small(17, { fill: p.writes ? INK : p.old ? RED : PAPER[p.paper] })}>{text}</text>}
      </g>
    )
  }
  return (
    <g transform={`translate(${has && tall ? 0 : -7} 0)`}>
      <path d="M-13 19v-6a13 13 0 0 1 26 0v6z" fill={p.writes ? '#fff' : SHIRTS[p.id % SHIRTS.length]} stroke={INK} strokeWidth="1.600" strokeLinejoin="round" />
      <circle cy="-8" r="8.500" fill={SKIN} stroke={INK} strokeWidth="1.400" />
      <path d="M-8.500-9q8.500-12 17 0" fill={p.writes ? '#8a8a96' : INK} />
      {p.writes && <path d="M-6-7h4.500v3.500h-4.500zM1.500-7h4.500v3.500h-4.500zM-1.500-6h3" stroke="#fff" strokeWidth="1.100" fill="none" />}
      {p.writes ? <path d="M-3-1q3 2 6 0" stroke="#fff" strokeWidth="1.400" fill="none" /> : <Face sad={sad} />}
      {!(p.writes && has) && <g transform={has && tall ? 'translate(0 10)' : 'translate(20 4)'}><Sheet paper={p.paper} v={p.writes ? '+' : p.v} wish={!has && !p.writes} fresh={p.writes} old={p.old} plain={quiet} k={0.74} /></g>}
    </g>
  )
}

const Worker = ({ k, keeper }) => (
  <g transform={`scale(${k})`}>
    <path d="M-14 21v-8a14 14 0 0 1 28 0v8z" fill={keeper ? '#9fd8c5' : YELLOW} stroke={INK} strokeWidth="1.800" />
    <circle cy="-8" r="9" fill={SKIN} stroke={INK} strokeWidth="1.500" />
    <path d="M-11-11h22M-8.500-12q8.500-11 17 0z" fill={keeper ? GREEN : '#c25e00'} stroke={INK} strokeWidth="1.600" strokeLinejoin="round" />
    <Face />
  </g>
)

// One helper behind the counter. In the computer the server stays, and only its question travels.
function Helper({ h, L, sim, skin }) {
  const say = words[skin]
  const home = { x: L.x[h.i], y: L.helper }
  const desk = { x: L.desk[h.i], y: L.deskY }
  const away = ['out', 'desk', 'back'].includes(h.phase)
  const at = h.phase === 'out' ? mix(home, desk, h.t) : h.phase === 'back' ? mix(desk, home, h.t) : h.phase === 'desk' ? desk : home
  const served = sim.desk[0] === h
  const look = h.phase === 'look'
  const hit = h.phase === 'print' && h.from !== null && h.from !== undefined
  const text = h.phase === 'free' ? (h.line.length ? '' : say.free) : away ? (h.p.writes ? say.write : sim.size ? say.miss : say.trip) : h.phase === 'print' ? (hit && !sim.keeper?.reads ? say.hit : say.print) : say[h.phase]
  const color = text === say.miss ? '#ffd9a3' : text === say.hit ? '#bfe9d9' : text === say.trip || (away && text === say.write) ? '#ffe3a1' : skin === 'shop' ? '#7a4a21' : '#2b3052'
  const asks = sim.keeper?.reads && skin === 'shop' // the keeper gives the copy, not the tray
  const tray = asks ? { x: L.keeper.x + 12, y: L.keeper.y } : { x: L.tray.x + L.tray.w, y: hit ? slot(L, h.from).y : L.tray.y + L.tray.head + sim.places * L.tray.row * 0.5 }
  const target = { x: home.x - 18, y: home.y - 4 }
  return (
    <g>
      {(look || (hit && h.t < 0.5)) && <path d={`M${target.x} ${target.y}L${mix(target, tray, look ? h.t : 1).x} ${mix(target, tray, look ? h.t : 1).y}`} stroke={hit ? GREEN : '#5b7be0'} strokeWidth="2.200" strokeDasharray="4 5" />}
      <rect x={home.x - L.cw / 2} y={L.counter} width={L.cw} height={L.counterH} rx="4" fill={color} stroke={INK} strokeWidth="2" />
      {text && <text x={home.x} y={L.counter + L.counterH / 2 + 5} className="s-small" style={small(L.tall ? 13 : 16, { fill: color[1] === '7' || color[1] === '2' ? '#fff' : INK })}>{text}</text>}
      {skin === 'computer' && <g transform={`translate(${home.x} ${home.y})`}>
        <rect x="-20" y="-20" width="40" height="38" rx="5" fill="#fff" stroke={INK} strokeWidth="2" /><path d="M-13-9h26M-13 0h26M-13 9h26" stroke={INK} strokeWidth="2" /><circle cx="-12" cy="-14.500" r="2.300" fill="#1fae7a" />
      </g>}
      {skin === 'computer' && away && <path d={`M${home.x} ${home.y - 22}L${desk.x} ${desk.y}`} stroke="#8c95b5" strokeWidth="1.600" strokeDasharray="3 5" />}
      {(skin === 'shop' || away) && <g transform={`translate(${at.x} ${at.y})`}>
        {skin === 'shop' ? <Worker k={L.k} /> : <circle r="13" fill={YELLOW} stroke={INK} strokeWidth="1.600" />}
        {skin === 'computer' && <text y="5.500" className="page-number" style={small(15)}>{PAPERS[h.p.paper][0]}</text>}
        {skin === 'shop' && (h.phase === 'back' ? !h.p.writes : h.p?.writes && away) && <g transform="translate(17 8)"><Sheet paper={h.p.paper} v={h.v ?? '+'} fresh={h.p.writes} k={0.75} /></g>}
      </g>}
      {served && <g transform={`translate(${desk.x + (L.tall ? 0 : 50)} ${desk.y + (L.tall ? 24 : 6)})`}><rect x="-15" y="-3.500" width="30" height="7" rx="3.500" fill="#fff" stroke={INK} strokeWidth="1.200" /><rect x="-14" y="-2.500" width={28 * between(h.t, 0, 1)} height="5" rx="2.500" fill={GREEN} /></g>}
      {hit && h.t < 0.55 && <g transform={`translate(${mix(tray, target, h.t / 0.55).x} ${mix(tray, target, h.t / 0.55).y})`}><Sheet paper={h.p.paper} plain k={0.7} old={h.v < sim.latest[h.p.paper]} /></g>}
      {skin === 'shop' && h.phase === 'print' && h.t >= 0.55 && <g transform={`translate(${home.x + 18} ${home.y + 4})`}><Sheet paper={h.p.paper} v={h.v} old={h.v < sim.latest[h.p.paper]} k={0.75} /></g>}
    </g>
  )
}

function Keeper({ k, L, sim, skin }) {
  if (sim.keeperAway) return null
  const at = k.phase === 'out' ? mix(L.keeper, L.keeperDesk, k.t) : k.phase === 'back' ? mix(L.keeperDesk, L.keeper, k.t) : k.phase === 'desk' ? L.keeperDesk : L.keeper
  if (skin === 'computer' && k.phase === 'home') return null
  const load = k.load.filter((l) => l.takes ? k.phase !== 'back' : k.phase === 'back')
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      {skin === 'shop' ? <Worker k={L.k} keeper /> : <circle r="13" fill="#9fd8c5" stroke={INK} strokeWidth="1.600" />}
      {load.slice(0, 3).map((l, i) => <g key={l.paper} transform={`translate(${L.tall ? i * 4 : (skin === 'shop' ? 19 : 22) + i * 17} ${L.tall ? (skin === 'shop' ? 10 : 24) - i * 4 : 7})`}><Sheet paper={l.paper} v={l.v} fresh={l.takes} plain={L.tall && i < load.length - 1} k={0.7} /></g>)}
      {skin === 'shop' && k.phase === 'home' && <text y={L.tall ? 34 : 38} className="s-small" style={small(L.tall ? 11 : 15)}>Keeper</text>}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const L = layout(tall)
  const seen = useRef({ time: 0, at: new Map() })
  // Everybody walks to the next place, and nobody jumps.
  const before = seen.current
  const dt = playing && sim.time >= before.time ? sim.time - before.time : null
  const now = new Map()
  const drawn = sim.people.map((p) => {
    const x = L.x[p.h.i]
    const below = L.H + 34
    let at
    if (p.phase === 'go') {
      // First one step to the side, then out.
      const t = p.t * GO
      const side = { x: x + L.lane, y: L.front + 8 }
      at = t < ASIDE ? mix({ x, y: L.front }, side, t / ASIDE) : mix(side, { x: side.x, y: below }, (t - ASIDE) / (GO - ASIDE))
    } else {
      const ahead = sim.people.filter((o) => o.phase === 'come' && o.h === p.h && o.id < p.id).length
      const leaving = sim.people.some((o) => o.phase === 'go' && o.h === p.h && o.t * GO < ASIDE) ? 1 : 0
      const place = (p.phase === 'line' ? p.h.line.indexOf(p) : p.h.line.length + ahead) + leaving
      const goal = L.front + place * L.row
      const old = before.at.get(p.id)
      const speed = (below - L.front) / (COME - 0.15)
      if (old && dt !== null) at = { x, y: Math.max(Math.min(goal, old.y), old.y - dt * speed) }
      else at = { x, y: p.phase === 'come' ? Math.max(goal, below - p.t * COME * speed) : goal }
    }
    now.set(p.id, at)
    return { p, at }
  })
  seen.current = { time: sim.time, at: now }

  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role="img" aria-label={step?.title}>
      <Office {...{ L, sim, skin }} />
      <Tray {...{ L, sim, skin }} />
      {sim.sign && <g transform={L.tall ? 'translate(52 300)' : 'translate(121 52)'}><rect x={L.tall ? -46 : -107} y={L.tall ? -13 : -26} width={L.tall ? 92 : 214} height={L.tall ? 26 : 46} rx="6" fill={YELLOW} stroke={INK} strokeWidth="2" /><text y={L.tall ? 5 : 4} className="s-small" style={small(L.tall ? 12.5 : 22)}>{words[skin].sign}</text></g>}
      {sim.helpers.map((h) => <Helper key={h.i} {...{ h, L, sim, skin }} />)}
      {sim.keeper && <Keeper k={sim.keeper} {...{ L, sim, skin }} />}
      {drawn.map(({ p, at }) => <g key={p.id} transform={`translate(${at.x} ${at.y}) scale(${L.k})`}><Visitor {...{ p, sim, skin }} quiet={at.y > L.H - (tall ? 32 : 20)} tall={tall} /></g>)}
    </svg>
  )
}
