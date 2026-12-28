import { useRef } from 'react'
import { PARTS } from './sim.js'
import { partNames } from './content.js'

const INK = '#171b3a'
const RED = '#d6372c'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0']
const words = {
  home: 'Home', phone: 'Phone', owner: 'Owner', laptop: 'Your laptop', desk: 'Shop desk', server: 'Server',
  asleep: 'Sleeping', closed: 'Closed', off: 'Off',
  old: 'Old price', wrong: 'Not my order', noAnswer: 'No answer', notFound: 'Not found', orders: 'Orders', marks: 'Marks', waiting: 'Waiting', opening: 'Opening', school: 'School',
  coming: 'More is coming', again: 'Asking again', reopening: 'Opening again', newHome: 'New home', newPhone: 'New phone', part: 'Only a part',
}
const PAGE = { w: 100, h: 84 }

// Wide picture for laptops, tall picture for phones. Same story, same parts.
function layout(tall, n) {
  if (tall) {
    const gap = 372 / n
    const size = [1.5, 1.45, 1.12, 0.86][n - 1]
    const y = 384 - (PAGE.h / 2) * size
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
    side: { x: 0, y: 18 },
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

// Where the name of a travelling thing is written, seen from the traveller.
// `home` is where this person lives.
function labelSpot(r, skin, tall, x, label, home) {
  const back = r.phase === 'back'
  if (back && r.part === 'frame') return { x: skin === 'shop' ? 8 : 0, y: 30, anchor: 'middle' } // the frame is big, so its name goes below it
  // Near the edge of the picture, the name goes to the other side.
  const w = String(label).length * 7.6
  const fits = x + 22 + w < 376
  // Someone who starts too near the left edge keeps the name on the right, on the way and at the desk, so it does not jump.
  if (tall && !back && home.x - 28 - w < 4) return { x: 15, y: 5, anchor: 'start' }
  if (tall) return back && fits ? { x: 22, y: 5, anchor: 'start' } : { x: -15, y: 5, anchor: 'end' }
  return { x: 0, y: back ? 27 : -14, anchor: 'middle' }
}

// Names never cover each other: when two meet, only the first one is written.
function namesToWrite(people, now, skin, tall, homes) {
  const written = []
  const ids = new Set()
  for (const r of people) {
    const label = labelOf(r.part, skin)
    if (!label || r.t < 0) continue
    const at = now.get(r.id)
    const spot = labelSpot(r, skin, tall, at.x, label, homes[r.who])
    const w = label.length * 7.6
    const left = at.x + spot.x - (spot.anchor === 'middle' ? w / 2 : spot.anchor === 'end' ? w : 0)
    const y = at.y + spot.y
    if (written.some((o) => left < o.left + o.w + 4 && o.left < left + w + 4 && Math.abs(o.y - y) < 17)) continue
    written.push({ left, w, y })
    ids.add(r.id)
  }
  return ids
}

function Traveller({ r, x, y, skin, tall, talk, named, home }) {
  // A server that is off sends nothing back, so in the computer view the request ends there.
  const lost = Boolean(r.refused) && skin === 'computer'
  const back = r.phase === 'back'
  const nothing = back && !r.found
  const label = named && labelOf(r.part, skin)
  const spot = labelSpot(r, skin, tall, x, label, home)
  const color = lost || nothing ? RED : CLOTHES[r.who]
  if (r.t < 0 || (lost && r.t > 0.6)) return null
  return (
    <g transform={`translate(${x} ${y})`} opacity={lost ? 1 - r.t / 0.6 : 1}>
      {skin === 'shop' ? (
        <>
          <path d="M-9 11a9 10 0 0 1 18 0z" fill={color} />
          <circle r="6" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
          {/* The owner only tells the price, so there is no paper to carry. */}
          {back && !nothing && !talk && r.part === 'frame' && <><rect x="6" y="-15" width="26" height="26" rx="2" fill="#fff" stroke={INK} strokeWidth="2" /><path d="M7-11h24" stroke="#2340c7" strokeWidth="5" /></>}
          {back && !nothing && !talk && r.part === 'note' && <rect x="7" y="0" width="9" height="9" rx="1" fill="#ffc931" stroke={INK} strokeWidth="1.3" />}
          {back && !nothing && !talk && !['frame', 'note'].includes(r.part) && <><rect x="5" y="-4" width="12" height="15" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.4" /><path d="M8 0h6M8 3.5h6M8 7h4" stroke={INK} strokeWidth="1.2" /></>}
        </>
      ) : (
        <>
          {back && r.part === 'frame' ? <rect x="-18" y="-13" width="36" height="26" rx="4" fill={color} /> : <rect x="-11" y="-8" width="22" height="16" rx="3" fill={color} />}
          {back && !nothing ? <path d="M-5-3h10M-5 0h10M-5 3h6" stroke="#fff" strokeWidth="1.6" />
            : !lost && !nothing && <path d="M-5 0h9M1-4l4 4-4 4" stroke="#fff" strokeWidth="2" fill="none" />}
        </>
      )}
      {(lost || nothing) && <path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" strokeWidth="2.6" />}
      {label && !lost && <text x={spot.x} y={spot.y} className="s-small s-line" style={{ textAnchor: spot.anchor }}>{label}</text>}
    </g>
  )
}

// A tiny web page, drawn from the parts that have arrived.
function Page({ page, sim, who }) {
  const has = (p) => page.parts.has(p) || page.parts.has('page')
  const app = sim.parts[0] === 'frame'
  const full = app ? page.parts.has('note') : true
  // The frame comes empty. Only the note fills it.
  if (app && !full) return <><rect width="100" height="14" fill="#2340c7" /><path d="M7 21h36v34h-36zM52 24h40v14h-40zM6 63h88v15h-88z" fill="none" stroke="#8d91a8" strokeWidth="1.6" strokeDasharray="3 3" /></>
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
      <text x="72" y="37" className="page-number" style={{ fill: old ? RED : page.own ? CLOTHES[who] : INK }}>{number}</text>
      <path d="M52 46h40M52 53h28" stroke="#8d91a8" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="6" y="63" width="88" height="15" rx={looks ? 7 : 0} fill={looks ? '#ffc931' : '#fff'} stroke={looks ? INK : '#8d91a8'} strokeWidth="1.4" strokeDasharray={has('actions') || app ? undefined : '3 3'} />
      <text x="50" y="74.5" className="page-button">{page.own ? 'My order' : page.bought ? 'Thank you!' : has('actions') || app ? 'Buy' : 'Buy ?'}</text>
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

// A tap or a key on something in the picture. Each one does only its own action.
const tapOn = (name, act) => ({
  role: 'button', tabIndex: 0, className: 'tap', 'aria-label': name, onClick: act,
  onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act() } },
})

function Home({ v, i, at, L, sim, skin, change }) {
  const shop = skin === 'shop'
  const name = `${words[shop ? 'home' : 'phone']} ${i + 1}`
  const { page } = v
  const wrong = sim.wantsOwn && page && !page.error && !page.own
  const bad = page?.error ?? (wrong ? 'wrong' : sim.isOld(v) ? 'old' : v.partly && !v.busy ? 'part' : '')
  const complete = page && (v.partly || page.parts.has('page') || sim.parts.every((p) => page.parts.has(p) || sim.missing.has(p)))
  const isNew = sim.keepFirst && !sim.newPhones && !v.kept
  const state = bad || (isNew ? (shop ? 'newHome' : 'newPhone') : !v.busy ? '' : !page || page.error || sim.talk ? 'waiting'
    : complete ? (shop ? 'again' : 'reopening') : shop ? 'coming' : 'opening')
  const { w, h } = PAGE
  // The phone has a thick edge, so its name starts lower.
  const below = (h / 2) * L.size + (shop ? 0 : Math.max(0, 7 * L.size - 6))
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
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
      {/* The whole home or phone asks again. The button of the page lies on top and is for itself. */}
      {change && (
        <g {...tapOn(`Refresh ${name}${state ? `, ${words[state]}` : ''}`, () => change((s) => s.visit(i)))}>
          <rect x={-(w / 2 + 5) * L.size} y={-(h / 2 + (shop ? 18 : 7)) * L.size} width={(w + 10) * L.size} height={(h / 2 + (shop ? 18 : 7)) * L.size + below + 24} fill="transparent" />
          <g className="again" transform={`translate(${(w / 2 - 12) * L.size} ${(8 - h / 2) * L.size}) scale(${L.size})`}>
            <circle r="10.5" fill="#fff" stroke={INK} strokeWidth="1.8" />
            <path d="M3.700 -4.400a5.700 5.700 0 1 0 1.900 5.300" fill="none" stroke="#2340c7" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M7 -7.200v6h-6z" fill="#2340c7" />
          </g>
        </g>
      )}
      {change && page && !page.error && (
        <g {...tapOn(`Buy on ${name}${page.bought ? ', Thank you!' : page.parts.has('actions') ? '' : ', it does nothing yet'}`, () => change((s) => s.buy(i)))}>
          <rect x={(4 - w / 2) * L.size} y={(58 - h / 2) * L.size} width={(w - 8) * L.size} height={25 * L.size} fill="transparent" />
        </g>
      )}
    </g>
  )
}

function Desk({ sim, L, skin }) {
  const { x, y, w, h } = L.desk
  const shop = skin === 'shop'
  const { on, talk } = sim
  const school = shop && sim.marks
  const name = words[talk ? (shop ? 'owner' : 'laptop') : school ? 'school' : shop ? 'desk' : 'server']
  const state = on ? '' : words[shop ? (talk ? 'asleep' : 'closed') : 'off']
  const files = sim.parts === PARTS || sim.parts.length > 2 ? PARTS : null
  const mid = L.tall ? { x: 58, y: 62 } : { x: w / 2, y: files ? 66 : 112 }
  const stripes = 10
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="10" fill={on ? '#fff' : '#e9e9ef'} stroke={on ? INK : RED} strokeWidth="2.6" />
      {school ? (
        <g>
          <rect width={w} height="20" rx="8" fill="#0f8a67" />
          <path d={`M${w / 2 - 14} 38v-14l14-9 14 9v14z`} fill="#fff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ) : shop ? Array.from({ length: stripes }, (_, k) => (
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
  const names = namesToWrite(people, now, skin, tall, L.homes)
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role={change ? 'group' : 'img'} aria-label={step.title}>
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
      {L.homes.map((at, i) => <Home key={i} v={sim.visitors[i]} {...{ i, at, L, sim, skin, change }} />)}
      <g pointerEvents="none">{people.map((r) => <Traveller key={r.id} r={r} {...now.get(r.id)} skin={skin} tall={tall} talk={sim.talk} named={names.has(r.id)} home={L.homes[r.who]} />)}</g>
    </svg>
  )
}
