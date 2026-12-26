import { HOMES, LEAVE, RING, score } from './sim.js'
import { around, hidden, layout, whereIs } from './walk.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const SKIN = '#8d5a34'
const COLORS = ['#0f8a67', '#c2570c', '#2340c7', '#8a4bd0'] // one for each booth, also for its homes and boards

const words = {
  shop: {
    place: 'Booth', closed: 'Closed', soon: 'Not open', thing: 'Home', things: 'homes', office: 'Milk office', free: 'The phone is free', talks: (n) => `Phone call: home ${n}`, more: (n) => (n === 1 ? '1 more waits' : `${n} more wait`),
    rule: { count: 'The homes count the booths', ring: 'Go to the next board', many: 'Four boards for each booth', limit: 'Full? Go to the next board', score: 'The most points win', draw: 'A lucky draw decides', list: 'The list decides' },
    moves: (n) => (n === 1 ? '1 of 24 homes has another booth' : `${n} of 24 homes have another booth`), here: 'Here it is', milk: 'Card is here', call: 'No card: phone', wait: 'Phone is busy',
  },
  computer: {
    place: 'Server', closed: 'Stopped', soon: 'Not in use', thing: 'Key', things: 'keys', office: 'Database', free: 'Nothing to do', talks: (n) => `Reads key ${n}`, more: (n) => (n === 1 ? '1 more waits' : `${n} more wait`),
    rule: { count: 'A simple sum with the number', ring: 'Go to the next server', many: 'Four places for each server', limit: 'Full? Go to the next server', score: 'The most points win', draw: 'Some keys jump', list: 'The slot list decides' },
    moves: (n) => (n === 1 ? '1 of 24 keys has another server' : `${n} of 24 keys have another server`), here: 'Here it is', milk: 'Copy is here', call: 'No copy: asks', wait: 'Database busy',
  },
}

const Text = ({ x, y, size, start, end, fill, bold, children }) => (
  <text x={x} y={y} className="s-small" style={{ fontSize: size, textAnchor: start ? 'start' : end ? 'end' : 'middle', fill, fontWeight: bold ? 700 : undefined }}>{children}</text>
)
const LETTERS = 'ABCDEFGHIJKL'

// A piece of the road, from one place to another one in the walking direction.
function piece(L, from, to, out = 0) {
  const n = Math.max(2, Math.ceil((to - from) * 6))
  return Array.from({ length: n + 1 }, (_, i) => { const p = around(L, from + ((to - from) * i) / n, out); return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}` }).join('')
}

function Road({ sim, L, skin }) {
  const { x, y, w, h, r } = L.road
  const shop = skin === 'shop'
  const ring = RING.includes(sim.rule)
  const up = sim.boards.filter((b) => b.up)
  return (
    <g>
      <rect {...{ x, y, width: w, height: h, rx: r }} fill={shop ? '#e3f3dd' : '#f0f3fc'} stroke={shop ? '#cfd3df' : '#d9e0f5'} strokeWidth={L.lane} />
      {/* The part of the road that belongs to each board, in the colour of its booth. */}
      {ring && up.map((b, i) => {
        const last = up[(i + up.length - 1) % up.length].at
        return <path key={b.at} d={piece(L, last - (last >= b.at ? HOMES : 0) + 0.08, b.at)} fill="none" stroke={COLORS[b.booth]} strokeWidth={L.tall ? 3 : 4} opacity=".55" transform="translate(0 0)" />
      })}
      {ring && [3, 9, 15, 21].map((k) => {
        const a = around(L, k + 0.5)
        const b = around(L, k + 0.6)
        return <path key={k} transform={`translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI}) scale(${L.s})`} d="M-5-6l8 6-8 6" fill="none" stroke="#5b6079" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
      })}
      {sim.rule === 'list' && sim.list.map((booth, k) => {
        const c = around(L, k * 2 + 1.5)
        return <g key={k}><path d={piece(L, k * 2 + 0.7, k * 2 + 2.3)} fill="none" stroke={COLORS[booth]} strokeWidth={L.tall ? 4 : 5} /><circle cx={c.x} cy={c.y} r={L.tall ? 8 : 11} fill="#fff" stroke={COLORS[booth]} strokeWidth="2" /><Text x={c.x} y={c.y + (L.tall ? 4 : 5)} size={L.tall ? 11 : 14} bold>{LETTERS[k]}</Text></g>
      })}
    </g>
  )
}

function Home({ home, sim, L, skin }) {
  const c = around(L, home, L.out)
  const booth = sim.owner(home)
  const color = booth < 0 ? '#8b90a5' : COLORS[booth]
  const now = sim.changed.includes(home)
  const s = L.tall ? 0.8 : 1
  const shop = skin === 'shop'
  return (
    <g transform={`translate(${c.x} ${c.y}) scale(${s})`}>
      {now && <circle r="16.500" fill={YELLOW} stroke={INK} strokeWidth="1.200" />}
      {shop
        ? <path d="M-14-2l14-12 14 12h-3v14h-22v-14z" fill={color} stroke={INK} strokeWidth="1.300" strokeLinejoin="round" />
        : <rect x="-13" y="-10" width="26" height="20" rx="10" fill={color} stroke={INK} strokeWidth="1.300" />}
      <text y={shop ? 8.500 : 5} style={{ fontSize: 13.500, fontWeight: 700, textAnchor: 'middle', fill: '#fff' }}>{home}</text>
      {sim.hot === home && <g><path d="M9-15l2.500 5 5.500.8-4 3.900.9 5.500-4.900-2.600-4.900 2.600.9-5.500-4-3.900 5.500-.8z" fill={YELLOW} stroke={INK} strokeWidth="1.200" /></g>}
    </g>
  )
}

function Board({ b, L, skin }) {
  const c = around(L, b.at, L.out - (L.tall ? 3 : 4))
  const s = L.tall ? 0.74 : 1
  const shop = skin === 'shop'
  return (
    <g transform={`translate(${c.x} ${c.y}) scale(${s})`}>
      {shop && <path d="M0 6v9" stroke={INK} strokeWidth="2.400" />}
      <rect x="-9.500" y="-11" width="19" height="18" rx={shop ? 2.500 : 5} fill={b.up ? '#fff' : '#c9ccd8'} stroke={b.up ? COLORS[b.booth] : '#8b90a5'} strokeWidth="3" />
      {b.up && <text y="3" style={{ fontSize: 14, fontWeight: 700, textAnchor: 'middle', fill: INK }}>{b.booth + 1}</text>}
      {!b.up && <path d="M-5-7l10 10M5-7l-10 10" stroke="#5b6079" strokeWidth="2" />}
    </g>
  )
}

function Person({ p, sim, L, skin, standing }) {
  const { x, y } = whereIs(p, L)
  // Whoever still waits for a free place on the road is inside the home.
  if (p.phase === 'door' && RING.includes(sim.rule) && !p.shut) return null
  const behind = ['turn', 'straight', 'back'].includes(p.phase)
  if (behind && hidden(L, { x, y }, -14)) return null
  // Behind a booth or behind somebody in a line, only a part can be seen. A number would lie on another one there.
  const number = !(behind && (hidden(L, { x, y }, 12) || standing.some((q) => Math.abs(q.x - x) < 26 * L.s && Math.abs(q.y - y) < 20 * L.s)))
  const leaving = p.phase === 'leave'
  const bad = leaving && p.how === 'gaveUp'
  const shop = skin === 'shop'
  const color = bad ? RED : leaving && !shop ? GREEN : COLORS[p.booth >= 0 ? p.booth : p.to?.booth ?? sim.owner(p.home)] ?? '#4d5b7c'
  const checks = p.phase === 'door' && sim.rule === 'score' && p.t > 0.4
  const many = (sim.cfg.each ?? 1) > 1
  // Only the open booths are looked at, one after another.
  const open = sim.running
  const k = open[Math.min(open.length - 1, Math.floor(p.checked / (sim.cfg.each ?? 1)))]?.i ?? 0
  const beside = around(L, p.home + 0.42, 0)
  return (
    <g opacity={leaving ? 1 - Math.max(0, p.t / LEAVE - 0.55) * 2.200 : p.phase === 'door' || p.phase === 'road' ? Math.min(1, p.t * 4) : 1}>
      <g transform={`translate(${x} ${y}) scale(${L.s})`}>
        {shop ? <>
          <path d="M-11 15a11 14 0 0 1 22 0z" fill={color} />
          <circle cy="-6" r="7.500" fill={SKIN} stroke="#fff" strokeWidth="1" />
          <path d={bad ? 'M-3 -2q3-3 6 0' : 'M-3 -4.500q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.500" strokeLinecap="round" />
          {!bad && <g transform="translate(12 5)"><path d="M-3.500-6q3.500-5 7 0" fill="none" stroke={INK} strokeWidth="1.200" /><rect x="-4" y="-6" width="8" height="12" rx="2" fill={leaving ? '#fff' : '#cfd6e8'} stroke={INK} strokeWidth="1.200" /></g>}
        </> : <rect x="-12" y="-9" width="24" height="19" rx="3" fill={color} stroke="#fff" strokeWidth="1.200" />}
        {!leaving && number && <text y={shop ? 13.500 : 5.500} style={{ fontSize: 12, fontWeight: 700, textAnchor: 'middle', fill: '#fff' }}>{p.home}</text>}
        {leaving && (bad ? <path d={shop ? 'M-5 2l10 10M5 2l-10 10' : 'M-5-4.500l10 10M5-4.500l-10 10'} stroke="#fff" strokeWidth="2.600" /> : <path d={shop ? 'M-5 8l4 4 7-7' : 'M-5 1l4 4 7-7'} stroke="#fff" strokeWidth="2.400" fill="none" />)}
      </g>
      {checks && <g transform={`translate(${beside.x} ${beside.y}) scale(${L.tall ? 0.78 : 1})`}>
        <rect x={many ? -16 : -14} y="-10" width={many ? 32 : 28} height="19" rx="5" fill="#fff" stroke={many ? INK : COLORS[k]} strokeWidth="2.400" />
        <Text x={0} y={4.500} size={13} bold>{many ? Math.min(100, Math.floor(p.checked)) : Math.floor(score(p.home, k) / 10)}</Text>
      </g>}
    </g>
  )
}

function Seller({ x, y, s, i }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-12 14a12 13 0 0 1 24 0z" fill={COLORS[i]} /><circle cy="-4" r="8" fill={SKIN} />
      <path d="M-8-4a8 8 0 0 1 16 0q-8-6-16 0" fill={INK} />{i % 2 === 0 && <circle cy="-13" r="4" fill={INK} />}
      <path d="M-3 -1q3 3 6 0" fill="none" stroke="#fff" strokeWidth="1.400" strokeLinecap="round" />
    </g>
  )
}
const Disk = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="1.800" fill="#dbe3ff"><path d="M-12-9v18c0 6 24 6 24 0v-18" /><ellipse cy="-9" rx="12" ry="4.500" /><path d="M-12 0c0 6 24 6 24 0" fill="none" /></g>
)
const Phone = ({ x, y, s, color }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-9-6c0-3 3-5 5-3l2 4-2 3c1 3 3 5 6 6l3-2 4 2c2 2 0 5-3 5C-2 9-9 2-9-6z" fill={color} stroke={INK} strokeWidth="1.200" strokeLinejoin="round" />
)

function Booth({ b, sim, L, skin, onTap }) {
  const W = words[skin]
  const { tall, w, h, cards: C } = L
  const shop = skin === 'shop'
  const used = b.i < sim.cfg.open || sim.trying
  const name = `${W.place} ${b.i + 1}`
  const homes = sim.homesOf(b.i)
  const chip = sim.rule === 'list' ? sim.list.map((x, k) => (x === b.i ? LETTERS[k] : '')).filter(Boolean).join(' ') || 'none' : `${homes.length} ${homes.length === 1 ? W.things.slice(0, -1) : W.things}`
  const calls = b.job?.how === 'call'
  const status = b.job ? [`${W.thing} ${b.job.p.home}`, calls ? (sim.calls[0] === b ? W.call : W.wait) : W.milk, calls ? RED : GREEN] : b.say ? [`${W.thing} ${b.say.home}`, W.here, GREEN] : null
  const tap = onTap && {
    role: 'button', tabIndex: 0, className: 'tap', onClick: () => onTap(b.i), 'aria-pressed': !b.up, 'aria-label': `${name}${b.up ? '' : `, ${W.closed}`}`,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(b.i) } },
  }
  const mid = C.y + (C.h * C.rows) / 2
  const more = b.line.length - L.line.per * L.line.rows
  return (
    <g transform={`translate(${L.xs[b.i] - w / 2} ${L.ys[b.i]})`} {...tap}>
      <rect width={w} height={h} rx="7" fill={b.up ? '#fff' : '#e4e6ef'} stroke={b.up ? INK : used ? RED : '#9aa0b8'} strokeWidth="2.200" strokeDasharray={used || b.up ? undefined : '6 5'} />
      <path d={`M1.100 ${L.head}v-${L.head - 7}q0-6 6-6h${w - 14.200}q6 0 6 6v${L.head - 7}z`} fill={b.up ? COLORS[b.i] : '#8b90a5'} />
      <Text x={tall ? 7 : 11} y={tall ? 14 : 20} size={tall ? 12.500 : 16} start bold fill="#fff">{name}</Text>
      {b.up && <g><rect x={w - (tall ? 62 : 80)} y={tall ? 3 : 4.500} width={tall ? 57 : 73} height={tall ? 13.500 : 19} rx={tall ? 7 : 10} fill="#fff" /><Text x={w - (tall ? 33.500 : 43.500)} y={tall ? 13.500 : 18.500} size={tall ? 10.500 : 13.500} bold>{chip}</Text></g>}
      {b.up ? <g>
        {Array.from({ length: C.rows }, (_, k) => <path key={k} d={`M${C.x - 2} ${C.y + C.h * (k + 1) - 0.500}h${C.w * C.cols + 4}`} stroke={shop ? '#d9bc98' : '#cdd5ea'} strokeWidth="1.500" />)}
        {[...b.cards.keys()].sort((a, c) => a - c).slice(0, C.cols * C.rows).map((home, k) => {
          const mine = homes.includes(home)
          const fresh = sim.time - (b.cards.get(home).fresh ?? -9) < 3
          const cw = C.w - (tall ? 2 : 3)
          const ch = C.h - (tall ? 2.500 : 4.500)
          return (
            <g key={home} transform={`translate(${C.x + C.w * (k % C.cols)} ${C.y + C.h * Math.floor(k / C.cols)})`} opacity={mine || sim.rule === 'limit' ? 1 : 0.450}>
              <rect x="1" y="1" width={cw} height={ch} rx="2" fill={fresh ? YELLOW : shop ? '#fff6dc' : '#dbe3ff'} stroke={INK} strokeWidth="1" />
              <Text x={1 + cw / 2} y={ch / 2 + (tall ? 5 : 6)} size={tall ? 10.500 : 13} bold>{home}</Text>
            </g>
          )
        })}
        <g transform={`translate(0 ${L.desk})`}>
          {shop ? <Seller x={tall ? 14 : 24} y={tall ? 12 : 22} s={tall ? 0.720 : 1.150} i={b.i} /> : <Disk x={tall ? 14 : 24} y={tall ? 13 : 22} s={tall ? 0.620 : 1.050} />}
          {status && <g><Text x={tall ? 27 : 48} y={tall ? 10 : 17} size={tall ? 10.500 : 13.500} start>{status[0]}</Text><Text x={tall ? 27 : 48} y={tall ? 21.500 : 35} size={tall ? 11 : 14.500} start bold fill={status[2]}>{status[1]}</Text></g>}
          {calls && shop && <Phone x={w - (tall ? 13 : 20)} y={tall ? 11 : 20} s={tall ? 0.800 : 1.100} color={sim.calls[0] === b ? YELLOW : '#ff9b93'} />}
        </g>
      </g> : <g>
        <rect x={w / 2 - (tall ? 36 : 52)} y={mid - (tall ? 6 : 6)} width={tall ? 72 : 104} height={tall ? 24 : 34} rx="5" fill="#fff" stroke={used ? RED : '#9aa0b8'} strokeWidth="2" />
        <Text x={w / 2} y={mid + (tall ? 10.500 : 17)} size={tall ? 12.500 : 17} bold fill={used ? RED : '#5b6079'}>{used ? W.closed : W.soon}</Text>
      </g>}
      {more > 0 && <Text x={w + (tall ? 0 : 7)} y={h + L.line.y + L.line.row * L.line.rows - (tall ? 14 : 12)} size={tall ? 12 : 15} end bold fill={RED}>+{more}</Text>}
    </g>
  )
}

// A line from each booth that phones to the office. The yellow one is spoken to, the red ones wait.
function Calls({ sim, L }) {
  const { office: o, tall } = L
  return (
    <g>
      {sim.calls.map((b, i) => {
        const x = L.xs[b.i]
        const top = L.ys[b.i]
        const lane = top - (tall ? 6 : 12)
        const to = tall ? L.mid : Math.max(o.x + 30, Math.min(o.x + o.w - 30, x))
        return <path key={b.i} d={`M${x + (tall ? (x < L.mid ? 30 : x > L.mid ? -30 : 0) : 0)} ${top}V${lane}H${to}V${o.y + o.h}`} fill="none" stroke={i ? RED : YELLOW} strokeWidth={i ? 2.500 : 5} strokeDasharray={i ? '5 4' : undefined} strokeLinejoin="round" />
      })}
    </g>
  )
}

function Office({ sim, L, skin }) {
  const W = words[skin]
  const { office: o, tall } = L
  const [now, ...rest] = sim.calls
  const left = o.x + (tall ? 28 : 46)
  return (
    <g>
      <rect {...{ x: o.x, y: o.y, width: o.w, height: o.h }} rx="7" fill={now ? '#fff6dc' : '#fff'} stroke={INK} strokeWidth="2.200" />
      {skin === 'shop' ? <Phone x={o.x + (tall ? 15 : 25)} y={o.y + o.h / 2} s={tall ? 1 : 1.500} color={now ? YELLOW : '#cfd6e8'} /> : <Disk x={o.x + (tall ? 15 : 25)} y={o.y + o.h / 2} s={tall ? 0.750 : 1.200} />}
      <Text x={left} y={o.y + (tall ? 14 : 21)} size={tall ? 12.500 : 16} start bold>{W.office}</Text>
      <Text x={left} y={o.y + (tall ? 27 : 40)} size={tall ? 11.500 : 14.500} start>{now ? W.talks(now.job.p.home) : W.free}</Text>
      {rest.length > 0 && <Text x={o.x + o.w - (tall ? 8 : 14)} y={o.y + o.h / 2 + 5} size={tall ? 12.500 : 16} end bold fill={RED}>{W.more(rest.length)}</Text>}
    </g>
  )
}

function Sign({ sim, L, skin }) {
  const W = words[skin]
  const { sign, tall } = L
  const mid = sign.x + sign.w / 2
  const n = sim.changed.length
  return (
    <g>
      <rect {...{ x: sign.x, y: sign.y, width: sign.w, height: sign.h }} rx="8" fill={INK} />
      <Text x={mid} y={sign.y + (n ? 20 : sign.h / 2 + 5.500)} size={tall ? 14.500 : 17} bold fill="#fff">{W.rule[sim.rule]}</Text>
      {n > 0 && <Text x={mid} y={sign.y + (tall ? 38 : 41)} size={tall ? 13.500 : 15} bold fill={n > 9 ? '#ffc48a' : '#7fe3c0'}>{W.moves(n)}</Text>}
    </g>
  )
}

export function Stage({ sim, skin, step, tall, change }) {
  const L = layout(tall, sim.booths.length)
  const onTap = change && ((i) => change((s) => s.toggle(i)))
  const under = (p) => ['turn', 'straight', 'back'].includes(p.phase)
  const standing = sim.people.filter((p) => p.phase === 'line' || p.phase === 'leave').map((p) => whereIs(p, L))
  const draw = (list) => list.map((p) => <Person key={p.id} {...{ p, sim, L, skin, standing }} />)
  // Whoever does not fit into the drawn rows is told as a number beside the line.
  const fits = (p) => p.phase !== 'line' || p.spot < L.line.per * L.line.rows
  return (
    <svg viewBox={`0 0 ${L.box.join(' ')}`} role={onTap ? 'group' : 'img'} aria-label={step.title}>
      <Road {...{ sim, L, skin }} />
      <Calls {...{ sim, L }} />
      {Array.from({ length: HOMES }, (_, k) => <Home key={k} home={k + 1} {...{ sim, L, skin }} />)}
      {sim.boards.map((b) => <Board key={b.at} {...{ b, L, skin }} />)}
      <g pointerEvents="none">{draw(sim.people.filter(under))}</g>
      <Sign {...{ sim, L, skin }} />
      <Office {...{ sim, L, skin }} />
      {sim.booths.map((b) => <Booth key={b.i} {...{ b, sim, L, skin, onTap }} />)}
      <g pointerEvents="none">
        {draw(sim.people.filter((p) => p.phase === 'leave'))}
        {draw(sim.people.filter((p) => !under(p) && p.phase !== 'leave' && fits(p)))}
      </g>
    </svg>
  )
}
