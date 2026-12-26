import { bringing, layout, shelvesOf, tripAt, walker } from './layout.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const GREY = '#8d91a8'
const SKIN = '#8d5a3b'

// The colour, the name and the writer of each topic, for each view.
const topics = {
  cricket: { color: GREEN, shop: ['Cricket', 'Anbu'], computer: ['orders', 'Order app'] },
  cooking: { color: '#e0457b', shop: ['Cooking', 'Meena'], computer: ['reviews', 'Review app'] },
  notice: { color: BLUE, shop: ['Water news', 'Water office'], computer: ['prices', 'Price app'] },
  score: { color: '#b8600a', shop: ['Score', 'Anbu'], computer: ['score', 'Score app'] },
  paper: { color: '#8a4bd0', shop: ['Daily paper', 'Paper office'], computer: ['match', 'Score app'] },
  'cricket.chennai': { color: GREEN, shop: ['Cricket Chennai', 'Anbu'], computer: ['orders. new', 'Order app'] },
  'cricket.kolkata': { color: '#8a4bd0', shop: ['Cricket Kolkata', 'Ravi'], computer: ['orders. paid', 'Pay app'] },
  'cricket.adverts': { color: '#b8600a', shop: ['Cricket adverts', 'Kumar'], computer: ['orders. clicks', 'Click app'] },
  '*': { color: GREY, shop: ['All pages'], computer: ['everything'] },
}
const services = { notice: ['Website', 'App', 'Bill', 'Report'], 'cricket.chennai': ['Report', 'Mail', 'Stock', 'History'], half: ['Stock', 'Bill', 'Rating', 'Report'], usual: ['Mail', 'Stock', 'Bill', 'Rating'] }
const teamName = { C: 'Chennai store', M: 'Mumbai store' }
function homeName(sim, skin, h) {
  const topic = sim.writers[0].topic
  if (skin === 'shop') return `Home ${h.i + 1}`
  if (topic === 'paper' || topic === 'score') return `Phone ${h.i + 1}`
  return teamName[sim.likes[h.i]] ?? (services[sim.cfg.names ?? topic] ?? services.usual)[h.i]
}
const words = {
  shop: { middle: 'Shop', none: 'Nobody home', off: 'Not on list', missed: 'Missed', junk: 'Unwanted', late: 'Opens late', reads: 'Reads', has: 'Has', all: 'All cricket', only: 'Only', rest: 'Rests', write: 'Writes', bring: 'Sends', walk: 'Walks', give: 'Gives', knock: 'Knocks', home: 'Goes back', wait: 'wait' },
  computer: { middle: 'Broker', none: 'Down', off: 'Not on list', missed: 'Missed', junk: 'Unwanted', late: 'Slow', reads: 'Got it', has: 'Has', all: 'orders.*', only: 'Only', rest: 'Online', write: 'Has news', bring: 'Sends', walk: 'Sends', give: 'Waits for OK', knock: 'No answer', home: 'Has the OK', wait: 'wait' },
}

const Person = ({ color, walks, time, sad }) => {
  const leg = walks ? Math.sin(time * 11) * 6 : 0
  return (
    <g>
      <path d={`M-4 12L${-5 - leg} 25M4 12L${5 + leg} 25`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M-11 15v-10a11 10 0 0 1 22 0v10z" fill={color} stroke={INK} strokeWidth="1.400" />
      <circle cy="-11" r="9" fill={SKIN} stroke="#fff" strokeWidth="1" />
      <circle cx="1.500" cy="-12.600" r="1.300" fill="#fff" /><circle cx="6" cy="-12.600" r="1.300" fill="#fff" />
      <path d={sad ? 'M0-6q3-3 6 0' : 'M0-8q3 3 6 0'} stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" />
    </g>
  )
}
const Rack = ({ color, light }) => (
  <g stroke={INK} strokeWidth="1.600">{[-24, -8, 8].map((y) => <g key={y}><rect x="-24" y={y} width="48" height="15" rx="3" fill={color} /><circle cx="-16" cy={y + 7.500} r="2.800" fill={light} stroke="none" /><path d={`M-8 ${y + 7.5}h24`} strokeWidth="2" /></g>)}</g>
)

const number = (page) => `${page.team ?? ''}${page.id}`

// A page, or a message. The colour is its topic, and the letter says what it is about.
function Page({ page, shop, blank }) {
  const { color } = topics[page.topic]
  return shop
    ? <g><rect x="-15" y="-17" width="30" height="34" rx="2" fill="#fffdf4" stroke={INK} strokeWidth="1.500" /><path d="M-15-15a2 2 0 0 1 2-2h26a2 2 0 0 1 2 2v7h-30z" fill={color} /><path d="M-9 12h18" stroke={GREY} strokeWidth="1.500" />{!blank && <text y="6" className="s-small">{number(page)}</text>}</g>
    : <g><rect x="-17" y="-14" width="34" height="28" rx="4" fill="#fff" stroke={INK} strokeWidth="1.500" /><path d="M-15.500-12.500h31l-15.500 9z" fill={color} />{!blank && <text y="10" className="s-small">{number(page)}</text>}</g>
}

function Writer({ w, sim, L, skin }) {
  const shop = skin === 'shop'
  const say = words[skin]
  const base = L.writers[w.i]
  const at = walker(sim, L, w)
  const { color } = topics[w.topic]
  const walks = w.at === 'walk' || w.at === 'home'
  const one = L.tall && sim.writers.length === 1
  const name = topics[w.topic][skin][1]
  const out = at !== base
  const tone = w.at === 'knock' ? 's-bad' : 's-soft'
  const waits = w.at === 'give' && sim.slow?.home === w.route[w.stop]
  const state = shop && waits ? 'Waits' : say[w.at]
  return (
    <g opacity={w.opened ? 1 : 0.4}>
      {(!shop || !out) && <g transform={`translate(${base.x} ${base.y}) scale(${L.tall ? 0.85 : 1.15})`}>{shop ? <Person color={color} time={sim.time} /> : <Rack color={w.at === 'write' ? YELLOW : '#dbe3ff'} light={GREEN} />}</g>}
      {shop && !out && w.at === 'write' && <g transform={`translate(${base.x + (L.tall ? 24 : 34)} ${base.y + 4})`}><rect x="-11" y="-13" width="22" height="26" rx="2" fill="#fffdf4" stroke={INK} strokeWidth="1.400" /><path d={`M-6-5h${12 * Math.min(1, 1 - w.left / 1.2)}M-6 1h${12 * Math.max(0, Math.min(1, 1 - w.left / 0.6))}`} stroke={INK} strokeWidth="1.800" /></g>}
      {L.tall ? <text x={one ? 8 : base.x} y="17" className="s-small" style={one ? { textAnchor: 'start' } : undefined}>{name}{one && <tspan className={tone}>: {state}</tspan>}</text>
        : <><text x={base.x} y={base.y + 56} className="s-label">{name}</text><text x={base.x} y={base.y + 74} className={`s-small ${tone}`}>{w.opened ? state : 'Not here yet'}</text></>}
      {out && shop && <g transform={`translate(${at.x} ${at.y}) scale(${L.tall ? 0.85 : 1})`}><Person color={color} time={sim.time} walks={walks} sad={w.at === 'knock' || waits} /></g>}
      {out && w.page && w.at !== 'home' && <g transform={`translate(${at.x + (shop ? 22 : 0)} ${at.y + 2}) scale(${L.tall ? 0.85 : 1})`}><Page page={w.page} shop={shop} /></g>}
    </g>
  )
}

// The shop in the middle, with its shelves. A page that waits lies on its shelf.
function Middle({ sim, L, skin, moving }) {
  const say = words[skin]
  const shop = skin === 'shop'
  const { shop: S } = L
  return (
    <g>
      <rect x={S.x} y={S.y} width={S.w} height={S.h} rx={shop ? 6 : 16} fill={shop ? '#fbeed9' : '#eef1fb'} stroke={INK} strokeWidth="2.400" />
      <text {...S.title} className={L.tall ? 's-small' : 's-label'} style={{ textAnchor: 'start', stroke: 'none' }}>{say.middle}</text>
      {shelvesOf(sim).map((topic, i) => {
        const at = L.shelves[i]
        const pages = sim.desk.filter((d) => topic === '*' || d.page.topic === topic)
        const opened = topic === '*' || sim.writers.some((w) => w.topic === topic && w.opened)
        const { color, [skin]: [name] } = topics[topic]
        const parts = L.tall ? name.split(' ') : [name.replace('. ', '.')]
        const more = pages.length > 1 ? `${pages.length} ${say.wait}` : ''
        return (
          <g key={topic} opacity={opened ? 1 : 0.35}>
            <rect x={at.x} y={at.y} width={at.w} height={at.h} rx={shop ? 4 : 10} fill="#fff" stroke={INK} strokeWidth="1.600" strokeDasharray={opened ? undefined : '5 6'} />
            <rect x={at.x + 1} y={at.y + 1} width="6" height={at.h - 2} fill={color} />
            {parts.map((p, k) => <text key={p} x={at.x + 13} y={at.y + (L.tall ? (parts.length > 1 || more ? 23 : 32) + k * 17 : 24)} className="s-small" style={{ textAnchor: 'start' }}>{p}{more && !L.tall && <tspan className="s-bad">: {more}</tspan>}</text>)}
            {more && L.tall && <text x={at.x + 13} y={at.y + 40} className="s-small s-bad" style={{ textAnchor: 'start' }}>{more}</text>}
            {pages.slice(0, 4).map((d, k) => ({ d, k })).reverse().map(({ d, k }) => <g key={d.page.id} transform={`translate(${at.slot.x + k * 3} ${at.slot.y - k * 3}) scale(${L.tall ? 0.9 : 1.1})`}><Page page={d.page} shop={shop} blank={k > 0 || moving.some((m) => Math.abs(m.x - at.slot.x) < 32 && Math.abs(m.y - at.slot.y) < 34)} /></g>)}
          </g>
        )
      })}
    </g>
  )
}

const House = ({ open, lit }) => (
  <g stroke={INK} strokeWidth="1.800" strokeLinejoin="round">
    <path d="M-20 24v-26h40v26z" fill={open ? '#fff6dc' : '#c3c7d6'} /><path d="M-26 0L0-24L26 0z" fill={open ? '#d9743c' : GREY} />
    <rect x="-13" y="6" width="11" height="18" fill={open ? '#fff' : '#5d617a'} /><rect x="5" y="6" width="10" height="9" fill={lit ? YELLOW : open ? '#bcd3ff' : '#5d617a'} />
  </g>
)
const Phone = ({ open, lit }) => <g><rect x="-15" y="-25" width="30" height="50" rx="5" fill={INK} /><rect x="-12" y="-19" width="24" height="37" rx="2" fill={lit ? YELLOW : open ? '#fff' : '#5d617a'} />{open && <path d="M-6 5l4 4 8-9" fill="none" stroke={lit ? INK : GREY} strokeWidth="2.500" />}</g>

function Home({ h, sim, L, skin }) {
  const shop = skin === 'shop'
  const say = words[skin]
  const at = L.homes[h.i]
  const many = sim.homes.length > 4
  const Icon = !shop && ['paper', 'score'].includes(sim.writers[0].topic) ? Phone : House
  const slow = sim.slow?.home === h.i && (sim.trips.some((x) => x.home === h.i && x.at === 'door') || sim.writers.some((w) => w.at === 'give' && w.route[w.stop] === h.i))
  const [state, tone] = !h.on ? [say.off, 's-soft'] : !h.open ? [Icon === Phone ? 'No network' : say.none, 's-bad'] : slow ? [say.late, 's-bad'] : h.missed ? [`${say.missed} ${h.missed}`, 's-bad'] : h.unwanted ? [`${say.junk} ${h.unwanted}`, 's-bad'] : h.flash ? [say.reads, 's-good'] : ['', '']
  const list = h.got.slice(0, L.tall ? (many ? 2 : 3) : 4).map(number).join(', ')
  const lines = [[homeName(sim, skin, h), ''], [list && (L.tall ? list : `${say.has} ${list}`), ''], [state, tone]]
  const plural = h.wants.some((w) => w.endsWith('.*'))
  const wish = sim.likes[h.i] ? `${say.only} ${sim.likes[h.i]}` : plural ? say.all : ''
  const marks = !wish && new Set(sim.homes.flatMap((x) => x.wants)).size > 1 ? h.wants : []
  const x0 = L.tall ? at.x : at.x + 38
  const step = L.tall ? 18 : 19
  const y0 = L.tall ? at.y + 42 : at.y - (wish || marks.length ? 21 : 13)
  const style = L.tall ? undefined : { textAnchor: 'start' }
  return (
    <g>
      <g transform={`translate(${at.x} ${at.y}) scale(${L.size})`} opacity={h.on ? 1 : 0.5}>
        {shop || Icon === Phone ? <Icon open={h.open} lit={h.flash > 0} /> : <Rack color={h.flash ? YELLOW : h.open ? '#dbe3ff' : '#c3c7d6'} light={h.open ? GREEN : RED} />}
      </g>
      {lines.map(([text, c], k) => text && <text key={k} x={x0} y={y0 + k * step} className={`s-small ${c}`} style={style}>{text}</text>)}
      {wish && <text x={x0} y={y0 + 3 * step} className="s-small" style={{ ...style, fill: BLUE }}>{wish}</text>}
      {marks.map((topic, k) => <g key={topic} transform={`translate(${L.tall ? at.x + (k - (marks.length - 1) / 2) * 20 : x0 + 8 + k * 20} ${y0 + 3 * step - 5})`}><rect x="-7" y="-8" width="14" height="16" rx="1.500" fill="#fff" stroke={INK} strokeWidth="1.200" /><rect x="-6.500" y="-7.500" width="13" height="6" fill={topics[topic].color} /></g>)}
      {/* Copies that this home did not want: a pile that grows. */}
      {Array.from({ length: Math.min(6, h.unwanted) }, (_, k) => <rect key={k} x="-9" y="-3" width="18" height="6" rx="1" fill="#e8e2d2" stroke={GREY} strokeWidth="1.200" transform={`translate(${at.x + (k % 2) * 3} ${(L.tall ? 450 : at.y + 52) - k * 3.5}) rotate(${(k % 3) * 5 - 5})`} />)}
    </g>
  )
}

const Lens = () => <g><circle r="9" cx="-2" cy="-2" fill="#fff" fillOpacity=".8" stroke={BLUE} strokeWidth="3" /><path d="M5 5l9 9" stroke={BLUE} strokeWidth="4.500" strokeLinecap="round" /></g>

export function Stage({ sim, skin, step, tall }) {
  const L = layout(tall, sim)
  const shop = skin === 'shop'
  const size = tall ? 0.85 : 1
  const first = sim.desk[0]
  const trips = sim.trips.map((x) => ({ x, at: tripAt(sim, L, x) }))
  // Copies start on top of each other. Only the top one shows its number.
  const under = (k) => trips.some((o, i) => i > k && Math.abs(o.at.x - trips[k].at.x) < 30 && Math.abs(o.at.y - trips[k].at.y) < 32)
  return (
    <svg viewBox={`0 0 ${L.box[0]} ${L.box[1]}`} role="img" aria-label={step.title}>
      {sim.shop ? <Middle {...{ sim, L, skin }} moving={[...trips.map((x) => x.at), ...sim.writers.filter((w) => w.at === 'bring').map((w) => bringing(sim, L, w))]} /> : <path d={tall ? 'M20 296H360' : 'M612 40V440'} stroke="#c3c7d6" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />}
      {/* The list of the shop: a line to each home that gets copies. */}
      {sim.shop && sim.homes.map((h) => h.on && <path key={h.i} d={tall ? `M${L.homes[h.i].x} 254V296` : `M544 ${L.homes[h.i].y}H660`} stroke={h.open ? GREEN : RED} strokeWidth="3" strokeDasharray={h.open ? undefined : '4 6'} opacity=".55" />)}
      {sim.homes.map((h) => <Home key={h.i} {...{ h, sim, L, skin }} />)}
      {sim.shop && sim.keep && L.homes.map(({ box }, i) => {
        const n = sim.homes[i].box.length
        return <g key={i} transform={`translate(${box.x} ${box.y})`}><rect x="-20" y="-15" width="40" height="30" rx="3" fill={n ? YELLOW : '#fff'} stroke={n ? INK : GREY} strokeWidth="1.600" strokeDasharray={n ? undefined : '4 4'} />{n > 0 && <text y="5" className="s-small">×{n}</text>}</g>
      })}
      {sim.check > 0 && first && first.looks < sim.homes.length && <g transform={`translate(${L.homes[first.looks].box.x} ${L.homes[first.looks].box.y})`}><Lens /></g>}
      {sim.writers.map((w) => <Writer key={w.i} {...{ w, sim, L, skin }} />)}
      {sim.writers.map((w) => w.at === 'bring' && <g key={w.i} transform={`translate(${bringing(sim, L, w).x} ${bringing(sim, L, w).y}) scale(${size})`}><Page page={w.page} shop={shop} /></g>)}
      {trips.map(({ x, at }, k) => {
        const falls = x.at === 'drop'
        return (
          <g key={`${x.home}-${x.page.id}`} transform={`translate(${at.x} ${at.y}) scale(${size})`} opacity={falls || x.at === 'back' ? 1 - x.t * 0.7 : 1}>
            <g transform={falls ? `rotate(${-30 * x.t})` : undefined}><Page page={x.page} shop={shop} blank={falls || x.at === 'back' || under(k)} /></g>
            {falls && <path d="M-10-10l20 20M10-10l-20 20" stroke={RED} strokeWidth="4" strokeLinecap="round" />}
          </g>
        )
      })}
    </svg>
  )
}
