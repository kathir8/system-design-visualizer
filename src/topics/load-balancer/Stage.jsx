import { useEffect, useRef, useState } from 'react'
import { CHECK_EVERY } from './sim.js'

const INK = '#171b3a'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const words = {
  counter: 'Counter',
  server: 'Server',
  customers: 'Customers',
  users: 'Users',
  helper: 'Helper',
  helper2: 'Second helper',
  lb: 'Load balancer',
  lb2: 'Backup',
  closed: 'Closed',
  down: 'Stopped',
  away: 'Away',
  slow: 'Slow',
  strong: 'Strong',
  broken: 'Broken',
  billing: 'Billing only',
  returns: 'Returns only',
  pages: 'Pages only',
  photos: 'Photos only',
}

// Wide picture for laptops, tall picture for phones. Same story, same parts.
function layout(tall, n, backup) {
  if (tall) {
    const gap = 372 / n
    const w = Math.min(108, gap - 6)
    return {
      box: [380, 388], tall, w, h: 74,
      users: { x: 190, y: 44 },
      lbs: backup ? [{ x: 108, y: 150 }, { x: 272, y: 150 }] : [{ x: 190, y: 150 }],
      servers: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: 346 })),
      slot: (s, i) => ({ x: s.x, y: s.y - 58 - i * 15 }),
      door: (lb, i) => ({ x: lb.x - 46 - i * 19, y: lb.y }),
      desk: (s) => ({ x: s.x, y: s.y - 41 }),
      lane: { x: 12, y: 0 },
    }
  }
  const gap = Math.min(138, 452 / n)
  return {
    box: [860, 480], tall, w: 142, h: Math.min(84, gap - 10),
    users: { x: 84, y: 240 },
    lbs: backup ? [{ x: 330, y: 150 }, { x: 330, y: 340 }] : [{ x: 330, y: 240 }],
    servers: Array.from({ length: n }, (_, i) => ({ x: 770, y: 240 + gap * (i - (n - 1) / 2) })),
    slot: (s, i) => ({ x: s.x - 116 - i * 24, y: s.y }),
    door: (lb, i) => ({ x: lb.x - 48 - i * 24, y: lb.y }),
    desk: (s) => ({ x: s.x - 86, y: s.y }),
    lane: { x: 0, y: 15 },
  }
}

const mix = (a, b, t, lane) => ({
  x: a.x + (b.x - a.x) * t + (lane?.x ?? 0),
  y: a.y + (b.y - a.y) * t + (lane?.y ?? 0),
})

function target(r, sim, L) {
  const s = L.servers[r.server]
  const lb = L.lbs[r.lb] ?? L.lbs[0]
  const back = { x: -L.lane.x * 1.4, y: -L.lane.y * 1.4 }
  switch (r.phase) {
    case 'in1': return mix(L.users, lb, r.t)
    case 'read': return L.door(lb, sim.reading.indexOf(r))
    case 'in2': return s && mix(lb, L.slot(s, sim.servers[r.server].queue.length), r.t)
    case 'direct': return s && mix(L.users, L.slot(s, sim.servers[r.server].queue.length), r.t)
    case 'wait': return s && L.slot(s, sim.servers[r.server].queue.indexOf(r))
    case 'serve': return s && L.desk(s)
    case 'out2': return s && mix(L.desk(s), lb, r.t, back)
    case 'out1': return mix(lb, L.users, r.t, back)
    case 'outDirect': return s && mix(L.desk(s), L.users, r.t, back)
    default: return null
  }
}

function Traveller({ r, x, y, skin, byPerson }) {
  const lost = r.phase === 'lost'
  const back = r.phase.startsWith('out')
  const fade = lost ? 1 - Math.max(0, r.t - 0.4) / 0.6 : 1
  return (
    <g transform={`translate(${x} ${y + (lost ? r.t * 16 : 0)})`} opacity={fade}>
      {skin === 'shop' ? (
        <>
          <path d="M-8 10a8 9 0 0 1 16 0z" fill={lost ? '#d6372c' : CLOTHES[r.look]} />
          <circle r="5.4" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
          {r.kind === 1 && !back && <rect x="3" y="0" width="10" height="10" rx="1.5" fill="#d6372c" stroke="#fff" strokeWidth="1.2" />}
          {back && <path d="M5 2h8l1 9H4z" fill="#ffc931" stroke={INK} strokeWidth="1.2" />}
        </>
      ) : (
        <>
          <rect x="-9" y="-7" width="18" height="14" rx="3" fill={lost ? '#d6372c' : byPerson ? CLOTHES[r.look] : back ? '#0f8a67' : r.kind === 1 ? '#d6372c' : '#2340c7'} />
          {back ? <path d="M-4 0l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" />
            : !lost && <path d="M-4 0h7M1-3l3 3-3 3" stroke="#fff" strokeWidth="1.8" fill="none" />}
        </>
      )}
      {lost && <path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" strokeWidth="2.6" />}
    </g>
  )
}

function Users({ at, skin }) {
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <circle r="42" fill="#fff" stroke={INK} strokeWidth="2" />
      {skin === 'shop' ? (
        [[-16, 6, 0], [16, 6, 2], [0, -2, 1]].map(([x, y, c]) => (
          <g key={c} transform={`translate(${x} ${y}) scale(1.35)`}>
            <path d="M-8 10a8 9 0 0 1 16 0z" fill={CLOTHES[c]} /><circle r="5.4" cy="-4" fill="#8d5a3b" stroke="#fff" />
          </g>
        ))
      ) : (
        <g fill="none" stroke={INK} strokeWidth="2.4">
          <rect x="-25" y="-17" width="32" height="22" rx="3" fill="#dbe3ff" /><path d="M-30 11h42" />
          <rect x="11" y="-10" width="15" height="26" rx="3" fill="#ffc931" />
        </g>
      )}
      <text y="60" className="s-label">{words[skin === 'shop' ? 'customers' : 'users']}</text>
    </g>
  )
}

function Balancer({ at, up, on, second, skin }) {
  const key = skin === 'shop' ? (second ? 'helper2' : 'helper') : second ? 'lb2' : 'lb'
  return (
    <g transform={`translate(${at.x} ${at.y})`} opacity={up && !on ? 0.75 : 1}>
      <circle r="35" fill={!up ? '#e9e9ef' : on ? '#ffc931' : '#fff'} stroke={up ? INK : '#d6372c'} strokeWidth="2.4" strokeDasharray={up ? undefined : '6 5'} />
      {skin === 'shop' ? up && (
        <g>
          <path d="M-15 21a15 17 0 0 1 30 0z" fill="#2340c7" />
          <path d="M11 9L25-7" stroke="#2340c7" strokeWidth="6" strokeLinecap="round" />
          <circle cx="26" cy="-9" r="4" fill="#8d5a3b" />
          <circle cy="-6" r="10" fill="#8d5a3b" />
          <path d="M-11-9a11 10 0 0 1 22 0h5v3h-27z" fill={INK} />
        </g>
      ) : up && (
        <path d="M-20 0h12M-8 0L12-14M-8 0h22M-8 0l20 14M6-15l7-1-2 7M9-4l6 4-6 4M11 7l2 8-8-1" fill="none" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
      )}
      {!up && <path d="M-10-10l20 20M10-10l-20 20" stroke="#d6372c" strokeWidth="5" strokeLinecap="round" />}
      <text y="53" className="s-label">{words[key]}{!up && `: ${words.away}`}</text>
    </g>
  )
}

function Server({ s, i, at, L, skin, onTap }) {
  const { w, h } = L
  const slow = s.up && s.speed < 1
  const name = `${words[skin === 'shop' ? 'counter' : 'server']} ${i + 1}`
  const shop = skin === 'shop'
  const state = !s.up ? words[shop ? 'closed' : 'down']
    : s.broken ? words.broken
    : slow ? words.slow
    : s.weight > 1 ? words.strong
    : s.only === 1 ? words[shop ? 'returns' : 'photos']
    : s.only === 0 ? words[shop ? 'billing' : 'pages'] : ''
  const tap = onTap && {
    role: 'button', tabIndex: 0, className: 'tap', onClick: () => onTap(i),
    'aria-pressed': !s.up, 'aria-label': `${name}${state ? `, ${state}` : ''}`,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(i) } },
  }
  const stripes = Math.max(4, Math.round(w / 18))
  return (
    <g transform={`translate(${at.x - w / 2} ${at.y - h / 2})`} {...tap}>
      <rect width={w} height={h} rx="7" fill={s.up ? '#fff' : '#e9e9ef'} stroke={s.up ? INK : '#d6372c'} strokeWidth="2.4" />
      {skin === 'shop' ? Array.from({ length: stripes }, (_, k) => (
        <path key={k} transform={`translate(${(k * w) / stripes} 0)`}
          d={`M0 0h${w / stripes}v13a${w / stripes / 2} 6 0 0 1-${w / stripes} 0z`}
          fill={!s.up ? '#b9bccb' : k % 2 ? '#fff' : '#d6372c'} stroke={INK} strokeWidth="1.2" />
      )) : (
        <g>
          <rect width={w} height="17" rx="6" fill={s.up ? INK : '#8d91a8'} />
          <circle cx="13" cy="8.5" r="3.6" fill={!s.up ? '#ff8d85' : slow ? '#ffc931' : '#55e0b0'} />
          <path d={`M24 8.5h${w - 36}`} stroke="#fff" strokeWidth="2" strokeDasharray="4 4" opacity=".6" />
        </g>
      )}
      <text x={w / 2} y={state ? h / 2 + 11 : h / 2 + 16} className={w < 80 ? 's-small' : 's-label'}>{name}</text>
      {state && <text x={w / 2} y={h / 2 + 27} className={`s-small ${!s.up || s.broken ? 's-bad' : slow ? 's-slow' : 's-good'}`}>{state}</text>}
      {s.up && s.busy && <rect x="8" y={h - 7} height="3.5" rx="1.7" width={Math.max(0, (w - 16) * (1 - s.left / 0.9))} fill="#0f8a67" />}
    </g>
  )
}

export function Stage({ sim, playing, skin, checks, onTap, onFrame, label }) {
  const holder = useRef(null)
  const seen = useRef(new Map())
  const [tall, setTall] = useState(() => window.innerWidth < 620)
  const [, redraw] = useState(0)
  const [onScreen, setOnScreen] = useState(true)

  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setTall(e.contentRect.width < 520))
    watch.observe(holder.current)
    return () => watch.disconnect()
  }, [])

  // Rest while scrolled away, so two pictures on one page stay light.
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    watch.observe(holder.current)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !onScreen) return
    let last = performance.now()
    let id = requestAnimationFrame(function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      sim.step(dt)
      redraw((n) => n + 1)
      onFrame?.()
      id = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(id)
  }, [sim, playing, onScreen, onFrame])

  const L = layout(tall, sim.servers.length, sim.backup)
  const before = seen.current
  const now = new Map()
  for (const r of sim.requests) {
    const old = before.get(r.id)
    const to = target(r, sim, L) ?? old
    if (!to) continue
    // Ease towards the target so people walk up the line instead of jumping.
    now.set(r.id, old && playing ? { x: old.x + (to.x - old.x) * 0.3, y: old.y + (to.y - old.y) * 0.3 } : to)
  }
  seen.current = now

  const lbs = sim.lb ? L.lbs : []
  const active = L.lbs[sim.activeLb] ?? L.lbs[0]
  const ping = (sim.time - sim.lastCheck) / (CHECK_EVERY * 0.45)

  const people = sim.requests.filter((r) => now.has(r.id))
  const draw = (r) => <Traveller key={r.id} r={r} {...now.get(r.id)} skin={skin} byPerson={sim.algo === 'same'} />

  return (
    <div className="stage" ref={holder}>
      <svg viewBox={`0 0 ${L.box.join(' ')}`} role={onTap ? 'group' : 'img'} aria-label={label}>
        <g stroke="#b4bdd9" strokeWidth="3" strokeLinecap="round" fill="none">
          {lbs.map((p, k) => <path key={k} d={`M${L.users.x} ${L.users.y}L${p.x} ${p.y}`} strokeDasharray={k === sim.activeLb ? undefined : '2 9'} />)}
          {L.servers.map((s, i) => {
            const from = sim.lb ? active : L.users
            const end = L.desk(s)
            const used = sim.lb || i === 0
            return used && <path key={i} d={`M${from.x} ${from.y}L${end.x} ${end.y}`} strokeDasharray={sim.servers[i].knownUp ? undefined : '2 9'} />
          })}
        </g>
        {checks && ping < 1 && L.servers.map((s, i) => {
          const p = mix(active, L.desk(s), ping)
          return <circle key={i} cx={p.x} cy={p.y} r="9" fill="none" stroke={sim.servers[i].up ? '#0f8a67' : '#d6372c'} strokeWidth="3" />
        })}
        {/* Everyone else walks behind the helper and the crowd. */}
        <g>{people.filter((r) => r.phase !== 'lost').map(draw)}</g>
        <Users at={L.users} skin={skin} />
        {lbs.map((p, k) => <Balancer key={k} at={p} up={k === 1 || sim.lbUp} on={k === sim.activeLb} second={k === 1} skin={skin} />)}
        {L.servers.map((at, i) => <Server key={i} s={sim.servers[i]} i={i} at={at} L={L} skin={skin} onTap={onTap} />)}
        {/* Lost people stay on top so the loss is always visible. */}
        <g pointerEvents="none">{people.filter((r) => r.phase === 'lost').map(draw)}</g>
      </svg>
    </div>
  )
}
