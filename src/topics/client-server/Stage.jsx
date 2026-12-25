import { useRef } from 'react'
import { ALONE } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GOLD = '#f0a93a'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#b8600a']
const SCORE = 184
const OWN = [171, 192, 163, 188, 179] // what each phone counts by itself
const words = {
  shop: {
    client: 'Table', app: 'Table', off: 'Went home', none: 'Got nothing', no: 'Refused', busy: 'Waiting', ask: 'Asking', work: 'Cooking', slow: 'Cooking slowly',
    kitchen: 'Kitchen', cook: 'Cook', batter: 'Batter shop', counter: 'Counter', store: 'Cook', closed: 'Closed', away: 'Away', rest: 'Resting',
    family: 'Family', student: 'Student', parcel: 'Parcel',
  },
  computer: {
    client: 'Phone', app: 'App', off: 'Off', none: 'No answer', no: 'Refused', busy: 'Waiting', ask: 'Waiting', work: 'Working', slow: 'Working slowly',
    kitchen: 'Server', cook: 'Database', batter: 'Stadium server', counter: 'Server', store: 'Database', closed: 'Off', away: 'Off', rest: 'Waiting',
    family: 'Laptop', student: 'Phone', parcel: 'TV',
  },
}
const TILE = { w: 100, h: 84 }

// Wide picture for laptops, tall picture for phones. Same story, same parts.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, n, places) {
  const two = places === 2
  if (tall) {
    const gap = 372 / n
    const size = Math.min(two ? 1 : 1.4, (gap - 12) / 112)
    const y = places ? 388 - (TILE.h / 2) * size : 230
    return {
      box: [380, 440], size,
      clients: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y })),
      door: (c) => ({ x: c.x, y: c.y - (TILE.h / 2) * size - 24 }),
      nodes: two ? [{ x: 134, y: 178, w: 252, h: 72 }, { x: 134, y: 48, w: 252, h: 72 }] : [{ x: 134, y: 62, w: 252, h: 96 }],
      front: two ? [{ x: 134, y: 236 }, { x: 134, y: 101 }] : [{ x: 134, y: 134 }],
      // Each direction has its own side, so people do not walk through each other.
      exit: { x: 214, y: 127 },
      enter: { x: 74, y: 127 },
      leave: { x: 90, y: two ? 236 : 134 },
      slot: (at, i) => ({ x: (two ? 170 : 172) + i * 34, y: at ? 101 : two ? 236 : 134 }),
      side: { x: 13, y: 0 },
    }
  }
  if (!places) {
    const gap = 860 / n
    return { box: [860, 480], size: 2.1, clients: Array.from({ length: n }, (_, i) => ({ x: gap * (i + 0.5), y: 225 })), door: (c) => c, nodes: [], front: [], slot: () => null, side: { x: 0, y: 0 } }
  }
  const gap = 476 / n
  const size = [2.2, 1.7, 1.25, 0.95, 0.76][n - 1]
  return {
    box: [860, 480], size,
    clients: Array.from({ length: n }, (_, i) => ({ x: Math.max(80, 14 + 56 * size), y: gap * (i + 0.5) - 8 })),
    door: (c) => ({ x: c.x + (TILE.w / 2) * size + 22, y: c.y }),
    nodes: two ? [{ x: 494, y: 240, w: 156, h: 190 }, { x: 766, y: 240, w: 156, h: 190 }] : [{ x: 736, y: 240, w: 200, h: 220 }],
    front: two ? [{ x: 392, y: 240 }, { x: 664, y: 240 }] : [{ x: 610, y: 240 }],
    exit: { x: 594, y: 240 },
    slot: (at, i) => ({ x: (two ? (at ? 634 : 358) : 576) - i * 34, y: 240 }),
    side: { x: 0, y: 18 },
  }
}

const mix = (a, b, t, s = { x: 0, y: 0 }) => ({ x: a.x + (b.x - a.x) * t + s.x, y: a.y + (b.y - a.y) * t + s.y })

function target(r, sim, L) {
  const client = L.clients[r.who]
  if (!client) return null
  const door = L.door(client)
  const away = { x: -L.side.x, y: -L.side.y }
  if (r.phase === 'go') return mix(door, L.slot(0, sim.nodes[0].queue.length), r.t, away)
  if (r.phase === 'wait') return L.slot(r.at, sim.nodes[r.at].queue.indexOf(r))
  if (r.phase === 'make') return L.front[r.at]
  const second = sim.nodes[1]
  const lane = L.enter ? undefined : away // on phones the two directions already have their own places
  if (r.phase === 'pass') return mix(L.exit, second.busy || second.queue.length ? L.slot(1, second.queue.length) : L.front[1], r.t, lane)
  if (r.phase === 'return') return mix(L.front[1], L.enter ?? L.exit, r.t, L.enter ? undefined : L.side)
  if (r.phase === 'back') return mix(L.leave ?? L.front[0], door, r.t, L.side)
  return null
}

// A dosa on a plate. When people cook for themselves, each one looks different.
function Dosa({ own, i = 0 }) {
  const [turn, long, color] = own ? [[-14, 19, '#d98a2b'], [9, 25, '#8a4a16'], [24, 15, '#f3cf7a'], [-28, 22, '#b8600a'], [4, 17, '#e8b04a']][i] : [0, 23, GOLD]
  return (
    <g>
      <ellipse rx="29" ry="8" fill="#fff" stroke={INK} strokeWidth="1.8" />
      <g transform={`rotate(${turn}) translate(0 -4)`}><rect x={-long} y="-5" width={long * 2} height="10" rx="5" fill={color} stroke="#7a3d0c" strokeWidth="1.6" /><path d={`M${-long + 5} -1.5h${long * 2 - 12}`} stroke="#7a3d0c" strokeWidth="1" opacity=".6" /></g>
    </g>
  )
}

const Stove = ({ on, size = 1 }) => (
  <g transform={`scale(${size})`}>
    <rect x="-17" y="0" width="34" height="9" rx="2" fill="#5b6079" stroke={INK} strokeWidth="1.6" />
    {on && <path d="M-9 0q-3-6 1-9q1 4 4 5q0-6 4-9q1 6 4 6q2-1 2-4q4 6 1 11z" fill="#ff8a1f" stroke={RED} strokeWidth="1.2" />}
    <path d="M-20-10h40M20-10h9" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
  </g>
)

const Head = ({ x, y = 18, color, sad }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-12 26a12 16 0 0 1 24 0z" fill={color} />
    <circle r="8.5" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={sad ? 'M-3-2v1M3-2v1M-3 5q3-4 6 0' : 'M-3-2v1M3-2v1M-3 3q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)

function TableTile({ c, i, sim }) {
  const kind = sim.kinds?.[i]
  // Without a waiter, the customers walk to the cook themselves, so the chair is empty.
  const heads = !c.on || (c.busy && sim.places[0] === 'cook') ? [] : kind === 'family' ? [24, 50, 76] : [50]
  const stove = (sim.speeds[i] ?? 1) < 0.5 ? 0.45 : 0.8
  const plate = sim.alone ? 'translate(30 48) scale(.8)' : 'translate(50 47)'
  return (
    <g>
      {heads.map((x, k) => <Head key={x} x={sim.alone ? 44 : x} color={CLOTHES[(i + k) % 5]} sad={Boolean(c.failed)} />)}
      <path d="M14 62v20M86 62v20" stroke="#7a4a1f" strokeWidth="6" strokeLinecap="round" />
      <rect x="2" y="54" width="96" height="11" rx="4" fill={c.on ? '#c98744' : '#d3d5e0'} stroke={INK} strokeWidth="1.8" />
      {sim.alone && <g transform={`translate(76 ${54 - 9 * stove})`}><Stove on={c.cooking > 0} size={stove} /></g>}
      {c.has && kind === 'parcel' ? <g transform="translate(50 42)"><rect x="-21" y="-11" width="42" height="23" rx="2" fill="#e6c79a" stroke={INK} strokeWidth="1.8" /><rect x="-13" y="-4" width="26" height="8" rx="4" fill={GOLD} stroke="#7a3d0c" strokeWidth="1.3" /></g>
        : c.has ? <g transform={plate}><Dosa own={c.has === 'own' && !sim.kit} i={i} /></g>
        : c.on && <g transform={plate}><ellipse rx="24" ry="6" fill="#fff" stroke="#8d91a8" strokeWidth="1.6" /></g>}
    </g>
  )
}

function DeviceTile({ c, i, sim }) {
  const kind = sim.kinds?.[i]
  const wide = sim.office || (kind && kind !== 'student')
  const [x, y, w, h] = wide ? [6, 6, 88, 60] : [23, 0, 54, 84]
  const mid = { x: 50, y: y + h / 2 }
  const speed = sim.speeds[i] ?? 1
  const part = c.cooking > 0 ? 1 - (c.cooking * speed) / ALONE : 0
  return (
    <g>
      {wide && (kind === 'parcel' ? <path d="M30 82l8-12M70 82l-8-12" stroke={INK} strokeWidth="5" strokeLinecap="round" /> : <path d="M0 78l8-10h84l8 10z" fill="#8d91a8" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />)}
      <rect x={x - 5} y={y - 4} width={w + 10} height={h + 8} rx="7" fill={INK} />
      <rect x={x} y={y + 2} width={w} height={h - 4} rx="2" fill={!c.on ? '#4a4f6b' : c.failed ? '#eceef5' : '#fff'} />
      <g transform={`translate(${mid.x} ${mid.y})`}>
        {!c.on ? null
          : c.failed ? <path d="M-10-10v4M10-10v4M-12 12q12-13 24 0" fill="none" stroke={RED} strokeWidth="3.6" strokeLinecap="round" />
          : c.cooking > 0 ? <g><rect x="-21" y="-5" width="42" height="10" rx="5" fill="#dbe3ff" /><rect x="-21" y="-5" width={Math.max(6, 42 * part)} height="10" rx="5" fill={speed < 0.5 ? RED : BLUE} /></g>
          : c.has && sim.real ? <g><rect x={-w / 2} y={-h / 2 + 2} width={w} height="10" fill={BLUE} /><text y="12" className="page-number" style={{ fontSize: 25 }}>{c.has === 'own' ? OWN[i] : SCORE}</text></g>
          : c.has ? <path d="M-14 1l9 9 19-20" fill="none" stroke="#0f8a67" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          : c.busy && <g fill="#aab2cf">{[-13, 0, 13].map((dx) => <circle key={dx} cx={dx} r="4" />)}</g>}
      </g>
    </g>
  )
}

function Client({ c, i, at, L, sim, skin, tall, onTap }) {
  const say = words[skin]
  const name = sim.kinds ? say[sim.kinds[i]] : `${say[sim.office ? 'app' : 'client']} ${i + 1}`
  const slow = c.cooking > 0 && (sim.speeds[i] ?? 1) < 0.5
  const state = !c.on ? 'off' : c.failed || (slow ? 'slow' : c.cooking > 0 ? 'work' : c.busy ? (sim.places[0] === 'cook' ? 'ask' : 'busy') : '')
  const bad = c.failed || slow
  const tap = onTap && {
    role: 'button', tabIndex: 0, className: 'tap', onClick: () => onTap(i),
    'aria-label': `${name}${state ? `, ${say[state]}` : ''}. ${skin === 'shop' ? (c.on ? 'Send home' : 'Bring back') : c.on ? 'Turn off' : 'Turn on'}`,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(i) } },
  }
  const below = (TILE.h / 2 + 5) * L.size
  const small = tall && L.size < 0.8
  const Tile = skin === 'shop' ? TableTile : DeviceTile
  return (
    <g transform={`translate(${at.x} ${at.y})`} {...tap}>
      <g transform={`scale(${L.size}) translate(${-TILE.w / 2} ${-TILE.h / 2})`}>
        <rect x="-4" y="-8" width="108" height="100" fill="transparent" />
        <Tile {...{ c, i, sim }} />
      </g>
      <text y={below + 15} className={small ? 's-small s-line' : 's-label'}>{name}{state && !tall && <tspan className={bad ? 's-bad' : 's-soft'}>: {say[state]}</tspan>}</text>
      {state && tall && <text y={below + 31} className={`s-small s-line ${bad ? 's-bad' : 's-soft'}`}>{say[state]}</text>}
    </g>
  )
}

const Cook = ({ on, hat, rest }) => (
  <g>
    <path d="M-22 34a22 26 0 0 1 44 0z" fill={hat ? '#fff' : '#0f8a67'} stroke={INK} strokeWidth="1.8" />
    <circle r="14" cy="-4" fill="#8d5a3b" />
    {hat && <path d="M-13-13v-9q-5-10 6-10q7-6 14 0q11 0 6 10v9z" fill="#fff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />}
    <path d={rest || !on ? 'M-8-5h5M3-5h5' : 'M-5-6v3M5-6v3M-5 4q5 4 10 0'} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </g>
)

const Pot = ({ full = true }) => (
  <g><path d="M-13-6h26v9q0 9-9 9h-8q-9 0-9-9z" fill="#9aa1bb" stroke={INK} strokeWidth="1.8" /><ellipse cy="-6" rx="13" ry="4" fill={full ? '#fff6dc' : '#5b6079'} stroke={INK} strokeWidth="1.6" /></g>
)

function Node({ node, i, box, sim, skin, tall }) {
  const { x, y, w, h } = box
  const { place, on } = node
  const shop = skin === 'shop'
  const say = words[skin]
  const rest = sim.rests(i)
  const state = !on ? say[place === 'counter' ? 'away' : 'closed'] : rest ? say.rest : ''
  const data = !shop && (place === 'cook' || place === 'store')
  const list = sim.real && !(tall && sim.nodes.length > 1) && (shop ? place === 'kitchen' && sim.nodes.length === 1 : true)
  const working = on && node.busy
  // Without batter there is nothing to cook yet: first the kitchen only reads the order.
  // A false order is only checked, never cooked. And a table that wants only batter gets batter, not a dosa.
  const cooking = working && !node.busy.bad && !node.busy.kit && (sim.places[1] !== 'batter' || node.busy.ready)
  const mid = tall ? { x: 48, y: h / 2 + 9 } : { x: w / 2, y: list ? 74 : h / 2 - 12 }
  const stripes = 8
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="10" fill={on ? '#fff' : '#e9e9ef'} stroke={on ? INK : RED} strokeWidth="2.6" />
      {shop ? Array.from({ length: stripes }, (_, k) => (
        <path key={k} transform={`translate(${(k * w) / stripes} 0)`} d={`M0 0h${w / stripes}v${tall ? 9 : 15}a${w / stripes / 2} 6 0 0 1-${w / stripes} 0z`}
          fill={!on ? '#b9bccb' : k % 2 ? '#fff' : place === 'batter' ? '#0f8a67' : RED} stroke={INK} strokeWidth="1.2" />
      )) : (
        <g>
          <rect width={w} height={tall ? 13 : 20} rx="7" fill={on ? INK : '#8d91a8'} />
          <circle cx="16" cy={tall ? 6.5 : 10} r="4" fill={on ? '#55e0b0' : '#ff8d85'} />
        </g>
      )}
      <g transform={`translate(${mid.x} ${mid.y}) scale(${tall ? (h > 80 ? 0.8 : 0.62) : w < 180 ? 0.92 : 1.15})`} opacity={on ? 1 : 0.4}>
        {shop ? (
          place === 'counter' ? (on ? <Cook on /> : <path d="M-22 26h44M-14 26v-26h28v26" fill="none" stroke={INK} strokeWidth="3" />)
            : place === 'batter' ? <g transform="scale(2)"><Pot /></g>
            : <g transform="translate(-14 0)"><Cook {...{ on, rest }} hat /><g transform="translate(50 18)"><Stove on={cooking} />{cooking && <rect x="-14" y="-17" width="28" height="6" rx="3" fill={GOLD} stroke="#7a3d0c" strokeWidth="1.2" />}</g></g>
        ) : data ? (
          <g fill="#dbe3ff" stroke={INK} strokeWidth="2"><path d="M-26-22v44a26 8 0 0 0 52 0v-44" /><path d="M-26-7a26 8 0 0 0 52 0M-26 8a26 8 0 0 0 52 0" fill="none" /><ellipse cy="-22" rx="26" ry="8" fill={working ? '#ffc931' : '#fff'} /></g>
        ) : (
          <g>{[-26, -7, 12].map((dy, k) => <g key={dy}><rect x="-32" y={dy} width="64" height="16" rx="3" fill={working ? '#ffc931' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" /><circle cx="-23" cy={dy + 8} r="3" fill={on ? '#0f8a67' : RED} /><path d={`M-12 ${dy + 8}h${32 - k * 6}`} stroke={INK} strokeWidth="2" /></g>)}</g>
        )}
      </g>
      {list && (
        <g transform={tall ? `translate(${w - 78} ${h / 2 - (h > 80 ? 24 : 21)})` : `translate(${w / 2} ${h - 72})`}>
          <rect x="-56" y="0" width="112" height="25" rx="4" fill="#fff6dc" stroke={INK} strokeWidth="1.6" />
          <text y="18" className="s-small">{shop ? 'Dosa ₹60' : `Score ${SCORE}`}</text>
        </g>
      )}
      <text x={tall ? w - 78 : w / 2} y={tall ? (list ? h / 2 + (h > 80 ? 24 : 20) : h / 2 + 4) : h - 28} className="s-label">{say[place]}</text>
      {state && <text x={tall ? w - 78 : w / 2} y={tall ? (list ? h / 2 + (h > 80 ? 40 : 33) : h / 2 + 21) : h - 11} className={`s-small ${on ? 's-soft' : 's-bad'}`}>{state}</text>}
    </g>
  )
}

function Traveller({ r, x, y, sim, skin }) {
  const shop = skin === 'shop'
  const home = r.phase === 'back' || r.phase === 'return' // on the way to the one who asked
  const failed = home && r.answer !== 'yes'
  // A server that is off sends nothing back, so in the computer view the request ends there.
  const lost = !shop && home && r.answer === 'none'
  if (lost && (r.phase === 'back' ? r.t > 0.6 : false)) return null
  const color = failed ? RED : CLOTHES[r.who]
  const between = r.phase === 'pass' || r.phase === 'return' || r.at === 1 || r.ready
  const pot = shop && ((home && r.kit) || (between && r.phase !== 'back' && sim.places[1] === 'batter'))
  const paper = !home && !pot
  return (
    <g transform={`translate(${x} ${y})`} opacity={lost ? 1 - r.t / 0.6 : 1}>
      {shop ? (
        <g>
          <path d="M-9 12a9 10 0 0 1 18 0z" fill={color} />
          <circle r="6" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
          {pot ? <g transform="translate(15 3) scale(.6)"><Pot full={r.phase !== 'pass'} /></g>
            : paper ? <g><rect x="6" y="-6" width="12" height="15" rx="1.5" fill="#fff" stroke={r.bad ? RED : INK} strokeWidth="1.5" /><path d="M9-2h6M9 2h6" stroke={r.bad ? RED : INK} strokeWidth="1.3" /></g>
            : !failed && <g transform="translate(16 0) scale(.42)"><Dosa /></g>}
          {failed && <path d="M9-5l8 8M17-5l-8 8" stroke={RED} strokeWidth="2.8" strokeLinecap="round" />}
        </g>
      ) : (
        <g>
          <rect x="-13" y="-9" width="26" height="18" rx="3" fill={color} stroke="#fff" strokeWidth="1" />
          {failed ? <path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" strokeWidth="2.6" />
            : home ? <path d="M-7-4h14M-7 0h14M-7 4h8" stroke="#fff" strokeWidth="1.8" />
            : <path d="M-12-8l12 9 12-9" stroke="#fff" strokeWidth="1.8" fill="none" />}
        </g>
      )}
      {r.bad && r.phase !== 'back' && <text y="-15" className="s-small s-line s-bad">{shop ? '₹5' : '500'}</text>}
    </g>
  )
}

// Rain on the way to the kitchen, only where nobody writes a name.
function Rain({ time, tall }) {
  const [x0, y0, w, h, n] = tall ? [10, 150, 360, 96, 26] : [200, 16, 380, 440, 46]
  return (
    <g stroke="#5b8fd8" strokeWidth="2.4" strokeLinecap="round" opacity=".75">
      {Array.from({ length: n }, (_, k) => {
        const x = x0 + ((k * 0.618034) % 1) * w
        const y = y0 + ((k * 0.7548777 + time * 0.55) % 1) * h
        return <path key={k} d={`M${x} ${y}l-4 13`} />
      })}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall, change }) {
  const seen = useRef(new Map())
  const onTap = change && ((i) => change((s) => (s.clients[i].on ? s.leave(i) : s.come(i))))
  const L = layout(tall, sim.clients.length, sim.nodes.length)
  const before = seen.current
  const now = new Map()
  for (const r of sim.trips) {
    const old = before.get(r.id)
    const to = target(r, sim, L) ?? old
    if (!to) continue
    // Ease towards the target so people walk up the line instead of jumping.
    now.set(r.id, old && playing ? { x: old.x + (to.x - old.x) * 0.3, y: old.y + (to.y - old.y) * 0.3 } : to)
  }
  seen.current = now
  const [bw, bh] = L.box
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role={onTap ? 'group' : 'img'} aria-label={step.title}>
      {skin === 'shop' && sim.travel > 2 && <Rain time={sim.time} tall={tall} />}
      <g stroke="#b4bdd9" strokeWidth="3" strokeLinecap="round" fill="none">
        {sim.nodes.length > 0 && L.clients.map((c, i) => { const d = L.door(c); return <path key={i} d={`M${d.x} ${d.y}L${L.front[0].x} ${L.front[0].y}`} strokeDasharray={sim.nodes[0].on && sim.clients[i].on ? undefined : '2 9'} /> })}
        {sim.nodes.length > 1 && <path d={tall ? 'M134 90V136' : `M${L.exit.x} ${L.exit.y}L${L.front[1].x} ${L.front[1].y}`} />}
      </g>
      {sim.nodes.map((node, i) => <Node key={i} box={L.nodes[i]} {...{ node, i, sim, skin, tall }} />)}
      {L.clients.map((at, i) => <Client key={i} c={sim.clients[i]} {...{ i, at, L, sim, skin, tall, onTap }} />)}
      <g pointerEvents="none">{sim.trips.filter((r) => now.has(r.id)).map((r) => <Traveller key={r.id} r={r} {...now.get(r.id)} {...{ sim, skin }} />)}</g>
    </svg>
  )
}
