import { useRef } from 'react'
import { SLOTS } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const PAPER = '#fff6dc'
const YELLOW = '#ffc931'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0']
const CARD = { sweet: CLOTHES[0], book: CLOTHES[1] } // the colour of each card is the colour of its shop
const TILE = { w: 100, h: 84 }

const words = {
  shop: {
    place: 'Courier shop', worker: 'Worker', machine: 'Machine', shelf: 'Shelf', bills: 'Bills', away: 'Waiting', none: 'Got nothing', got: 'Found it', looking: 'Looking for', guess: 'Wrong guess',
    heads: ['Board', 'You give', 'You get'], blank: 'Nothing is written here',
    names: { home: 'Home', sweet: 'Sweet shop', book: 'Book shop', stranger: 'Stranger', driver: 'Driver', packer: 'Packer', cashier: 'Cashier', newbie: 'New worker' },
    lines: { SEND: ['Send a parcel', 'A number'], WHERE: ['Where is it?', 'The place'], PRICE: ['What does it cost?', 'The price'] },
    way: { old: 'Send, old way', new: 'Send, new way' },
    needs: { address: 'Address', pin: 'PIN', no: 'Its number', kg: 'The weight' },
    why: { address: 'No address', pin: 'No PIN code', board: 'Not on the board', card: 'No card' },
    many: ['Flower shop', 'Wedding hall', 'Courier shop'], things: ['Flowers', 'Hall', 'Parcel'], planner: 'Wedding planner', asking: 'Asking', full: 'All here', slow: 'Slow today', home: 'Home',
  },
  computer: {
    place: 'Server', worker: 'Old program', machine: 'New program', shelf: 'Data', bills: 'Bills', away: 'Waiting', none: 'Got nothing', got: 'Found it', looking: 'Looking for', guess: '404 Not found',
    heads: ['API', 'You send', 'You get'], blank: 'Nothing is written here',
    names: { home: 'Phone', sweet: 'Sweets app', book: 'Books app', stranger: 'Unknown app', driver: 'Driver app', packer: 'Packing app', cashier: 'Billing app', newbie: 'New app' },
    lines: { SEND: ['POST /parcels', 'number'], WHERE: ['GET /parcels/{no}', 'place'], PRICE: ['GET /price', 'price'] },
    way: { old: 'POST /v1/parcels', new: 'POST /v2/parcels' },
    needs: { address: 'address', pin: 'pin', no: 'no', kg: 'kg' },
    why: { address: '400 No address', pin: '400 No PIN code', board: '404 Not found', card: '401 No key' },
    many: ['Map API', 'Weather API', 'Bus API'], things: ['Map', 'Weather', 'Bus'], planner: 'One server', asking: 'Asking', full: 'All here', slow: 'Slow today', home: 'Phone',
  },
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Left = ({ x, y, size = 13, soft, children }) => <text x={x} y={y} className={`s-small ${soft ? 's-soft' : ''}`} style={{ textAnchor: 'start', fontSize: size }}>{children}</text>

// The place of everything, wide for laptops and tall for phones.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, sim) {
  const n = sim.callers.length
  const { big } = sim
  const room = sim.kind === 'room' // no board, so the room can be higher
  if (tall) {
    const gap = 372 / n
    const size = Math.min(0.8, (gap - 8) / 104)
    const house = room ? { x: 4, y: 58, w: 372, h: 150 } : { x: 4, y: big ? 166 : 130, w: 372, h: 106 }
    const floor = house.y + house.h
    return {
      box: [380, 460], tall, size, body: 1,
      board: { x: 4, y: 4, w: 268, head: big ? 27 : 21, row: big ? 41 : 23, font: big ? 13 : 12, cols: big ? [0.42, 0.3] : [0.39, 0.36] },
      house, roof: 22,
      window: { x: 62, y: floor }, worker: { x: 62, y: floor - 34, s: 0.78, dx: 44 },
      shelf: { x: 146, y: house.y + 42, w: 224, cols: 6, cell: 37 },
      homes: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: 424 - (TILE.h / 2) * size - 6 })),
      door: (h) => ({ x: h.x, y: h.y - (TILE.h / 2) * size - 18 }),
      front: { x: 62, y: floor + 24 }, slot: (i) => ({ x: 62 + (i + 1) * 36, y: floor + 24 }), side: [13, 0],
    }
  }
  const gap = 468 / n
  const size = [1.7, 1.45, 1.1, 0.84][n - 1]
  const top = big ? 208 : room ? 60 : 158
  const wy = big ? 350 : 322
  return {
    box: [860, 480], tall, size, body: 1.45,
    board: { x: big ? 270 : 452, y: 10, w: big ? 584 : 402, head: big ? 36 : 28, row: big ? 48 : 26, font: big ? 18 : 14, cols: [0.42, 0.33] },
    house: { x: 560, y: top, w: 294, h: 468 - top }, roof: 30,
    window: { x: 560, y: wy }, worker: { x: 612, y: wy, s: 1.25, dx: 34 },
    shelf: { x: 690, y: big ? 288 : room ? 200 : 256, w: 152, cols: 3, cell: 50 },
    homes: Array.from({ length: n }, (_, i) => ({ x: 92, y: big ? 340 : gap * (i + 0.5) - 8 })),
    door: (h) => ({ x: h.x + (TILE.w / 2) * size + 20, y: h.y }),
    front: { x: 520, y: wy }, slot: (i) => ({ x: 520 - (i + 1) * 46, y: wy }), side: [0, 17],
  }
}

const cellAt = (L, i) => ({ x: L.shelf.x + L.shelf.cell * ((i % L.shelf.cols) + 0.5), y: L.shelf.y + L.shelf.cell * (Math.floor(i / L.shelf.cols) + 0.5) })

const Face = ({ sad, r = 9 }) => (
  <g>
    <circle r={r} fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={sad ? 'M-3-2v1M3-2v1M-3 5q3-4 6 0' : 'M-3-2v1M3-2v1M-3 3q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)
const Mark = ({ ok, x = 0, y = 0, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d={ok ? 'M-7 0l5 5 9-10' : 'M-6-6l12 12M6-6l-12 12'} fill="none" stroke={ok ? GREEN : RED} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
)
const Box = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x="-8" y="-7" width="16" height="14" rx="1.5" fill="#d9a05b" stroke={INK} strokeWidth="1.4" /><path d="M0-7v14M-8-2h16" stroke={INK} strokeWidth="1" /></g>
const Ask = () => <text y="5" className="page-number" style={{ fontSize: 14, fill: RED }}>?</text>
// The parcel: with its address, or with a question mark if somebody forgot it.
const Parcel = ({ address }) => <g><Box s={1.15} /><rect x="-6" y="-5" width="12" height="11" fill="#fff" stroke={INK} strokeWidth="1" />{address ? <path d="M-4-2h8M-4 1h8M-4 4h5" stroke={INK} strokeWidth="1.2" /> : <Ask />}</g>
const Cake = () => <g><rect x="-9" y="-2" width="18" height="10" rx="2" fill="#f7b6d2" stroke={INK} strokeWidth="1.3" /><path d="M-9 2q4 4 6 0 3 4 6 0 3 4 6 0" fill="none" stroke="#fff" strokeWidth="2" /><path d="M0-2v-6" stroke={INK} strokeWidth="2" /><circle cy="-10" r="2.4" fill={YELLOW} stroke={INK} strokeWidth="1" /></g>
const Slip = ({ ok, ask }) => <g><rect x="-6" y="-8" width="12" height="16" rx="1.5" fill="#fff" stroke={ok === false ? RED : INK} strokeWidth="1.4" />{ask ? <Ask /> : ok === undefined ? <path d="M-3-4h6M-3 0h6M-3 4h4" stroke={INK} strokeWidth="1.2" /> : <Mark ok={ok} s={0.55} />}</g>
// The card in the shop, the secret key in the computer. Its colour says whose it is.
const Card = ({ who, skin }) => (skin === 'shop'
  ? <g><rect x="-9" y="-6" width="18" height="12" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.3" /><rect x="-6" y="-3" width="6" height="6" fill={CARD[who]} /></g>
  : <g><circle cx="-4" r="5" fill={YELLOW} stroke={INK} strokeWidth="1.3" /><circle cx="-4" r="2" fill={CARD[who]} /><path d="M1 0h9M7 0v4" stroke={INK} strokeWidth="2.4" /><path d="M1 0h9" stroke={YELLOW} strokeWidth="1" /></g>)

// A home that knows the new way has a PIN code, and so has its parcel.
const Pin = () => <g><rect x="-14" y="-8" width="28" height="15" rx="3" fill={YELLOW} stroke={INK} strokeWidth="1.3" /><text y="4" className="page-number" style={{ fontSize: 11, fill: INK }}>PIN</text></g>

const kindOf = (name) => (name === 'home' ? 'home' : ['sweet', 'book'].includes(name) ? 'shop' : 'person')

function Tile({ kind, i, skin, reply, card, pin }) {
  const sad = Boolean(reply && !reply.ok)
  const mark = reply && <Mark ok={reply.ok} />
  if (skin === 'computer') return (
    <g>
      {kind === 'home' ? <><rect x="22" y="-4" width="56" height="92" rx="9" fill={INK} /><rect x="27" y="5" width="46" height="72" rx="2" fill={sad ? '#fde3e0' : '#fff'} /><rect x="27" y="5" width="46" height="10" fill={CLOTHES[i]} /></>
        : <><rect x="8" y="8" width="84" height="60" rx="5" fill={INK} /><rect x="13" y="13" width="74" height="50" rx="2" fill={sad ? '#fde3e0' : '#fff'} /><rect x="13" y="13" width="74" height="10" fill={CLOTHES[i]} /><path d="M2 74h96" stroke={INK} strokeWidth="6" strokeLinecap="round" /></>}
      <g transform="translate(50 43)">{mark || <g fill="#aab2cf">{[-13, 0, 13].map((x) => <circle key={x} cx={x} r="4" />)}</g>}</g>
      {card && <g transform="translate(86 6) scale(1.2)"><Card who={card} skin={skin} /></g>}
      {pin && <g transform="translate(86 8) scale(1.2)"><Pin /></g>}
    </g>
  )
  return (
    <g>
      {kind === 'person' ? <g transform="translate(50 40)"><path d="M-24 44a24 30 0 0 1 48 0z" fill={CLOTHES[i]} stroke={INK} strokeWidth="2" /><g transform="scale(1.9)"><Face sad={sad} /></g></g>
        : <>
          <rect x="12" y="32" width="76" height="52" fill="#fff" stroke={INK} strokeWidth="2" />
          {kind === 'home' ? <path d="M4 34L50 0l46 34z" fill={CLOTHES[i]} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            : <g>{Array.from({ length: 6 }, (_, k) => <path key={k} transform={`translate(${8 + k * 14} 12)`} d="M0 0h14v18a7 7 0 0 1-14 0z" fill={k % 2 ? '#fff' : CLOTHES[i]} stroke={INK} strokeWidth="1.6" />)}</g>}
          <rect x="19" y="46" width="28" height="28" rx="2" fill="#dbe3ff" stroke={INK} strokeWidth="1.6" />
          <g transform="translate(33 61)"><Face sad={sad} /></g>
        </>}
      {reply ? <g transform={`translate(${kind === 'person' ? 90 : 74} 60)`}><rect x="-13" y="-16" width="26" height="32" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.6" />{mark}</g>
        : kind !== 'person' && <rect x="58" y="52" width="22" height="32" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.6" />}
      {card && <g transform="translate(90 18) scale(1.2)"><Card who={card} skin={skin} /></g>}
      {pin && <g transform="translate(88 16) scale(1.2)"><Pin /></g>}
    </g>
  )
}

const nameOf = (sim, i, skin) => { const { name } = sim.callers[i]; const say = words[skin].names; return name && name !== 'home' ? say[name] : `${say.home} ${i + 1}` }

function resultOf(sim, c, skin) {
  const say = words[skin]
  const { reply } = c
  if (!reply) return c.state === 'away' ? (sim.kind === 'room' ? `${say.looking} ${c.want}` : say.away) : ''
  if (sim.kind === 'room') return reply.ok ? say.got : say.none
  if (!reply.ok) return sim.blank ? say.guess : say.why[reply.why]
  return reply.no ? `No. ${reply.no}` : reply.place ?? `₹${reply.price}`
}

function Caller({ i, at, L, sim, skin }) {
  const c = sim.callers[i]
  const result = resultOf(sim, c, skin)
  const tone = !c.reply ? 's-soft' : c.reply.ok ? 's-good' : 's-bad'
  const below = (TILE.h / 2 + 4) * L.size
  const four = L.tall && sim.callers.length > 3
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size}) translate(${-TILE.w / 2} ${-TILE.h / 2})`}><Tile kind={kindOf(c.name ?? 'home')} {...{ i, skin }} reply={c.reply} card={c.card} pin={c.knowsNew} /></g>
      <text y={below + 14} className={L.tall ? 's-small s-line' : 's-label'}>{nameOf(sim, i, skin)}</text>
      {result && <text y={below + (L.tall ? 28 : 31)} className={`s-small s-line ${tone}`} style={four ? { fontSize: 12 } : undefined}>{result}</text>}
    </g>
  )
}

// The board of the shop, or the API of the server. The line that is used now is yellow, and red if the answer is no.
function Board({ L, sim, skin }) {
  const say = words[skin]
  const { x, y, w, head, row, font, cols } = L.board
  const lines = sim.lines
  const at = [x + 9, x + 9 + w * cols[0], x + 9 + w * (cols[0] + cols[1])]
  const trip = sim.busy ?? (sim.big ? sim.trips[0] : null)
  const reply = trip?.reply
  const used = trip && !sim.blank ? lines.findIndex((l) => l.do === trip.ask.do && l.way === (reply?.way ?? l.way)) : -1
  // On the large board the three parts light up one after the other.
  const part = !trip ? -1 : trip.phase === 'go' || trip.phase === 'wait' ? 0 : trip.phase === 'window' ? 1 : 2
  const width = [w * cols[0], w * cols[1], w * (1 - cols[0] - cols[1])]
  const fresh = sim.plan && sim.time > 3 && sim.time - sim.boardAt < 2.5
  return (
    <g>
      <rect x={x} y={y} width={w} height={head + row * (sim.blank ? 3 : lines.length) + 5} rx="6" fill={skin === 'shop' ? PAPER : '#fff'} stroke={fresh ? RED : INK} strokeWidth={fresh ? 4 : 2.4} />
      <path d={`M${x} ${y + head}V${y + 6}q0-6 6-6h${w - 12}q6 0 6 6v${head - 6}z`} fill={INK} />
      {say.heads.map((h, k) => (sim.blank && k ? null : <text key={h} x={at[k]} y={y + head / 2 + font * 0.36} style={{ textAnchor: 'start', fontSize: font, fontWeight: 600, fill: k ? '#fff' : YELLOW }}>{h}</text>))}
      {sim.blank ? <text x={x + w / 2} y={y + head + row * 1.5 + 6} className="s-small s-soft">{say.blank}</text> : lines.map((l, k) => {
        const top = y + head + k * row + 2
        const on = k === used
        const no = on && reply && !reply.ok
        const name = l.way === 'only' ? say.lines[l.do][0] : say.way[l.way]
        return (
          <g key={`${l.do}${l.way}`}>
            {on && (sim.big ? <rect x={at[part] - 6} y={top + 2} width={width[part] - 6} height={row - 4} rx="4" fill={YELLOW} /> : <rect x={x + 3} y={top + 1} width={w - 6} height={row - 2} rx="3" fill={no ? '#fbc9c4' : YELLOW} />)}
            {k > 0 && <path d={`M${x + 6} ${top}h${w - 12}`} stroke="#cdbf95" strokeWidth="1" />}
            {[name, l.needs.map((n) => say.needs[n]).join(', '), say.lines[l.do][1]].map((text, c) => <Left key={c} x={at[c]} y={top + row / 2 + font * 0.34} size={font}>{text}</Left>)}
          </g>
        )
      })}
    </g>
  )
}

const Worker = ({ busy }) => (
  <g>
    <path d="M-22 34a22 26 0 0 1 44 0z" fill={GREEN} stroke={INK} strokeWidth="1.8" />
    <circle r="14" cy="-4" fill="#8d5a3b" />
    <path d="M-15-8q15-20 30 0z" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
    <path d={busy ? 'M-5-4v3M5-4v3M-4 5q4 3 8 0' : 'M-7-3h4M3-3h4M-4 5q4 3 8 0'} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
  </g>
)
const Machine = ({ busy, time }) => (
  <g>
    <rect x="-26" y="-20" width="52" height="54" rx="5" fill="#8a4bd0" stroke={INK} strokeWidth="1.8" />
    <g transform={`translate(0 2) rotate(${busy ? (time * 160) % 360 : 0})`}><circle r="13" fill="#fff" stroke={INK} strokeWidth="1.6" /><path d="M0-13v26M-13 0h26M-9-9l18 18M9-9l-18 18" stroke={INK} strokeWidth="1.6" /><circle r="5" fill={YELLOW} stroke={INK} strokeWidth="1.4" /></g>
    <rect x="-18" y="22" width="36" height="6" rx="3" fill={busy ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.2" />
  </g>
)
const Program = ({ busy, fresh, time }) => (
  <g>{[-26, -7, 12].map((dy, k) => <g key={dy}><rect x="-26" y={dy} width="52" height="16" rx="3" fill={fresh ? '#8a4bd0' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" /><circle cx="-17" cy={dy + 8} r="3.4" fill={busy && Math.floor(time * 6) % 3 === k ? YELLOW : GREEN} /><path d={`M-8 ${dy + 8}h${26 - k * 5}`} stroke={fresh ? '#fff' : INK} strokeWidth="2" /></g>)}</g>
)

function House({ L, sim, skin }) {
  const say = words[skin]
  const { house, roof, window: win, worker, shelf, tall } = L
  const open = sim.kind === 'room'
  const shopView = skin === 'shop'
  const busy = Boolean(sim.busy)
  const right = house.x + house.w
  const floor = house.y + house.h
  const walk = busy && sim.inside !== 'machine' && shopView ? Math.sin(Math.PI * sim.progress) * worker.dx : 0
  const showInside = sim.swap || sim.trying
  const hole = tall ? 46 : 74 // the size of the window
  const wall = tall
    ? `M${house.x} ${floor}V${house.y}H${right}V${floor}${open ? '' : `M${house.x} ${floor}H${win.x - hole / 2}M${win.x + hole / 2} ${floor}H${right}`}`
    : `M${house.x} ${floor}H${right}V${house.y}H${house.x}${open ? '' : `V${win.y - hole / 2}M${house.x} ${win.y + hole / 2}V${floor}`}`
  const bills = Object.entries(sim.bills ?? {})
  return (
    <g>
      <rect x={house.x} y={house.y} width={house.w} height={house.h} fill="#fff" />
      <rect x={house.x} y={house.y} width={house.w} height={roof} fill={shopView ? '#ffb02e' : '#dbe3ff'} />
      <path d={wall} fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <text x={house.x + house.w / 2} y={house.y + roof / 2 + 5} className="s-small" style={{ fontSize: 15 }}>{say.place}</text>
      {!open && <path d={tall ? `M${win.x - hole / 2} ${floor}h${hole}` : `M${win.x} ${win.y - hole / 2}v${hole}`} stroke={YELLOW} strokeWidth={tall ? 7 : 9} strokeLinecap="round" />}
      {bills.length ? <g>
        <rect x={shelf.x - 6} y={shelf.y - 6} width={shelf.w + 10} height={tall ? 62 : 106} rx="4" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <text x={shelf.x + shelf.w / 2} y={shelf.y + (tall ? 9 : 16)} className="s-small">{say.bills}</text>
        {bills.map(([who, n], k) => <g key={who} transform={`translate(${shelf.x} ${shelf.y + (tall ? 25 + k * 20 : 46 + k * 32)})`}><g transform="translate(12 -4)"><Card who={who} skin={skin} /></g><Left x={30} y={1} size={tall ? 13 : 14}>{say.names[who]}: {n}</Left></g>)}
      </g> : <g>
        <text x={shelf.x + (shelf.cols * shelf.cell) / 2} y={shelf.y - (tall ? 6 : 9)} className="s-small s-soft">{say.shelf}</text>
        {Array.from({ length: SLOTS }, (_, i) => {
          const p = cellAt(L, i)
          const box = sim.shelf[i]
          const bad = open && box !== null && box !== i + 1
          const s = shelf.cell - 5
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <rect x={-s / 2} y={-s / 2} width={s} height={s} rx="3" fill={box === null ? '#eef1fa' : shopView ? '#e2b26f' : '#aebcf5'} stroke={bad ? RED : INK} strokeWidth={bad ? 2.6 : 1.5} strokeDasharray={box === null ? '4 4' : undefined} />
              {box !== null && <>{shopView && <path d={`M0 ${-s / 2}v${s * 0.2}`} stroke={INK} strokeWidth="4" />}<text y={tall ? 6 : 8} className="page-number" style={{ fontSize: tall ? 15 : 19, fill: bad ? '#8c1a12' : INK }}>{box}</text></>}
            </g>
          )
        })}
      </g>}
      {!open && <g transform={`translate(${worker.x + walk} ${worker.y - (tall ? 0 : 6)}) scale(${worker.s})`}>
        {shopView ? (sim.inside === 'machine' ? <Machine busy={busy} time={sim.time} /> : <Worker busy={busy} />) : <Program busy={busy} fresh={sim.inside === 'machine'} time={sim.time} />}
      </g>}
      {showInside && <text x={tall ? 62 : worker.x + 14} y={tall ? house.y + roof + 15 : worker.y + 58} className="s-small s-line" style={tall ? { fontSize: 12 } : undefined}>{say[sim.inside]}</text>}
    </g>
  )
}

const Person = ({ color, sad }) => <g><path d="M-9 13a9 11 0 0 1 18 0z" fill={color} /><g transform="translate(0 -3) scale(.8)"><Face sad={sad} /></g></g>

function Traveller({ t, x, y, sim, skin, L }) {
  const back = t.phase === 'back'
  const room = sim.kind === 'room'
  const ok = room ? t.found : t.reply?.ok
  const color = CLOTHES[t.who]
  const boxed = room ? back && ok : !back && t.ask.do === 'SEND'
  const say = words[skin]
  const { ask, reply } = t
  const tell = sim.big && (back ? (reply.no ? `No. ${reply.no}` : reply.place ?? `₹${reply.price}`) : ask.no ? `No. ${ask.no}` : ask.kg ? `${ask.kg} kg` : say.needs.address)
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`scale(${L.body})`}>
        {skin === 'shop' ? <>
          <Person color={color} sad={back && !ok} />
          <g transform="translate(14 3)">{boxed ? (room ? <Box /> : <Parcel address={ask.address} />) : back ? <Slip ok={Boolean(ok)} /> : !room && (ask.do === 'CAKE' ? <Cake /> : <Slip ask={ask.do === 'GUESS'} />)}</g>
        </> : <>
          <rect x="-14" y="-10" width="28" height="20" rx="3" fill={back && !ok ? RED : color} stroke="#fff" strokeWidth="1" />
          {back && !ok ? <path d="M-5-5l10 10M5-5l-10 10" stroke="#fff" strokeWidth="2.6" /> : back ? <path d="M-8-4h16M-8 0h16M-8 4h9" stroke="#fff" strokeWidth="1.8" /> : <path d="M-13-9l13 10 13-10" stroke="#fff" strokeWidth="1.8" fill="none" />}
          {!back && !room && (ask.do === 'CAKE' ? <g transform="translate(15 -5)"><Cake /></g> : (ask.do === 'GUESS' || (ask.do === 'SEND' && !ask.address)) && <g transform="translate(14 -8)"><circle r="8" fill="#fff" stroke={INK} strokeWidth="1.2" /><Ask /></g>)}
        </>}
        {!room && ask.pin && !back && <g transform="translate(15 -13) scale(.85)"><Pin /></g>}
        {!room && ask.card && !back && <g transform="translate(-15 6) scale(.8)"><Card who={ask.card} skin={skin} /></g>}
      </g>
      {tell && <text x={L.tall ? 30 : 0} y={L.tall ? 7 : -16 * L.body - 4} style={L.tall ? { textAnchor: 'start' } : undefined} className={`s-label ${back ? 's-good' : ''}`}>{tell}</text>}
    </g>
  )
}

function ShopStage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const L = layout(tall, sim)
  const room = sim.kind === 'room'
  const before = seen.current
  const now = new Map()
  for (const t of sim.trips) {
    const door = L.door(L.homes[t.who])
    // The way there and the way back are apart. Homes below the line of people go back under it.
    const below = door.y > L.front.y
    const dx = L.side[0]
    const dy = below ? -L.side[1] : L.side[1]
    const go = { x: door.x + dx, y: door.y + dy }
    const home = { x: door.x - dx, y: door.y - dy }
    let to
    if (room) {
      const cell = cellAt(L, t.want - 1)
      const spot = tall ? { x: cell.x, y: cell.y + 38 } : { x: cell.x - 22, y: cell.y + 24 }
      to = t.phase === 'go' ? mix(go, spot, t.t) : t.phase === 'back' ? mix(spot, home, t.t) : { x: spot.x + Math.sin(t.t * Math.PI * 4) * 9, y: spot.y }
    } else if (t.phase === 'go') to = mix(go, sim.busy || sim.queue.length ? L.slot(sim.queue.length) : L.front, t.t)
    else if (t.phase === 'wait') to = L.slot(sim.queue.indexOf(t))
    else if (t.phase === 'back') {
      const out = tall ? { x: L.front.x - 14, y: L.front.y + 34 } : { x: L.front.x - 8, y: L.front.y + (below ? 54 : -54) }
      to = t.t < 0.15 ? mix(L.front, out, t.t / 0.15) : mix(out, home, (t.t - 0.15) / 0.85)
    }
    else to = L.front
    // Ease towards the target so people walk up the line instead of jumping.
    const old = before.get(t.id)
    now.set(t.id, old && playing ? mix(old, to, 0.3) : to)
  }
  seen.current = now
  const [bw, bh] = L.box
  const target = room ? { x: L.house.x + (tall ? 200 : 60), y: tall ? L.house.y + L.house.h : 270 } : L.front
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      <g stroke="#b4bdd9" strokeWidth="3" strokeLinecap="round" fill="none">
        {L.homes.map((h, i) => { const d = L.door(h); return <path key={i} d={`M${d.x} ${d.y}L${target.x} ${target.y}`} /> })}
      </g>
      <House {...{ L, sim, skin }} />
      {!room && <Board {...{ L, sim, skin }} />}
      {L.homes.map((at, i) => <Caller key={i} {...{ i, at, L, sim, skin }} />)}
      <g pointerEvents="none">{sim.trips.map((t) => <Traveller key={t.id} t={t} {...now.get(t.id)} {...{ sim, skin, L }} />)}</g>
    </svg>
  )
}

// Flowers, the hall and a parcel. In the computer: a map, the weather and a bus.
function Thing({ i, skin }) {
  if (skin === 'shop') return [
    <g key="f">{[[-6, -3], [6, -3], [0, -9]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><circle r="5.5" fill={CLOTHES[0]} stroke={INK} strokeWidth="1.2" /><circle r="2" fill={YELLOW} /></g>)}<path d="M-6 3L0 12 6 3" fill="none" stroke={GREEN} strokeWidth="3" /></g>,
    <g key="h"><path d="M-13 10V-3L0-12 13-3V10z" fill={YELLOW} stroke={INK} strokeWidth="1.5" /><rect x="-4" y="0" width="8" height="10" fill={INK} /></g>,
    <Box key="b" s={1.3} />,
  ][i]
  return [
    <g key="m"><rect x="-13" y="-10" width="26" height="20" rx="2" fill="#d9f3e9" stroke={INK} strokeWidth="1.4" /><path d="M-5-10v20M5-10v20" stroke="#8fcdb6" strokeWidth="1.4" /><path d="M0 8Q-7-1-7-5a7 7 0 0 1 14 0Q7-1 0 8z" fill={RED} stroke={INK} strokeWidth="1.2" /><circle cy="-5" r="2.4" fill="#fff" /></g>,
    <g key="w"><circle cx="4" cy="-4" r="7" fill={YELLOW} stroke={INK} strokeWidth="1.4" /><path d="M-9 9a5 5 0 0 1 0-10 7 7 0 0 1 12 1 4.5 4.5 0 0 1 2 9z" fill="#fff" stroke={INK} strokeWidth="1.4" /></g>,
    <g key="b"><rect x="-13" y="-10" width="26" height="17" rx="3" fill={RED} stroke={INK} strokeWidth="1.4" /><path d="M-10-6h5v5h-5zM-3-6h5v5h-5zM4-6h6v5h-6z" fill="#fff" />{[-7, 7].map((x) => <circle key={x} cx={x} cy="8" r="3.4" fill={INK} stroke="#fff" />)}</g>,
  ][i]
}

function ManyStage({ sim, skin, step, tall }) {
  const say = words[skin]
  const shopView = skin === 'shop'
  const { planner, main } = sim
  const [bw, bh] = tall ? [380, 460] : [860, 480]
  const size = tall ? { w: 118, h: 92 } : { w: 210, h: 132 }
  const shops = [0, 1, 2].map((i) => (tall ? { x: 64 + i * 126, y: 100 } : { x: 742, y: 82 + i * 158 }))
  const home = tall ? { x: 190, y: 388 } : { x: 118, y: 226 }
  const desk = tall ? { x: 190, y: 232 } : { x: 420, y: 240 }
  const windowOf = (i) => (tall ? { x: shops[i].x, y: shops[i].y + size.h / 2 + 18 } : { x: shops[i].x - size.w / 2 - 24, y: shops[i].y + 26 })
  const door = tall ? { x: 190, y: 310 } : { x: 246, y: 240 }
  const deskIn = tall ? { x: 190, y: 274 } : { x: 346, y: 240 }
  const deskOut = tall ? { x: 190, y: 190 } : { x: 494, y: 240 }
  const from = planner ? deskOut : door
  const s = tall ? 1 : 1.45
  const side = (p, d) => (tall ? { x: p.x + d * 11, y: p.y } : { x: p.x, y: p.y + d * 14 })
  const sheet = (loaded, i) => (shopView ? <><Person color={CLOTHES[planner ? 3 : i]} /><g transform="translate(15 3) scale(.8)">{loaded ? <Thing {...{ i, skin }} /> : <Slip />}</g></>
    : loaded ? <Thing {...{ i, skin }} /> : <g><rect x="-14" y="-10" width="28" height="20" rx="3" fill={CLOTHES[i]} stroke="#fff" /><path d="M-13-9l13 10 13-10" stroke="#fff" strokeWidth="1.8" fill="none" /></g>)
  const cells = [0, 1, 2].map((i) => ({ x: home.x + (i - 1) * 62, y: home.y }))
  const status = sim.here === 3 ? say.full : say.away
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      <g stroke="#b4bdd9" strokeWidth="3" strokeLinecap="round" fill="none">
        {[0, 1, 2].map((i) => { const w = windowOf(i); return <path key={i} d={`M${from.x} ${from.y}L${w.x} ${w.y}`} /> })}
        {planner && <path d={`M${door.x} ${door.y}L${deskIn.x} ${deskIn.y}`} />}
      </g>
      {shops.map((p, i) => {
        const a = sim.asks[i]
        const busy = a.phase === 'work'
        const slow = sim.slow === i && busy && a.t > 0.25
        const x = p.x - size.w / 2
        const y = p.y - size.h / 2
        const roof = tall ? 22 : 30
        return (
          <g key={i}>
            <rect x={x} y={y} width={size.w} height={size.h} rx="4" fill="#fff" stroke={slow ? RED : INK} strokeWidth={slow ? 4 : 2.6} />
            <rect x={x + 1.5} y={y + 1.5} width={size.w - 3} height={roof} fill={shopView ? '#ffb02e' : '#dbe3ff'} />
            <text x={p.x} y={y + roof / 2 + 6} className="s-small" style={{ fontSize: tall ? 13 : 16 }}>{say.many[i]}</text>
            {/* Its own board, with the line that is used now. */}
            <rect x={x + (tall ? 8 : 14)} y={y + roof + 8} width={tall ? 44 : 78} height={tall ? 40 : 58} rx="3" fill={shopView ? PAPER : '#eef1fa'} stroke={INK} strokeWidth="1.5" />
            {[0, 1, 2].map((k) => <path key={k} d={`M${x + (tall ? 14 : 24)} ${y + roof + (tall ? 18 : 24) + k * (tall ? 10 : 15)}h${tall ? 32 : 58}`} stroke={busy && k === 0 ? YELLOW : '#8a92b5'} strokeWidth={busy && k === 0 ? 7 : 3} />)}
            <g transform={`translate(${p.x + (tall ? 28 : 46)} ${y + roof + (tall ? 29 : 40)}) scale(${tall ? 0.68 : 1})`}>{shopView ? <Worker busy={busy} /> : <Program busy={busy} time={sim.time} />}</g>
            <path d={tall ? `M${p.x - 20} ${y + size.h}h40` : `M${x} ${p.y + 4}v44`} stroke={YELLOW} strokeWidth="7" strokeLinecap="round" />
            {slow && <text x={tall ? p.x : p.x - 52} y={tall ? y - 7 : y + size.h - 12} className="s-small s-bad s-line">{say.slow}</text>}
          </g>
        )
      })}
      {planner && <g transform={`translate(${desk.x} ${desk.y})`}>
        <rect x={tall ? -110 : -52} y={tall ? -26 : -70} width={tall ? 220 : 104} height={tall ? 52 : 140} rx="8" fill="#fff" stroke={INK} strokeWidth="2.6" />
        <g transform={tall ? 'translate(-84 -4) scale(.72)' : 'translate(0 -28) scale(1.05)'}>{shopView ? <g><path d="M-22 34a22 26 0 0 1 44 0z" fill={CLOTHES[3]} stroke={INK} strokeWidth="1.8" /><g transform="translate(0 -4) scale(1.5)"><Face /></g></g> : <Program busy={main.phase === 'wait'} time={sim.time} />}</g>
        {[0, 1, 2].map((i) => {
          const got = sim.asks[i].phase === 'bag' && main.phase === 'wait'
          return <g key={i} transform={tall ? `translate(${-30 + i * 50} 0)` : `translate(${(i - 1) * 32} 42)`}><rect x={tall ? -20 : -15} y={tall ? -18 : -15} width={tall ? 40 : 30} height={tall ? 36 : 30} rx="3" fill={got ? '#d9f3e9' : '#f5f7fd'} stroke={got ? GREEN : '#a9b2cd'} strokeWidth="1.5" strokeDasharray={got ? undefined : '3 4'} />{got && <g transform={`scale(${tall ? 1 : 0.85})`}><Thing {...{ i, skin }} /></g>}</g>
        })}
        {!tall && <text y="90" className="s-label">{say.planner}</text>}
      </g>}
      {planner && tall && <text x={262} y={278} className="s-small s-line">{say.planner}</text>}

      {/* The home, with a place for each of the three answers. */}
      {shopView && <path d={`M${home.x - 110} ${home.y - 40}l26-26h168l26 26z`} fill={CLOTHES[0]} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />}
      <rect x={home.x - 98} y={home.y - 44} width="196" height="88" rx="8" fill="#fff" stroke={INK} strokeWidth="2.6" />
      {!shopView && <path d={`M${home.x - 98} ${home.y - 36}V${home.y - 40}q0-4 4-4h188q4 0 4 4v4z`} fill={INK} />}
      {cells.map((p, i) => {
        const got = sim.asks[i].phase === 'here'
        return (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <rect x="-28" y="-28" width="56" height="64" rx="4" fill={got ? '#d9f3e9' : '#f5f7fd'} stroke={got ? GREEN : '#a9b2cd'} strokeWidth="1.8" strokeDasharray={got ? undefined : '4 5'} />
            {got && <g transform="translate(0 -5) scale(1.15)"><Thing {...{ i, skin }} /></g>}
            <text y="30" className={`s-small ${got ? '' : 's-soft'}`} style={{ fontSize: 12 }}>{say.things[i]}</text>
          </g>
        )
      })}
      <text x={home.x} y={home.y + 62} className="s-label">{say.home}<tspan className={sim.here === 3 ? 's-good' : 's-soft'}>: {status}</tspan></text>

      {sim.asks.map((a) => {
        const w = windowOf(a.i)
        const p = a.phase === 'go' ? mix(side(from, 1), side(w, 1), a.t) : a.phase === 'back' ? mix(side(w, -1), side(from, -1), a.t) : a.phase === 'work' ? w : null
        return p && <g key={a.i} transform={`translate(${p.x} ${p.y}) scale(${s})`}>{sheet(a.phase === 'back', a.i)}</g>
      })}
      {main?.phase === 'wait' && shopView && <g transform={`translate(${deskIn.x} ${deskIn.y}) scale(${s})`}><Person color={CLOTHES[0]} /></g>}
      {main && ['go', 'back'].includes(main.phase) && (() => {
        const p = main.phase === 'go' ? mix(door, deskIn, main.t) : mix(deskIn, door, main.t)
        const bag = !shopView ? <g><rect x="-15" y="-15" width="30" height="30" rx="3" fill="#fff" stroke={INK} strokeWidth="1.6" />{[RED, YELLOW, '#8ea2f0'].map((c, i) => <g key={c}><circle cx="-8" cy={-8 + i * 8} r="2.8" fill={c} /><path d={`M-2 ${-8 + i * 8}h12`} stroke={INK} strokeWidth="2" /></g>)}</g> : <g><path d="M-13-9h26l3 22h-32z" fill={YELLOW} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" /><path d="M-7-9q7-11 14 0" fill="none" stroke={INK} strokeWidth="1.8" /><Mark ok s={0.8} y={2} /></g>
        return <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>{shopView ? <><Person color={CLOTHES[0]} /><g transform="translate(18 2) scale(.8)">{main.phase === 'back' ? bag : <Slip />}</g></> : main.phase === 'back' ? bag : <g><rect x="-14" y="-10" width="28" height="20" rx="3" fill={CLOTHES[0]} stroke="#fff" /><path d="M-13-9l13 10 13-10" stroke="#fff" strokeWidth="1.8" fill="none" /></g>}</g>
      })()}
    </svg>
  )
}

export const Stage = (props) => (props.sim.kind === 'many' ? <ManyStage {...props} /> : <ShopStage {...props} />)
