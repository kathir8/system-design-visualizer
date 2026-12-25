import { useRef } from 'react'
import { FAMILY, STREETS } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const PAPER = '#fff6dc'
const YELLOW = '#ffc931'
const SOFT = '#a9b2cd'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const BAGS = { Red: '#e8625a', Blue: '#6f8cf0', Green: '#58bd98', Yellow: '#ffd65f' }

const words = {
  shop: {
    who: 'Tailor', helper: 'Helper', forgot: 'Everything is forgotten', empty: 'Nothing here yet', free: 'Empty', both: 'Register',
    title: { head: 'In the head of the tailor', slips: 'Box of slips', register: 'Register', columns: 'Register', two: ['Orders', 'People'], folders: 'Folders', copies: 'Folders', hooks: 'Bags on hooks', family: 'Who belongs to whom' },
    dark: { night: 'Night', cut: 'The light is out' }, page: 'Lines', older: 'more on older pages',
    say: {
      give: (a) => `Please make a ${a.dress} for ${a.name}`,
      find: (a, s) => (s.store === 'columns' ? `What is in order ${a.no}?` : s.store === 'register' ? `Is number ${a.no} ready?` : `I am ${a.name}. Is my ${a.dress} ready?`),
      ask: (a) => ({ ready: 'Which dresses are ready?', name: `What did ${a.value} order?`, dress: 'Who ordered a Shirt?' })[a.by],
      add: (a) => (a.name ? `${a.name}: ${a.dress}, size ${a.size}` : `A ${a.dress}, size ${a.size}`),
      more: (a) => `One more in order ${a.no}`,
      where: (a) => `Where does order ${a.no} go?`,
      move: (a, s, to) => `${a.name} moves to ${STREETS[to]}`,
      repair: (a) => `Correct all folders of ${a.name}`,
      special: (a) => (a.key ? `A ${a.dress} with ${a.key.toLowerCase()}` : `A ${a.dress}, nothing extra`),
      take: (a) => `Token ${a.hook}, please`,
      hang: (a) => `A new dress for hook ${a.hook}`,
      newest: () => 'What is the newest order?',
      search: (a) => `I lost my token. A ${a.colour.toLowerCase()} ${a.dress.toLowerCase()}`,
      count: (a) => `How many: ${a.dress}, all streets?`,
      family: (a) => `Who is in the family of ${a.name}?`,
      sizes: (a) => `How many wear size ${a.size}?`,
    },
    wait: 'Please wait', draw: (k) => `First a new column: ${k}`, write: 'I write it down', again: 'I write it again',
    no: { forgot: 'Sorry, I forgot', name: 'No. Your name is missing', size: 'No. Size must be a number', street: (r) => `${STREETS[r.street]} (old street!)` },
    yes: { hung: (n) => `It hangs on hook ${n}`, newest: (o) => `Number ${o.no}, from ${o.name}`, order: (o) => `A ${o.dress} for ${o.name}`, ready: 'Yes, here it is', notReady: 'Not ready yet', saved: 'It is written down', kept: 'I will remember it', bag: 'Here is your bag', lines: (n) => `These ${n} lines`, no: (n) => `Your number is ${n}`, many: (n) => `Now it is ${n}`, people: (n) => `${n} people` , found: (n) => `${n} in all streets` },
  },
  computer: {
    who: 'Program', helper: 'Machine', forgot: 'The memory is empty', empty: 'Nothing here yet', free: 'Empty', both: 'Database, table: orders',
    title: { head: 'Memory', slips: 'Files', register: 'Table: orders', columns: 'Table: orders', two: ['orders', 'people'], folders: 'Documents', copies: 'Documents', hooks: 'Keys and values', family: 'Points and lines' },
    dark: { night: 'Restart', cut: 'Power is off' }, page: 'Rows', older: 'more rows above',
    say: {
      give: (a) => `Save: ${a.name}, ${a.dress}`,
      find: (a, s) => (['register', 'columns'].includes(s.store) ? `Get order ${a.no}` : `Get the order: ${a.name}, ${a.dress}`),
      ask: (a) => ({ ready: 'Rows with ready = yes', name: `Rows with name = ${a.value}`, dress: 'Rows with dress = Shirt' })[a.by],
      add: (a) => (a.name ? `Add: ${a.name}, ${a.dress}, ${a.size}` : `Add: no name, ${a.dress}, ${a.size}`),
      more: (a) => `Order ${a.no}: one more`,
      where: (a) => `Street of order ${a.no}?`,
      move: (a, s, to) => `${a.name}: street = ${STREETS[to]}`,
      repair: (a) => `Change every copy of ${a.name}`,
      special: (a) => (a.key ? `Add: ${a.dress}, ${a.key.toLowerCase()}` : `Add: ${a.dress}, nothing extra`),
      take: (a) => `Get key ${a.hook}`,
      hang: (a) => `Save key ${a.hook}: ${a.colour.toLowerCase()} ${a.dress.toLowerCase()}`,
      newest: () => 'Get the newest order',
      search: (a) => `Which key has a ${a.colour.toLowerCase()} ${a.dress.toLowerCase()}?`,
      count: (a) => `Count ${a.dress}, all streets`,
      family: (a) => `The whole family of ${a.name}`,
      sizes: (a) => `How many have size ${a.size}?`,
    },
    wait: 'Waiting', draw: (k) => `Changing the table: ${k}`, write: 'Saving', again: 'Saving it again',
    no: { forgot: 'Not found', name: 'Error: name is missing', size: 'Error: size is not a number', street: (r) => `${STREETS[r.street]} (old value!)` },
    yes: { hung: () => 'Saved', newest: (o) => `Found: order ${o.no}, ${o.name}`, order: (o) => `Found: ${o.name}, ${o.dress}`, ready: 'Found: ready', notReady: 'Found: not ready yet', saved: 'Saved', kept: 'It is in memory', bag: 'Here is the value', lines: (n) => `${n} rows`, no: (n) => `Saved as order ${n}`, many: (n) => `Now it is ${n}`, people: (n) => `${n} people`, found: (n) => `${n} in all streets` },
  },
}

// What the person hears.
function answer(r, say) {
  if (!r.ok) { const no = say.no[r.why]; return typeof no === 'function' ? no(r) : no }
  if (r.street !== undefined) return STREETS[r.street]
  if (r.ready !== undefined) return r.ready ? say.yes.ready : say.yes.notReady
  for (const k of ['lines', 'no', 'many', 'people', 'found', 'order', 'hung', 'newest']) if (r[k] !== undefined) return say.yes[k](r[k])
  return say.yes[r.bag ? 'bag' : r.kept ? 'kept' : 'saved']
}

// Wide picture for laptops, tall picture for phones. People on one side, the orders on the other.
function layout(tall, sim) {
  const n = sim.desks.length
  const streets = sim.store === 'streets'
  const own = streets && n === 4 // each street has a helper of its own
  const long = n === 2 && sim.most > 6 // a long line for two counters needs more room
  const row = Array.from({ length: 4 }, (_, i) => i)
  if (tall) {
    const note = streets && row.map((i) => ({ x: 5 + i * 93, y: own ? 146 : 192, w: 89, h: own ? 230 : 240 }))
    if (own) return {
      box: [380, 382], tall, size: 0.95, note, tailors: row.map((i) => ({ x: 66 + i * 93, y: 92 })), stands: row.map((i) => ({ x: 26 + i * 93, y: 96 })),
      slot: (p, i) => ({ x: 26 + p.desk * 93, y: 62 - i * 26 }), start: (p) => ({ x: 26 + p.desk * 93, y: 20 }), out: (d) => [{ x: 60 + d * 93, y: 56 }, { x: 68 + d * 93, y: 18 }],
    }
    if (long) return {
      box: [380, 496], tall, size: 1, store: { x: 6, y: 228, w: 368, h: 262 },
      panels: [{ x: 5, y: 5, w: 262 }, { x: 5, y: 55, w: 262 }], tailors: [{ x: 156, y: 184 }, { x: 246, y: 184 }], stands: [{ x: 112, y: 188 }, { x: 292, y: 188 }],
      slot: (p, i) => ({ x: 226 - i * 34, y: 128 }), start: () => ({ x: -24, y: 128 }), out: (d) => [{ x: d ? 326 : 78, y: 188 }, { x: d ? 404 : -24, y: 188 }],
    }
    if (n === 2) return {
      box: [380, 456], tall, size: 1, store: { x: 6, y: 188, w: 368, h: 262 },
      panels: [{ x: 5, y: 5, w: 262 }, { x: 5, y: 55, w: 262 }], tailors: [{ x: 156, y: 144 }, { x: 246, y: 144 }], stands: [{ x: 112, y: 148 }, { x: 292, y: 148 }],
      slot: (p, i) => ({ x: 70 - i * 30, y: 126 }), start: () => ({ x: -24, y: 126 }), out: (d) => [{ x: d ? 326 : 78, y: d ? 148 : 168 }, { x: d ? 404 : -24, y: d ? 148 : 168 }],
    }
    return {
      box: [380, 440], tall, size: 1.1, note, store: { x: 6, y: 172, w: 368, h: 262 },
      panels: [{ x: 5, y: 8, w: 262 }], tailors: [{ x: 322, y: 126 }], stands: [{ x: 262, y: 128 }],
      slot: (p, i) => ({ x: 222 - i * 36, y: 92 }), start: () => ({ x: -24, y: 92 }), out: () => [{ x: 222, y: 146 }, { x: -24, y: 146 }],
    }
  }
  const note = streets && row.map((i) => ({ x: 424, y: 10 + i * 117, w: 424, h: 109 }))
  if (own) return {
    box: [860, 480], tall, size: 1.35, note, tailors: row.map((i) => ({ x: 366, y: 66 + i * 117 })), stands: row.map((i) => ({ x: 300, y: 68 + i * 117 })),
    slot: (p, i) => ({ x: 246 - i * 42, y: 50 + p.desk * 117 }), start: (p) => ({ x: -30, y: 50 + p.desk * 117 }), out: (d) => [{ x: 250, y: 96 + d * 117 }, { x: -30, y: 96 + d * 117 }],
  }
  if (n === 2) return {
    box: [860, 480], tall, size: 1.5, store: { x: 424, y: 14, w: 424, h: 452 },
    panels: [{ x: 14, y: 14, w: 390 }, { x: 14, y: 404, w: 390 }], tailors: [{ x: 356, y: 136 }, { x: 356, y: 320 }], stands: [{ x: 284, y: 142 }, { x: 284, y: 326 }],
    slot: (p, i) => ({ x: (long ? 264 : 226) - i * 39, y: 234 }), start: () => ({ x: -30, y: 234 }), out: (d) => [{ x: 220, y: d ? 326 : 142 }, { x: -30, y: d ? 326 : 142 }],
  }
  return {
    box: [860, 480], tall, size: 1.6, note, store: { x: 424, y: 14, w: 424, h: 452 },
    panels: [{ x: 14, y: 70, w: 390 }], tailors: [{ x: 356, y: 226 }], stands: [{ x: 284, y: 240 }],
    slot: (p, i) => ({ x: 232 - i * 48, y: 240 }), start: () => ({ x: -30, y: 240 }), out: () => [{ x: 270, y: 332 }, { x: -30, y: 332 }],
  }
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Left = ({ x, y, size, fill, children, ...rest }) => <text x={x} y={y} style={{ textAnchor: 'start', fontSize: size, fontWeight: 600, fill }} {...rest}>{children}</text>

const Face = ({ sad, skin = '#8d5a3b' }) => <g><circle r="8" fill={skin} stroke="#fff" strokeWidth="1" /><path d={`M-3.4-1.5v1.6M3.4-1.5v1.6M-3.4 ${sad ? 5 : 3}q3.4 ${sad ? -3 : 3} 6.8 0`} stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" /></g>
const Bag = ({ color = YELLOW }) => <g><path d="M-8-5h16l2 14h-20z" fill={color} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" /><path d="M-4-5q4-7 8 0" fill="none" stroke={INK} strokeWidth="1.4" /></g>

function Person({ p, skin }) {
  const r = p.reply
  const bad = r && !r.ok
  const brings = !r && p.ask.do === 'hang' // a helper with the next finished dress
  const gets = brings || (r?.ok && (r.bag || r.ready))
  if (skin === 'computer') return (
    <g>
      <rect x="-13" y="-9" width="26" height="18" rx="3" fill={bad ? RED : r ? GREEN : CLOTHES[p.who]} stroke="#fff" strokeWidth="1" />
      {bad ? <path d="M-5-5l10 10M5-5l-10 10" stroke="#fff" strokeWidth="2.4" /> : r ? <path d="M-6 0l4 4 8-8" stroke="#fff" strokeWidth="2.4" fill="none" /> : <path d="M-12-8l12 9 12-9" stroke="#fff" strokeWidth="1.8" fill="none" />}
    </g>
  )
  return (
    <g>
      <path d="M-11 15a11 13 0 0 1 22 0z" fill={CLOTHES[p.who]} stroke="#fff" strokeWidth="1" />
      <g transform="translate(0 -4)"><Face sad={bad} /></g>
      {gets && <g transform="translate(13 7) scale(.8)"><Bag color={brings ? BAGS[p.ask.colour] : r.bag ? BAGS[r.bag] : YELLOW} /></g>}
      {bad && <path d="M9 2l8 8M17 2l-8 8" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />}
    </g>
  )
}

function Tailor({ busy, skin, time, off, asleep }) {
  if (skin === 'computer') return (
    <g>{[-19, -5, 9].map((y, k) => <g key={y}><rect x="-20" y={y} width="40" height="12" rx="2.5" fill={off ? '#e9e9ef' : '#dbe3ff'} stroke={INK} strokeWidth="1.6" /><circle cx="-13" cy={y + 6} r="2.7" fill={off ? SOFT : busy && Math.floor(time * 6) % 3 === k ? YELLOW : GREEN} /><path d={`M-6 ${y + 6}h${20 - k * 4}`} stroke={INK} strokeWidth="1.6" /></g>)}</g>
  )
  return (
    <g>
      <path d="M-16 20a16 19 0 0 1 32 0z" fill={GREEN} stroke={INK} strokeWidth="1.5" />
      <path d="M-7 3q7 9 14 0l1 15M-7 3l-1 15" fill="none" stroke={YELLOW} strokeWidth="3" />
      <circle r="10" cy="-6" fill="#8d5a3b" />
      <path d="M-10-8q10-14 20 0z" fill="#5b6280" />
      <path d={asleep ? 'M-5-4h4M1-4h4M-2 1h4' : 'M-3.6-5v2M3.6-5v2M-3 0q3 2.6 6 0'} stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  )
}

// What the person says, and what the tailor answers.
function Panel({ at, d, sim, say, tall }) {
  const p = d.who
  const size = tall ? 13 : 17
  const h = tall ? 46 : 68
  if (sim.dark > 0) return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <rect width={at.w} height={h} rx="8" fill={INK} />
      <g transform={`translate(${tall ? 26 : 40} ${h / 2}) scale(${tall ? 1 : 1.4})`}>
        {sim.cutAt !== null ? <><path d="M2-12L-7 2h6l-3 10L7-3H0z" fill={YELLOW} /><path d="M-11-10l22 20" stroke={RED} strokeWidth="3.4" strokeLinecap="round" /></>
          : say === words.shop ? <path d="M4-11A11 11 0 1 0 11 5 9 9 0 0 1 4-11z" fill={YELLOW} />
          : <path d="M8-5A9.5 9.5 0 1 0 9 4M9-12v8h-8" fill="none" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
      <Left x={tall ? 50 : 76} y={h / 2 + 6} size={size + 2} fill="#fff">{say.dark[sim.cutAt !== null ? 'cut' : 'night']}</Left>
    </g>
  )
  if (!p) return null
  const { stage } = d
  const line = say.say[p.ask.do](p.ask, sim, d.to)
  const r = p.reply
  const reply = r ? answer(r, say) : stage === 'pen' ? say.wait : stage === 'draw' ? say.draw(p.ask.key) : stage === 'write' ? (sim.cutAt !== null && d.again ? say.again : say.write) : null
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <rect width={at.w} height={h} rx="8" fill="#fff" stroke={r && !r.ok ? RED : INK} strokeWidth={r && !r.ok ? 3 : 2} />
      <circle cx={tall ? 13 : 20} cy={h * 0.3} r={tall ? 5 : 7} fill={CLOTHES[p.who]} />
      <Left x={tall ? 24 : 36} y={h * 0.3 + size * 0.34} size={size}>{line}</Left>
      {reply && <Left x={tall ? 24 : 36} y={h * 0.74 + size * 0.34} size={size} className={r ? (r.ok ? 's-good' : 's-bad') : 's-soft'}>{reply}</Left>}
    </g>
  )
}

// The state of one thing in the store: looked at now, the right one, or already looked at.
const marks = (sim) => {
  const now = new Set(sim.looking)
  const hits = new Set(sim.hits)
  const seen = new Set(sim.desks.flatMap((d) => (d.who && d.stage === 'look' ? d.looks.slice(0, d.at) : [])))
  return (id) => (hits.has(id) ? 'hit' : now.has(id) ? 'now' : seen.has(id) ? 'seen' : null)
}
const FILL = { hit: '#bfeedd', now: YELLOW, seen: '#e4e7f2' }

function Title({ s, children, tall }) {
  return <text x={s.x + s.w / 2} y={s.y + (tall ? 18 : 25)} className="s-label" style={{ fontSize: tall ? 15 : 18 }}>{children}</text>
}

function Head({ s, sim, say, skin, tall }) {
  const shop = skin === 'shop'
  const cx = s.x + s.w / 2
  const cols = sim.known.length > 5 ? 2 : 1
  const rows = Math.max(3, Math.ceil(sim.known.length / cols))
  const up = tall && !shop ? 10 : 0 // the memory ends a little higher than the bubble
  const top = s.y + (tall ? 50 : 84) - up
  const gap = Math.min(tall ? 40 : 66, (tall ? 196 : 330) / rows)
  const w = cols > 1 ? (tall ? 148 : 180) : tall ? 220 : 270
  const pad = gap > 30 ? 6 : 3
  return (
    <g>
      {shop ? <g fill="#fff" stroke={INK} strokeWidth="2.4">
        <rect x={s.x + 6} y={s.y + (tall ? 18 : 24)} width={s.w - 12} height={s.h - (tall ? 22 : 48)} rx={tall ? 44 : 56} />
        <circle cx={tall ? 316 : s.x + 8} cy={tall ? s.y + 14 : 330} r={tall ? 8 : 13} />{!tall && <circle cx={s.x - 18} cy="306" r="8" />}
      </g> : <g>
        <rect x={s.x + 4} y={s.y + 6} width={s.w - 8} height={s.h - 24} rx="8" fill="#d9f3e9" stroke={INK} strokeWidth="2.4" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={s.x + 22 + i * ((s.w - 44) / 12)} y={s.y + s.h - 19} width={(s.w - 44) / 12 - 6} height="14" fill={YELLOW} stroke={INK} strokeWidth="1.2" />)}
      </g>}
      <text x={cx} y={s.y + (tall ? 40 : 66) - up} className="s-label" style={{ fontSize: tall ? 15 : 18 }}>{say.title.head}</text>
      {sim.lines.map((o, i) => (
        <g key={o.no} transform={`translate(${cx + (cols > 1 ? ((i % 2) - 0.5) * (w + 8) : 0)} ${top + gap * (Math.floor(i / cols) + 0.5)})`}>
          <rect x={-w / 2} y={(pad - gap) / 2} width={w} height={gap - pad} rx="5" fill={sim.hits.includes(`line:${o.no}`) ? FILL.hit : shop ? PAPER : '#fff'} stroke={INK} strokeWidth="1.5" />
          <text y={tall ? 4.5 : 6} style={{ fontSize: tall ? (cols > 1 ? 13 : 14) : 17, fontWeight: 600 }}>{o.name}: {o.dress}</text>
        </g>
      ))}
      {!sim.lines.length && <text x={cx} y={s.y + s.h / 2 + 14} className={`s-label ${sim.nights || sim.dark ? 's-bad' : 's-soft'}`} style={{ fontSize: tall ? 16 : 20 }}>{sim.nights || sim.dark ? say.forgot : say.empty}</text>}
    </g>
  )
}

function Slips({ s, sim, say, skin, tall, mark }) {
  const n = sim.known.length
  const cols = n > 10 ? 4 : 2
  const rows = Math.ceil(n / cols)
  const x0 = s.x + 12
  const y0 = s.y + (tall ? 30 : 46)
  const cw = (s.w - 24) / cols
  const ch = (s.h - (tall ? 40 : 62)) / rows
  const size = n > 10 ? (tall ? 12 : 14) : tall ? 14 : 17
  return (
    <g>
      <path d={`M${s.x + 2} ${s.y + 4}V${s.y + s.h - 2}H${s.x + s.w - 2}V${s.y + 4}`} fill={skin === 'shop' ? '#ecc78d' : '#dbe3ff'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <Title {...{ s, tall }}>{say.title.slips}</Title>
      {sim.known.map((o, k) => {
        // Every slip keeps its own place in the box, and the places have no order.
        const i = (o.no * 7) % n
        const m = mark(`line:${o.no}`)
        const x = x0 + cw * ((i % cols) + 0.5)
        const y = y0 + ch * (Math.floor(i / cols) + 0.5)
        const w = cw - 16
        const h = Math.min(ch - 8, tall ? 44 : 74)
        const two = n > 10
        return (
          <g key={k} transform={`translate(${x} ${y}) rotate(${skin === 'shop' ? [-4, 3, -2, 5, -5, 2, 4][o.no % 7] * (tall ? 0.6 : 1) : 0})`}>
            {skin === 'shop' ? <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={FILL[m] ?? PAPER} stroke={INK} strokeWidth={m === 'hit' || m === 'now' ? 2.8 : 1.4} />
              : <path d={`M${-w / 2} ${-h / 2}H${w / 2 - 10}l10 10V${h / 2}H${-w / 2}z`} fill={FILL[m] ?? '#fff'} stroke={INK} strokeWidth={m === 'hit' || m === 'now' ? 2.8 : 1.4} />}
            {two ? <><text y="-2" style={{ fontSize: size, fontWeight: 600 }}>{o.name}</text><text y={size + 1} style={{ fontSize: size }}>{o.dress}</text></>
              : <text y={size * 0.35} style={{ fontSize: size, fontWeight: 600 }}>{o.name}: {o.dress}</text>}
          </g>
        )
      })}
    </g>
  )
}

// A page of the register, or a table. `cols` is [heading, width, text of one line].
function Table({ s, title, cols, rows, count, id, mark, draft, note, skin, tall, pen }) {
  const head = tall ? 24 : 34
  const top = s.y + (tall ? 24 : 34)
  const h = (s.h - (top - s.y) - head - (note === undefined ? 0 : tall ? 16 : 24)) / count
  const total = cols.reduce((n, c) => n + c[1], 0)
  const size = Math.min(tall ? 13 : 16, h * 0.62)
  const at = cols.map((_, i) => s.x + 8 + ((s.w - 12) * cols.slice(0, i).reduce((n, c) => n + c[1], 0)) / total)
  const line = (o, i, part) => {
    const m = part === undefined ? mark?.(id(o)) : null
    const y = top + head + h * i
    return (
      <g key={part === undefined ? id(o) : 'draft'}>
        <rect x={s.x + 2} y={y + 1} width={s.w - 4} height={h - 2} fill={part !== undefined ? (draft.bad ? '#fbc9c4' : '#fff0b8') : FILL[m] ?? 'none'} />
        <path d={`M${s.x + 2} ${y + h}h${s.w - 4}`} stroke="#cdbf95" strokeWidth="1" />
        {cols.map((c, k) => {
          if (part !== undefined && k >= Math.ceil(part * cols.length)) return null
          const text = c[2](o)
          return text === '' || text === null || text === undefined ? null : <Left key={k} x={at[k]} y={y + h / 2 + size * 0.36} size={size} className={c[3]?.(o)}>{text}</Left>
        })}
        {pen?.(o) && <path transform={`translate(${s.x + s.w - (tall ? 16 : 24)} ${y + h / 2}) scale(${tall ? 0.8 : 1.1})`} d="M-9 9l3-9L6-10l6 5L0 6z" fill={RED} stroke={INK} strokeWidth="1.4" />}
      </g>
    )
  }
  return (
    <g>
      <text x={s.x + s.w / 2} y={s.y + (tall ? 17 : 23)} className="s-label" style={{ fontSize: tall ? 15 : 18 }}>{title}</text>
      <rect x={s.x + 1} y={top} width={s.w - 2} height={head + h * count} rx="4" fill={skin === 'shop' ? PAPER : '#fff'} stroke={INK} strokeWidth="2.4" />
      <rect x={s.x + 1} y={top} width={s.w - 2} height={head} rx="4" fill={INK} />
      {cols.map((c, k) => <Left key={c[0]} x={at[k]} y={top + head / 2 + size * 0.36} size={size} fill={k ? '#fff' : YELLOW}>{c[0]}</Left>)}
      {cols.slice(1).map((c, k) => <path key={c[0]} d={`M${at[k + 1] - 5} ${top + head}v${h * count}`} stroke="#cdbf95" strokeWidth="1" />)}
      {rows.map((o, i) => line(o, i))}
      {draft && rows.length < count && line(draft.o, rows.length, draft.part)}
      {note && <text x={s.x + s.w / 2} y={s.y + s.h - (tall ? 1 : 3)} className="s-small s-soft">{note}</text>}
    </g>
  )
}

const line = (o) => `line:${o.no}`
// The line that is being written now. The tailor fills it from left to right.
function draftOf(sim) {
  const d = sim.desks.find((x) => x.who && x.stage === 'write' && (x.draft || x.who.ask.do === 'special'))
  return d && { o: { ...d.who.ask, no: d.no, extra: d.who.ask.key }, part: Math.max(0.05, 1 - Math.max(0, d.left) / sim.write), bad: sim.dark > 0 }
}

function Register({ s, sim, say, skin, tall, mark }) {
  const draft = draftOf(sim)
  const extra = sim.store === 'columns'
  const more = sim.says === 'more'
  const cols = extra
    ? [['No', 26, (o) => o.no], ['Name', 58, (o) => o.name], ['Dress', 58, (o) => o.dress], ...sim.columns.map((c) => [c, 66, (o) => (o.extra === c ? 'yes' : '')])]
    : [['No', 30, (o) => o.no], ['Name', 66, (o) => o.name], ['Dress', 66, (o) => o.dress], ['Size', 44, (o) => o.size], more ? ['Pieces', 66, (o) => o.many] : ['Ready', 54, (o) => (o.ready === undefined ? '' : o.ready ? 'yes' : 'no'), (o) => (o.ready ? 's-good' : 's-soft')]]
  const rows = draft ? sim.page.slice(sim.page.length === 8 ? 1 : 0) : sim.page
  const older = sim.older + (draft && sim.page.length === 8 ? 1 : 0)
  const note = sim.trying ? (sim.pages > 1 ? `${say.page} ${sim.open + 1} to ${sim.open + sim.page.length} of ${sim.lines.length}` : null) : older ? `${older} ${say.older}` : null
  const pens = sim.desks.filter((d) => d.who && d.stage === 'write' && d.pen).map((d) => d.pen)
  const drawing = extra && sim.desks.find((d) => d.who && d.stage === 'draw')
  return (
    <g>
      <Table {...{ s, cols, rows, mark, draft, note, skin, tall }} title={sim.desks.length === 2 ? say.both : say.title[sim.store]} count={8} id={line} pen={(o) => pens.includes(o.no)} />
      {drawing && (() => {
        // The new column goes down line by line.
        const top = s.y + (tall ? 24 : 34)
        const full = s.h - (top - s.y) - (tall ? 16 : 24)
        const part = 1 - Math.max(0, drawing.left) / 6.5
        const w = tall ? 13 : 16
        return <g><rect x={s.x + s.w - w - 2} y={top + 2} width={w} height={full * part} fill={YELLOW} stroke={INK} strokeWidth="1.5" /><path d={`M${s.x + s.w - w / 2 - 2} ${top + full * part + 2}l-7-12h14z`} fill={RED} stroke={INK} strokeWidth="1.2" /></g>
      })()}
    </g>
  )
}

function Two({ s, sim, say, skin, tall, mark }) {
  const w = tall ? 196 : 226
  const gap = tall ? 14 : 24
  const a = { ...s, w, h: s.h - 18 }
  const b = { ...s, x: s.x + w + gap, w: s.w - w - gap, h: a.h }
  const people = Object.entries(sim.streetOf).map(([name, street]) => ({ name, street }))
  const y = (i) => s.y + (tall ? 48 : 68) + ((a.h - (tall ? 48 : 68)) / 6) * (i + 0.5)
  const d = sim.desks[0]
  const on = d.who?.ask.do === 'where' && d.looks.length && (d.stage !== 'look' || d.at > 0) && d.stage !== 'talk' ? sim.lines.findIndex((o) => o.no === d.who.ask.no) : -1
  return (
    <g>
      <Table {...{ mark, skin, tall }} s={a} title={say.title.two[0]} count={6} rows={sim.page} id={line} cols={[['No', 26, (o) => o.no], ['Name', 56, (o) => o.name], ['Dress', 56, (o) => o.dress]]} />
      <Table {...{ mark, skin, tall }} s={b} title={say.title.two[1]} count={6} rows={people} id={(o) => `cust:${o.name}`} cols={[['Name', 48, (o) => o.name], ['Street', 78, (o) => STREETS[o.street]]]} />
      {on >= 0 && <path d={`M${a.x + a.w} ${y(on)}L${b.x - 2} ${y(people.findIndex((p) => p.name === sim.lines[on].name))}`} stroke={GREEN} strokeWidth="5" strokeLinecap="round" />}
    </g>
  )
}

function Folders({ s, sim, say, skin, tall, mark }) {
  const copies = sim.store === 'copies'
  const draft = draftOf(sim)
  const list = copies ? sim.lines : sim.lines.slice(draft ? -5 : -6)
  const all = draft ? [...list, { ...draft.o, draft: draft.part }] : list
  const top = s.y + (tall ? 26 : 40)
  const cw = s.w / 2
  const ch = (s.h - (top - s.y) - (copies ? 0 : tall ? 16 : 24)) / 3
  const size = tall ? 13 : 17
  return (
    <g>
      <Title {...{ s, tall }}>{say.title[sim.store]}</Title>
      {all.map((o, i) => {
        const old = copies && o.street !== sim.streetOf[o.name]
        const m = o.draft === undefined ? mark(line(o)) : null
        const w = cw - 10
        const h = ch - 10
        return (
          <g key={o.no} transform={`translate(${s.x + 5 + cw * (i % 2)} ${top + 4 + ch * Math.floor(i / 2)})`}>
            {skin === 'shop' ? <path d={`M0 ${h}V3q0-3 3-3h${w * 0.32}l8 9h${w - w * 0.32 - 14}q3 0 3 3V${h}z`} fill={FILL[m] ?? (o.draft !== undefined ? '#fff0b8' : '#ffe2a8')} stroke={old ? RED : INK} strokeWidth={old ? 3 : 1.8} />
              : <rect width={w} height={h} rx="5" fill={FILL[m] ?? (o.draft !== undefined ? '#fff0b8' : '#fff')} stroke={old ? RED : INK} strokeWidth={old ? 3 : 1.8} />}
            <Left x={10} y={h * 0.42 + 4} size={size}>{`${o.no}  ${o.name}`}</Left>
            {(o.draft === undefined || o.draft > 0.5) && <Left x={10} y={h * 0.78 + 4} size={size} className={copies ? (old ? 's-bad' : 's-good') : undefined}>{copies ? STREETS[o.street] : `${o.dress}${o.extra ? ` + ${o.extra}` : ''}`}</Left>}
          </g>
        )
      })}
      {!copies && sim.lines.length > list.length && <text x={s.x + s.w / 2} y={s.y + s.h - (tall ? 1 : 3)} className="s-small s-soft">{`${sim.lines.length - list.length} ${skin === 'shop' ? 'more folders' : 'more documents'}`}</text>}
    </g>
  )
}

function Hooks({ s, sim, say, skin, tall, mark }) {
  const top = s.y + (tall ? 24 : 36)
  const cw = s.w / 4
  const ch = (s.h - (top - s.y)) / 3
  return (
    <g>
      <Title {...{ s, tall }}>{say.title.hooks}</Title>
      {sim.hooks.map((b, i) => {
        const m = mark(`hook:${i + 1}`)
        const w = cw - 10
        const h = ch - (tall ? 8 : 12)
        const cap = tall ? 22 : 34
        return (
          <g key={i} transform={`translate(${s.x + 5 + cw * (i % 4)} ${top + 4 + ch * Math.floor(i / 4)})`}>
            <rect width={w} height={h} rx="5" fill={FILL[m] ?? '#fff'} stroke={m === 'now' || m === 'hit' ? INK : SOFT} strokeWidth={m === 'now' || m === 'hit' ? 3 : 1.5} />
            <text x={w / 2} y={cap - 6} className="page-number" style={{ fontSize: tall ? 15 : 20 }}>{i + 1}</text>
            {!(b.gone && skin === 'shop') ? <g>
              {skin === 'shop' ? <path d={`M10 ${cap + 6}h${w - 20}l4 ${h - cap - 13}h${-(w - 12)}zM${w / 2 - 10} ${cap + 6}q10-12 20 0`} fill={BAGS[b.colour]} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
                : <rect x="6" y={cap + 2} width={w - 12} height={h - cap - 8} rx="3" fill={BAGS[b.colour]} stroke={INK} strokeWidth="1.4" />}
              <text x={w / 2} y={cap + (h - cap) / 2 + (tall ? 5 : 7)} style={{ fontSize: tall ? 13 : 16, fontWeight: 600 }}>{b.dress}</text>
            </g> : <text x={w / 2} y={cap + (h - cap) / 2 + 5} className="s-small s-soft">{say.free}</text>}
          </g>
        )
      })}
    </g>
  )
}

function Notebooks({ L, sim, skin, tall, mark }) {
  const size = tall ? 13 : 15
  return L.note.map((b, i) => {
    const d = L.stands.length === 4 ? sim.desks[i] : null
    const writing = d?.who && d.stage === 'write'
    const list = sim.notes[i]
    const two = tall && skin === 'computer' // the name of the machine needs a line of its own
    const head = two ? 40 : tall ? 26 : 28
    const machine = `${words.computer.helper} ${i + 1}`
    const rows = tall ? 4 : 2
    const count = `${sim.noted[i]} ${skin === 'shop' ? 'orders' : 'rows'}` // the oldest ones are on earlier pages
    const foot = tall ? 22 : 0
    return (
      <g key={i} transform={`translate(${b.x} ${b.y})`}>
        <rect width={b.w} height={b.h} rx="5" fill={skin === 'shop' ? PAPER : '#fff'} stroke={writing ? GREEN : INK} strokeWidth={writing ? 4 : 2} />
        <path d={`M1 ${head}V6q0-5 5-5h${b.w - 12}q5 0 5 5v${head - 6}z`} fill={writing ? YELLOW : '#dbe3ff'} />
        <text x={b.w / 2} y={head - 8} style={{ fontSize: tall ? 13 : 16, fontWeight: 600 }}>{tall ? STREETS[i] : `${skin === 'computer' ? `${machine}: ` : ''}${STREETS[i]}, ${count}`}</text>
        {tall && <text x={b.w / 2} y={b.h - 7} className="s-small s-soft">{count}</text>}
        {two && <text x={b.w / 2} y={16} style={{ fontSize: 13, fontWeight: 600 }}>{machine}</text>}
        {list.map((o, k) => {
          const m = mark(`note:${i}:${k}`)
          const h = (b.h - head - 4 - foot) / rows
          const x = tall ? 3 : 4 + (k % 2) * ((b.w - 8) / 2)
          const w = tall ? b.w - 6 : (b.w - 8) / 2
          const y = head + 2 + h * (tall ? k : Math.floor(k / 2))
          return <g key={k}><rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="3" fill={FILL[m] ?? 'none'} /><Left x={x + 8} y={y + h / 2 + 5} size={size}>{tall ? o.dress : `${o.no}  ${o.name}: ${o.dress}`}</Left></g>
        })}
      </g>
    )
  })
}

// Where each person of the two families is, in parts of the wall.
const SPOTS = { Meena: [0.29, 0.11], Ravi: [0.13, 0.42], Latha: [0.45, 0.36], Anu: [0.32, 0.68], Kumar: [0.13, 0.82], Selvam: [0.78, 0.11], Divya: [0.67, 0.5], Arun: [0.885, 0.42], Priya: [0.78, 0.82] }
function Family({ s, sim, say, skin, tall, mark }) {
  const top = s.y + (tall ? 24 : 40)
  const h = s.h - (top - s.y)
  const at = (p) => ({ x: s.x + SPOTS[p][0] * s.w, y: top + SPOTS[p][1] * h })
  const r = tall ? 17 : 26
  const d = sim.desks[0]
  const seen = d.who ? d.looks.slice(0, d.stage === 'talk' ? 0 : d.at + 1).map((x) => x.slice(7)) : []
  return (
    <g>
      <Title {...{ s, tall }}>{say.title.family}</Title>
      <rect x={s.x + 1} y={top} width={s.w - 2} height={h - 1} rx="8" fill={skin === 'shop' ? PAPER : '#fff'} stroke={INK} strokeWidth="2" />
      {FAMILY.strings.map(([a, b]) => {
        const p = at(a), q = at(b)
        const used = sim.says === 'family' && seen.includes(a) && seen.includes(b)
        return <path key={a + b} d={`M${p.x} ${p.y}Q${(p.x + q.x) / 2 + (skin === 'shop' ? 8 : 0)} ${(p.y + q.y) / 2 + (skin === 'shop' ? 8 : 0)} ${q.x} ${q.y}`} fill="none" stroke={used ? GREEN : RED} strokeWidth={used ? 6 : 3} />
      })}
      {Object.entries(FAMILY.people).map(([name, size], i) => {
        const p = at(name)
        const m = mark(`person:${name}`)
        return (
          <g key={name} transform={`translate(${p.x} ${p.y})`}>
            <circle r={r} fill={FILL[m] ?? '#fff'} stroke={INK} strokeWidth={m ? 3 : 1.8} />
            {skin === 'shop' ? <g transform={`translate(0 ${tall ? 0 : -1}) scale(${tall ? 1.2 : 1.9})`}><Face /></g> : <text y={tall ? 5 : 6} style={{ fontSize: tall ? 14 : 18, fontWeight: 600 }}>{name[0]}</text>}
            <text y={r + (tall ? 14 : 20)} className="s-small s-line" style={{ fontSize: tall ? 12 : 16 }}>{sim.says === 'sizes' ? `${name}, size ${size}` : name}</text>
          </g>
        )
      })}
    </g>
  )
}

const STORES = { head: Head, slips: Slips, register: Register, columns: Register, two: Two, folders: Folders, copies: Folders, hooks: Hooks, family: Family }

export function Stage({ sim, playing, skin, step, tall }) {
  const places = useRef(new Map())
  const say = words[skin]
  const L = layout(tall, sim)
  const mark = marks(sim)
  const before = places.current
  const now = new Map()
  const lines = new Map() // how many people already stand in each line
  for (const p of sim.people) {
    const key = p.desk ?? 'all'
    let to
    if (p.phase === 'wait' || p.phase === 'in') {
      const i = lines.get(key) ?? 0
      lines.set(key, i + 1)
      const slot = L.slot(p, i)
      to = p.phase === 'in' ? mix(L.start(p), slot, p.t) : slot
    } else if (p.phase === 'desk') {
      to = L.stands[p.at]
      const d = sim.desks[p.at]
      // After the power was off, the app sends its request again: a new envelope comes in.
      if (skin === 'computer' && d.again && d.stage === 'talk') { now.set(p.id, mix(L.out(p.at)[1], to, Math.min(1, 1.25 * (1 - d.left / (sim.talk * 1.5))))); continue }
    }
    else {
      const [a, b] = L.out(p.at)
      to = p.t < 0.2 ? mix(L.stands[p.at], a, p.t / 0.2) : mix(a, b, (p.t - 0.2) / 0.8)
    }
    // Ease towards the target so people walk up the line instead of jumping.
    const old = before.get(p.id)
    now.set(p.id, old && playing ? mix(old, to, 0.3) : to)
  }
  places.current = now
  const [bw, bh] = L.box
  const Store = STORES[sim.store]
  const own = L.stands.length === 4
  const named = skin === 'shop' ? (sim.store === 'streets' ? say.helper : say.who) : own ? null : ['head', 'slips'].includes(sim.store) || L.stands.length === 2 ? 'Program' : 'Database'
  const s = L.size
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      {Store ? <Store {...{ s: L.store, sim, say, skin, tall, mark }} /> : <Notebooks {...{ L, sim, skin, tall, mark }} />}
      {L.tailors.map((at, i) => (
        <g key={i} transform={`translate(${at.x} ${at.y})`}>
          <g transform={`scale(${tall ? s : s * 1.12})`}><Tailor busy={Boolean(sim.desks[i].who)} off={sim.dark > 0} asleep={sim.dark > 0 && sim.cutAt === null} skin={skin} time={sim.time} /></g>
          {named && !(tall && L.tailors.length === 2) && <text y={tall ? 40 : own ? 48 : 58} className={tall || own ? 's-small s-line' : 's-label'}>{named}</text>}
        </g>
      ))}
      <g pointerEvents="none">
        {sim.people.map((p) => {
          // The power is off, so the request that was half saved is lost.
          if (skin === 'computer' && sim.dark > 0 && p.phase === 'desk' && sim.desks[p.at].crossed) return null
          const q = now.get(p.id)
          // On phones people walk in and out inside the picture.
          const fade = tall && own ? (p.phase === 'in' ? p.t : p.phase === 'out' ? 1 - p.t : 1) : 1
          return <g key={p.id} transform={`translate(${q.x} ${q.y}) scale(${s})`} opacity={fade}><Person p={p} skin={skin} /></g>
        })}
      </g>
      {sim.dark > 0 && <rect width={bw} height={bh} fill={INK} opacity=".4" pointerEvents="none" />}
      {L.panels?.map((at, i) => <Panel key={i} {...{ at, sim, say, tall }} d={sim.desks[i]} />)}
    </svg>
  )
}
