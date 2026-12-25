import { useRef } from 'react'
import { OFFICES } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GOLD = '#f0a93a'
const GREEN = '#0f8a67'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#b8600a']
const words = {
  shop: {
    home: 'Home', worker: 'Worker', stranger: 'Stranger', friend: 'Friend', prank: 'Prankster', guest: 'Guest', letter: 'Sender',
    call: 'Calling', go: 'On the way', none: 'Got nothing', wait: 'In the line',
    cakes: 'Anbu Cakes', birthday: 'Birthday Cakes', corner: 'Cake Corner', books: 'Books', flowers: 'Flowers', toys: 'Toys', flour: 'Store room', post: 'Post room', oldpost: 'Old post room', empty: 'Empty',
    desk: 'Enquiry desk', closed: 'Closed', list: 'The list', note: 'Notebook', blank: 'Nothing written', letters: 'Letters', steps: 'Answers so far', hears: ['Ask Food Street', 'Ask Anbu’s list'],
    market: 'Market office', street: 'Street office', owner: 'Anbu’s list', no: 'No number', building: 'Anbu’s building', other: 'Other building', gone: 'removed',
  },
  computer: {
    home: 'Phone', worker: 'Phone', stranger: 'Stranger', friend: 'Friend', prank: 'Attacker', guest: 'Phone', letter: 'Sender',
    call: 'Asking DNS', go: 'Waiting', none: 'Got nothing', wait: 'In the line',
    cakes: 'example.com', birthday: 'www.example.com', corner: 'cakes.example.com', books: 'example.org', flowers: 'example.net', toys: 'New server', flour: 'Printer', post: 'mail.example.com', oldpost: 'old.example.com', empty: 'Not used',
    desk: 'DNS', closed: 'Off', list: 'Records', note: 'Cache', blank: 'Empty', letters: 'Mail', steps: 'Answers so far', hears: ['Ask the .com server', 'Ask the name server'],
    market: 'Root server', street: '.com server', owner: 'Name server', no: 'No number', building: 'Your Wi-Fi network', other: 'Other house', gone: 'removed',
  },
}
const fullNumber = (no, style, shop) => (no === null ? null : style === 'room' ? (shop ? `Room ${no}` : `192.168.1.${no}`)
  : style === 'long' ? (shop ? `No. 2408-7731-${no}` : `2001:db8::${no}`) : shop ? `Door ${no}` : `203.0.113.${no}`)
const TILE = { w: 100, h: 84 }

// Wide picture for laptops, tall picture for phones. Same story, same parts.
// The homes stand between the desk and the doors, so calls and walks never cross.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, sim) {
  const n = sim.homes.length
  const m = sim.doors.length
  const { desk, chain, wall } = sim
  if (tall) {
    const gap = 372 / n
    const size = Math.min(desk ? 0.74 : 1.1, (gap - 8) / 104)
    const homeY = desk ? 254 : wall ? 150 : 140
    const w = Math.min(120, 372 / m - 6)
    const doorY = desk ? 441 : 406
    const deskBox = chain ? { x: 133, y: 139, w: 250, h: 74 } : { x: 133, y: 82, w: 250, h: 132 }
    return {
      box: [380, 486], size,
      homes: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: homeY })),
      up: (h) => ({ x: h.x, y: h.y - (TILE.h / 2) * size - 6 }),
      down: (h) => ({ x: h.x, y: h.y + (TILE.h / 2) * size + 53 }), // below both lines of words
      doors: Array.from({ length: m }, (_, i) => ({ x: wall ? 3 + (gap * wall - 2) / 2 : 4 + (372 / m) * (i + 0.5), y: doorY, w: wall ? Math.min(w, gap * wall - 16) : w, h: 82 })),
      front: (d) => ({ x: d.x, y: d.y - d.h / 2 - 15 }),
      slot: (d, i) => ({ x: d.x + (d.x > 300 ? -1 : 1) * (i + 1) * 28, y: d.y - d.h / 2 - 15 }),
      desk: deskBox,
      ear: { x: deskBox.x + 20, y: deskBox.y + deskBox.h / 2 + 12 },
      mouth: { x: deskBox.x - 6, y: deskBox.y + deskBox.h / 2 + 12 }, // answers leave beside the line, not through it
      earSlot: (i) => ({ x: deskBox.x + 52 + i * 30, y: deskBox.y + deskBox.h / 2 + 12 }),
      offices: OFFICES.map((_, k) => ({ x: 48 + k * 85, y: 38, w: 81, h: 62 })),
      gate: { x: 290, y: 310 },
      wall: wall && { x: 3, y: 74, w: 4 + gap * wall - 6, h: 384 },
      others: [{ x: 196, y: 400 }, { x: 318, y: 400 }],
      away: { x: 12, y: 0 },
    }
  }
  const homeX = desk ? 432 : 120
  const gap = 470 / n
  const two = sim.cfg.show || sim.cfg.lodge ? 9 : 0 // room for a second line of words
  const size = desk ? [1.2, 1.2, 1.05, 0.84 - two / 100, 0.72][n - 1] : [1.4, 1.4, wall ? 1 : 1.15, 0.88, 0.72][n - 1]
  const dgap = 470 / m
  const wallH = gap * wall - 14
  const dh = wall ? Math.min(118, wallH - 36) : Math.min(118, dgap - 14)
  const deskBox = chain ? { x: 148, y: 342, w: 270, h: 200 } : { x: 148, y: 240, w: 270, h: 270 }
  return {
    box: [860, 480], size,
    homes: Array.from({ length: n }, (_, i) => ({ x: homeX, y: gap * (i + 0.5) - 6 - two })),
    up: (h) => ({ x: h.x - Math.max(90, (TILE.w / 2) * size + 14), y: h.y }), // left of the words
    down: (h) => ({ x: h.x + (TILE.w / 2) * size + 16, y: h.y }),
    doors: Array.from({ length: m }, (_, i) => ({ x: 760, y: wall ? 8 + wallH / 2 + 4 : dgap * (i + 0.5) + 5, w: 170, h: dh })),
    front: (d) => ({ x: d.x - d.w / 2 - 20, y: d.y }),
    slot: (d, i) => ({ x: d.x - d.w / 2 - 20 - (i + 1) * 32, y: d.y }),
    desk: deskBox,
    ear: { x: 300, y: deskBox.y },
    mouth: { x: 300, y: deskBox.y - 14 },
    earSlot: (i) => ({ x: 300, y: deskBox.y + (i + 1) * 32 }),
    offices: OFFICES.map((_, k) => ({ x: 56 + k * 98, y: 66, w: 92, h: 112 })),
    gate: { x: 440, y: 400 },
    wall: wall && { x: 8, y: 8, w: 844, h: wallH },
    others: [{ x: 610, y: 330 }, { x: 750, y: 330 }],
    away: { x: 0, y: 15 },
  }
}

const mix = (a, b, t, s = { x: 0, y: 0 }) => ({ x: a.x + (b.x - a.x) * t + s.x, y: a.y + (b.y - a.y) * t + s.y })
const minus = (p) => ({ x: -p.x, y: -p.y })

function target(r, sim, L) {
  const home = L.homes[r.who]
  if (!home) return null
  const door = (j) => L.front(L.doors[j])
  const side = L.away
  // The place in a line: the first one stands in front, the others behind.
  const at = (j, k) => (k ? L.slot(L.doors[j], k - 1) : door(j))
  const ahead = (test) => sim.trips.filter((x) => x !== r && x.phase === r.phase && test(x) && x.t > r.t).length
  if (r.phase === 'call') {
    const k = sim.desk.queue.length + (sim.desk.busy ? 1 : 0) + ahead(() => true)
    return mix(L.up(home), k ? L.earSlot(k - 1) : L.ear, r.t)
  }
  if (r.phase === 'wait') return L.earSlot(sim.desk.queue.indexOf(r))
  if (r.phase === 'think') return L.ear
  if (r.phase === 'out' || r.phase === 'in') {
    const o = L.offices[r.office]
    const from = { x: o.x, y: L.desk.y - L.desk.h / 2 - 14 }
    return mix(from, { x: o.x, y: o.y + o.h / 2 + 12 }, r.phase === 'out' ? r.t : 1 - r.t)
  }
  if (r.phase === 'tell') return mix(L.mouth, L.up(home), r.t, minus(side))
  if (r.phase === 'go') {
    const from = r.from === null ? L.down(home) : door(r.from)
    if (r.to === null) return mix(from, sim.wall ? { x: L.gate.x, y: Math.max(L.gate.y, L.homes[r.who].y) } : between(from, L), r.t, minus(side))
    const k = sim.doors[r.to].queue.length + (sim.doors[r.to].busy ? 1 : 0) + ahead((x) => x.to === r.to)
    return mix(from, at(r.to, k), r.t, r.from === null ? minus(side) : undefined)
  }
  if (r.phase === 'line') return at(r.to, sim.doors[r.to].queue.indexOf(r) + 1)
  if (r.phase === 'serve') return door(r.to)
  if (r.phase === 'back') return mix(r.to === null ? (sim.wall ? { x: L.gate.x, y: Math.max(L.gate.y, L.homes[r.who].y) } : between(L.down(home), L)) : door(r.to), L.down(home), r.t, side)
  return null
}
// Where people stop when no door has their number: halfway on the street.
const between = (from, L) => (L.box[0] > 400 ? { x: from.x + 240, y: from.y } : { x: from.x, y: from.y + 60 })

// What people come for.
function Thing({ shop, size = 1 }) {
  return (
    <g transform={`scale(${size})`} stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
      {shop === 'books' ? <g><path d="M-15 8v-18h14q3 0 3 3q0-3 3-3h11v18h-11q-3 0-3 2q0-2-3-2z" fill="#dbe3ff" /><path d="M2-7v17" /></g>
        : shop === 'flowers' ? <g><path d="M0 11v-10M0 7q-7 0-8-5M0 7q7 0 8-5" stroke={GREEN} fill="none" strokeWidth="2.4" /><g fill="#e0457b" strokeWidth="1.1"><circle cx="-5" cy="-6" r="4.5" /><circle cx="5" cy="-6" r="4.5" /><circle cy="-11" r="4.5" /><circle cy="-1.5" r="4.5" /></g><circle cy="-6" r="3" fill="#ffc931" strokeWidth="1" /></g>
        : shop === 'toys' ? <g><path d="M-14 6v-9h9v-7h12v7h8v9z" fill={RED} /><circle cx="-7" cy="7" r="4.5" fill="#fff" /><circle cx="8" cy="7" r="4.5" fill="#fff" /></g>
        : shop === 'printer' ? <g><path d="M-9-3v-11h18v11" fill="#fff" /><rect x="-16" y="-4" width="32" height="13" rx="2" fill="#8d91a8" /><path d="M-9 5h18v9h-18z" fill="#fff" /></g>
        : shop === 'flour' ? <g><path d="M-10 11q-4-10 2-16l-3-6h22l-3 6q6 6 2 16z" fill="#fff6dc" /><path d="M-8-5h16" /></g>
        : shop === 'post' || shop === 'oldpost' ? <g><rect x="-15" y="-9" width="30" height="20" rx="2" fill="#fff" /><path d="M-15-8l15 11 15-11" fill="none" /></g>
        : <g><path d="M0-9v-6" stroke={RED} strokeWidth="2.6" /><path d="M-15 11v-12q0-8 15-8t15 8v12z" fill="#f7a8c4" /><path d="M-15-1q4 6 7.5 0t7.5 0t7.5 0t7.5 0" fill="#fff" /></g>}
    </g>
  )
}

const Head = ({ x, y, color, sad, plan }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-12 26a12 16 0 0 1 24 0z" fill={color} />
    <circle r="8.5" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    {plan && <path d="M-9-3a9 9 0 0 1 18 0z" fill={INK} />}
    <path d={sad ? 'M-3-1v1M3-1v1M-3 6q3-4 6 0' : 'M-3-1v1M3-1v1M-3 4q3 3 6 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)

const paint = (h, i) => (h.kind === 'prank' ? '#5b6079' : CLOTHES[i % 5])

// People who send letters only need to know that the letter has arrived.
const Tick = ({ size = 1 }) => <path transform={`scale(${size})`} d="M-9 1l6 6 12-13" fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

function HomeTile({ h, i, sim }) {
  const roof = h.kind === 'home' || h.kind === 'letter'
  const out = h.busy && sim.trips.some((r) => r.who === i && ['go', 'line', 'serve', 'back'].includes(r.phase))
  return (
    <g>
      {roof ? <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round"><path d="M12 34v48h76v-48z" fill="#fff6dc" /><path d="M2 36l48-34 48 34z" fill={paint(h, i)} /></g>
        : <path d="M6 82h88" stroke={INK} strokeWidth="3" strokeLinecap="round" />}
      {!out && <Head x={roof ? 34 : 34} y={roof ? 52 : 48} color={paint(h, i)} sad={h.failed} plan={h.kind === 'prank'} />}
      <g transform="translate(67 66)">
        {h.has ? (h.kind === 'letter' ? <Tick /> : <Thing shop={shopIcon(sim, h.has)} size={0.92} />) : h.failed ? <path d="M-8-8l16 16M8-8l-16 16" stroke={RED} strokeWidth="4.5" strokeLinecap="round" />
          : !['prank', 'letter'].includes(h.kind) && h.want !== 'flour' && <ellipse cy="9" rx="15" ry="4" fill="#fff" stroke="#8d91a8" strokeWidth="1.5" />}
      </g>
    </g>
  )
}

const shopIcon = (sim, name) => sim.shopOf(name)

function PhoneTile({ h, i, sim }) {
  return (
    <g>
      <rect x="18" y="-4" width="64" height="92" rx="7" fill={h.kind === 'prank' ? RED : INK} />
      <rect x="23" y="2" width="54" height="80" rx="2" fill={h.failed ? '#eceef5' : '#fff'} />
      <g transform="translate(50 42)">
        {h.kind === 'prank' ? <g fill={RED}><circle r="15" /><path d="M-13 9q13 18 26 0z" /><path d="M-9-4l7 3M9-4l-7 3" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></g>
          : h.failed ? <path d="M-10-10v4M10-10v4M-12 12q12-13 24 0" fill="none" stroke={RED} strokeWidth="3.6" strokeLinecap="round" />
          : h.has === 'flour' || (h.has && h.kind === 'letter') ? <Tick size={1.4} />
          : h.has ? <g><rect x="-27" y="-40" width="54" height="11" fill={BLUE} /><g transform="translate(0 -6)"><Thing shop={shopIcon(sim, h.has)} /></g><path d="M-18 16h36M-18 25h24" stroke="#aab2cf" strokeWidth="4" strokeLinecap="round" /></g>
          : h.busy && <g fill={CLOTHES[i % 5]}>{[-13, 0, 13].map((dx) => <circle key={dx} cx={dx} r="4" />)}</g>}
      </g>
    </g>
  )
}

function Home({ h, i, at, L, sim, skin, tall }) {
  const say = words[skin]
  const same = sim.homes.filter((x) => x.kind === h.kind || (say[x.kind] === say[h.kind]))
  const name = same.length > 1 ? `${say[h.kind]} ${same.indexOf(h) + 1}` : say[h.kind]
  const trip = h.busy && sim.trips.find((r) => r.who === i)
  const tag = h.tag ? (skin === 'shop' ? `Room ${h.tag}` : `192.168.1.${h.tag}`) : ''
  const wish = sim.cfg.show ? (h.kind === 'letter' ? (skin === 'shop' ? 'Sends a letter' : 'Sends a mail') : `${tall ? '' : skin === 'shop' ? 'Wants ' : 'Opens '}${h.want === 'toys' && skin === 'computer' ? 'the new site' : say[h.want]}`) : ''
  const state = h.failed ? (h.kind === 'letter' ? (skin === 'shop' ? 'Not delivered' : 'Not sent') : say.none) : tag || wish || (!trip || h.kind === 'prank' ? '' : ['call', 'wait', 'think', 'out', 'in', 'tell'].includes(trip.phase) ? say.call : trip.phase === 'line' ? say.wait : say.go)
  const below = (TILE.h / 2 + 4) * L.size
  const Tile = skin === 'shop' ? HomeTile : PhoneTile
  const wide = !tall && !wish && !tag
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size}) translate(${-TILE.w / 2} ${-TILE.h / 2})`}><Tile {...{ h, i, sim }} /></g>
      <text y={below + 15} className={tall ? 's-small s-line' : 's-label'}>{name}{state && wide && <tspan className={h.failed ? 's-bad' : 's-soft'}>: {state}</tspan>}</text>
      {state && !wide && <text y={below + 30} className={`s-small s-line ${h.failed ? 's-bad' : tag ? 's-slow' : 's-soft'}`} style={tall && state.length > 15 ? { fontSize: 11.5 } : undefined}>{state}</text>}
    </g>
  )
}

function Awning({ w, tall, on }) {
  const n = 6
  return Array.from({ length: n }, (_, k) => (
    <path key={k} transform={`translate(${(k * w) / n} 0)`} d={`M0 0h${w / n}v${tall ? 7 : 11}a${w / n / 2} 5 0 0 1-${w / n} 0z`} fill={!on ? '#b9bccb' : k % 2 ? '#fff' : RED} stroke={INK} strokeWidth="1.1" />
  ))
}

function Door({ door, box, sim, skin, tall }) {
  const { x, y, w, h } = box
  const shop = skin === 'shop'
  const say = words[skin]
  const open = door.on && door.shop
  const number = fullNumber(door.no, sim.style, shop)
  // The toy shop is new only in the scenes about its missing number.
  const name = sim.plain ? '' : door.shop === 'toys' && !shop && !sim.cfg.show ? 'toys.example' : door.shop ? say[door.shop] : say.empty
  const mine = !sim.plain && open
  const icon = tall ? { x: w / 2, y: 24, s: 0.72 } : { x: 34, y: h / 2 + 8, s: 1.15 }
  const tx = tall ? w / 2 : 116
  const small = tall || name.length > 13
  const fit = (text) => (text.length * 6.4 > (tall ? w : 116) - 4 ? { fontSize: Math.max(9.5, ((tall ? w : 116) - 4) / (text.length * 0.5)) } : undefined)
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="8" fill={open ? '#fff' : '#e9e9ef'} stroke={!door.on ? RED : INK} strokeWidth="2.2" strokeDasharray={door.shop ? undefined : '5 5'} />
      {shop ? <Awning {...{ w, tall }} on={open} /> : <g><rect width={w} height={tall ? 10 : 15} rx="6" fill={open ? INK : '#8d91a8'} /><circle cx="12" cy={tall ? 5 : 7.5} r="3.2" fill={open ? '#55e0b0' : door.on ? '#cfd5e8' : '#ff8d85'} /></g>}
      <g transform={`translate(${icon.x} ${icon.y}) scale(${icon.s})`} opacity={open ? 1 : 0.35}>
        {sim.plain ? (shop ? <g transform={tall ? 'translate(0 22) scale(1.4)' : ''}><rect x="-13" y="-20" width="26" height="42" rx="2" fill="#c98744" stroke={INK} strokeWidth="1.8" /><circle cx="7" cy="2" r="2.4" fill="#fff6dc" /></g>
          : <g transform={tall ? 'translate(0 20) scale(1.3)' : ''}>{[-20, -5, 10].map((dy) => <rect key={dy} x="-18" y={dy} width="36" height="12" rx="2.5" fill="#dbe3ff" stroke={INK} strokeWidth="1.8" />)}</g>)
          : door.shop && <Thing shop={door.shop === 'flour' && !shop ? 'printer' : door.shop} />}
      </g>
      {sim.plain ? !tall && <text x={tx} y={h / 2 + 14} className="s-label">{shop ? 'Door ?' : 'Server ?'}</text> : (
        <g>
          <text x={tx} y={tall ? 53 : h / 2 + 2} className={small ? 's-small' : 's-label'} style={fit(name)}>{name}</text>
          <text x={tx} y={tall ? 70 : h / 2 + 24} className={`s-small ${number ? (mine ? 's-good' : 's-soft') : 's-bad'}`} style={fit(number ?? say.no)}>{number ?? say.no}</text>
          {!door.on && !tall && <text x={tx} y={h / 2 + 41} className="s-small s-bad">{say.closed}</text>}
        </g>
      )}
    </g>
  )
}

function Desk({ sim, L, skin, tall }) {
  const { x, y, w, h } = L.desk
  const { desk } = sim
  const shop = skin === 'shop'
  const say = words[skin]
  const { board } = sim.cfg
  const head = sim.cfg.written ? 'note' : board // the desk has asked before, and wrote everything down
  const works = desk.on && desk.busy
  const label = (l) => (l.to ? say.letters : say[l.name])
  const value = (l) => (l.gone ? say.gone : l.same ? `same as ${say[l.same]}` : l.to ? (shop ? `${say[l.to]}, ${l.no}` : say[l.to]) : shop ? `Door ${l.no}` : `203.0.113.${l.no}`)
  const notes = [...desk.notes].map(([name, n]) => ({ name, no: n.no, part: Math.max(0, (n.until - sim.time) / sim.keep) }))
  const lines = !desk.on ? [] : board === 'list' ? sim.lines : board === 'note' ? notes : []
  const heard = board === 'steps' ? [...say.hears, shop ? `Door ${sim.lines[0].no}` : `203.0.113.${sim.lines[0].no}`].slice(0, desk.heard) : []
  const top = tall ? (sim.chain ? 32 : 40) : sim.chain ? 96 : 104 // where the paper begins
  const paper = { x: 8, y: top, w: w - 16, h: h - top - 7 }
  const row = tall ? 21 : board === 'list' && lines.length > 2 ? 42 : 40
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="10" fill={desk.on ? '#fff' : '#e9e9ef'} stroke={desk.on ? INK : RED} strokeWidth="2.6" />
      <rect width={w} height={tall ? 6 : 12} rx="5" fill={desk.on ? BLUE : '#8d91a8'} />
      <g transform={tall ? `translate(26 ${sim.chain ? 19 : 22}) scale(.62)` : 'translate(48 48) scale(1.2)'} opacity={desk.on ? 1 : 0.4}>
        {shop ? <Head x={0} y={-4} color={works ? '#b8600a' : GREEN} /> : [-19, -5, 9].map((dy) => <g key={dy}><rect x="-22" y={dy} width="44" height="12" rx="2.5" fill={works ? '#ffc931' : '#dbe3ff'} stroke={INK} strokeWidth="1.7" /><circle cx="-15" cy={dy + 6} r="2.4" fill={desk.on ? GREEN : RED} /></g>)}
      </g>
      <text x={tall ? 134 : 162} y={tall ? (sim.chain ? 23 : 27) : 46} className="s-label">{say.desk}{tall && !desk.on ? <tspan className="s-bad">: {say.closed}</tspan> : tall && board && <tspan className="s-soft">: {say[head].toLowerCase()}</tspan>}</text>
      {!tall && (!desk.on ? <text x="162" y="66" className="s-small s-bad">{say.closed}</text> : board && <text x="162" y="66" className="s-small s-soft">{say[head]}</text>)}
      {board && (
        <g transform={`translate(${paper.x} ${paper.y})`}>
          <rect width={paper.w} height={paper.h} rx="4" fill={desk.on ? '#fff6dc' : '#dcdde6'} stroke={INK} strokeWidth="1.5" />
          {heard.map((text, k) => (tall
            ? k === heard.length - 1 && <text key={k} x={paper.w / 2} y={paper.h / 2 + 5} className={`s-small ${k === 2 ? 's-good' : ''}`}>{`${k + 1}. ${text}`}</text>
            : <text key={k} x={paper.w / 2} y={24 + k * 26} className={`s-small ${k === 2 ? 's-good' : ''}`}>{`${k + 1}. ${text}`}</text>))}
          {desk.on && board !== 'steps' && !lines.length && <text x={paper.w / 2} y={paper.h / 2 + 5} className="s-small s-soft">{say.blank}</text>}
          {lines.map((l, k) => {
            const old = board === 'note' && l.no !== sim.shopNumber
            const y0 = lines.length === 1 ? paper.h / 2 : 4 + (paper.h - 8) * ((k + 0.5) / lines.length)
            const bad = l.gone || old || (board === 'list' && !l.same && !l.gone && l.shop && l.no !== sim.shopNumber) || l.to === 'oldpost'
            const one = `${label(l)}: `
            return tall
              ? <text key={l.name} x={paper.w / 2} y={y0 + (board === 'note' ? 0 : 4)} className="s-small" style={(one + value(l)).length > 34 ? { fontSize: 11 } : undefined}>{one}<tspan className={bad ? 's-bad' : 's-good'}>{value(l)}</tspan></text>
              : <g key={l.name}><text x={paper.w / 2} y={y0 - 3} className="s-small">{label(l)}</text><text x={paper.w / 2} y={y0 + 14} className={`s-small ${bad ? 's-bad' : 's-good'}`}>{value(l)}</text></g>
          })}
          {board === 'note' && lines.map((l) => <g key={l.name} transform={`translate(14 ${paper.h - (tall ? 9 : 12)})`}><rect width={paper.w - 28} height="5" rx="2.5" fill="#e6d9b0" /><rect width={Math.max(3, (paper.w - 28) * l.part)} height="5" rx="2.5" fill={GOLD} /></g>)}
        </g>
      )}
    </g>
  )
}

function Office({ id, box, busy, sim, skin, tall }) {
  const { x, y, w, h } = box
  const shop = skin === 'shop'
  const say = words[skin]
  const owner = id === 'owner'
  const no = sim.lines[0].no
  return (
    <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
      <rect width={w} height={h} rx="7" fill={busy ? '#fff3cd' : '#fff'} stroke={busy ? '#b8600a' : INK} strokeWidth={busy ? 3 : 2} />
      <g transform={`translate(${w / 2} ${tall ? 22 : 40}) scale(${tall ? 0.62 : 1.05})`}>
        {owner ? null : shop ? <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round"><path d="M-24-10l24-14 24 14z" fill="#8a4bd0" /><path d="M-20-9v24M-7-9v24M7-9v24M20-9v24" strokeWidth="4" /><path d="M-26 17h52" strokeWidth="4" /></g>
          : [-20, -5, 10].map((dy) => <g key={dy}><rect x="-22" y={dy} width="44" height="12" rx="2.5" fill="#dbe3ff" stroke={INK} strokeWidth="1.7" /><circle cx="-15" cy={dy + 6} r="2.4" fill={GREEN} /></g>)}
      </g>
      {owner && <g transform={`translate(${w / 2} ${tall ? 22 : 40})`}><rect x={-w / 2 + 8} y={tall ? -14 : -24} width={w - 16} height={tall ? 28 : 46} rx="3" fill="#fff6dc" stroke={INK} strokeWidth="1.5" /><text y={tall ? 6 : 6} className={tall ? 's-label' : 's-label s-good'} style={{ fontSize: tall ? 13 : 17 }}>{shop ? `Door ${no}` : `…${no}`}</text></g>}
      <text x={w / 2} y={tall ? 54 : h - 14} className="s-small" style={{ fontSize: tall ? 11 : 12.5 }}>{say[id]}</text>
    </g>
  )
}

function Traveller({ r, x, y, sim, skin }) {
  const shop = skin === 'shop'
  const h = sim.homes[r.who]
  const color = paint(h, r.who)
  const talk = ['call', 'wait', 'think', 'out', 'in', 'tell'].includes(r.phase) // a call to the desk, nobody walks
  const back = r.phase === 'back'
  const failed = (r.phase === 'tell' && r.no === null) || (back && !r.got && h.kind !== 'prank')
  // A machine that nobody can reach sends nothing back, so in the computer view the request ends on its way.
  const lost = !shop && ((back && (r.to === null || !sim.doors[r.to].on || !sim.doors[r.to].shop)) || (r.phase === 'tell' && r.why === 'closed'))
  if (lost && r.t > 0.6) return null
  const sign = r.phase === 'tell' && r.no !== null ? r.no : r.phase === 'in' ? (r.office === OFFICES.length - 1 ? sim.lookUp(r.want).no : '→') : talk ? '?' : null
  const slip = r.phase === 'go' || r.phase === 'line' || r.phase === 'serve'
  const wrong = slip && r.no !== null && sim.cfg.numbers && h.number === 42 && h.want === 'cakes'
  const carried = r.no ?? '?'
  return (
    <g transform={`translate(${x} ${y})`} opacity={lost ? 1 - r.t / 0.6 : 1}>
      {talk ? (
        <g>
          {shop ? <path d="M-13-11h26q4 0 4 4v11q0 4-4 4h-15l-7 7v-7h-4q-4 0-4-4v-11q0-4 4-4z" fill={failed ? RED : color} stroke="#fff" strokeWidth="1.2" />
            : <rect x="-15" y="-10" width="30" height="20" rx="3" fill={failed ? RED : color} stroke="#fff" strokeWidth="1.2" />}
          {failed ? <path d="M-4-6l8 8M4-6l-8 8" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" transform={shop ? '' : 'translate(0 2)'} />
            : <text y={shop ? 4 : 5.5} className="s-small" style={{ fill: '#fff', fontSize: 14 }}>{sign}</text>}
        </g>
      ) : shop ? (
        <g>
          <path d="M-9 12a9 10 0 0 1 18 0z" fill={color} />
          <circle r="6" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
          {h.kind === 'prank' && <path d="M-6.5-6a6.5 6.5 0 0 1 13 0z" fill={INK} />}
          {slip && h.kind === 'prank' ? null : slip ? (
            h.kind === 'letter' ? <g transform="translate(15 2) scale(.55)"><Thing shop="post" /></g>
              : <g><rect x="7" y="-8" width="20" height="16" rx="2" fill="#fff" stroke={wrong ? RED : INK} strokeWidth="1.3" /><text x="17" y="4.5" className={`s-small ${wrong ? 's-bad' : ''}`} style={{ fontSize: 12 }}>{carried}</text></g>
          ) : failed ? <path d="M10-5l8 8M18-5l-8 8" stroke={RED} strokeWidth="2.8" strokeLinecap="round" />
            : r.got && h.kind !== 'letter' && <g transform="translate(17 0) scale(.62)"><Thing shop={shopIcon(sim, r.want)} /></g>}
        </g>
      ) : (
        <g>
          <rect x="-15" y="-10" width="30" height="20" rx="3" fill={failed ? RED : color} stroke="#fff" strokeWidth="1.2" />
          {failed ? <path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" strokeWidth="2.6" />
            : back ? <path d="M-8-4h16M-8 0h16M-8 4h9" stroke="#fff" strokeWidth="1.8" />
            : h.kind === 'letter' ? <path d="M-14-9l14 10 14-10" stroke="#fff" strokeWidth="1.8" fill="none" />
            : h.kind === 'prank' ? <path d="M0-6v7M0 5v1" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            : <text y="4.5" className="s-small" style={{ fill: '#fff' }}>{carried}</text>}
        </g>
      )}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const L = layout(tall, sim)
  const before = seen.current
  const now = new Map()
  for (const r of sim.trips) {
    const old = before.get(r.id)
    const to = target(r, sim, L) ?? old
    if (!to) continue
    // Ease towards the target so people walk up the line instead of jumping. A new call starts at its own home.
    const jump = !old || !playing || old.phase !== r.phase && r.phase === 'go' && r.from === null
    now.set(r.id, { phase: r.phase, ...(jump ? { x: to.x, y: to.y } : { x: old.x + (to.x - old.x) * 0.3, y: old.y + (to.y - old.y) * 0.3 }) })
  }
  seen.current = now
  const [bw, bh] = L.box
  const { desk, chain, wall } = sim
  const say = words[skin]
  const road = { stroke: '#b4bdd9', strokeWidth: 3, strokeLinecap: 'round', fill: 'none' }
  const officeBusy = desk?.busy && ['out', 'in'].includes(desk.busy.phase) ? desk.busy.office : -1
  const again = sim.rounds > 0 && sim.time - sim.start < 2
  const inside = (i) => !wall || i < wall
  return (
    <svg viewBox={`0 0 ${bw} ${bh}`} role="img" aria-label={step.title}>
      {wall > 0 && <g><rect x={L.wall.x} y={L.wall.y} width={L.wall.w} height={L.wall.h} rx="12" fill="#e4eafc" stroke={INK} strokeWidth="3" /><text x={L.wall.x + (tall ? L.wall.w / 2 : 440)} y={tall ? 94 : 32} className="s-small s-soft">{tall && wall === 1 ? (skin === 'shop' ? 'Building' : 'Your Wi-Fi') : say.building}</text></g>}
      {wall > 0 && sim.homes.some((h) => h.kind === 'friend') && L.others.map((o) => (
        <g key={o.x} transform={`translate(${o.x} ${o.y})`}>
          <rect x="-56" width="112" height="70" rx="8" fill="#e9e9ef" stroke={INK} strokeWidth="2" strokeDasharray="5 5" />
          <text y="30" className="s-small s-soft" style={{ fontSize: 12 }}>{say.other}</text>
          <text y="50" className="s-small">{fullNumber(sim.doors[0].no, sim.style, skin === 'shop')}</text>
        </g>
      ))}
      <g {...road}>
        {desk && L.homes.map((h, i) => { const a = L.up(h); return <path key={i} d={`M${a.x} ${a.y}L${L.ear.x} ${L.ear.y}`} strokeDasharray={desk.on ? '7 6' : '2 9'} /> })}
        {chain && L.offices.map((o, k) => <path key={k} d={`M${o.x} ${o.y + o.h / 2}V${L.desk.y - L.desk.h / 2}`} strokeDasharray="7 6" />)}
        {L.homes.map((h, i) => inside(i) && sim.homes[i].kind !== 'prank' && L.doors.map((d, j) => { const a = L.down(h); const b = L.front(d); return <path key={`${i}-${j}`} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} strokeWidth={L.doors.length > 2 ? 1.6 : 2.4} /> }))}
      </g>
      {chain && OFFICES.map((id, k) => <Office key={id} box={L.offices[k]} busy={k === officeBusy} {...{ id, sim, skin, tall }} />)}
      {desk && <Desk {...{ sim, L, skin, tall }} />}
      {sim.doors.map((door, j) => <Door key={j} box={L.doors[j]} {...{ door, sim, skin, tall }} />)}
      {L.homes.map((at, i) => <Home key={i} h={sim.homes[i]} {...{ i, at, L, sim, skin, tall }} />)}
      {sim.cfg.day && <text x={tall ? 50 : 430} y={tall ? 30 : 36} className="s-label" style={{ fontSize: 20 }}>Day {sim.day + 1}</text>}
      {again && <text x={tall ? 190 : 610} y={tall ? 340 : 24} className="s-small s-line s-slow">From the start again</text>}
      <g pointerEvents="none">{sim.trips.filter((r) => now.has(r.id)).map((r) => <Traveller key={r.id} r={r} {...now.get(r.id)} {...{ sim, skin }} />)}</g>
    </svg>
  )
}
