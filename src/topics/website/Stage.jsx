import { useRef } from 'react'
import { PARTS } from './sim.js'
import { partNames } from './content.js'

const INK = '#171b3a'
const RED = '#d6372c'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0']
const words = {
  home: 'Home', phone: 'Phone', owner: 'Owner', laptop: 'Your laptop', desk: 'Shop desk', server: 'Server',
  asleep: 'Sleeping', closed: 'Closed', off: 'Off',
  old: 'Old price', wrong: 'Not my order', noAnswer: 'No answer', notFound: 'Not found', orders: 'Orders', marks: 'Marks', waiting: 'Waiting', opening: 'Opening', again: 'Refreshing',
}
const PAGE = { w: 100, h: 84 }

// Wide picture for laptops, tall picture for phones. Same story, same parts.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, n) {
  if (tall) {
    const gap = 372 / n
    const size = [1.5, 1.45, 1.12, 0.86][n - 1]
    const y = 398 - (PAGE.h / 2) * size
    return {
      box: [380, 440], tall, size,
      homes: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y })),
      door: (h) => ({ x: h.x, y: h.y - (PAGE.h / 2 + 20) * size - 10 }),
      desk: { x: 144, y: 64, w: 272, h: 112 },
      front: { x: 144, y: 142 },
      slot: (i) => ({ x: 178 + i * 30, y: 142 }),
      side: { x: 13, y: 0 },
    }
  }
  const gap = 476 / n
  const size = [2.6, 1.75, 1.18, 0.84][n - 1]
  return {
    box: [860, 480], tall, size,
    homes: Array.from({ length: n }, (_, i) => ({ x: Math.max(90, 14 + 59 * size), y: gap * (i + 0.5) })),
    door: (h) => ({ x: h.x + (PAGE.w / 2) * size + 18, y: h.y }),
    desk: { x: 738, y: 240, w: 206, h: 252 },
    front: { x: 612, y: 240 },
    slot: (i) => ({ x: 584 - i * 30, y: 240 }),
    side: { x: 0, y: 12 },
  }
}

const mix = (a, b, t, s = { x: 0, y: 0 }) => ({ x: a.x + (b.x - a.x) * t + s.x, y: a.y + (b.y - a.y) * t + s.y })

function target(r, sim, L, skin) {
  const home = L.homes[r.who]
  if (!home) return null
  const door = L.door(home)
  const t = Math.max(0, r.t)
  if (r.phase === 'go') return mix(door, L.slot(sim.queue.length), t, { x: -L.side.x, y: -L.side.y })
  if (r.phase === 'wait') return L.slot(sim.queue.indexOf(r))
  if (r.phase === 'make') return L.front
  if (r.refused && skin === 'computer') return L.front
  if (r.phase === 'back') return mix(L.front, door, t, L.side)
  return null
}

const labelOf = (part, skin) => partNames[part]?.[skin === 'shop' ? 'name' : 'tech']

function Traveller({ r, x, y, skin, tall }) {
  // A server that is off sends nothing back, so in the computer view the request ends there.
  const lost = Boolean(r.refused) && skin === 'computer'
  const back = r.phase === 'back'
  const nothing = back && !r.found
  const label = labelOf(r.part, skin)
  const color = lost || nothing ? RED : CLOTHES[r.who]
  if (r.t < 0 || (lost && r.t > 0.6)) return null
  return (
    <g transform={`translate(${x} ${y})`} opacity={lost ? 1 - r.t / 0.6 : 1}>
      {skin === 'shop' ? (
        <>
          <path d="M-9 11a9 10 0 0 1 18 0z" fill={color} />
          <circle r="6" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
          {back && !nothing && <><rect x="5" y="-4" width="12" height="15" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.4" /><path d="M8 0h6M8 3.5h6M8 7h4" stroke={INK} strokeWidth="1.2" /></>}
        </>
      ) : (
        <>
          <rect x="-11" y="-8" width="22" height="16" rx="3" fill={color} />
          {back && !nothing ? <path d="M-5-3h10M-5 0h10M-5 3h6" stroke="#fff" strokeWidth="1.6" />
            : !lost && !nothing && <path d="M-5 0h9M1-4l4 4-4 4" stroke="#fff" strokeWidth="2" fill="none" />}
        </>
      )}
      {(lost || nothing) && <path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" strokeWidth="2.6" />}
      {label && !lost && <text x={tall ? (back ? 22 : -15) : 0} y={tall ? 5 : back ? 27 : -14} className="s-small s-line" style={tall ? { textAnchor: back ? 'start' : 'end' } : undefined}>{label}</text>}
    </g>
  )
}

// A tiny web page, drawn from the parts that have arrived.
function Page({ page, sim, who }) {
  const has = (p) => page.parts.has(p) || page.parts.has('page')
  const app = sim.parts[0] === 'frame'
  const full = app ? page.parts.has('note') : true
  const looks = app || has('looks')
  const number = page.own ? `No. ${who + 1}` : `₹${page.price}`
  const old = sim.isOld(sim.visitors[who])
  return (
    <>
      <rect width="100" height="14" fill={looks ? '#2340c7' : '#fff'} />
      <path d="M6 7h34" stroke={looks ? '#fff' : INK} strokeWidth="3.4" strokeLinecap="round" />
      {has('picture') || app ? (
        <g transform="translate(6 20)">
          <rect width="38" height="36" rx="3" fill="#ffe9b0" />
          <ellipse cx="19" cy="28" rx="15" ry="4.5" fill="#fff" stroke={INK} strokeWidth="1.2" />
          {[[11, 22], [19, 22], [27, 22], [15, 14.5], [23, 14.5]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.6" fill="#f0921e" stroke="#b8600a" strokeWidth="1" />)}
        </g>
      ) : <path d="M7 21h36v34h-36zM17 30l16 16M33 30l-16 16" fill="none" stroke="#8d91a8" strokeWidth="1.6" strokeDasharray="3 3" />}
      {full ? <text x="72" y="37" className="page-number" style={{ fill: old ? RED : page.own ? CLOTHES[who] : INK }}>{number}</text>
        : <rect x="52" y="24" width="40" height="14" rx="3" fill="#dfe4f4" />}
      <path d="M52 46h40M52 53h28" stroke="#8d91a8" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="6" y="63" width="88" height="15" rx={looks ? 7 : 0} fill={looks ? '#ffc931' : '#fff'} stroke={looks ? INK : '#8d91a8'} strokeWidth="1.4" strokeDasharray={has('actions') || app ? undefined : '3 3'} />
      <text x="50" y="74.5" className="page-button">{page.own ? 'My order' : has('actions') || app ? 'Buy' : 'Buy ?'}</text>
    </>
  )
}

// The list that used to hang on the school wall: roll number and marks.
function Marks() {
  return (
    <>
      <rect width="100" height="18" fill="#2340c7" />
      <text x="50" y="13" className="page-button" style={{ fill: '#fff' }}>Exam marks</text>
      {[[101, 92], [102, 78], [103, 85]].map(([roll, mark], k) => (
        <g key={roll} transform={`translate(0 ${37 + k * 19})`}>
          <text x="28" className="page-button">{roll}</text><text x="72" className="page-button">{mark}</text>
          {k < 2 && <path d="M8 6h84" stroke="#c5cbe0" strokeWidth="1.2" />}
        </g>
      ))}
    </>
  )
}

function Home({ v, i, at, L, sim, skin, onTap }) {
  const shop = skin === 'shop'
  const name = `${words[shop ? 'home' : 'phone']} ${i + 1}`
  const { page } = v
  const wrong = sim.wantsOwn && page && !page.error && !page.own
  const bad = page?.error ?? (wrong ? 'wrong' : sim.isOld(v) ? 'old' : '')
  const complete = page && (page.parts.has('page') || sim.parts.every((p) => page.parts.has(p) || sim.missing.has(p)))
  const state = bad || (!v.busy ? '' : !page || page.error || sim.talk ? 'waiting' : complete ? 'again' : 'opening')
  const { w, h } = PAGE
  const tap = onTap && {
    role: 'button', tabIndex: 0, className: 'tap', onClick: () => onTap(i),
    'aria-label': `Refresh ${name}${state ? `, ${words[state]}` : ''}`,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(i) } },
  }
  const below = (h / 2) * L.size
  return (
    <g transform={`translate(${at.x} ${at.y})`} {...tap}>
      <g transform={`scale(${L.size}) translate(${-w / 2} ${-h / 2})`}>
        {shop ? <path d={`M-9 -2L${w / 2} -20L${w + 9} -2z`} fill={CLOTHES[i]} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          : <rect x="-5" y="-7" width={w + 10} height={h + 14} rx="8" fill={INK} />}
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <rect width={w} height={h} fill={page?.error ? '#eceef5' : '#fff'} />
          {!page ? (v.busy && <g fill="#aab2cf">{[34, 50, 66].map((x) => <circle key={x} cx={x} cy="42" r="4" />)}</g>)
            : page.error ? <path d="M36 30v5M64 30v5M34 60q16-16 32 0" fill="none" stroke="#6b7192" strokeWidth="4" strokeLinecap="round" />
            : sim.talk ? <g><path d="M10 14h80v44h-44l-14 14v-14h-22z" fill="#dbe3ff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" /><text x="50" y="45" className="page-number">₹{page.price}</text></g>
            : sim.marks ? <Marks /> : <Page page={page} sim={sim} who={i} />}
        </svg>
        <rect width={w} height={h} fill="none" stroke={bad ? RED : INK} strokeWidth="2" />
      </g>
      <text y={below + 20} className="s-label">{L.size < 0.9 && state && L.tall ? '' : name}{state && !L.tall ? ': ' : ''}
        {state && !L.tall && <tspan className={bad ? 's-bad' : 's-soft'}>{words[state]}</tspan>}</text>
      {state && L.tall && <text y={below + (L.size < 0.9 ? 20 : 36)} className={`s-small s-line ${bad ? 's-bad' : 's-soft'}`}>{words[state]}</text>}
    </g>
  )
}

function Desk({ sim, L, skin }) {
  const { x, y, w, h } = L.desk
  const shop = skin === 'shop'
  const { on, talk } = sim
  const name = words[talk ? (shop ? 'owner' : 'laptop') : shop ? 'desk' : 'server']
  const state = on ? '' : words[shop ? (talk ? 'asleep' : 'closed') : 'off']
  const files = sim.parts === PARTS || sim.parts.length > 2 ? PARTS : null
  const mid = L.tall ? { x: 58, y: 62 } : { x: w / 2, y: files ? 66 : 112 }
  const stripes = 10
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="10" fill={on ? '#fff' : '#e9e9ef'} stroke={on ? INK : RED} strokeWidth="2.6" />
      {shop ? Array.from({ length: stripes }, (_, k) => (
        <path key={k} transform={`translate(${(k * w) / stripes} 0)`} d={`M0 0h${w / stripes}v16a${w / stripes / 2} 7 0 0 1-${w / stripes} 0z`}
          fill={!on ? '#b9bccb' : k % 2 ? '#fff' : RED} stroke={INK} strokeWidth="1.2" />
      )) : (
        <g>
          <rect width={w} height="20" rx="8" fill={on ? INK : '#8d91a8'} />
          <circle cx="16" cy="10" r="4.4" fill={on ? '#55e0b0' : '#ff8d85'} /><path d={`M30 10h${w - 46}`} stroke="#fff" strokeWidth="2.4" strokeDasharray="5 5" opacity=".6" />
        </g>
      )}
      <g transform={`translate(${mid.x} ${mid.y})`} opacity={on ? 1 : 0.45}>
        {talk && shop ? (
          <g><path d="M-24 34a24 26 0 0 1 48 0z" fill="#2340c7" /><circle r="16" cy="-6" fill="#8d5a3b" />
            <path d={on ? 'M-6-8v3M6-8v3M-5 2q5 4 10 0' : 'M-9-6h6M3-6h6'} stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" /></g>
        ) : (
          <g><rect x="-34" y="-28" width="68" height="56" rx="4" fill="#fff" stroke={INK} strokeWidth="2.2" />
            <text y="0" className={sim.own || sim.marks ? 's-label' : 'desk-price'}>{sim.own ? words.orders : sim.marks ? words.marks : `₹${sim.price}`}</text><path d="M-22 11h44M-22 19h28" stroke="#8d91a8" strokeWidth="3" strokeLinecap="round" /></g>
        )}
      </g>
      {files && files.map((p, k) => {
        const gone = sim.missing.has(p)
        const cx = L.tall ? 112 + (k % 2) * 78 : w / 2 - 72
        const cy = L.tall ? 30 + Math.floor(k / 2) * 32 : 104 + k * 28
        const cw = L.tall ? 74 : 144
        return (
          <g key={p} transform={`translate(${cx} ${cy})`}>
            <rect width={cw} height="24" rx="5" fill={gone ? '#fff' : '#dbe3ff'} stroke={gone ? RED : INK} strokeWidth="1.4" strokeDasharray={gone ? '4 3' : undefined} />
            <text x={cw / 2} y="17" className={`s-small ${gone ? 's-bad' : ''}`}>{labelOf(p, skin)}</text>
          </g>
        )
      })}
      {L.tall
        ? <text x={files ? 186 : 182} y={files ? 106 : 66} className={files ? 's-small' : 's-label'}>{name}{state && <tspan className="s-bad">: {state}</tspan>}</text>
        : <text x={w / 2} y={h - 14} className="s-label">{name}{state && <tspan className="s-bad">: {state}</tspan>}</text>}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall, change }) {
  const seen = useRef(new Map())
  const onTap = change && ((i) => change((s) => s.visit(i)))
  const L = layout(tall, sim.visitors.length)
  const before = seen.current
  const now = new Map()
  for (const r of sim.trips) {
    const old = before.get(r.id)
    const to = target(r, sim, L, skin) ?? old
    if (!to) continue
    // Ease towards the target so people walk up the line instead of jumping.
    now.set(r.id, old && playing ? { x: old.x + (to.x - old.x) * 0.3, y: old.y + (to.y - old.y) * 0.3 } : to)
  }
  seen.current = now
  const [bw, bh] = L.box
  const people = sim.trips.filter((r) => now.has(r.id))
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role={onTap ? 'group' : 'img'} aria-label={step.title}>
      {sim.night && (
        <g>
          <rect width={bw} height={bh} fill={INK} opacity=".16" />
          <path transform={tall ? 'translate(344 160)' : 'translate(800 48)'} d="M8-14a15 15 0 1 0 6 22a12 12 0 0 1-6-22z" fill="#ffc931" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}
      <g stroke="#b4bdd9" strokeWidth="3" strokeLinecap="round" fill="none">
        {L.homes.map((h, i) => { const d = L.door(h); return <path key={i} d={`M${d.x} ${d.y}L${L.front.x} ${L.front.y}`} strokeDasharray={sim.on ? undefined : '2 9'} /> })}
      </g>
      <Desk {...{ sim, L, skin }} />
      {L.homes.map((at, i) => <Home key={i} v={sim.visitors[i]} {...{ i, at, L, sim, skin, onTap }} />)}
      <g pointerEvents="none">{people.map((r) => <Traveller key={r.id} r={r} {...now.get(r.id)} skin={skin} tall={tall} />)}</g>
    </svg>
  )
}
