import { layout, rideAt, whereIs } from './walk.js'
import { HOUSES, LEAVE } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const PURPLE = '#7a3fc4'
const PAPER = '#fff6dc'
const SKIN = '#8d5a34'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']

const words = {
  shop: {
    place: 'Shop', main: 'Main shop', copy: 'Copy', any: 'May write', closed: 'Closed', ruined: 'The book is ruined', copying: 'Waits for a copy',
    same: () => 'All books are the same', both: () => 'Both open books are the same', only: () => 'The only book', noBook: () => 'No book is left', waits: () => 'Waiting for a yes',
    differ: () => 'The books are different', empty: (n) => `Shop ${n} waits for a copy`, alone: (n) => `Only Shop ${n} is open`, free: 'Free',
    late: (n, k) => `Shop ${n}: ${k} old line${k > 1 ? 's' : ''}`, lates: (n) => (n > 2 ? 'All three books have old lines' : 'Two books have old lines'), wiped: (_, k) => (k > 1 ? `${k} books are crossed out` : '1 book is crossed out'),
    noRoad: 'Road closed', noMain: () => 'No main shop now', photo: 'Photo of last night’s book', taken: 'Somebody lives there',
    news: { main: (x) => `Shop ${x.shop + 1} is the main shop now`, wiped: () => 'A mistake: all is crossed out', restored: () => 'Written again from the photo' },
    nothing: ['Which house?', 'Nobody knows'], wants: 'wants', one: ['Only one shop', 'It needs two'], more: 'Asks one more',
  },
  computer: {
    place: 'Database', main: 'Primary', copy: 'Replica', any: 'Primary', closed: 'Stopped', ruined: 'The data is gone', copying: 'Waits for a copy',
    same: () => 'All have the same data', both: () => 'Both have the same data', only: () => 'The only database', noBook: () => 'No data is left', waits: () => 'Waiting for a yes',
    differ: () => 'The data is different', empty: (n) => `Database ${n} waits for a copy`, alone: (n) => `Only Database ${n} runs`, free: 'Free',
    late: (n, k) => `Database ${n}: ${k} old row${k > 1 ? 's' : ''}`, lates: (n) => (n > 2 ? 'All three have old rows' : 'Two databases have old rows'), wiped: (_, k) => (k > 1 ? `Deleted in ${k} databases` : 'Deleted in 1 database'),
    noRoad: 'No network', noMain: () => 'No primary now', photo: 'Backup from last night', taken: 'Not free',
    news: { main: (x) => `Database ${x.shop + 1} is the primary now`, wiped: () => 'A mistake: all rows deleted', restored: () => 'The backup is back' },
    nothing: ['Which house?', 'No data'], wants: 'wants', one: ['Only one runs', 'It needs two'], more: 'Asks one more',
  },
}
const news = {
  gone: (x) => (x.who ? `Lost: ${x.who} in House ${x.h + 1}` : `Lost: House ${x.h + 1} was free`),
  clash: (x) => `${x.who} and ${x.by} both got House ${x.h + 1}`,
  old: (x) => `Old answer about House ${x.h + 1}`,
}

const Text = ({ x, y, size, start, end, fill, bold, line, children }) => (
  <text x={x} y={y} className={`s-small ${line ? 's-line' : ''}`} style={{ fontSize: size, textAnchor: start ? 'start' : end ? 'end' : 'middle', fill, fontWeight: bold ? 700 : undefined }}>{children}</text>
)

// A little house with its number. Green is free, purple means that somebody lives there.
const House = ({ x, y, s, n, who, gray }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 9v-10l10-8 10 8v10z" fill={gray ? '#a9aec4' : who ? PURPLE : GREEN} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    <text y="6.5" style={{ fontSize: 12, fontWeight: 700, textAnchor: 'middle', fill: '#fff' }}>{n}</text>
  </g>
)

function Person({ p, x, y, L, skin }) {
  const leaving = p.phase === 'leave'
  const bad = leaving && ['old', 'nothing', 'gone'].includes(p.how)
  const color = bad ? RED : CLOTHES[p.look % 5]
  return (
    <g transform={`translate(${x} ${y}) scale(${L.s})`} opacity={leaving ? 1 - Math.max(0, p.t / LEAVE - 0.6) * 2.4 : 1}>
      {skin === 'shop' ? <>
        <path d="M-10 13a10 12 0 0 1 20 0z" fill={color} />
        <circle cy="-5" r="7.5" fill={SKIN} stroke="#fff" strokeWidth="1" />
        <path d={bad ? 'M-3 -1q3-3 6 0' : 'M-3 -3.5q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </> : <>
        <rect x="-11" y="-9" width="22" height="17" rx="3" fill={bad ? RED : leaving ? GREEN : color} stroke="#fff" strokeWidth="1.2" />
        {!leaving && <path d="M-10-8l10 9 10-9" stroke="#fff" strokeWidth="1.6" fill="none" />}
      </>}
      {/* Who wants to change something carries a pencil. */}
      {p.kind === 'write' && !leaving && <path d="M6 9l9-13 4 3-9 13-5 2z" fill={YELLOW} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />}
      {leaving && (bad ? <path d="M-5 1l10 10M5 1l-10 10" stroke="#fff" strokeWidth="2.6" /> : <path d={skin === 'shop' ? 'M-5 6l4 4 7-7' : 'M-5-1l4 4 7-7'} stroke="#fff" strokeWidth="2.4" fill="none" />)}
    </g>
  )
}

// What a helper brings: a changed line, the whole book, a yes, a question or an answer.
function Load({ r }) {
  if (r.more?.length) return <g><rect x="-6" y="-13" width="20" height="18" rx="3" fill="#fff" stroke={INK} strokeWidth="1.5" /><Load r={{ ...r, more: [] }} /></g>
  if (r.kind === 'full' || r.kind === 'photo' || r.change?.wipe) {
    return <g><rect x="-9" y="-11" width="18" height="21" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />{r.change?.wipe ? <path d="M-6-7l12 13M6-7l-12 13" stroke={RED} strokeWidth="2.4" /> : <path d="M-5-6h10M-5-1h10M-5 4h10" stroke={INK} strokeWidth="1.5" />}</g>
  }
  const c = r.change
  const sign = r.kind === 'yes' ? <path d="M-5 0l4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" />
    : <text y="4.5" style={{ fontSize: 13, fontWeight: 700, textAnchor: 'middle', fill: '#fff' }}>{r.kind === 'ask' ? '?' : c.h + 1}</text>
  return <g><rect x="-10" y="-9" width="20" height="18" rx="3" fill={r.kind === 'yes' ? GREEN : r.kind === 'ask' ? '#2340c7' : c.who ? PURPLE : GREEN} stroke={INK} strokeWidth="1.5" />{sign}</g>
}
function Rider({ r, L, skin }) {
  const { x, y, dir } = rideAt(r, L)
  const s = L.tall ? 0.72 : 0.95
  if (skin === 'computer' || r.from === 'photo') return <g transform={`translate(${x} ${y}) scale(${s * 1.05})`}><Load r={r} /></g>
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(${dir} 1)`}>
        <g fill="none" stroke={INK} strokeWidth="2"><circle cx="-9" cy="7" r="5" /><circle cx="9" cy="7" r="5" /><path d="M-9 7l5-7h9l4 7M5 0l1-5" /></g>
        <path d="M-6 1q0-10 5-10t5 6l-3 4z" fill="#2340c7" /><circle cx="0" cy="-13" r="4.5" fill={SKIN} /><path d="M-4.5-14a4.5 4 0 0 1 9 0h3v1.5h-12z" fill={INK} />
      </g>
      <g transform={`translate(${dir * -17} -6) scale(.82)`}><Load r={r} /></g>
    </g>
  )
}

// The two lines on the desk: what is asked, and what the answer is.
function talk(s, sim, W) {
  const p = s.line[0]
  const now = p && p.at > 0 && p.h !== undefined
  if (now && !(s.say && sim.time < s.say.until - 1)) {
    const house = `House ${p.h + 1}`
    if (p.again) return [`${p.again} in`, `${house}?`]
    if (p.kind === 'read') return [`${house}?`, '']
    return p.who ? [`${p.who} ${W.wants}`, house] : [house, 'will be free']
  }
  const a = s.say
  if (!a) return null
  const house = `House ${a.h + 1}`
  const state = a.who ? 'Taken' : W.free
  switch (a.how) {
    case 'nothing': return [W.nothing[0], W.nothing[1], RED]
    case 'old': return [house, `${state}: old!`, RED]
    case 'own': return [house, a.who ?? W.free, GREEN]
    case 'done': return [house, '“Done”', GREEN]
    case 'wait': return [house, 'Wait for a yes', '#8a5a00']
    case 'no': return [house, 'Taken', RED]
    case 'gone': return [`${a.who}?`, 'Not in here', RED]
    case 'both': return [`${house}?`, W.more, '#8a5a00']
    case 'alone': return [W.one[0], W.one[1], RED]
    default: return [a.two && a.two[0] !== a.two[1] ? `No. ${Math.max(...a.two)} is newer` : house, state, GREEN]
  }
}

function Shop({ s, sim, L, skin, onTap }) {
  const W = words[skin]
  const { tall, w, h } = L
  const shop = skin === 'shop'
  const name = `${W.place} ${s.i + 1}`
  const top = tall ? 12 : 22
  const boss = sim.single && sim.main === s.i && s.up
  const role = !sim.cfg.badge || !s.up ? '' : !sim.single ? W.any : boss ? W.main : W.copy
  const f = tall ? 12 : 15
  const lines = s.up && talk(s, sim, W)
  const tap = onTap && {
    role: 'button', tabIndex: 0, className: 'tap', onClick: () => onTap(s.i), 'aria-pressed': !s.up, 'aria-label': `${name}${s.up ? '' : `, ${W.closed}`}`,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(s.i) } },
  }
  const wide = L.one ? 14 : tall ? 6 : 10
  const wet = s.ruined && sim.time - s.ruinedAt < 3.500
  const pillW = tall ? (shop ? 64 : 49) : 96
  return (
    <g transform={`translate(${L.x[s.i] - w / 2} ${L.top})`} {...tap}>
      <rect width={w} height={h} rx="7" fill={s.up ? '#fff' : '#e4e6ef'} stroke={s.up ? INK : RED} strokeWidth="2.4" />
      {shop ? Array.from({ length: wide }, (_, k) => (
        <path key={k} transform={`translate(${(k * w) / wide} 0)`} d={`M0 0h${w / wide}v${top - 5}a${w / wide / 2} 5 0 0 1-${w / wide} 0z`} fill={!s.up ? '#b9bccb' : k % 2 ? '#fff' : '#e2711d'} stroke={INK} strokeWidth="1.1" />
      )) : <g><rect width={w} height={top - 1} rx="6" fill={s.up ? INK : '#8d91a8'} /><circle cx={tall ? 9 : 14} cy={top / 2 - 0.5} r={tall ? 3 : 4.5} fill={!s.up || s.ruined ? '#ff8d85' : '#55e0b0'} /></g>}
      <Text x={role ? (tall ? 5 : 12) : w / 2} y={tall ? 26 : 44} size={tall ? (shop || !role ? 12.5 : 10.5) : 16} start={Boolean(role)} bold>{name}</Text>
      {role && <g><rect x={w - pillW - (tall ? 3 : 8)} y={tall ? 14 : 27} width={pillW} height={tall ? 16 : 23} rx={tall ? 8 : 11} fill={role === W.main || role === W.any ? YELLOW : '#e6eaf8'} stroke={INK} strokeWidth="1.2" />
        <Text x={w - pillW / 2 - (tall ? 3 : 8)} y={tall ? 26 : 43} size={tall ? (shop ? 11 : 10) : 14} bold>{role}</Text></g>}

      {s.up && <g transform={`translate(${tall ? 4 : 10} ${L.book})`}>
        <rect width={w - (tall ? 8 : 20)} height={L.row * HOUSES} fill={s.ruined ? '#c9d8ee' : shop ? PAPER : '#f4f6ff'} stroke={INK} strokeWidth="1.4" />
        {s.book.map((row, i) => {
          const old = sim.oldRow(s, i)
          const y = i * L.row
          const text = L.row / 2 + f * 0.350
          const shown = row.next ?? row
          const known = s.has && !s.wiped
          return (
            <g key={i} transform={`translate(0 ${y})`}>
              {old && known && <rect x="1" y="1" width={w - (tall ? 10 : 22)} height={L.row - 2} fill="#ffd9a8" stroke="#c96a00" strokeWidth="1.6" strokeDasharray="4 3" />}
              {i > 0 && <path d={`M0 0h${w - (tall ? 8 : 20)}`} stroke="#b9a77a" strokeWidth="1" />}
              <House x={tall ? 13 : 20} y={L.row / 2} s={tall ? 0.75 : 1.1} n={s.has ? i + 1 : ''} who={known ? row.who : null} gray={!known} />
              {known ? <Text x={tall ? 26 : 40} y={text} size={f} start bold fill={row.next ? '#7c8099' : row.who ? PURPLE : GREEN}>{shown.who ?? W.free}{row.next ? ' …' : ''}</Text> : null}
              {s.wiped && <path d={`M${tall ? 26 : 40} ${L.row / 2}h${w - (tall ? 44 : 74)}`} stroke={RED} strokeWidth="2.4" />}
              {known && sim.cfg.numbers && <Text x={w - (tall ? 11 : 28)} y={text} size={tall ? 10.5 : 13} end fill={INK}>No. {row.v}</Text>}
              {known && old && !sim.cfg.numbers && <Text x={w - (tall ? 12 : 28)} y={text} size={tall ? 11 : 13} end bold fill="#9a4a00">old</Text>}
            </g>
          )
        })}
      </g>}
      {wet && shop && <g stroke="#3f7fd6" strokeWidth="2.4" strokeLinecap="round">{Array.from({ length: L.one ? 14 : 8 }, (_, k) => { const y = ((sim.time * 90 + k * 37) % (L.row * 4)); return <path key={k} d={`M${((k + 0.5) * w) / (L.one ? 14 : 8)} ${L.book + y}l-3 9`} /> })}</g>}
      {s.up && (!s.has) && <g><rect x={w / 2 - (tall ? 56 : 84)} y={L.book + L.row * 2 - (tall ? 10 : 15)} width={tall ? 112 : 168} height={tall ? 20 : 30} rx="5" fill="#fff" stroke={s.ruined ? RED : INK} strokeWidth="1.5" />
        <Text x={w / 2} y={L.book + L.row * 2 + (tall ? 4 : 5)} size={tall ? 11 : 15} bold fill={s.ruined ? RED : INK}>{s.ruined ? W.ruined : W.copying}</Text></g>}

      {s.up ? <g transform={`translate(0 ${L.counter})`}>
        <path d={`M${tall ? 4 : 10} 0h${w - (tall ? 8 : 20)}`} stroke="none" />
        {shop ? <g transform={`translate(${tall ? 17 : 30} ${tall ? 17 : 24}) scale(${tall ? 0.9 : 1.35})`}>
          <path d="M-12 14a12 13 0 0 1 24 0z" fill={['#0f8a67', '#c2410c', '#2340c7'][s.i]} /><circle cy="-4" r="8" fill={SKIN} />
          <path d="M-8-4a8 8 0 0 1 16 0q-8-6-16 0" fill={INK} />{s.i === 0 && <circle cy="-13" r="4" fill={INK} />}
          <path d="M-3 -1q3 3 6 0" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
        </g> : <g transform={`translate(${tall ? 17 : 30} ${tall ? 17 : 24}) scale(${tall ? 0.8 : 1.2})`} stroke={INK} strokeWidth="1.8" fill="#dbe3ff">
          <path d="M-12-9v18c0 6 24 6 24 0v-18" /><ellipse cy="-9" rx="12" ry="4.5" /><path d="M-12 0c0 6 24 6 24 0" fill="none" />
        </g>}
        {lines && <g><Text x={tall ? 33 : 62} y={tall ? 13 : 20} size={tall ? 11.5 : 15} start>{lines[0]}</Text>
          <Text x={tall ? 33 : 62} y={tall ? 28 : 40} size={tall ? 12 : 16} start bold fill={lines[2] ?? INK}>{lines[1]}</Text></g>}
      </g> : <g>
        <path d={Array.from({ length: tall ? 9 : 12 }, (_, k) => `M4 ${L.book + 4 + k * (tall ? 12 : 14)}h${w - 8}`).join('')} stroke="#c3c7d8" strokeWidth="2" />
        <rect x={w / 2 - (tall ? 38 : 56)} y={h / 2 - (tall ? 6 : 8)} width={tall ? 76 : 112} height={tall ? 24 : 36} rx="5" fill="#fff" stroke={RED} strokeWidth="2" />
        <Text x={w / 2} y={h / 2 + (tall ? 11 : 16)} size={tall ? 13 : 18} bold fill={RED}>{W.closed}</Text>
      </g>}
    </g>
  )
}

function Sign({ sim, L, skin }) {
  const W = words[skin]
  const { sign, tall } = L
  const [what, ...rest] = sim.sign
  const n = sim.news
  const first = [W[what](...rest), ['same', 'both', 'only'].includes(what)]
  const calm = ['same', 'both'].includes(what) && n?.kind === 'old' // the book is right again
  const second = n && !calm ? (W.news[n.kind] ?? news[n.kind])?.(n) : !sim.road ? W.noRoad : ''
  const good = n && ['main', 'restored'].includes(n.kind)
  const mid = sign.x + sign.w / 2
  return (
    <g>
      <rect {...{ x: sign.x, y: sign.y, width: sign.w, height: sign.h }} rx="8" fill={INK} />
      <Text x={mid} y={sign.y + (second ? (tall ? 21 : 19) : sign.h / 2 + 5)} size={tall ? 15 : 16} bold fill={first[1] ? '#7fe3c0' : '#ffc48a'}>{first[0]}</Text>
      {second && <Text x={mid} y={sign.y + (tall ? 42 : 38)} size={tall ? 13.5 : 14.5} fill={good ? '#7fe3c0' : '#ffb1a9'}>{second}</Text>}
    </g>
  )
}

// What the colours mean, or in step 8 the photo of the book.
function Card({ sim, L, skin }) {
  const W = words[skin]
  const { x, y, w, h } = L.card
  if (sim.cfg.photo) {
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx="8" fill="#fff" stroke={INK} strokeWidth="1.6" />
        <rect x={x + 10} y={y + 8} width="28" height={h - 16} rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        <path d={`M${x + 15} ${y + h / 2 - 5}h18M${x + 15} ${y + h / 2}h18M${x + 15} ${y + h / 2 + 5}h18`} stroke={INK} strokeWidth="1.5" />
        <Text x={x + 47} y={y + h / 2 + 5} size={13} start>{W.photo}</Text>
      </g>
    )
  }
  return (
    <g>
      <House x={x + 14} y={y + h / 2} s={0.95} n="" who={null} /><Text x={x + 29} y={y + h / 2 + 5} size={13} start>{W.free}</Text>
      <House x={x + 78} y={y + h / 2} s={0.95} n="" who="x" /><Text x={x + 93} y={y + h / 2 + 5} size={13} start>{W.taken}</Text>
    </g>
  )
}

export function Stage({ sim, skin, step, tall, change }) {
  const L = layout(tall, sim.shops.length)
  const onTap = change && ((i) => change((s) => s.toggle(i)))
  const [a, b] = L.lanes
  const W = words[skin]
  const xs = [...L.x].sort((p, q) => p - q)
  return (
    <svg viewBox={`0 0 ${L.box.join(' ')}`} role={onTap ? 'group' : 'img'} aria-label={step.title}>
      {!L.one && <g fill="none">
        <path d={`M${xs[0]} ${L.top}V${(a + b) / 2 + 4}H${xs[2]}V${L.top}M${xs[1]} ${(a + b) / 2}V${L.top}`} stroke={skin === 'shop' ? '#dcdfe9' : '#eef0f8'} strokeWidth={tall ? 30 : 34} strokeLinejoin="round" />
        {skin === 'computer' && <path d={`M${xs[0]} ${L.top}V${(a + b) / 2 + 4}H${xs[2]}V${L.top}M${xs[1]} ${(a + b) / 2}V${L.top}`} stroke="#b4bdd9" strokeWidth="2.4" strokeDasharray={sim.road ? undefined : '3 8'} />}
      </g>}
      {[1, 2].map((i) => !L.one && sim.secs(0, i) > 3 && <Text key={i} x={L.x[i] + (i === 1 ? -1 : 1) * (tall ? 18 : 24)} y={(a + b) / 2 + 9} size={tall ? 10.5 : 15} end={i === 1} start={i === 2} bold fill="#5b6079">far away</Text>)}
      <Sign {...{ sim, L, skin }} />
      <Card {...{ sim, L, skin }} />
      {!sim.road && [0, 1].map((k) => {
        const x = (xs[k] + xs[k + 1]) / 2
        const y = tall ? 127 : (a + b) / 2 - 2
        return <g key={k}><rect x={x - (tall ? 28 : 34)} y={y - 9} width={tall ? 56 : 68} height="18" rx="3" fill="#fff" stroke={RED} strokeWidth="2.4" />{[0, 1, 2].map((j) => <path key={j} d={`M${x - 20 + j * 17} ${y + 8}l7-16`} stroke={RED} strokeWidth="6" />)}</g>
      })}
      {sim.rides.filter((r) => !(r.wait > 0 && r.spot > 1.01)).map((r) => <Rider key={r.id} {...{ r, L, skin }} />)}
      {sim.shops.map((s) => <Shop key={s.i} {...{ s, sim, L, skin, onTap }} />)}
      <g pointerEvents="none">
        {sim.people.filter((p) => p.phase !== 'leave').map((p) => <Person key={p.id} p={p} {...whereIs(p, L)} L={L} skin={skin} />)}
        {sim.people.filter((p) => p.phase === 'leave').map((p) => <Person key={p.id} p={p} {...whereIs(p, L)} L={L} skin={skin} />)}
      </g>
    </svg>
  )
}
