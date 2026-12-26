import { cellAt, layout, moverAt, whereIs } from './walk.js'
import { LEAVE, WALK } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const SKIN = '#8d5a34'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const BAGS = ['#2f6fdb', '#0f8a67', '#8a4bd0', '#c2570c', '#4d5b7c'] // red is only for the bag with the star
const BANDS = ['#0f8a67', '#c2570c', '#2340c7', '#8a4bd0']

const words = {
  shop: {
    place: 'Counter', closed: 'Closed', soon: 'Not open', list: 'The list', thing: 'Bag', key: 'Token',
    rule: { one: 'One counter for all bags', any: 'No rule: any counter takes it', range: 'Each counter has its numbers', hash: 'The numbers take turns', list: 'The list knows the counter', gate: 'Each gate has its counter', kind: 'Each kind has its counter' },
    from: 'Tokens from a box', next: 'Next token', gate: 'Gate', kinds: ['Bags', 'Helmets', 'Umbrellas'], things: ['Bag', 'Helmet', 'Umbrella'], full: 'The shelf is full', fullOne: (n) => `The shelf of Counter ${n} is full`,
    lost: 'Lost token: red bag, star', moves: (p) => `${p.move} of ${p.of} bags must move`, line: (n, k) => `Counter ${n}: ${k} in the line`,
    say: { kept: 'Kept', got: 'Here it is', none: 'Not here', full: 'No place', found: 'Found it', star: 'Red bag?', many: (n) => `${n} bags` },
  },
  computer: {
    place: 'Database', closed: 'Stopped', soon: 'Not in use', list: 'Lookup', thing: 'Order', key: 'Order',
    rule: { one: 'One database for all orders', any: 'No rule: any database saves it', range: 'Each database has its numbers', hash: 'The numbers take turns', list: 'The lookup table knows', gate: 'Each region has its database', kind: 'Each kind has its database' },
    from: 'Numbers by chance', next: 'Next order', gate: 'Region', kinds: ['Users', 'Orders', 'Photos'], things: ['User', 'Order', 'Photo'], full: 'The disk is full', fullOne: (n) => `The disk of Database ${n} is full`,
    lost: 'No number, only a name', moves: (p) => `${p.move} of ${p.of} orders must move`, line: (n, k) => `Database ${n}: ${k} are waiting`,
    say: { kept: 'Saved', got: 'Here it is', none: 'Not here', full: 'No space', found: 'Found it', star: 'Meena’s?', many: (n) => `${n} orders` },
  },
}

const Text = ({ x, y, size, start, end, fill, bold, children }) => (
  <text x={x} y={y} className="s-small" style={{ fontSize: size, textAnchor: start ? 'start' : end ? 'end' : 'middle', fill, fontWeight: bold ? 700 : undefined }}>{children}</text>
)
const plate = (sim, i, W, short) => {
  if (sim.rule === 'gate') return `${W.gate} ${i + 1}`
  if (sim.rule === 'kind') return W.kinds[i]
  const p = sim.plate(i)
  if (!p) return ''
  if (p.every) return `${p.every.join(', ')} …`
  return p.to ? `${p.from} to ${p.to}` : `${short ? '' : 'from '}${p.from}${short ? ' and up' : ''}`
}

// One thing on a shelf, with its number.
function Thing({ item, skin, s = 1, bare }) {
  const color = item.star ? RED : BAGS[item.id % 5]
  const star = <path d="M0-7l2 5h5l-4 3.500 1.600 5-4.600-3-4.600 3 1.600-5-4-3.500h5z" fill="#fff" />
  const tag = bare ? item.star && <g transform="translate(0 2) scale(1.1)">{star}</g> : (
    <g>{item.star && <g transform="translate(10 -9) scale(.8)"><circle r="9.500" fill={RED} stroke="#fff" strokeWidth="1.500" />{star}</g>}<rect x="-11" y="-4.500" width="22" height="13" rx="2.500" fill="#fff" /><text y="6" style={{ fontSize: item.n > 99 ? 10.5 : 12, fontWeight: 700, textAnchor: 'middle', fill: INK }}>{item.n}</text></g>
  )
  return (
    <g transform={`scale(${s})`}>
      {skin === 'computer' ? <g>
        <path d="M-14-13h22l6 6v20h-28z" fill={color} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        {(item.kind === 1 || item.kind === null) && !item.star && <path d="M-9-9h12" stroke="#fff" strokeWidth="2" />}
        {item.kind === 2 && <path d="M-10-6l5-5 4 4 2-2 3 3z" fill="#fff" />}
        {item.kind === 0 && !item.star && <circle cy="-8.500" r="2.600" fill="#fff" />}
      </g> : item.kind === 1 ? <path d="M-14 11q-2-25 14-25t14 18v7h-9q-1-6-6-6h-6v6z" fill={color} stroke={INK} strokeWidth="1.300" strokeLinejoin="round" />
        : item.kind === 2 ? <g stroke={INK} strokeWidth="1.300"><path d="M0-14v26q0 3 4 2" fill="none" strokeWidth="2.400" /><path d="M-15 1q2-15 15-15t15 15q-4-4-7.500 0-3.500-4-7.500 0-4-4-7.500 0-3.500-4-7.500 0z" fill={color} /></g>
          : <g><path d="M-6-8q0-7 6-7t6 7" fill="none" stroke={INK} strokeWidth="2" /><rect x="-14" y="-9" width="28" height="22" rx="4" fill={color} stroke={INK} strokeWidth="1.300" /></g>}
      {tag}
    </g>
  )
}

function Person({ p, x, y, L, skin }) {
  const leaving = p.phase === 'leave'
  const bad = leaving && ['gaveUp', 'closed', 'full'].includes(p.how)
  const color = bad ? RED : p.runner ? '#2340c7' : CLOTHES[p.look % 5]
  const shop = skin === 'shop'
  const inLine = p.phase === 'line' && p.t >= WALK && !p.runner
  const number = inLine && !p.guide && p.items[0].n
  // Before: a bag to give. After: the bag is back.
  const holds = p.phase === 'line' ? p.act === 'put' : p.how === 'got' || p.how === 'gaveUp' || p.how === 'full'
  // A guide has the bags of four friends. Each counter takes or gives its part of them.
  const bags = p.runner ? (p.has ? p.runner.items : []) : p.guide && p.phase === 'line' ? (p.act === 'put' ? p.left : p.items.filter((x) => !p.left.includes(x))) : holds ? p.items : []
  return (
    <g transform={`translate(${x} ${y}) scale(${L.s})`} opacity={leaving ? 1 - Math.max(0, p.t / LEAVE - 0.6) * 2.4 : L.gate && !p.from ? Math.min(1, p.t * 5) : 1}>
      {bags.map((bag, k) => <g key={bag.id} transform={shop ? `translate(${14 + (k % 2) * 13} ${6 - Math.floor(k / 2) * 12})` : `translate(${13 + (k % 2) * 12} ${-7 + Math.floor(k / 2) * 11})`}><Thing item={bag} skin={skin} s={0.46} bare /></g>)}
      {shop ? <>
        <path d="M-11 15a11 14 0 0 1 22 0z" fill={color} />
        <circle cy="-6" r="7.500" fill={SKIN} stroke="#fff" strokeWidth="1" />
        <path d={bad ? 'M-3 -2q3-3 6 0' : 'M-3 -4.500q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.500" strokeLinecap="round" />
        {p.phase === 'line' && !number && !p.guide && !p.runner && p.items[0].n && <circle cy="8" r="4" fill={YELLOW} stroke={INK} strokeWidth="1" />}
        {p.runner && <path d="M-7.500-7a7.500 7 0 0 1 15 0h4v2h-19z" fill={INK} />}
      </> : <>
        <rect x="-12" y="-9" width="24" height="19" rx="3" fill={bad ? RED : leaving ? GREEN : color} stroke="#fff" strokeWidth="1.200" />
        {!leaving && !number && !p.guide && <path d="M-11-8l11 10 11-10" stroke="#fff" strokeWidth="1.600" fill="none" />}
      </>}
      {p.guide && <g><path d="M-13 8v-25" stroke={INK} strokeWidth="2" /><path d="M-13-17l-7 4 7 4z" fill={YELLOW} stroke={INK} strokeWidth="1" /></g>}
      {number && <text y={shop ? 13.5 : 5} style={{ fontSize: p.items[0].n > 99 ? 10 : 12, fontWeight: 700, textAnchor: 'middle', fill: '#fff' }}>{p.items[0].n}</text>}
      {(p.phase === 'help' && !p.runner) && <g transform="translate(-17 -14)"><circle r="9" fill={YELLOW} stroke={INK} strokeWidth="1.300" /><path d="M-3-2.500q0-3.500 3-3.500t3 3q0 2-3 3v1.500M0 4v1.500" fill="none" stroke={INK} strokeWidth="2" /></g>}
      {leaving && (bad ? <path d={shop ? 'M-5 2l10 10M5 2l-10 10' : 'M-5-4.500l10 10M5-4.500l-10 10'} stroke="#fff" strokeWidth="2.600" /> : <path d={shop ? 'M-5 8l4 4 7-7' : 'M-5 1l4 4 7-7'} stroke="#fff" strokeWidth="2.400" fill="none" />)}
    </g>
  )
}

// The two lines on the desk: which number, and what the answer is.
function talk(s, sim, W) {
  const p = s.line[0]
  const thing = sim.rule === 'kind' ? W.things[s.i] : W.thing
  const key = sim.rule === 'kind' && W.key === 'Order' ? thing : W.key
  if (p && p.at > 0 && !(s.say && sim.time < s.say.until - 0.7)) {
    const mine = p.runner ? [] : sim.here(s, p)
    return [p.runner ? W.say.star : mine.length > 1 ? W.say.many(mine.length) : `${p.act === 'put' ? thing : key} ${(mine[0] ?? p.items[0]).n ?? ''}`, p.act === 'put' ? '' : '…', INK]
  }
  const a = s.say
  if (!a) return null
  return [a.star ? W.say.star : a.many > 1 ? W.say.many(a.many) : `${a.how === 'kept' || a.how === 'full' ? thing : key} ${a.n ?? ''}`, W.say[a.how], a.how === 'none' ? '#8a5a00' : a.how === 'full' ? RED : GREEN]
}

const Helper = ({ x, y, s, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-12 14a12 13 0 0 1 24 0z" fill={BANDS[i] ?? '#4d5b7c'} /><circle cy="-4" r="8" fill={SKIN} />
    <path d="M-8-4a8 8 0 0 1 16 0q-8-6-16 0" fill={INK} />{i % 2 === 0 && <circle cy="-13" r="4" fill={INK} />}
    <path d="M-3 -1q3 3 6 0" fill="none" stroke="#fff" strokeWidth="1.400" strokeLinecap="round" />
  </g>
)
const Disk = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="1.800" fill="#dbe3ff"><path d="M-12-9v18c0 6 24 6 24 0v-18" /><ellipse cy="-9" rx="12" ry="4.500" /><path d="M-12 0c0 6 24 6 24 0" fill="none" /></g>
)

function Counter({ s, sim, L, skin, onTap }) {
  const W = words[skin]
  const { tall, w, h } = L
  const shop = skin === 'shop'
  const isList = s.i === 'list'
  const used = isList || s.i < sim.count || s.up
  const name = isList ? W.list : `${W.place} ${s.i + 1}`
  const lines = s.up && talk(s, sim, W)
  const sign = isList ? '' : plate(sim, s.i, W, tall)
  const top = tall ? 11 : 20
  const tap = onTap && s.i < sim.count && {
    role: 'button', tabIndex: 0, className: 'tap', onClick: () => onTap(s.i), 'aria-pressed': !s.up, 'aria-label': `${name}${s.up ? '' : `, ${W.closed}`}`,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(s.i) } },
  }
  const f = tall ? (L.m === 4 ? 10.5 : 11.5) : 15
  const looking = s.line[0]?.runner && s.line[0].at > 0 ? s.line[0].at / sim.cfg.look : -1
  const mid = L.shelf + (L.ch * L.rows) / 2
  return (
    <g transform={`translate(${L.x(s.i) - w / 2} ${L.top})`} {...tap}>
      <rect width={w} height={h} rx="7" fill={s.up ? '#fff' : '#e4e6ef'} stroke={s.up ? INK : used ? RED : '#9aa0b8'} strokeWidth="2.400" strokeDasharray={used ? undefined : '6 5'} />
      <path d={`M1.200 ${top}v-${top - 7}q0-6 6-6h${w - 14.4}q6 0 6 6v${top - 7}z`} fill={!s.up ? '#b9bccb' : isList ? INK : shop ? BANDS[s.i] : INK} />
      {!shop && <circle cx={tall ? 9 : 14} cy={top / 2 + 0.500} r={tall ? 3 : 4.500} fill={s.up ? '#55e0b0' : '#ff8d85'} />}
      <Text x={!tall && sign ? 11 : w / 2} y={tall ? 26 : 43} size={tall ? (L.m === 4 ? 12 : 13) : 16} start={!tall && Boolean(sign)} bold>{name}</Text>
      {sign && used && (tall
        ? <g><rect x="5" y="31" width={w - 10} height="16" rx="8" fill={YELLOW} stroke={INK} strokeWidth="1.100" /><Text x={w / 2} y="43" size={L.m === 4 ? 10.5 : 11.5} bold>{sign}</Text></g>
        : <g><rect x={w - 106} y="26" width="98" height="24" rx="12" fill={YELLOW} stroke={INK} strokeWidth="1.200" /><Text x={w - 57} y="43" size={14} bold>{sign}</Text></g>)}

      {isList ? <g>
        <rect x={tall ? 6 : 12} y={L.shelf} width={w - (tall ? 12 : 24)} height={L.ch * L.rows} fill="#fff6dc" stroke={INK} strokeWidth="1.300" />
        {[...sim.items].sort((a, b) => b.id - a.id).slice(0, 5).map((x, k) => <Text key={x.id} x={w / 2} y={L.shelf + (tall ? 14 : 20) + k * (tall ? 16 : 25)} size={tall ? 11.5 : 15}>{x.n} → {W.place.slice(0, tall ? 0 : 20)} {x.at + 1}</Text>)}
      </g> : s.up && <g>
        {Array.from({ length: L.rows }, (_, k) => <path key={k} d={`M${tall ? 3 : 8} ${L.shelf + L.ch * (k + 1) - 0.500}h${w - (tall ? 6 : 16)}`} stroke={shop ? '#a8743d' : '#b4bdd9'} strokeWidth={tall ? 2 : 3} />)}
        {sim.on(s.i).map((x) => {
          const c = cellAt(L, x.cell)
          return <g key={x.id} transform={`translate(${c.x} ${c.y})`}><Thing item={x} skin={skin} s={L.bag * (tall && L.m === 4 ? 0.86 : 1)} /></g>
        })}
        {sim.moves.filter((m) => m.from === s.i && m.t < 0).map((m) => {
          const c = cellAt(L, m.item.cell)
          return <g key={m.item.id} transform={`translate(${c.x} ${c.y})`}><Thing item={m.item} skin={skin} s={L.bag * (tall && L.m === 4 ? 0.86 : 1)} /><rect x={-L.cw / 2 + 1} y={-L.ch / 2 + 1} width={L.cw - 2} height={L.ch - 3} rx="3" fill="none" stroke={RED} strokeWidth="1.800" strokeDasharray="4 3" /></g>
        })}
        {looking >= 0 && <rect x={tall ? 3 : 8} y={L.shelf + (L.ch * L.rows - L.ch) * Math.min(1, looking)} width={w - (tall ? 6 : 16)} height={L.ch - 2} rx="4" fill={YELLOW} opacity=".45" />}
      </g>}

      {s.up ? <g transform={`translate(0 ${L.desk})`}>
        {shop ? <><Helper x={tall ? 16 : 27} y={tall ? 17 : 24} s={tall ? 0.85 : 1.2} i={isList ? 9 : s.i} />{sim.cfg.two && <Helper x={w - (tall ? 16 : 27)} y={tall ? 17 : 24} s={tall ? 0.85 : 1.2} i={1} />}</>
          : <>{!isList && <Disk x={tall ? 16 : 27} y={tall ? 17 : 24} s={tall ? 0.75 : 1.15} />}{sim.cfg.two && <path transform={`translate(${w - (tall ? 18 : 32)} ${tall ? 17 : 22}) scale(${tall ? 0.8 : 1.2})`} d="M3-13l-12 15h8l-3 12 12-16h-8z" fill={YELLOW} stroke={INK} strokeWidth="1.500" strokeLinejoin="round" />}</>}
        {lines && !isList && <g><Text x={tall ? 31 : 52} y={tall ? 13 : 19} size={f} start>{lines[0]}</Text><Text x={tall ? 31 : 52} y={tall ? 28 : 38} size={f + 0.500} start bold fill={lines[2]}>{lines[1]}</Text></g>}
        {isList && s.say && <Text x={shop ? (tall ? 31 : 52) : w / 2} y={tall ? 21 : 30} size={f + 1} start={shop} bold fill={GREEN}>{s.say.n} → {s.say.to + 1}</Text>}
      </g> : <g>
        <rect x={w / 2 - (tall ? 36 : 56)} y={mid - (tall ? 12 : 18)} width={tall ? 72 : 112} height={tall ? 24 : 36} rx="5" fill="#fff" stroke={used ? RED : '#9aa0b8'} strokeWidth="2" />
        <Text x={w / 2} y={mid + (tall ? 4.5 : 6)} size={tall ? 12.5 : 17} bold fill={used ? RED : '#5b6079'}>{used ? W.closed : W.soon}</Text>
      </g>}
    </g>
  )
}

function Sign({ sim, L, skin }) {
  const W = words[skin]
  const { sign, tall, card } = L
  const mid = sign.x + sign.w / 2
  const long = sim.shops.reduce((a, b) => (b.line.length > a.line.length ? b : a))
  const others = sim.shops.length - 1
  const full = sim.shops.find((s) => s.up && sim.on(s.i).length >= sim.cfg.space)
  let bad = true
  let second = ''
  if (sim.moves.length && sim.plan) second = W.moves(sim.plan)
  else if (sim.people.some((p) => p.phase === 'help')) second = W.lost
  else if (full) second = others ? W.fullOne(full.i + 1) : W.full
  else if (long.line.length >= 6) second = W.line(long.i + 1, long.line.length)
  else bad = false
  return (
    <g>
      <rect {...{ x: sign.x, y: sign.y, width: sign.w, height: sign.h }} rx="8" fill={INK} />
      <Text x={mid} y={sign.y + (second ? (tall ? 19 : 19) : sign.h / 2 + 5)} size={tall ? 14.5 : 16} bold fill="#fff">{W.rule[sim.rule]}</Text>
      {second && <Text x={mid} y={sign.y + 37} size={tall ? 13.5 : 14.5} bold fill={bad ? '#ffc48a' : '#7fe3c0'}>{second}</Text>}
      {!['gate', 'kind'].includes(sim.rule) && <g>
        <rect {...{ x: card.x, y: card.y, width: card.w, height: card.h }} rx="6" fill="#fff" stroke={INK} strokeWidth="1.500" />
        <Text x={card.x + card.w / 2} y={card.y + card.h / 2 + 5} size={tall ? 13 : 15}>{sim.cfg.numbers === 'box' ? W.from : `${W.next}: ${sim.next}`}</Text>
      </g>}
    </g>
  )
}

export function Stage({ sim, skin, step, tall, change }) {
  const L = layout(tall, sim.boxes.length, Boolean(sim.list), sim.rule === 'gate')
  const onTap = change && ((i) => change((s) => s.toggle(i)))
  const W = words[skin]
  const shop = skin === 'shop'
  const y = (L.lanes[0] + L.lanes[1]) / 2
  return (
    <svg viewBox={`0 0 ${L.box.join(' ')}`} role={onTap ? 'group' : 'img'} aria-label={step.title}>
      {sim.moves.length > 0 && <path d={`M${L.xs[0]} ${L.top}V${y}H${L.xs.at(-1)}V${L.top}`} fill="none" stroke={shop ? '#dcdfe9' : '#e3e8f8'} strokeWidth={tall ? 24 : 30} strokeLinejoin="round" />}
      <Sign {...{ sim, L, skin }} />
      {sim.moves.filter((m) => m.t >= 0).map((m) => {
        const c = moverAt(m, L)
        return <g key={m.item.id} transform={`translate(${c.x} ${c.y}) scale(${tall ? 0.72 : 1})`}>
          {shop && <g><path d="M-10 13a10 12 0 0 1 20 0z" fill="#2340c7" /><circle cy="-5" r="7" fill={SKIN} /><path d="M-7-6a7 7 0 0 1 14 0h3v2h-17z" fill={INK} /></g>}
          <g transform={shop ? 'translate(0 7)' : undefined}><Thing item={m.item} skin={skin} s={shop ? 0.600 : 0.800} bare /></g>
        </g>
      })}
      {sim.boxes.map((s) => <Counter key={s.i} {...{ s, sim, L, skin, onTap }} />)}
      {L.gate && sim.shops.map((s) => <g key={s.i}><path d={`M${L.x(s.i) - L.w / 2 + 6} ${L.gate}h${L.w - 12}`} stroke={INK} strokeWidth="2" strokeDasharray="5 5" /><Text x={L.x(s.i) + (tall ? 32 : 84)} y={L.box[1] - (tall ? 10 : 11)} size={tall ? 11.5 : 15} bold fill="#5b6079">{W.gate} {s.i + 1}</Text></g>)}
      <g pointerEvents="none">
        {sim.people.filter((p) => p.phase !== 'leave').map((p) => <Person key={p.id} p={p} {...whereIs(p, L)} L={L} skin={skin} />)}
        {sim.people.filter((p) => p.phase === 'leave').map((p) => <Person key={p.id} p={p} {...whereIs(p, L)} L={L} skin={skin} />)}
      </g>
    </svg>
  )
}
