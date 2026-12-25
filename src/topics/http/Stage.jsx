import { useRef } from 'react'
import { LINES, REPLY_LINES } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const PAPER = '#fff6dc'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#b8600a', '#2a86b8']
const THINGS = ['Rice', 'Sugar', 'Dal', 'Salt', 'Oil', 'Tea']
const TILE = { w: 100, h: 84 }

const words = {
  shop: {
    home: 'Home', shop: 'Shop', rest: 'Resting', read: 'Reading', write: 'Writing', puzzled: 'What?', book: 'Order book', day: 'day',
    ask: 'Slip', reply: 'Reply', askRows: ['What to do', 'Where', 'Note', 'List'], replyRows: ['How it went', 'Note', 'Paper'],
    writing: 'Writing', waiting: 'Waiting', 0: 'Got nothing', 200: 'Done', 201: 'Done', 204: 'Done', 401: 'Who are you?', 404: 'Not in the book', 409: 'Book is full', 500: 'Shop trouble',
    method: { NEW: 'NEW', SHOW: 'SHOW', CHANGE: 'CHANGE', ADD: 'CHANGE', AGAIN: 'WRITE AGAIN', CANCEL: 'CANCEL' },
    where: (no) => (no ? `Order ${no}` : 'Order book'), who: 'From Home 1', nobody: 'No name', kind: 'Kind: order', noKind: 'Nothing', gate: 'Gate',
  },
  computer: {
    home: 'Phone', shop: 'Server', rest: 'Waiting', read: 'Working', write: 'Writing', puzzled: 'What?', book: 'Orders', day: 'day',
    ask: 'Request', reply: 'Response', askRows: ['Method', 'Address', 'Header', 'Body'], replyRows: ['Status', 'Header', 'Body'],
    writing: 'Writing', waiting: 'Waiting', 0: 'No answer', 200: '200 OK', 201: '201 Created', 204: '204 No Content', 401: '401 Unauthorized', 404: '404 Not Found', 409: '409 Conflict', 500: '500 Server Error',
    method: { NEW: 'POST', SHOW: 'GET', CHANGE: 'PATCH', ADD: 'PATCH', AGAIN: 'PUT', CANCEL: 'DELETE' },
    where: (no) => (no ? `/orders/${no}` : '/orders'), who: 'Cookie: Phone 1', nobody: 'No cookie', kind: 'Type: order', noKind: 'None', gate: 'Blocked',
  },
}

const list = (items, more = '') => (items ? Object.entries(items).map(([k, kg]) => `${k[0].toUpperCase()}${k.slice(1)} ${more ? `+${kg}` : kg} kg`).join(', ') : '')
const good = (code) => code >= 200 && code < 300
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Left = ({ x, y, size = 14, soft, bad, children }) => (
  <text x={x} y={y} className={`s-small${soft ? ' s-soft' : bad ? ' s-bad' : ''}`} style={{ textAnchor: 'start', fontSize: size }}>{children}</text>
)

// Wide picture for laptops, tall picture for phones. Same story, same parts.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, n, papers, talk) {
  if (tall) {
    const gap = 372 / n
    const size = Math.min(1, (gap - 10) / 104)
    return {
      box: [380, 440], size,
      shop: { x: 4, y: 4, w: 266, h: 152 }, keeper: { x: 40, y: 58, s: 0.8 }, book: { x: 84, y: 22, w: 178, line: 21 },
      homes: papers ? [{ x: 56, y: 344 }] : Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: 398 - (TILE.h / 2) * size })),
      door: (h) => ({ x: h.x, y: h.y - (TILE.h / 2) * size - 20 }),
      size1: 1,
      front: papers ? { x: 56, y: 190 } : { x: 110, y: talk ? 212 : 182 },
      out: papers ? { x: 56, y: 190 } : { x: 60, y: talk ? 212 : 182 },
      slot: (i) => ({ x: papers ? 56 : 110 + (i + 1) * (talk ? 50 : 38), y: papers ? 190 : talk ? 212 : 182 }),
      side: papers ? 0 : 13,
      sheets: papers === 2 ? [{ x: 112, y: 166, w: 129, row: 56 }, { x: 246, y: 166, w: 130, row: 56 }] : [{ x: 116, y: 166, w: 256, row: 48 }],
      wish: { x: 190, y: 408 },
    }
  }
  const gap = 470 / n
  const size = papers ? 1.25 : [2, 1.6, 1.25, 0.95, 0.76][n - 1]
  return {
    box: [860, 480], size,
    shop: { x: 594, y: 22, w: 260, h: 436 }, keeper: { x: 652, y: 116, s: 1.35 }, book: { x: 606, y: 206, w: 236, line: 38 },
    homes: papers ? [{ x: 90, y: 370 }] : Array.from({ length: n }, (_, i) => ({ x: Math.max(88, 14 + 56 * size), y: gap * (i + 0.5) - 6 })),
    door: (h) => ({ x: h.x + (TILE.w / 2) * size + 20, y: h.y }),
    size1: 1.5, // people are drawn larger where there is room
    front: { x: 552, y: papers ? 380 : 268 },
    out: { x: 552, y: papers ? 380 : 198 },
    slot: (i) => ({ x: 552 - (i + 1) * (talk ? 72 : 50), y: papers ? 380 : 268 }),
    side: papers ? 0 : 16,
    sheets: papers === 2 ? [{ x: 176, y: 20, w: 196, row: 52 }, { x: 382, y: 20, w: 196, row: 52 }] : [{ x: 196, y: 20, w: 360, row: 52 }],
    wish: { x: 92, y: 288 },
  }
}

function place(trip, sim, L) {
  const home = L.homes[trip.who]
  if (!home) return null
  const door = L.door(home)
  const [dx, dy] = L.box[0] < 500 ? [L.side, 0] : [0, L.side]
  if (trip.phase === 'go') return mix({ x: door.x + dx, y: door.y + dy }, sim.busy || sim.queue.length ? L.slot(sim.queue.length) : L.front, trip.t)
  if (trip.phase === 'wait') return L.slot(sim.queue.indexOf(trip))
  if (trip.phase === 'back') return mix(L.out, { x: door.x - dx, y: door.y - dy }, trip.t)
  return L.front
}

const Face = ({ sad, r = 9 }) => (
  <g>
    <circle r={r} fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={sad ? 'M-3-2v1M3-2v1M-3 5q3-4 6 0' : 'M-3-2v1M3-2v1M-3 3q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)

const Mark = ({ ok, x = 0, y = 0, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d={ok ? 'M-7 0l5 5 9-10' : 'M-6-6l12 12M6-6l-12 12'} fill="none" stroke={ok ? GREEN : RED} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
)

function HomeTile({ i, skin, code, sad }) {
  const answered = code !== undefined
  if (skin === 'computer') return (
    <g>
      <rect x="20" y="-4" width="60" height="92" rx="9" fill={INK} />
      <rect x="25" y="5" width="50" height="72" rx="2" fill={sad ? '#eceef5' : '#fff'} />
      <rect x="25" y="5" width="50" height="10" fill={CLOTHES[i]} />
      {answered && code ? <g><text x="50" y="42" className="page-number" style={{ fontSize: 22, fill: good(code) ? GREEN : RED }}>{code}</text><Mark ok={good(code)} x={50} y={61} /></g>
        : answered ? <path d="M40 34v4M60 34v4M38 60q12-13 24 0" fill="none" stroke={RED} strokeWidth="3.6" strokeLinecap="round" />
        : <g fill="#aab2cf">{[37, 50, 63].map((x) => <circle key={x} cx={x} cy="46" r="4" />)}</g>}
    </g>
  )
  return (
    <g>
      <rect x="12" y="32" width="76" height="52" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d="M4 34L50 0l46 34z" fill={CLOTHES[i]} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="19" y="44" width="28" height="28" rx="2" fill="#dbe3ff" stroke={INK} strokeWidth="1.6" />
      <g transform="translate(33 59)"><Face sad={sad} /></g>
      {answered && code ? <g transform="translate(68 58)"><rect x="-13" y="-16" width="26" height="33" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.6" /><Mark ok={good(code)} s={0.9} /></g>
        : <rect x="57" y="50" width="22" height="34" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.6" />}
    </g>
  )
}

function Home({ i, at, L, sim, skin, tall }) {
  const say = words[skin]
  const home = sim.homes[i]
  const { reply, state } = home
  const status = reply ? say[reply.code] : state === 'write' ? say.writing : state === 'away' ? say.waiting : ''
  const tone = reply ? (good(reply.code) ? 's-good' : 's-bad') : 's-soft'
  const below = (TILE.h / 2 + 4) * L.size
  const small = tall && L.size < 0.8
  // With large slips there is room for two lines, so a long status never runs into the road.
  const two = tall || sim.papers.length > 0
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size}) translate(${-TILE.w / 2} ${-TILE.h / 2})`}><HomeTile {...{ i, skin }} code={reply?.code} sad={Boolean(reply && !good(reply.code))} /></g>
      <text y={below + 15} className={small ? 's-small s-line' : 's-label'}>{say.home} {i + 1}{status && !two && <tspan className={tone}>: {status}</tspan>}</text>
      {status && two && <text y={below + 31} className={`s-small s-line ${tone}`} style={small ? { fontSize: 11 } : undefined}>{small && status.length > 11 ? String(reply?.code ?? status) : status}</text>}
    </g>
  )
}

const Keeper = ({ rest, puzzled }) => (
  <g>
    <path d="M-22 34a22 26 0 0 1 44 0z" fill={GREEN} stroke={INK} strokeWidth="1.8" />
    <circle r="14" cy="-4" fill="#8d5a3b" />
    <path d={puzzled ? 'M-6-6v3M6-6v3M-5 5h10' : rest ? 'M-8-5h5M3-5h5M-5 4q5 3 10 0' : 'M-5-6v3M5-6v3M-5 4q5 4 10 0'} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </g>
)

const Machine = ({ working }) => (
  <g>{[-28, -9, 10].map((dy, k) => <g key={dy}><rect x="-30" y={dy} width="60" height="16" rx="3" fill={working ? '#ffc931' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" /><circle cx="-21" cy={dy + 8} r="3" fill={GREEN} /><path d={`M-10 ${dy + 8}h${30 - k * 6}`} stroke={INK} strokeWidth="2" /></g>)}</g>
)

function ShopBox({ L, sim, skin, tall }) {
  const say = words[skin]
  const { shop, keeper, book } = L
  const shopView = skin === 'shop'
  const working = Boolean(sim.busy)
  const writing = sim.busy?.phase === 'reply'
  const puzzled = sim.talk && working
  const status = puzzled ? say.puzzled : writing ? say.write : working ? say.read : say.rest
  const rows = sim.rows.slice(0, sim.max)
  const tall5 = book.line < 30
  return (
    <g>
      <rect x={shop.x} y={shop.y} width={shop.w} height={shop.h} rx="10" fill="#fff" stroke={INK} strokeWidth="2.6" />
      {shopView ? Array.from({ length: 10 }, (_, k) => (
        <path key={k} transform={`translate(${shop.x + (k * shop.w) / 10} ${shop.y})`} d={`M0 0h${shop.w / 10}v${tall ? 7 : 15}a${shop.w / 20} 6 0 0 1-${shop.w / 10} 0z`} fill={k % 2 ? '#fff' : '#ffb02e'} stroke={INK} strokeWidth="1.2" />
      )) : <g><rect x={shop.x} y={shop.y} width={shop.w} height={tall ? 12 : 20} rx="7" fill={INK} /><circle cx={shop.x + 16} cy={shop.y + (tall ? 6 : 10)} r="4" fill="#55e0b0" /></g>}
      <g transform={`translate(${keeper.x} ${keeper.y}) scale(${keeper.s})`}>{shopView ? <Keeper rest={!working} puzzled={puzzled} /> : <Machine working={working} />}</g>
      <text x={tall ? keeper.x : 766} y={tall ? 106 : 112} className="s-label">{say.shop}</text>
      <text x={tall ? keeper.x : 766} y={tall ? 123 : 133} className={`s-small ${puzzled ? 's-bad' : 's-soft'}`}>{status}</text>
      <rect x={book.x} y={book.y} width={book.w} height={book.line * 5 + (tall5 ? 24 : 40)} rx="4" fill={shopView ? PAPER : '#eef1fa'} stroke={INK} strokeWidth="1.8" />
      <text x={book.x + book.w / 2} y={book.y + (tall5 ? 16 : 24)} className="s-small">{say.book}, {say.day} {sim.day}</text>
      {Array.from({ length: 5 }, (_, k) => {
        const y = book.y + (tall5 ? 22 : 34) + k * book.line
        const o = rows[k]
        const fresh = o && !o.gone && o.touched !== undefined && sim.time - o.touched < 1.6
        const bad = o?.stain || (sim.trouble && !shopView) // a fault is on the whole list, also when it is empty
        return (
          <g key={k}>
            {fresh && <rect x={book.x + 3} y={y + 1} width={book.w - 6} height={book.line - 2} fill="#ffc931" />}
            <path d={`M${book.x + 6} ${y}h${book.w - 12}`} stroke="#b4bdd9" strokeWidth="1" />
            {o && <Left x={book.x + 9} y={y + book.line / 2 + 5} size={tall5 ? 13 : 15}>{o.no}. {list(o.items)}</Left>}
            {o?.gone && <path d={`M${book.x + 6} ${y + book.line / 2}h${book.w - 12}`} stroke={RED} strokeWidth="3" />}
            {bad && (shopView ? <path transform={`translate(${book.x + book.w * 0.42} ${y + book.line / 2}) scale(${tall5 ? '.95 .95' : '1.3 1.6'})`} d="M-54-7q22-9 46-4q30-5 54 1q18 6 4 12q-24 8-52 4q-30 5-46-1q-16-6-6-12z" fill="#8a4a16" />
              : <g><rect x={book.x + 4} y={y + 2} width={book.w - 8} height={book.line - 4} fill="#5b6079" /><Mark x={book.x + book.w / 2} y={y + book.line / 2} s={0.8} /></g>)}
          </g>
        )
      })}
      {/* Tea over the whole page, also when it is empty. */}
      {shopView && sim.trouble && <path transform={`translate(${book.x + book.w / 2} ${book.y + (tall5 ? 22 : 34) + book.line * 2.5}) scale(${book.w / 120} ${(book.line * 5) / 104})`} d="M-57-36C-56-54-28-52-6-49S36-55 45-38 46-8 48 8 50 46 28 50-2 48-20 51-57 54-57 30-54-10-57-36zM54 12a2.6 4 0 1 0 .1 0zM52-46a3 3.4 0 1 0 .1 0zM54 36a2 2.8 0 1 0 .1 0z" fill="#8a4a16" />}
    </g>
  )
}

// One large slip, with a row for each part. A row is empty until it is written.
function Sheet({ box, title, heads, rows, written, tone }) {
  const { x, y, w, row } = box
  const small = w < 150
  return (
    <g>
      <rect x={x} y={y} width={w} height={26 + heads.length * row} rx="5" fill={PAPER} stroke={INK} strokeWidth="2" />
      <text x={x + w / 2} y={y + 18} className="s-small">{title}</text>
      {heads.map((head, k) => {
        const top = y + 26 + k * row
        const now = written > k && written < k + 1
        const shown = written >= k + 1 || (now && written - k > 0.35)
        return (
          <g key={head}>
            <rect x={x + 3} y={top} width={w - 6} height={row - 3} rx="3" fill={now ? '#ffc931' : '#fff'} />
            <Left x={x + 9} y={top + 16} size={12} soft>{head}</Left>
            {shown && <Left x={x + 9} y={top + (row > 50 ? 38 : 36)} size={small ? 13 : 17} bad={tone === 'bad' && k === 0}>{rows[k]}</Left>}
          </g>
        )
      })}
    </g>
  )
}

function Sheets({ L, sim, skin }) {
  const say = words[skin]
  return sim.papers.map((kind, k) => {
    if (kind === 'ask') {
      const { slip, written } = sim.slip
      const none = skin === 'shop' ? 'Empty' : 'None'
      const rows = slip ? [say.method[slip.do], say.where(slip.no), slip.name ? say.who : say.nobody, list(slip.items, slip.do === 'ADD') || none] : []
      return <Sheet key={kind} box={L.sheets[k]} title={say.ask} heads={say.askRows} rows={rows} written={slip ? Math.min(LINES, written) : 0} />
    }
    const { reply, written } = sim.reply
    const text = reply?.order ? `Order ${reply.order.no}: ${list(reply.order.items)}` : skin === 'shop' ? 'Empty' : 'None'
    const rows = reply ? [say[reply.code], reply.order ? say.kind : say.noKind, text] : []
    return <Sheet key={kind} box={L.sheets[k]} title={say.reply} heads={say.replyRows} rows={rows} written={reply ? Math.min(REPLY_LINES, written) : 0} tone={reply && !good(reply.code) ? 'bad' : ''} />
  })
}

// Spoken messages: each one looks different, so nobody can read them all.
const Bubble = ({ who }) => (
  <g transform="translate(-4 -30)">
    <path d="M-15-13h38q5 0 5 5v14q0 5-5 5h-15l-4 7-4-7h-15q-5 0-5-5v-14q0-5 5-5z" fill="#fff" stroke={INK} strokeWidth="1.5" />
    {who === 0 ? <path d="M-11-1q4-9 8 0t8 0t8 0t6-1" fill="none" stroke={CLOTHES[0]} strokeWidth="2.6" />
      : who === 1 ? <g fill={CLOTHES[1]}><circle cx="-8" cy="-1" r="3.4" /><path d="M0-5h8v8h-8zM13 3l5-8 5 8z" /></g>
      : <path d="M-11-6l6 9 5-9 5 9 5-9 5 9 5-9" fill="none" stroke={CLOTHES[2]} strokeWidth="2.6" />}
  </g>
)

const Child = ({ color, sad }) => <g><path d="M-9 13a9 11 0 0 1 18 0z" fill={color} /><g transform="translate(0 -3) scale(.8)"><Face sad={sad} /></g></g>

function Traveller({ trip, x, y, sim, skin, size }) {
  const say = words[skin]
  const shopView = skin === 'shop'
  const back = trip.phase === 'back' || (trip.phase === 'reply' && trip.written >= REPLY_LINES)
  const code = trip.reply?.code
  // The wind, or a break in the internet, takes this reply in the middle of the way.
  const taken = trip.phase === 'back' && trip.slip.lose && trip.t > 0.45
  const away = taken ? Math.min(1, (trip.t - 0.45) / 0.4) : 0
  const empty = back && (!code || taken)
  if (!shopView && taken && away >= 1) return null
  const label = sim.papers.length > 0 && !taken ? (back ? say[code] : say.method[trip.slip.do]) : ''
  const sheet = <g><rect x="-6" y="-8" width="13" height="16" rx="1.5" fill={back ? PAPER : '#fff'} stroke={back && !good(code) ? RED : INK} strokeWidth="1.5" /><path d="M-3-4h7M-3 0h7M-3 4h4" stroke={back && !good(code) ? RED : INK} strokeWidth="1.2" /></g>
  return (
    <g transform={`translate(${x} ${y})`}>
      {shopView ? (
        <g transform={`scale(${size})`}>
          <Child color={CLOTHES[trip.who]} sad={empty} />
          {!sim.talk && !empty && <g transform="translate(14 2)">{sheet}</g>}
          {taken && away < 1 && <g transform={`translate(${14 + away * 60} ${2 - away * 70}) rotate(${away * 300})`} opacity={1 - away * 0.6}>{sheet}</g>}
          {sim.talk && !back && <Bubble who={trip.who} />}
        </g>
      ) : (
        <g transform={`scale(${size})`} opacity={1 - away}>
          <rect x="-14" y="-10" width="28" height="20" rx="3" fill={back && !good(code) ? RED : CLOTHES[trip.who]} stroke="#fff" strokeWidth="1" />
          {taken || (back && !code) ? <path d="M-5-5l10 10M5-5l-10 10" stroke="#fff" strokeWidth="2.6" /> : back ? <path d="M-8-4h16M-8 0h16M-8 4h9" stroke="#fff" strokeWidth="1.8" /> : <path d="M-13-9l13 10 13-10" stroke="#fff" strokeWidth="1.8" fill="none" />}
          {sim.talk && !back && <Bubble who={trip.who} />}
        </g>
      )}
      {label && <text y={-13 * size - 6} className={`s-small s-line ${back ? (good(code) ? 's-good' : 's-bad') : ''}`}>{label}</text>}
    </g>
  )
}

const Wind = ({ x, y }) => (
  <path transform={`translate(${x} ${y})`} d="M-44-8h50q12 0 12-9t-10-9M-36 2h74q12 0 12 9t-10 9M-44 12h38" fill="none" stroke="#6fa4e0" strokeWidth="3.4" strokeLinecap="round" />
)

function ShopStage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const L = layout(tall, sim.homes.length, sim.papers.length, sim.talk)
  const before = seen.current
  const now = new Map()
  for (const trip of sim.trips) {
    const old = before.get(trip.id)
    const to = place(trip, sim, L) ?? old
    if (!to) continue
    // Ease towards the target so people walk up the line instead of jumping.
    now.set(trip.id, old && playing ? { x: old.x + (to.x - old.x) * 0.3, y: old.y + (to.y - old.y) * 0.3 } : to)
  }
  seen.current = now
  const [bw, bh] = L.box
  const blown = skin === 'shop' && sim.trips.find((t) => t.phase === 'back' && t.slip.lose && t.t > 0.25 && t.t < 0.95)
  const middle = blown && mix(L.out, L.door(L.homes[0]), 0.45)
  // The order the home really means, beside the number on the slip.
  const wish = sim.homes[0].slip?.wish
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      <g stroke="#b4bdd9" strokeWidth="3" strokeLinecap="round" fill="none">
        {L.homes.map((h, i) => { const d = L.door(h); const f = mix(L.front, L.out, 0.5); return <path key={i} d={`M${d.x} ${d.y}L${f.x} ${f.y}`} /> })}
      </g>
      <ShopBox {...{ L, sim, skin, tall }} />
      <Sheets {...{ L, sim, skin }} />
      {L.homes.map((at, i) => <Home key={i} {...{ i, at, L, sim, skin, tall }} />)}
      {wish && !sim.homes[0].reply && <g transform={`translate(${L.wish.x} ${L.wish.y})`}><rect x="-66" y="-15" width="132" height="28" rx="14" fill="#fff" stroke={INK} strokeWidth="1.6" /><circle cx={tall ? -74 : -10} cy={tall ? 8 : 20} r="4" fill="#fff" stroke={INK} strokeWidth="1.4" /><text y="5" className="s-small">{skin === 'shop' ? 'Cancel' : 'Delete'} order {wish}</text></g>}
      {blown && <Wind x={middle.x + (tall ? -4 : 20)} y={middle.y - (tall ? 0 : 44)} />}
      <g pointerEvents="none">{sim.trips.filter((t) => now.has(t.id)).map((t) => <Traveller key={t.id} trip={t} {...now.get(t.id)} {...{ sim, skin }} size={L.size1} />)}</g>
    </svg>
  )
}

// Many things at once, in one of three ways.
function RoadStage({ sim, skin, step, tall }) {
  const shopView = skin === 'shop'
  const say = words[skin]
  const [bw, bh] = tall ? [380, 440] : [860, 480]
  const lanes = sim.way === 'lanes'
  const drawLanes = sim.plan === 'lanes' && lanes
  const n = sim.count
  // `t` goes from the home (0) to the shop (1).
  const at = (i, t, side) => {
    if (tall) return { x: lanes ? 34 + i * 62 : 190 + side * 20, y: 318 - t * 214 }
    return { x: 222 + t * 446, y: lanes ? 62 + i * 71 : 240 - side * 32 }
  }
  const spot = (x) => {
    const home = ['back', 'fallen'].includes(x.phase)
    return at(x.i, home ? 1 - x.t : x.t, x.phase === 'go' || x.phase === 'make' ? -1 : 1)
  }
  const cols = tall ? n : 2
  const cell = tall ? { w: 372 / Math.max(n, 3), h: 58 } : { w: 88, h: 92 }
  const box = tall ? { x: 190 - (cell.w * n) / 2, y: 344, w: cell.w * n, h: 90 } : { x: 12, y: 240 - (cell.h * Math.ceil(n / 2) + 40) / 2, w: 188, h: cell.h * Math.ceil(n / 2) + 40 }
  const shop = tall ? { x: 4, y: 4, w: 266, h: 74 } : { x: 706, y: 120, w: 146, h: 240 }
  const travelling = sim.things.filter((x) => !['home', 'here', 'turned'].includes(x.phase))
  const busy = sim.things.some((x) => x.phase === 'make')
  const name = (i) => (shopView ? THINGS[i] : `Photo ${i + 1}`)
  const rain = shopView && sim.fall >= 0
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      {drawLanes ? sim.things.map((x) => { const a = at(x.i, 0, 0); const b = at(x.i, 1, 0); return <path key={x.i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#d6dcec" strokeWidth={tall ? 46 : 52} strokeLinecap="round" /> })
        : <path d={tall ? 'M190 326V96' : 'M214 240H690'} stroke="#d6dcec" strokeWidth={tall ? 84 : 124} strokeLinecap="round" />}
      {rain && <g stroke="#5b8fd8" strokeWidth="2.4" strokeLinecap="round" opacity=".7">{Array.from({ length: tall ? 26 : 46 }, (_, k) => {
        const x = (tall ? 10 : 215) + ((k * 0.618034) % 1) * (tall ? 360 : 470)
        const y = (tall ? 96 : 10) + ((k * 0.7548777 + sim.time * 0.55) % 1) * (tall ? 220 : 450)
        return <path key={k} d={`M${x} ${y}l-4 13`} />
      })}</g>}
      <rect {...{ x: shop.x, y: shop.y, width: shop.w, height: shop.h }} rx="10" fill="#fff" stroke={INK} strokeWidth="2.6" />
      {shopView ? Array.from({ length: 8 }, (_, k) => <path key={k} transform={`translate(${shop.x + (k * shop.w) / 8} ${shop.y})`} d={`M0 0h${shop.w / 8}v${tall ? 7 : 15}a${shop.w / 16} 6 0 0 1-${shop.w / 8} 0z`} fill={k % 2 ? '#fff' : '#ffb02e'} stroke={INK} strokeWidth="1.2" />)
        : <g><rect {...{ x: shop.x, y: shop.y, width: shop.w }} height={tall ? 12 : 20} rx="7" fill={INK} /><circle cx={shop.x + 16} cy={shop.y + (tall ? 6 : 10)} r="4" fill="#55e0b0" /></g>}
      <g transform={tall ? `translate(70 46) scale(.72)` : `translate(${shop.x + shop.w / 2} 225) scale(1.4)`}>{shopView ? <Keeper rest={!busy} /> : <Machine working={busy} />}</g>
      <text x={tall ? 175 : shop.x + shop.w / 2} y={tall ? 42 : 308} className="s-label">{say.shop}</text>
      <text x={tall ? 175 : shop.x + shop.w / 2} y={tall ? 60 : 330} className="s-small s-soft">{busy ? (shopView ? 'Looking for it' : 'Working') : say.rest}</text>

      <rect {...{ x: box.x, y: box.y, width: box.w, height: box.h }} rx="8" fill="#fff" stroke={INK} strokeWidth="2.4" />
      <text x={box.x + box.w / 2} y={tall ? box.y + box.h - 8 : box.y + 25} className="s-label">{shopView ? 'Home' : 'Page'}</text>
      {sim.things.map((x) => {
        const cx = box.x + (tall ? cell.w * (x.i + 0.5) : 50 + (x.i % cols) * cell.w)
        const cy = box.y + (tall ? 31 : 40 + cell.h * (Math.floor(x.i / cols) + 0.5) - 6)
        const here = x.phase === 'here'
        return (
          <g key={x.i} transform={`translate(${cx} ${cy})`}>
            <rect x={tall ? -27 : -38} y={tall ? -26 : -38} width={tall ? 54 : 76} height={tall ? 50 : 76} rx="5" fill={here ? '#d9f3e9' : '#f5f7fd'} stroke={here ? GREEN : '#a9b2cd'} strokeWidth="1.8" strokeDasharray={here ? undefined : '4 5'} />
            {shopView && !sim.alone && ['home', 'turned'].includes(x.phase) && <g transform={`translate(0 ${tall ? -10 : -9}) scale(${tall ? 0.95 : 1.4})`}><Child color={CLOTHES[x.i]} sad={sim.time - sim.since > 4} /></g>}
            {!shopView && ['home', 'turned'].includes(x.phase) && <g transform={`translate(0 ${tall ? -10 : -9}) scale(${tall ? 0.9 : 1.3})`}><Letter i={x.i} /></g>}
            {here && <g transform={`translate(0 ${tall ? -9 : -9}) scale(${tall ? 0.9 : 1.3})`}><Thing i={x.i} skin={skin} /></g>}
            <text y={tall ? 17 : 28} className={`s-small ${here ? '' : 's-soft'}`} style={{ fontSize: tall ? 12 : 14 }}>{name(x.i)}</text>
          </g>
        )
      })}

      {sim.gate && drawLanes && <g>
        <path d={tall ? 'M6 196H374' : 'M470 28V452'} stroke={RED} strokeWidth="9" strokeLinecap="round" />
        <text x={tall ? 190 : 520} y={tall ? 184 : 240} className="s-label s-bad">{say.gate}</text>
      </g>}
      {travelling.map((x) => {
        const p = spot(x)
        const down = x.phase === 'fallen'
        const loaded = down || x.phase === 'back'
        return (
          <g key={x.i} transform={`translate(${p.x} ${p.y}) scale(${tall ? 1 : 1.5})`}>
            {shopView ? <g>
              <g transform={down ? 'translate(0 8) rotate(-84)' : undefined}><Child color={CLOTHES[sim.alone ? 0 : x.i]} sad={down || x.phase === 'stopped'} /></g>
              <g transform={down ? 'translate(-19 14)' : 'translate(14 3)'}>{loaded ? <g transform="scale(.75)"><Thing i={x.i} skin={skin} /></g> : <rect x="-5" y="-7" width="11" height="14" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.4" />}</g>
            </g> : <g>
              <rect x="-14" y="-10" width="28" height="20" rx="3" fill={down ? '#fff' : CLOTHES[x.i]} stroke={down ? RED : '#fff'} strokeWidth={down ? 2.4 : 1} strokeDasharray={down ? '4 3' : undefined} />
              {down ? <Mark s={0.8} /> : loaded ? <path d="M-9 6l6-8 4 5 3-3 5 6z" fill="#fff" /> : <path d="M-13-9l13 10 13-10" stroke="#fff" strokeWidth="1.8" fill="none" />}
            </g>}
          </g>
        )
      })}
    </svg>
  )
}

// A request that has not left yet.
const Letter = ({ i }) => <g><rect x="-14" y="-10" width="28" height="20" rx="3" fill={CLOTHES[i]} /><path d="M-13-9l13 10 13-10" stroke="#fff" strokeWidth="1.8" fill="none" /></g>

// A small bag of food, or a small photo.
const Thing = ({ i, skin }) => (skin === 'shop'
  ? <g><path d="M-10-7h20l3 18h-26z" fill={['#fff', '#fbe3ec', '#f3cf7a', '#e4f0ff', '#ffc931', '#b98556'][i]} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" /><path d="M-8-7q8-9 16 0" fill="none" stroke={INK} strokeWidth="1.7" /></g>
  : <g><rect x="-15" y="-10" width="30" height="21" rx="2" fill={CLOTHES[i]} stroke={INK} strokeWidth="1.5" /><path d="M-13 9l8-10 6 6 4-4 8 8z" fill="#fff" opacity=".9" /><circle cx="8" cy="-4" r="2.6" fill="#ffc931" /></g>)

export const Stage = (props) => (props.sim.things ? <RoadStage {...props} /> : <ShopStage {...props} />)
