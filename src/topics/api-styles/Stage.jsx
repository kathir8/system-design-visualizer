import { KINDS, LIMIT } from './sim.js'
import { layout, mix, place } from './layout.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const PAPER = '#fff6dc'
const GREY = '#c3c7d6'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#b8600a']
const COLOUR = { book: '#2f62e8', pen: '#e0322b', colour: '#ffc931' }
const TILE = { w: 118, h: 100 }

const words = {
  shop: {
    home: 'Home', shop: 'Shop', school: 'School', page: 'Home', name: 'School shop',
    counter: { book: 'Books', pen: 'Pens', colour: 'Colours', list: 'Your list', codes: 'Store room', form: 'Orders by form' },
    sign: ['Ring a bell', 'Write a slip', 'Call out'], tries: ['Rings a bell', 'Shows a slip', 'Calls out'],
    ask: { book: 'Books', pen: 'Pens', colour: 'Colours' }, code: 'Code:', list: (n) => `List of ${n}`,
    write: 'Writes a list', form: 'Fills a form', wait: 'Waiting', part: (n, all) => `${n} of ${all}`, done: 'All here!',
    way: 'Wrong way!', tooLong: 'List too long', noBook: 'Not understood', noStamp: 'No stamp', limit: `At most ${LIMIT}`,
    lanes: ['Full sentences', 'Short codes'], callers: ['Shop 1', 'Shop 2'], from: 'Shop', to: 'Store room', book: 'Code book',
    full: ['Please send us', 'twenty pens', 'for our shelf'], tag: 'P20', same: 'Same code book: P20 = 20 pens', words: 'Asks in words',
  },
  computer: {
    home: 'Phone', shop: 'Server', school: 'Office', page: 'Web page', name: 'Server',
    counter: { book: '/books', pen: '/pens', colour: '/colours', list: '/graphql', codes: 'gRPC server', form: 'SOAP service' },
    ask: { book: 'GET /books', pen: 'GET /pens', colour: 'GET /colours' }, code: 'Call:', list: (n) => `Asks ${n} thing${n > 1 ? 's' : ''}`,
    write: 'Writes a query', form: 'Builds the XML', wait: 'Waiting', part: (n, all) => `${n} of ${all}`, done: 'All here!',
    way: 'Error 404', tooLong: 'Query too big', noBook: 'Call failed', noStamp: 'Not signed', limit: `At most ${LIMIT}`,
    lanes: ['Text (JSON)', 'gRPC'], callers: ['Server 1', 'Server 2'], from: 'Server 1', to: 'Server 2', book: 'Shared file',
    full: ['{', '"item": "pen",', '"count": 20 }'], tag: '08 02 10 14', same: 'Same file: 08 02 10 14 = 20 pens', words: 'Calls gRPC',
  },
}
// Before there is one rule, every address is written in a style of its own.
const NAMES = { book: 'books', pen: 'pens', colour: 'colours' }
const address = (kind, way) => [`/get${NAMES[kind][0].toUpperCase()}${NAMES[kind].slice(1)}`, `/${NAMES[kind]}/all`, `/fetch-${NAMES[kind]}`][way]

// One thing: a book, a pen or a box of colours. Things that nobody needs are grey.
function Item({ kind, spare }) {
  const fill = spare ? GREY : COLOUR[kind]
  const line = { stroke: spare ? '#6b708c' : INK, strokeWidth: 1.4, strokeLinejoin: 'round' }
  if (kind === 'book') return <g><rect x="-6" y="-8" width="12" height="16" rx="1.5" fill={fill} {...line} /><path d="M-3-8v16" {...line} /><rect x="-1" y="-4.5" width="5" height="3.5" fill="#fff" /></g>
  if (kind === 'pen') return <g transform="rotate(35)"><path d="M-2.6-9h5.2v13l-2.6 5-2.6-5z" fill={fill} {...line} /><path d="M-2.6 4h5.2" {...line} /></g>
  return <g>{['#e0322b', '#1c9a6c', '#2f62e8'].map((c, i) => <path key={c} d={`M${-6 + i * 4.5} 0v-6l1.6-3 1.6 3v6z`} fill={spare ? '#dfe2ec' : c} {...line} strokeWidth="1" />)}<rect x="-8" y="-1" width="16" height="9" rx="1.5" fill={fill} {...line} /></g>
}

const Grid = ({ list, cols, step, high = step * 1.15, needed = list.length }) => {
  const rows = Math.ceil(list.length / cols)
  return list.map((kind, i) => {
    const row = Math.floor(i / cols)
    const inRow = row === rows - 1 ? list.length - row * cols : cols
    return <g key={i} transform={`translate(${((i % cols) - (inRow - 1) / 2) * step} ${(row - (rows - 1) / 2) * high}) scale(${step / 18})`}><Item kind={kind} spare={i >= needed} /></g>
  })
}

const Face = ({ sad }) => <g><circle r="11" fill="#8d5a3b" stroke="#fff" strokeWidth="1" /><path d={sad ? 'M-4-1v1.5M4-1v1.5M-4 7q4-5 8 0' : 'M-4-1v1.5M4-1v1.5M-4 4q4 4 8 0'} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></g>

const Worker = ({ busy }) => (
  <g>
    <path d="M-21 34a21 25 0 0 1 42 0z" fill="#b8600a" stroke={INK} strokeWidth="1.8" />
    <circle r="13" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d="M-5-6v3M5-6v3M-5 4q5 4 10 0" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    {busy && <path d="M-20 22l-8-12M20 22l8-12" stroke="#8d5a3b" strokeWidth="6" strokeLinecap="round" />}
  </g>
)

const Rack = ({ busy }) => (
  <g>{[-18, -1, 16].map((y) => <g key={y}><rect x="-26" y={y} width="52" height="15" rx="3" fill={busy ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.8" /><circle cx="-18" cy={y + 7.5} r="3" fill={GREEN} /><path d={`M-9 ${y + 7.5}h26`} stroke={INK} strokeWidth="2" /></g>)}</g>
)

// How somebody asks in the shop before there is one rule: a bell, a slip or a call.
const Way = ({ way }) => (
  <g stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
    {way === 0 ? <g><path d="M-8 5q3-3 3-9a5 5 0 0 1 10 0q0 6 3 9z" fill={YELLOW} /><circle cy="7" r="2" fill={INK} /></g>
      : way === 1 ? <g><rect x="-7" y="-9" width="14" height="17" rx="1.5" fill="#fff" /><path d="M-4-4h8M-4 0h8M-4 4h5" /></g>
      : <g><path d="M-10-8h20v12h-12l-5 5v-5h-3z" fill="#fff" /><path d="M-5-4h10M-5 0h7" /></g>}
  </g>
)

const Slip = ({ lines }) => <g><rect x="-9" y="-12" width="18" height={Math.min(34, 10 + lines * 2.4)} rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.5" />{Array.from({ length: Math.min(9, lines) }, (_, i) => <path key={i} d={`M-5 ${-8 + i * 2.8}h10`} stroke={BLUE} strokeWidth="1.3" />)}</g>
const Tag = ({ text }) => <g><rect x="-13" y="-8" width="26" height="16" rx="3" fill={YELLOW} stroke={INK} strokeWidth="1.5" />{text && <path d="M-8 0h3M-2 0h3M4 0h4" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />}</g>
const Book = () => <g><path d="M-16-10q8-4 16 1q8-5 16-1v20q-8-4-16 1q-8-5-16-1z" fill={YELLOW} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" /><path d="M0-9v20M-12-4h8M-12 1h8M4-4h8M4 1h8" stroke={INK} strokeWidth="1.5" /></g>

const Form = ({ stamp, checked = 0 }) => (
  <g>
    <rect x="-16" y="-22" width="32" height="44" rx="2" fill="#fff" stroke={INK} strokeWidth="1.6" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M-11 ${-16 + i * 6}h15`} stroke="#6b708c" strokeWidth="1.8" />{checked > i / 5 && <path d={`M7 ${-16 + i * 6}l2 2 4-4`} fill="none" stroke={GREEN} strokeWidth="1.8" />}</g>)}
    {stamp ? <g><circle cx="6" cy="15" r="5.5" fill="#fbe3e1" stroke={RED} strokeWidth="1.8" /><path d="M3 15h6" stroke={RED} strokeWidth="1.8" /></g> : <circle cx="6" cy="15" r="5.5" fill="none" stroke="#8d91a8" strokeWidth="1.4" strokeDasharray="2.5 2.5" />}
  </g>
)

const Cross = ({ r = 8 }) => <path d={`M${-r} ${-r}l${r * 2} ${r * 2}M${r} ${-r}l${-r * 2} ${r * 2}`} stroke={RED} strokeWidth="5" strokeLinecap="round" />

// What the learner reads at one home, and how the people there feel.
function look(h, sim, say) {
  const { trip, order, phase } = h
  const late = phase === 'line' && order && sim.time - order.since > 6
  if (!trip) return {}
  const asked = trip.asks.length
  switch (phase) {
    case 'write': return { text: sim.counters[trip.counter].style === 'form' ? say.form : say.write }
    case 'go': {
      const { style } = sim.counters[trip.counter]
      if (!sim.same) return { text: say.tries ? say.tries[trip.way] : address(trip.kind, trip.way) }
      if (style === 'list') return { text: say.list(asked) }
      if (style === 'codes') return { text: h.book ? `${say.code} ${NAMES[trip.kind]}` : say.words }
      return { text: style === 'form' ? say.wait : say.ask[trip.kind] }
    }
    case 'line': case 'served': case 'back': return { text: say.wait, wait: true, sad: late }
    case 'show': return { text: say.part(h.got.length, order.all) }
    case 'done': return { text: say.done, good: true }
    default: return { text: say[trip.answer], bad: true, sad: true }
  }
}

function Home({ h, sim, L, skin }) {
  const say = words[skin]
  const v = look(h, sim, say)
  const name = h.name === 'shop' ? say.shop : `${h.name ? say[h.name] : say.home} ${h.i + 1}`
  const at = L.homes[h.i]
  const tone = v.bad ? 's-bad' : v.good ? 's-good' : ''
  const below = (TILE.h / 2 - (sim.spare ? 0 : 32)) * L.size
  const cols = h.got.length > 6 ? 5 : h.got.length === 4 ? 2 : 3
  const step = h.got.length > 6 ? 11 : 18
  const low = sim.spare ? 0 : 1 // no room is needed for things that nobody needs
  const cloth = CLOTHES[h.who % 5]
  const inShop = skin === 'shop'
  return (
    <g transform={`translate(${at.x} ${at.y + low * 14 * L.size})`}>
      <g transform={`scale(${L.size}) translate(${-TILE.w / 2} ${-TILE.h / 2})`}>
        {inShop ? (
          <g>
            <rect x="6" y="24" width="42" height="38" fill={h.name === 'school' ? '#ffe9a8' : '#fbe7d3'} stroke={INK} strokeWidth="1.8" />
            <path d="M0 26L27 3l27 23z" fill={h.name === 'shop' ? BLUE : h.name === 'school' ? '#b8600a' : RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M13 62v-9a14 13 0 0 1 28 0v9z" fill={cloth} /><g transform="translate(27 38)"><Face sad={v.sad} /></g>
            <rect x="58" y="54" width="58" height="8" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.5" />
            <g transform="translate(87 32)"><Grid list={h.got} cols={cols} step={step} /></g>
          </g>
        ) : (
          <g>
            <rect y="2" width="118" height="61" rx="8" fill={INK} />
            <rect x="4" y="6" width="110" height="53" rx="4" fill={h.trip ? '#fff' : '#e6e9f5'} />
            <rect x="4" y="6" width="110" height="8" rx="3" fill={YELLOW} />
            <g transform="translate(23 37)">
              {v.good ? <path d="M-11 0l8 8 15-16" fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                : v.bad ? <Cross />
                : v.wait || h.phase === 'go' ? <circle r="8" fill="none" stroke={BLUE} strokeWidth="4" strokeDasharray="34 17" transform={`rotate(${(sim.time * 300) % 360})`} />
                : <rect x="-12" y="-6" width="24" height="12" rx="6" fill={h.trip ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.4" />}
            </g>
            <g transform="translate(78 37)"><Grid list={h.got} cols={cols} step={step} /></g>
          </g>
        )}
        {h.pile.length > 0 && (
          <g>
            <rect x="1" y="69" width="116" height="24" rx="4" fill="#fbe3e1" stroke={RED} strokeWidth="1.5" strokeDasharray="4 3" />
            <g transform="translate(59 81)"><Grid list={h.pile} cols={9} step={12.4} needed={0} /></g>
          </g>
        )}
      </g>
      {L.tall ? (
        <><text y={below + 12} className="s-small s-line">{name}</text>{v.text && <text y={below + 25} className={`s-small s-line ${tone}`}>{v.text}</text>}</>
      ) : <text y={below + 15} className="s-label">{name}{v.text && <tspan className={tone}>: {v.text}</tspan>}</text>}
    </g>
  )
}

// Somebody on the way, or a message on the way.
function Walker({ h, at, sim, L, skin }) {
  const { trip, phase } = h
  const { style } = sim.counters[trip.counter]
  const home = phase === 'back'
  const fine = trip.answer === 'ok'
  const cols = trip.bag?.length > 6 ? 5 : 2
  const load = home ? (fine ? null : <Cross r={6} />)
    : !sim.same ? (skin === 'shop' ? <Way way={trip.way} /> : null)
    : style === 'list' ? <Slip lines={trip.asks.length} />
    : style === 'form' ? <g transform="scale(.8)"><Form stamp={h.stamp} /></g>
    : style === 'codes' ? (h.book ? <Tag text /> : <path d="M-6-7a6 6 0 1 1 8 6q-2 1-2 5M0 10v.5" fill="none" stroke={RED} strokeWidth="4" strokeLinecap="round" />) : null
  const things = home && fine && <Grid list={trip.bag} cols={cols} step={cols === 5 ? 11 : 15} needed={trip.asks.length} />
  const rows = things ? Math.ceil(trip.bag.length / cols) : 0
  const wide = cols === 5 ? 62 : 38
  const high = rows * (cols === 5 ? 13 : 18) + 6
  return (
    <g transform={`translate(${at.x} ${at.y}) scale(${L.small})`}>
      {skin === 'shop' ? (
        <g>
          <g transform="translate(0 -14)"><path d="M-13 32a13 19 0 0 1 26 0z" fill={CLOTHES[h.who % 5]} stroke="#fff" strokeWidth="1" /><Face sad={(home && !fine) || (phase === 'line' && sim.time - h.order.since > 6)} /></g>
          {load && <g transform="translate(25 0)">{load}</g>}
          {things && <g transform={`translate(${wide / 2 + 8} ${20 - high / 2})`}><path d={`M-8 ${-high / 2}q8-12 16 0`} fill="none" stroke="#7a4a1f" strokeWidth="2.4" /><rect x={-wide / 2} y={-high / 2} width={wide} height={high} rx="5" fill="#f3d9b0" stroke="#7a4a1f" strokeWidth="1.8" />{things}</g>}
        </g>
      ) : things ? (
        <g><rect x={-wide / 2 - 3} y={-high / 2 - 3} width={wide + 6} height={high + 6} rx="4" fill="#d9f3e9" stroke={INK} strokeWidth="1.8" />{things}</g>
      ) : (
        <g>{home ? <g><rect x="-17" y="-12" width="34" height="24" rx="3" fill="#fbe3e1" stroke={INK} strokeWidth="1.8" />{load}</g>
          : load && style !== 'sets' ? <g><rect x="-20" y="-22" width="40" height="44" rx="4" fill="#eef1fb" stroke={INK} strokeWidth="1.6" /><g transform={style === 'list' ? 'translate(0 -4)' : undefined}>{load}</g></g>
          : <g><rect x="-17" y="-12" width="34" height="24" rx="3" fill="#fff" stroke={INK} strokeWidth="1.8" /><path d="M-16-11l16 13 16-13" fill="none" stroke={INK} strokeWidth="1.8" /></g>}</g>
      )}
    </g>
  )
}

// Four things of one kind, packed already.
const Pack = ({ kind, skin }) => <g><rect x="-17" y="-11" width="34" height="22" rx="3" fill={skin === 'shop' ? '#f3d9b0' : '#d9f3e9'} stroke={INK} strokeWidth="1.5" /><Grid list={[kind, kind, kind, kind]} cols={4} step={7.6} /></g>

// A shelf with single things, or with ready sets.
const Shelf = ({ w, kind, ready, skin, k = 1 }) => {
  const n = Math.max(1, Math.floor(w / ((ready ? 42 : 19) * k)))
  return <g>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(w / n) * (i + 0.5)} ${-12 * k}) scale(${k})`}>{ready ? <Pack kind={kind} skin={skin} /> : <Item kind={kind ?? KINDS[i % 3]} />}</g>)}<path d={`M0 0h${w}`} stroke={skin === 'shop' ? '#7a4a1f' : '#8d91a8'} strokeWidth="3.4" strokeLinecap="round" /></g>
}

function Counter({ c, r, sim, L, skin }) {
  const say = words[skin]
  const { x, y, w, h } = r
  const { tall } = L
  const strip = tall ? 20 : 27
  const Who = skin === 'shop' ? Worker : Rack
  const b = c.busy
  const guest = b && sim.homes[b.home]
  const big = sim.counters.length === 1
  const title = !sim.same && skin === 'computer' ? address(c.kind, c.way) : say.counter[c.style === 'sets' ? c.kind : c.style]
  const part = b ? 1 - b.left / b.time : 0
  let body
  if (!big) {
    const t = tall ? { who: [w * 0.22, 46, 0.62], shelf: w * 0.44, y1: 45, y2: 70, table: [76, 18], k: 0.72 } : { who: [46, 62, 1], shelf: 88, y1: 63, y2: 97, table: [104, 27], k: 1 }
    const wide = w - t.shelf - 8
    const list = c.style === 'list'
    body = (
      <>
        <g transform={`translate(${t.who[0]} ${t.who[1]}) scale(${t.who[2]})`}><Who busy={Boolean(b)} /></g>
        {[t.y1, t.y2].map((at, i) => <g key={at} transform={`translate(${t.shelf} ${at})`}><Shelf w={wide} kind={list ? null : c.kind} ready={!list} skin={skin} k={t.k} /></g>)}
        <rect x="6" y={t.table[0]} width={w - 12} height={t.table[1]} rx="3" fill={skin === 'shop' ? '#e2b987' : '#eef1fb'} stroke={INK} strokeWidth="1.5" />
        {!sim.same && skin === 'shop' ? <text x={w / 2} y={t.table[0] + (tall ? 13.5 : 18)} className="s-small">{say.sign[c.way]}</text>
          : b?.answer === 'ok' && <g transform={`translate(${w / 2} ${t.table[0] + t.table[1] / 2}) scale(${tall ? 0.72 : 1})`}>{list ? <Grid list={b.bag.slice(0, b.picked)} cols={5} step={18} /> : <Pack kind={b.bag[0]} skin={skin} />}</g>}
      </>
    )
  } else {
    const t = tall ? { who: [186, 62, 0.95], shelf: [10, 112], ys: [52, 82, 112], table: [122, 42], k: 0.95, side: [36, 74], text: 186 } : { who: [128, 218, 1.35], shelf: [16, 224], ys: [70, 112, 154], table: [272, 62], k: 1.25, side: [50, 222], text: 362 }
    const mid = t.table[0] + t.table[1] / 2
    const shown = b?.answer === 'ok' ? (c.style === 'list' ? b.bag.slice(0, b.picked) : c.style === 'form' && part < 0.8 ? [] : b.bag) : []
    const many = b?.bag?.length > 7
    const rule = sim.limit && c.style === 'list'
    const step = many ? 17 : tall ? 20 : 26
    const text = !b ? null : b.answer === 'ok' ? (c.style === 'list' ? say.part(b.picked, b.bag.length) : null) : say[b.answer]
    body = (
      <>
        {t.ys.map((at, i) => <g key={at} transform={`translate(${t.shelf[0]} ${at})`}><Shelf w={t.shelf[1]} kind={KINDS[i]} ready={c.style === 'codes'} skin={skin} k={t.k} /></g>)}
        <g transform={`translate(${t.who[0]} ${t.who[1]}) scale(${t.who[2]})`}><Who busy={Boolean(b)} /></g>
        <rect x="10" y={t.table[0]} width={w - 20} height={t.table[1]} rx="4" fill={skin === 'shop' ? '#e2b987' : '#eef1fb'} stroke={INK} strokeWidth="1.6" />
        {c.style === 'form' && b && <g transform={`translate(${tall ? 44 : 52} ${mid - (tall ? 0 : 8)}) scale(${tall ? 0.95 : 1.7})`}><Form stamp={guest.stamp} checked={part} /></g>}
        {shown.length > 0 && <g transform={`translate(${c.style === 'form' ? w * 0.62 : w / 2} ${mid})`}><Grid list={shown} cols={7} step={step} high={step * 1.1} /></g>}
        {c.style === 'codes' && <g transform={`translate(${tall ? 230 : 208} ${tall ? 62 : 222}) scale(${tall ? 0.9 : 1.3})`}><Book /></g>}
        {c.style === 'codes' && <text x={tall ? 212 : 208} y={tall ? 112 : 256} className="s-small s-line">{say.book}</text>}
        {text && <text x={rule ? w * 0.28 : w / 2} y={t.text} className={`s-label ${b.answer === 'ok' ? '' : 's-bad'}`}>{text}</text>}
        {rule && <g transform={`translate(${w * 0.74} ${t.text - 5})`}><rect x="-44" y="-13" width="88" height="24" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.5" /><text y="4" className="s-small">{say.limit}</text></g>}
      </>
    )
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="8" fill={skin === 'shop' ? '#fffdf6' : '#fff'} stroke={INK} strokeWidth="2.4" />
      <path d={`M0 ${strip}V8q0-8 8-8h${w - 16}q8 0 8 8v${strip - 8}z`} fill={skin === 'shop' ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.8" />
      <text x={w / 2} y={strip - (tall ? 5.5 : 8)} className={tall ? 's-small' : 's-label'} style={{ stroke: 'none' }}>{title}</text>
      {body}
    </g>
  )
}

// The sheet or the short code that goes along the wire.
function Note({ n, codes, say, scale }) {
  const part = n.phase === 'write' ? Math.min(1, 1 - n.left / 1.7) : 1
  if (codes) {
    const text = say.tag
    const w = text.length * 7 + 16
    return <g transform={`scale(${scale})`}><rect x={-w / 2} y="-12" width={w} height="24" rx="4" fill={YELLOW} stroke={INK} strokeWidth="1.7" /><text y="4.5" className="s-small">{text}</text></g>
  }
  return <g transform={`scale(${scale})`}><rect x="-58" y="-31" width="116" height="62" rx="3" fill="#fff" stroke={INK} strokeWidth="1.7" />{say.full.map((l, i) => part > i / 3 && <text key={l} y={-12 + i * 18} className="s-small">{l}</text>)}</g>
}

// The code for what was just sold: B4 is four books. In Computer view it is the same message as in step 7, on two lines.
function Order({ n, skin }) {
  const { kind, count } = n.what
  if (skin === 'shop') return <g><rect x="-17" y="-12" width="34" height="24" rx="4" fill={YELLOW} stroke={INK} strokeWidth="1.7" /><text y="4.5" className="s-small">{kind[0].toUpperCase()}{count}</text></g>
  return <g><rect x="-24" y="-17" width="48" height="34" rx="4" fill={YELLOW} stroke={INK} strokeWidth="1.7" /><text y="-2.5" className="s-small">08 0{KINDS.indexOf(kind) + 1}</text><text y="12" className="s-small">10 0{count}</text></g>
}

const Reply = ({ skin, what = { kind: 'pen', count: 3 } }) => (skin === 'shop' ? <g><rect x="-21" y="-12" width="42" height="24" rx="3" fill="#d9a86a" stroke={INK} strokeWidth="1.8" /><Grid list={Array(what.count).fill(what.kind)} cols={4} step={what.count > 3 ? 9.6 : 12} /></g> : <g><rect x="-17" y="-11" width="34" height="22" rx="3" fill="#7ed9b5" stroke={INK} strokeWidth="1.8" /><path d="M-7 0l5 5 9-10" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" /></g>)

const along = (n) => ({ write: 0, go: n.t, wait: 1, read: 1, pack: 1, back: 1 - n.t }[n.phase])

// The shop and its store room, with a wire between them. Notes go above the wire, things come back below it.
function Lane({ l, sim, skin, tall }) {
  const say = words[skin]
  const mixed = sim.lanes.some((x) => !x.codes)
  const Who = skin === 'shop' ? Worker : Rack
  const box = tall ? { x: 3, y: l.i ? 224 : 4, w: 374, h: l.i ? 212 : 214 } : { x: 8, y: 8 + l.i * 236, w: 844, h: 228 }
  const g = tall ? { left: 40, right: 334, y: l.i ? 104 : l.codes ? 136 : 164, from: 74, to: 300, k: 1, note: 0.92, up: 34 } : { left: 86, right: 758, y: 128, from: 150, to: 694, k: 1.35, note: 1.35, up: 46 }
  const half = l.codes ? 46 * g.note : 60 * g.note
  const x = (t) => g.from + half + (g.to - g.from - half * 2) * t
  const busy = l.notes.some((n) => ['read', 'pack'].includes(n.phase))
  const title = `${mixed ? say.lanes[l.codes ? 1 : 0] : say.callers[l.i]}. Done: ${l.done}`
  const names = mixed ? [say.from, say.to] : [say.callers[l.i], skin === 'shop' ? say.to : 'Server 3']
  return (
    <g transform={`translate(${box.x} ${box.y})`}>
      {tall && !l.i ? <path d={`M8 0h244q8 0 8 8v92h106q8 0 8 8v${box.h - 116}q0 8-8 8H8q-8 0-8-8V8q0-8 8-8z`} fill="#fff" stroke={INK} strokeWidth="2.2" /> : <rect width={box.w} height={box.h} rx="9" fill="#fff" stroke={INK} strokeWidth="2.2" />}
      <path d={tall && l.i ? 'M0 22V8q0-8 8-8h358q8 0 8 8v14z' : `M0 ${tall ? 22 : 28}V8q0-8 8-8h${(tall ? 260 : box.w) - 16}q8 0 8 8v${tall ? 14 : 20}z`} fill={l.codes ? YELLOW : '#e6e9f5'} stroke={INK} strokeWidth="1.6" />
      <text x={(tall ? (l.i ? 374 : 260) : box.w) / 2} y={tall ? 16 : 20} className={tall ? 's-small' : 's-label'} style={{ stroke: 'none' }}>{title}</text>
      <path d={`M${g.from - 8} ${g.y}H${g.to + 8}`} stroke={skin === 'shop' ? '#b08a5c' : '#b4bdd9'} strokeWidth="4" strokeLinecap="round" />
      {[g.left, g.right].map((at, i) => (
        <g key={at}>
          <g transform={`translate(${at} ${g.y - 10}) scale(${g.k * (skin === 'shop' ? 1 : 0.9)})`}><Who busy={i ? busy : l.notes.some((n) => n.phase === 'write')} /></g>
          <text x={at} y={g.y + (tall ? 42 : 58)} className="s-small s-line">{names[i]}</text>
          {l.codes && <g transform={`translate(${tall ? at : i ? at - 92 : at + 92} ${g.y + (tall ? 63 : 66)}) scale(${tall ? 1 : 1.3})`}><Book /></g>}
        </g>
      ))}
      {l.codes && <text x={(g.left + g.right) / 2} y={g.y + (tall ? 68 : 71)} className={tall ? 's-small' : 's-label'}>{say.same}</text>}
      {l.notes.filter((n) => n.phase !== 'wait' && !(n.phase === 'read' && l.codes && l.notes.some((x) => x.phase === 'go' && x.t > 0.5))).map((n) => {
        const back = n.phase === 'back' || n.phase === 'pack'
        const at = back ? g.from + 24 + (g.to - g.from - 48) * along(n) : x(along(n))
        return <g key={n.id} transform={`translate(${at} ${g.y + (back ? (tall ? 20 : 26) : -g.up * (l.codes ? 0.62 : 1))})`}>{back ? <g transform={`scale(${g.k})`}><Reply skin={skin} /></g> : <Note n={n} codes={l.codes} say={say} scale={g.note} />}</g>
      })}
      {l.notes.filter((n) => n.phase === 'wait').map((n, i) => <circle key={n.id} cx={g.to - i * 14} cy={g.y - 34} r="5" fill={YELLOW} stroke={INK} strokeWidth="1.5" />)}
    </g>
  )
}

// The store room beside the counters, in the picture that shows all three styles.
function Store({ l, L, skin }) {
  const say = words[skin]
  const { x, y, w, h } = L.store
  const { tall } = L
  const Who = skin === 'shop' ? Worker : Rack
  const [a, b] = L.wire
  return (
    <g>
      <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke={skin === 'shop' ? '#b08a5c' : '#b4bdd9'} strokeWidth="4" strokeLinecap="round" />
      <g transform={`translate(${x} ${y})`}>
        <rect width={w} height={h} rx="8" fill={skin === 'shop' ? '#fffdf6' : '#fff'} stroke={INK} strokeWidth="2.4" />
        <path d={`M0 ${tall ? 20 : 27}V8q0-8 8-8h${w - 16}q8 0 8 8v${tall ? 12 : 19}z`} fill={skin === 'shop' ? '#e2c9a6' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" />
        <text x={w / 2} y={tall ? 14.5 : 19} className={tall ? 's-small' : 's-label'} style={{ stroke: 'none' }}>{say.counter.codes}</text>
        {(tall ? [50, 80] : [66, 106, 146]).map((at, i) => <g key={at} transform={`translate(${tall ? 10 : 14} ${at})`}><Shelf w={tall ? 92 : w - 28} kind={KINDS[i]} skin={skin} k={tall ? 0.95 : 1.15} /></g>)}
        <g transform={`translate(${tall ? 150 : w / 2} ${tall ? 50 : 194}) scale(${tall ? 0.85 : 1.1})`}><Who busy={l.notes.some((n) => ['read', 'pack'].includes(n.phase))} /></g>
        <g transform={`translate(${tall ? 214 : w / 2 - 38} ${tall ? 45 : 262})`}><Book /></g>
        <text x={tall ? 214 : w / 2 + 24} y={tall ? 78 : 267} className="s-small">{say.book}</text>
      </g>
      {l.notes.filter((n) => n.phase === 'go' || n.phase === 'back').map((n) => {
        // On phones the wire is short, so two notes one after the other go side by side.
        const at = tall ? mix({ x: a.x, y: a.y - 6 }, { x: b.x, y: b.y + 8 }, along(n)) : mix({ x: a.x + 24, y: a.y }, { x: b.x - 24, y: b.y }, along(n))
        const off = n.phase === 'back' ? 1 : -1
        return <g key={n.id} transform={`translate(${at.x + (tall ? off * (n.id % 2 ? 32 : 74) : 0)} ${at.y + (tall ? 0 : off * 26)}) scale(${tall ? 0.76 : 1})`}>{n.phase === 'back' ? <Reply skin={skin} what={n.what} /> : <Order n={n} skin={skin} />}</g>
      })}
    </g>
  )
}

export function Stage({ sim, skin, step, tall }) {
  const inside = !sim.homes.length // only the shop and its store room
  const L = layout(tall, sim)
  const out = sim.homes.filter((h) => ['go', 'line', 'served', 'back'].includes(h.phase))
  const road = tall || inside ? null : { x: 172, w: L.counters[0].x - 180 }
  return (
    <svg viewBox={`0 0 ${L.box[0]} ${L.box[1]}`} role="img" aria-label={step.title}>
      {inside ? sim.lanes.map((l) => <Lane key={l.i} {...{ l, sim, skin, tall }} />) : (
        <>
          {road && <rect x={road.x} y="6" width={road.w} height="468" rx="10" fill={skin === 'shop' ? '#eceae4' : '#e8edfb'} />}
          {tall && <rect x="4" y={L.counters[0].y + L.counters[0].h + 4} width="372" height={302 - L.counters[0].y - L.counters[0].h - 4} rx="8" fill={skin === 'shop' ? '#eceae4' : '#e8edfb'} />}
          {tall && sim.counters.length === 3 && <g><path d="M4 12q0-8 8-8h236q8 0 8 8v88H4z" fill={skin === 'shop' ? '#fff' : '#dbe3ff'} stroke={INK} strokeWidth="2.2" />{skin === 'shop' && Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${4 + i * 21} 74h21v16a10.5 8 0 0 1-21 0z`} fill={i % 2 ? '#fff' : RED} stroke={INK} strokeWidth="1.2" />)}<text x="130" y="46" className="s-label" style={{ stroke: 'none' }}>{words[skin].name}</text>{[[30, 'book'], [54, 'pen'], [206, 'colour'], [230, 'book']].map(([x, kind]) => <g key={x} transform={`translate(${x} 41) scale(1.3)`}><Item kind={kind} /></g>)}</g>}
          {sim.counters.map((c) => <Counter key={c.i} r={L.counters[c.i]} {...{ c, sim, L, skin }} />)}
          {sim.lanes.map((l) => <Store key={l.i} {...{ l, L, skin }} />)}
          {sim.homes.map((h) => <Home key={h.i} {...{ h, sim, L, skin }} />)}
          {out.map((h) => <Walker key={h.i} at={place(h, L)} {...{ h, sim, L, skin }} />)}
        </>
      )}
    </svg>
  )
}
