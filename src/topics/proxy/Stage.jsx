import { SHELF } from './sim.js'
import { placesOf, tagOf } from './places.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const SKIN = '#8d5a3b'
const GREY = '#9aa1b9'
const KIND = ['#2340c7', '#ffc931', '#e0457b', '#0f8a67'] // printing, binding, photos, ID cards
const SHOP = ['#e2711d', '#147a94', '#8a4bd0'] // snacks, books, games
const SHIRTS = ['#e0457b', '#2340c7', '#0f8a67', '#e2711d']
const TOWN = ['#6d7bb5', '#b5786d', '#5f9a86', '#a08a4d', '#8b6db5', '#4f8fb0', '#b0697f', '#7a8f4f']

const words = {
  shop: {
    room: 'Room', names: ['Anu', 'Bala', 'Charu', 'Dev'], mani: 'Mani', guru: 'Guru', selvi: 'Selvi', latha: 'Latha', away: 'Away', rests: 'Latha rests',
    shops: ['Snack shop', 'Book shop', 'Game shop'], kinds: ['Printing', 'Binding', 'Photos', 'ID cards'], same: 'Printing', door: 'Door',
    things: { chips: 'chips', bun: 'bun', pen: 'pen', book: 'book', ludo: 'ludo', paper: 'exam paper', list: 'price list' },
    list: 'Selvi’s list', book: 'Shop’s book', knows: 'They know', notes: 'Guru’s book', wrong: 'Wrong door', moving: 'Moving…', soon: 'New room',
    cupboard: ['Paper'], wait: 'Waits', take: 'Takes', thief: 'Thief', pile: 'Copies', none: 'No copy', lockOld: 'Old lock', lockNew: 'New lock', lock: 'Changing…', site: ['Print', 'shop'], to: 'Print shop', stop: 'no',
    rule: { shop: ['Rule:', 'no game shop'], may: ['Game shop:', 'only Anu'], thing: ['Rule:', 'no chips'] },
  },
  computer: {
    room: 'Phone', names: ['192.0.2.1', '192.0.2.2', '192.0.2.3', '192.0.2.4'], mani: 'Proxy', guru: 'Open proxy', selvi: 'Reverse proxy', latha: 'Second proxy', away: 'Stopped', rests: 'Second proxy',
    shops: ['Fun site', 'Study site', 'Game site'], kinds: ['Pages', 'Payments', 'Photos', 'Search'], same: 'Server', door: 'Address',
    things: { chips: 'video', bun: 'song', pen: 'notes', book: 'book', ludo: 'game', paper: 'big file', list: 'page' },
    list: 'Settings', book: 'Who asked', knows: 'Apps know', notes: 'Its list', wrong: 'Wrong server', moving: 'New address…', soon: 'New server',
    cupboard: ['Data-', 'base'], wait: 'Waits', take: 'Reads', thief: 'Bad program', pile: 'Copies', none: 'No copy', lockOld: 'Old certificate', lockNew: 'New certificate', lock: 'Changing…', site: ['Web-', 'site'], to: 'Website', stop: 'blocked',
    rule: { shop: ['Rule:', 'no game site'], may: ['Game site:', 'only Anu'], thing: ['Rule:', 'no videos'] },
  },
}
const proxyName = (sim, skin) => (skin === 'shop' ? 'Mani' : sim.helper === 'gate' ? 'Transparent proxy' : sim.cfg.tunnel ? 'Tunnel proxy' : sim.cfg.forward ? 'Forward proxy' : 'Proxy')
const PROXY = '192.0.2.5' // the address of the proxy near the phones
const FREE = '203.0.113.9' // the open proxy, somewhere else on the internet
const byName = (line, skin) => (skin === 'shop' ? (line.room ? `Room ${line.room}` : line.by === 'guru' ? 'Guru' : 'Mani') : line.room ? words.computer.names[line.room - 1] : line.by === 'guru' ? FREE : PROXY)

const Txt = ({ x = 0, y = 0, s = 13, c = '', children, ...more }) => <text x={x} y={y} className={`s-small ${c}`} style={{ fontSize: s, ...more }}>{children}</text>
const Cross = ({ r = 7, w = 3.4 }) => <path d={`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`} stroke={RED} strokeWidth={w} strokeLinecap="round" />
const Padlock = ({ k = 1, fill = YELLOW, open }) => (
  <g transform={`scale(${k})`}>
    <path d={open ? 'M-4 -1v-4a4 4 0 0 1 8 0' : 'M-4 -1v-3a4 4 0 0 1 8 0v3'} transform={open ? 'translate(6 0)' : undefined} fill="none" stroke={INK} strokeWidth="2" />
    <rect x="-6.5" y="-1" width="13" height="10" rx="2" fill={fill} stroke={INK} strokeWidth="1.5" />
  </g>
)
const Key = ({ k = 1 }) => (
  <g transform={`scale(${k})`} fill="none" stroke={INK} strokeLinecap="round">
    <path d="M0 0h13M9 0v5M13 0v5" strokeWidth="6" /><circle cx="-5" r="5" strokeWidth="6" />
    <path d="M0 0h13M9 0v5M13 0v5" stroke={YELLOW} strokeWidth="3" /><circle cx="-5" r="5" stroke={YELLOW} strokeWidth="3" />
  </g>
)

// ---- people

function Person({ shirt, staff, sad, look, k = 1 }) {
  return (
    <g transform={`scale(${k})`}>
      <path d="M-11 15v-9a11 11 0 0 1 22 0v9z" fill={shirt} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {look === 'long' && <path d="M-9-13q-3 12 1 15M9-13q3 12-1 15" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />}
      <circle cy="-11" r="8.5" fill={SKIN} stroke={INK} strokeWidth="1.4" />
      <path d={staff ? 'M-11-14h22M-9-15q9-11 18 0z' : 'M-8.5-12q8.5-13 17 0q-8-5-17 0z'} fill={staff ? '#c25e00' : INK} stroke={staff ? INK : 'none'} strokeWidth="1.4" />
      {look === 'dark' && <path d="M-8-12h16M-6-12v3h4v-3M2-12v3h4v-3" stroke={INK} strokeWidth="1.5" fill={INK} />}
      <path d={sad ? 'M-3-12v1M3-12v1M-3-5q3-3 6 0' : 'M-3-12v1M3-12v1M-3-7q3 3 6 0'} stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  )
}

// ---- slips, boxes and what comes back; in the computer view requests and answers

const INSIDE = {
  chips: 'M-7-8h14l-1.5 16h-11zM-3-3h6', bun: 'M-8 2a8 8 0 0 1 16 0zM-8 5h16', pen: 'M-7 7l2-5L5-8l3 3L-2 5z', book: 'M-8-7h7l1 1 1-1h7v13H1l-1 1-1-1h-7zM0-6V7',
  ludo: 'M-7-7h14v14H-7zM-3-3v.1M3 3v.1M3-3v.1M-3 3v.1', paper: 'M-6-8h12v16H-6zM-3-4h6M-3 0h6M-3 4h4', list: 'M-6-8h12v16H-6zM-3-4h6M-3 0h6M-3 4h6',
}
const WORK = ['M-6-8h12v16H-6zM-3-4h6M-3 0h6M-3 4h4', 'M-7-8h12a2 2 0 0 1 2 2V8H-7zM-4-8V8', 'M-9-7H9V7H-9zM-6 4l4-5 3 3 2-2 3 4', 'M-9-6H9V6H-9zM-6-2h4v4h-4zM1-2h5M1 1h5']

// A finished photo. Each one is different, so nobody can use the photo of somebody else.
const Photo = ({ n }) => (
  <g>
    <rect x="-11" y="-12" width="22" height="24" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.4" />
    <rect x="-8.5" y="-9.5" width="17" height="15" fill={['#ffd9e6', '#d9f3e9', '#dbe3ff', '#fff0c2'][n % 4]} />
    <circle cy="-3.5" r="3.6" fill={SKIN} /><path d="M-6 5.500a6 5 0 0 1 12 0z" fill={TOWN[(n * 5) % 8]} />
    <path d={n % 3 ? 'M-3.8-4q3.8-6 7.6 0z' : 'M-3.8-4q3.8-6 7.6 0v5'} fill={INK} />
  </g>
)

function Slip({ o, sim, skin, tall, mark, hideName }) {
  const print = sim.cfg.scene === 'print'
  const machine = skin === 'computer'
  const say = words[skin]
  const color = (print ? KIND : SHOP)[o.need]
  const closed = sim.isClosed(o)
  if (closed) {
    const name = print ? say.site : say.shops[o.need].split(' ')
    const w = machine ? 42 : 38
    return (
      <g>
        <rect x={-w / 2} y="-14" width={w} height="28" rx={machine ? 6 : 2} fill={GREY} stroke={INK} strokeWidth="1.8" />
        <rect x={-w / 2 + 3} y="-11.5" width={w - 6} height="23" rx="2" fill="#fff" />
        {hideName ? <path d="M-9-4h18M-9 4h18" stroke={GREY} strokeWidth="2.5" /> : name.map((n, i) => <Txt key={n} y={i * 10.5 - 1.5} s={11}>{n}</Txt>)}
        <g transform={`translate(${w / 2 - 2} -13)`}><Padlock k={0.8} /></g>
        {mark && <g transform={`translate(${-w / 2 + 1} 12)`}><circle r="6.5" fill={RED} stroke="#fff" strokeWidth="1.5" /><path d="M-2.5-3h5l-.5 6h-4z" fill="#fff" /></g>}
      </g>
    )
  }
  const opened = o.box && (print ? o.phase === 'desk' : o.phase === 'buy')
  const lid = opened && !machine && <path d="M-16 0v13h32v-13M-16 0l-7-6M16 0l7-6" fill="none" stroke={INK} strokeWidth="2" />
  const ad = o.ad && o.got && <g transform="translate(9 -11)"><rect x="-10" y="-6" width="20" height="12" rx="2" fill={RED} /><Txt y="4" s={10.5} fill="#fff">AD</Txt></g>
  if (machine) {
    return (
      <g>
        <rect x="-18" y="-12" width="36" height="24" rx="6" fill={o.got ? color : '#fff'} stroke={o.got ? INK : color} strokeWidth={o.got ? 1.6 : 4} />
        {o.photo && o.got && <g transform="scale(.8)"><Photo n={o.photo} /></g>}
        {o.photo && o.got ? null : o.got ? <path d="M-6 0l4 5 8-9" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M-7 0H6M1-5l5 5-5 5" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />}
        {ad}
      </g>
    )
  }
  if (!o.got) {
    return (
      <g>
        {lid}
        <rect x="-9" y="-12" width="18" height="24" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.5" />
        <rect x="-9" y="-12" width="18" height="10" rx="1.5" fill={color} stroke={INK} strokeWidth="1.5" />
        <path d="M-5 3h10M-5 7h7" stroke={GREY} strokeWidth="2" />
      </g>
    )
  }
  if (o.photo) return <Photo n={o.photo} />
  return (
    <g>
      <circle r={tall ? 13 : 13.5} fill={color} stroke={INK} strokeWidth="1.6" />
      <path d={print ? WORK[o.need] : INSIDE[o.thing]} transform="scale(.82)" fill="#fff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      {ad}
    </g>
  )
}

const Nothing = ({ machine, no, skin }) => (
  <g>
    {machine ? <rect x="-18" y="-12" width="36" height="24" rx="6" fill="#fde3e0" stroke={RED} strokeWidth="3" /> : <circle r="11" fill="#fff" stroke={RED} strokeWidth="2.6" />}
    {no && !machine ? <Txt y="4.5" s={13} c="s-bad">{words[skin].stop}</Txt> : <Cross r={5} />}
  </g>
)

// ---- things that stand still

function Hostel({ L, sim, skin }) {
  const machine = skin === 'computer'
  const say = words[skin]
  return L.hostel.cells.map((c, r) => {
    const a = sim.askers.find((x) => x.kind === 'student' && x.i === r)
    const here = !a.order && a.has
    const at = L.room(r)
    const small = L.tall
    const narrow = small && !machine && L.hostel.cells.length > 3 // four rooms: each name ends before the hair of its owner
    const left = small ? c.x + 4 : c.x + 10
    const title = machine && r === 3 ? 'New phone' : `${say.room} ${r + 1}` // Dev has a new one
    const under = machine && sim.cfg.rule?.may ? `Login: ${words.shop.names[r]}` : say.names[r]
    return (
      <g key={r}>
        <rect x={c.x + 1} y={c.y + 1} width={c.w - 2} height={c.h - 2} rx={machine ? 9 : 3} fill={here && !a.has.got ? '#fde3e0' : machine ? '#e9edfb' : '#fff3d6'} stroke={INK} strokeWidth="1.8" />
        {small
          ? <Txt x={c.x + (machine ? c.w / 2 : 25)} y={c.y + 15} s={machine && r === 3 ? 11.5 : 12.5}>{title}</Txt>
          : <Txt x={left} y={c.y + c.h / 2 - 3} s={16} textAnchor="start">{title}</Txt>}
        {small
          ? <Txt x={c.x + (machine ? c.w / 2 : narrow ? 37 : 25)} y={c.y + (machine ? 28 : 31)} s={machine ? 11.5 : 13} c={machine ? '' : 's-soft'} textAnchor={narrow ? 'end' : undefined}>{under}</Txt>
          : <Txt x={left} y={c.y + c.h / 2 + 15} s={14} c="s-soft" textAnchor="start">{under}</Txt>}
        {machine && here && <g transform={`translate(${at.x} ${at.y}) scale(${small ? 0.72 : 1})`}><Had has={a.has} sim={sim} skin={skin} /></g>}
      </g>
    )
  })
}

// What somebody has at home. A box is opened there.
const Had = ({ has, sim, skin }) => (has.got
  ? <Slip o={{ ...has, box: false, phase: 'home' }} sim={sim} skin={skin} />
  : <Nothing machine={skin === 'computer'} no={has.no} skin={skin} />)

function Book({ box, title, lines, skin, tall, what, count }) {
  const s = tall ? 11.5 : 13
  const row = tall ? 14.5 : 18
  const room = Math.floor((box.h - (title ? (tall ? 18 : 24) : 5) - (count ? row : 0)) / row)
  const from = title ? (tall ? 14 : 18) : 1
  return (
    <g>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="4" fill="#fff" stroke={INK} strokeWidth="1.6" />
      {title && <Txt x={box.x + box.w / 2} y={box.y + (tall ? 13 : 17)} s={tall ? 12.5 : 15}>{title}</Txt>}
      {lines.slice(-room).map((l, i) => (
        <g key={lines.length - Math.min(room, lines.length) + i}>
          {what && <circle cx={box.x + 12} cy={box.y + from + (i + 1) * row - s * 0.36} r="4.5" fill={KIND[l.need]} stroke={INK} strokeWidth="1" />}
          <Txt x={box.x + (what ? 21 : 5)} y={box.y + from + (i + 1) * row} s={s} c={l.room ? 's-bad' : ''} textAnchor="start">{l.text}</Txt>
        </g>
      ))}
      {count && <Txt x={box.x + box.w / 2} y={box.y + box.h - 5} s={s} c="s-soft">{count}</Txt>}
    </g>
  )
}

function Shops({ L, sim, skin }) {
  const say = words[skin]
  const machine = skin === 'computer'
  return L.shops.map((c, i) => {
    const mid = L.tall ? c.x + c.w / 2 : c.x + 52
    const lines = sim.books[i].map((l) => ({ ...l, text: `${byName(l, skin)}: ${say.things[l.thing]}` }))
    return (
      <g key={i}>
        <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={machine ? 12 : 3} fill={machine ? '#e9edfb' : '#fff'} stroke={INK} strokeWidth="2.2" />
        {machine
          ? <g><path d={`M${c.x + 1} ${c.y + (L.tall ? 36 : 14)}h${c.w - 2}`} stroke={SHOP[i]} strokeWidth="5" /></g>
          : <path d={`M${c.x} ${c.y + (L.tall ? 28 : 0)}h${c.w}v12h${-c.w}z`} fill={SHOP[i]} stroke={INK} strokeWidth="1.6" />}
        <g transform={`translate(${mid} ${c.y + (L.tall ? 55 : 88)}) scale(${L.tall ? 0.95 : 1.9})`}><path d={INSIDE[['chips', 'book', 'ludo'][i]]} fill={SHOP[i]} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" /></g>
        <Txt x={mid} y={c.y + (L.tall ? 19 : 48)} s={L.tall ? 14 : 16}>{say.shops[i]}</Txt>
        <Book box={c.book} lines={lines} skin={skin} tall={L.tall} />
      </g>
    )
  })
}

function Rooms({ L, sim, skin }) {
  const say = words[skin]
  const machine = skin === 'computer'
  const { share, cupboard } = sim.cfg
  return L.places.map((c, place) => {
    const kind = share ? place : sim.kindAt(place)
    if (kind < 0) {
      return (
        <g key={place}>
          <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="4" fill="none" stroke={GREY} strokeWidth="2" strokeDasharray="6 6" />
          <Txt x={c.name.x} y={c.name.y} s={L.tall ? 12.5 : 16} c="s-soft">{say.soon}</Txt>
        </g>
      )
    }
    const room = sim.rooms[kind]
    const o = room.busy
    const moving = sim.movingNow && kind < 2
    const wide = !sim.desk
    const color = KIND[share ? 0 : kind]
    const holds = cupboard && o && o.done < SHELF
    const part = o ? Math.min(1, o.done / o.need4) : 0
    const bar = { x: c.x + 6, y: c.y + c.h - (L.tall && sim.desk ? 6 : 9), w: c.w - 12 }
    return (
      <g key={place}>
        <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={machine ? 10 : 3} fill={o?.wrong ? '#fde3e0' : '#fff'} stroke={o?.wrong ? RED : INK} strokeWidth={o?.wrong ? 3.4 : 2.2} strokeDasharray={moving ? '6 5' : undefined} />
        {!moving && (wide && !L.tall
          ? <rect x={c.name.x - 46} y={c.name.y - 22} width="92" height="7" rx="3.5" fill={color} />
          : <rect x={c.x + 2} y={c.y + 2} width={c.w - 4} height="5" rx="2.5" fill={color} />)}
        <Txt x={c.name.x + (moving && !wide ? 10 : 0)} y={c.name.y} s={L.tall ? (moving && L.places.length > 3 ? 11 : 13) : 16.5} c={moving ? 's-slow' : ''}>{moving ? say.moving : share ? `${say.same} ${place + 1}` : say.kinds[kind]}</Txt>
        {wide && <Txt x={L.tall ? c.name.x - 27 : c.x + 38} y={L.tall ? c.y + 20 : c.y + c.h - 14} s={L.tall ? 11.5 : 15} c="s-soft">{say.door} {place + 1}</Txt>}
        {!wide && !share && <g transform={`translate(${c.x + (L.tall ? 12 : 15)} ${c.y + (L.tall ? 56 : 19)})`}><circle r={L.tall ? 8 : 10.5} fill={INK} /><Txt y={L.tall ? 4 : 5} s={L.tall ? 11.5 : 15} fill="#fff">{place + 1}</Txt></g>}
        {wide && sim.box && <g transform={`translate(${c.key.x} ${c.key.y})`}><Key k={0.95} /></g>}
        {wide && sim.box && <Book box={c.book} title={say.book} lines={sim.book.filter((l) => l.need === kind || (l.at > sim.movedAt && sim.known[l.need] === place)).map((l) => ({ ...l, text: byName(l, skin) }))} skin={skin} tall={L.tall} />}
        {o && !holds && !(wide && L.tall && sim.box) && <rect x={bar.x} y={bar.y} width={bar.w * part} height="4.5" rx="2" fill={o.wrong ? RED : GREEN} />}
        {o?.wrong && wide && <Txt x={L.tall ? c.name.x : c.work.x + 44} y={L.tall ? c.name.y + 17 : c.work.y + 46} s={L.tall ? 12.5 : 16} c="s-bad">{say.wrong}</Txt>}
        {cupboard && o && o.done < SHELF && <Txt x={L.tall ? c.name.x + 18 : c.name.x + 24} y={L.tall ? c.y + 37 : c.y + 82} s={L.tall ? 13 : 16} c={sim.cup === kind ? 's-good' : 's-bad'}>{sim.cup === kind ? say.take : say.wait}</Txt>}
      </g>
    )
  })
}

function Cupboard({ L, sim, skin }) {
  const c = L.cupboard
  const say = words[skin]
  const machine = skin === 'computer'
  const mid = { x: c.x + c.w / 2, y: c.y + c.h / 2 }
  const names = L.tall ? [say.cupboard.join('').replace('-', '')] : say.cupboard
  return (
    <g>
      {L.places.map((p, k) => {
        const from = L.tall ? { x: p.x + p.w / 2, y: p.y + p.h } : { x: p.x + p.w, y: p.y + p.h / 2 }
        const to = L.tall ? { x: mid.x + (k - 1) * 40, y: c.y } : { x: c.x, y: mid.y + (k - 1) * 50 }
        const on = sim.cup === k
        const waits = sim.rooms[k].busy && !on && sim.rooms[k].busy.done < SHELF
        return <path key={k} d={`M${from.x} ${from.y}L${to.x} ${to.y}`} stroke={on ? GREEN : waits ? RED : '#c9d1e8'} strokeWidth={on ? 7 : 3} strokeDasharray={on ? undefined : '3 7'} strokeLinecap="round" />
      })}
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx={machine ? 14 : 3} fill={sim.cup === null ? '#fff' : '#ffe9b8'} stroke={INK} strokeWidth="2.4" />
      {names.map((n, i) => <Txt key={n} x={mid.x} y={mid.y + 5 + (i - (names.length - 1) / 2) * 18} s={L.tall ? 14 : 15}>{n}</Txt>)}
    </g>
  )
}

// What everybody knows without a desk, or what the desk knows.
function List({ box, title, places, skin, tall, fresh, door }) {
  const say = words[skin]
  const rows = places.length
  const head = tall ? 15 : 21
  const row = (box.h - head - 4) / rows
  return (
    <g>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="4" fill={fresh ? '#fff0c2' : '#fff'} stroke={INK} strokeWidth={fresh ? 3 : 1.6} />
      <Txt x={box.x + box.w / 2} y={box.y + (tall ? 12.5 : 16.5)} s={tall ? 12 : 15}>{title}</Txt>
      {places.map((p, k) => {
        const y = box.y + head + (k + 0.76) * row
        return (
          <g key={k}>
            <circle cx={box.x + 11} cy={y - 4.5} r={tall ? 4 : 6} fill={KIND[k]} stroke={INK} strokeWidth="1" />
            <Txt x={box.x + (tall ? 18 : 23)} y={y} s={tall ? 11.5 : 14.5} textAnchor="start">{say.kinds[k]}</Txt>
            <Txt x={box.x + box.w - 7} y={y} s={tall ? 12 : 15} textAnchor="end">{door && !tall ? `${say.door} ${p + 1}` : `→ ${p + 1}`}</Txt>
          </g>
        )
      })}
    </g>
  )
}

const tapOn = (change, fn, name, off) => change && {
  role: 'button', tabIndex: 0, className: 'tap', 'aria-pressed': off, 'aria-label': name, onClick: () => change(fn),
  onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); change(fn) } },
}

// A computer in the middle: the forward proxy or the reverse proxy.
function Proxy({ at, name, nameAt, up = true, idle, stopped, k = 1, s, busy }) {
  const lines = [...(nameAt.split ? name.split(' ') : [name]), ...(up ? [] : [stopped])]
  return (
    <g>
      <g transform={`translate(${at.x} ${at.y}) scale(${k})`} opacity={idle ? 0.55 : 1}>
        <rect x="-26" y="-25" width="52" height="50" rx="9" fill={!up ? '#fde3e0' : busy ? YELLOW : '#dbe3ff'} stroke={up ? INK : RED} strokeWidth="2.6" strokeDasharray={up ? undefined : '6 5'} />
        {up ? <path d="M-15-7H12M6-13l7 6-7 6M15 9H-12M-6 3l-7 6 7 6" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /> : <Cross r={11} w={5} />}
      </g>
      {lines.map((l, i) => <Txt key={i} x={nameAt.x} y={nameAt.y + i * (s + 1)} s={s} c={l === stopped ? 's-bad s-line' : 's-line'} textAnchor={nameAt.anchor}>{l}</Txt>)}
    </g>
  )
}

function Desk({ L, sim, skin, change }) {
  const say = words[skin]
  const machine = skin === 'computer'
  const s = L.tall ? 13 : 16
  const { keeper, cfg } = sim
  const up = keeper === 'selvi'
  const tap = tapOn(change, (x) => x.tapDesk(), say.selvi, !up)
  // On a phone the words of the list and of the desk are near, so the frame of the keyboard goes around the desk alone.
  const frame = tap && L.tall && <rect className="tap-frame" x={L.desk.x - 42} y={L.desk.y - 33} width="84" height="66" rx="8" pointerEvents="none" />
  const lead = L.tall ? { x: 0, y: -4 } : { x: 0, y: 0 }
  if (machine) {
    return (
      <g {...tap}>
        <Proxy at={L.desk} nameAt={L.deskName} name={say.selvi} up={up} stopped={say.away} busy={sim.orders.some((o) => o.phase === 'desk') && up} k={L.tall ? 0.9 : 1.05} s={s} />
        {cfg.second && <Proxy at={L.second} nameAt={L.secondName} name={say.latha} idle={keeper !== 'latha'} busy={keeper === 'latha'} k={L.tall ? 0.9 : 1.05} s={s} />}
        {frame}
      </g>
    )
  }
  const seat = keeper ?? null
  return (
    <g {...tap}>
      {tap && <circle cx={L.desk.x} cy={L.desk.y} r="30" fill="#fff" stroke={INK} strokeWidth="1.5" strokeDasharray="4 5" />}
      <g transform={`translate(${L.desk.x + lead.x} ${L.desk.y + lead.y})`}>
        {seat ? <Person k={L.tall ? 1.05 : 1.35} shirt={seat === 'selvi' ? '#8a4bd0' : '#147a94'} look="long" />
          : <g><rect x="-11" y="-14" width="22" height="24" rx="4" fill="none" stroke={RED} strokeWidth="2.6" strokeDasharray="5 4" /><Cross r={6} /></g>}
      </g>
      {/* The table, on the side of the road. */}
      {L.tall ? <rect x={L.desk.x - 38} y={L.desk.y + 12} width="76" height="8" rx="3" fill="#7a4a21" /> : <rect x={L.trayIn.x - 13} y={L.desk.y - 42} width="24" height="84" rx="4" fill="#c98a4b" stroke={INK} strokeWidth="1.8" />}
      <Txt x={L.deskName.x} y={L.deskName.y} s={s} c={seat ? 's-line' : 's-bad s-line'}>{seat ? say[seat] : `${say.selvi}: ${say.away}`}</Txt>
      {cfg.second && keeper !== 'latha' && (
        <g>
          <g transform={`translate(${L.second.x} ${L.second.y})`} opacity=".7"><Person k={L.tall ? 1 : 1.2} shirt="#147a94" look="long" /></g>
          <Txt x={L.secondName.x} y={L.secondName.y} s={s} c="s-line">{say.rests}</Txt>
        </g>
      )}
      {frame}
    </g>
  )
}

// The one who goes for others: Mani, or Guru on the road.
function Helper({ L, sim, skin, change }) {
  if (!sim.helper) return null
  const say = words[skin]
  const machine = skin === 'computer'
  const guru = sim.helper === 'guru'
  const s = L.tall ? 13 : 16
  const name = guru ? say.guru : proxyName(sim, skin)
  const tap = tapOn(change, (x) => x.tapHelper(), name, !sim.helperUp)
  if (machine) return <g {...tap}><Proxy at={L.base} nameAt={L.baseName} name={name} up={sim.helperUp} stopped={say.away} busy={sim.carrying && ['give', 'look', 'take'].includes(sim.carrying.phase)} k={L.tall ? 0.78 : 0.95} s={s} /></g>
  return (
    <g {...tap}>
      <circle cx={L.base.x} cy={L.base.y} r={L.tall ? 22 : 30} fill={sim.helperUp ? '#fff' : '#fde3e0'} stroke={sim.helperUp ? INK : RED} strokeWidth="1.8" strokeDasharray="4 5" />
      {!sim.helperUp && <g transform={`translate(${L.base.x} ${L.base.y})`}><Cross r={8} w={4} /></g>}
      <Txt x={L.baseName.x} y={L.baseName.y} s={s} textAnchor={L.baseName.anchor} c={sim.helperUp ? 's-line' : 's-bad s-line'}>{sim.helperUp ? name : `${name}: ${say.away}`}</Txt>
    </g>
  )
}

function Lock({ L, sim, skin }) {
  const say = words[skin]
  const at = { x: L.list.x + L.list.w / 2, y: L.list.y + (L.tall ? 21 : 36) }
  const age = sim.time - sim.lockAt
  const busy = sim.changing > 0
  const old = !busy && age > 11 // after some time it is old again
  return (
    <g>
      <rect x={L.list.x} y={L.list.y} width={L.list.w} height={L.list.h} rx="6" fill={busy ? '#fff0c2' : '#fff'} stroke={INK} strokeWidth={busy ? 3 : 1.6} />
      <g transform={`translate(${at.x} ${at.y})`}>{busy ? <Key k={L.tall ? 1.3 : 1.9} /> : <Padlock k={L.tall ? 2 : 2.7} fill={old ? '#b9805a' : '#55e0b0'} />}</g>
      <Txt x={at.x} y={L.list.y + L.list.h - (L.tall ? 7 : 12)} s={L.tall ? 12.5 : 15.5} c={busy ? 's-slow' : old ? '' : 's-good'}>{busy ? say.lock : old ? say.lockOld : say.lockNew}</Txt>
    </g>
  )
}

function Pile({ L, sim, skin }) {
  const say = words[skin]
  const { x, y } = L.pile
  const n = Math.min(5, sim.pile.length)
  const shown = sim.pile.slice(-n)
  const looks = sim.orders.find((o) => o.phase === 'desk')
  const none = sim.cfg.unique && looks && looks.t > 0.4
  const k = L.tall ? 1 : 1.3
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-50 * k} y={-30 * k} width={100 * k} height={62 * k} rx="5" fill="#fff" stroke={none ? RED : INK} strokeWidth={none ? 3 : 1.6} />
      <Txt y={26 * k} s={L.tall ? 13 : 16} c={none ? 's-bad' : ''}>{none ? say.none : say.pile}</Txt>
      {!sim.cfg.unique && n > 0 && [3, 2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 3 - 4} ${-8 * k - i * 3 + 4})`}><rect x="-12" y="-14" width="24" height="28" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.4" /><rect x="-12" y="-14" width="24" height="9" fill={KIND[0]} stroke={INK} strokeWidth="1.4" />{i === 0 && <path d="M-7 1h14M-7 6h14" stroke={GREY} strokeWidth="2" />}</g>)}
      {sim.cfg.unique && shown.map((id, i) => <g key={id} transform={`translate(${(i - (n - 1) / 2) * 18 * k} ${-9 * k}) scale(${0.72 * k})`}><Photo n={id} /></g>)}
    </g>
  )
}

function Thief({ L, sim, skin }) {
  const say = words[skin]
  const on = sim.readAt !== undefined && sim.time - sim.readAt < 0.5
  const { x, y } = L.thief
  const off = L.tall ? { x: 0, y: 0 } : { x: 0, y: 46 }
  return (
    <g transform={`translate(${x + off.x} ${y + off.y})`}>
      {on && <circle r={L.tall ? 17 : 34} cy={L.tall ? -6 : -2} fill={YELLOW} />}
      {skin === 'shop' ? <Person k={L.tall ? 0.8 : 1.35} shirt="#3b3f57" look="dark" /> : <g transform={`scale(${L.tall ? 0.8 : 1.3})`}><rect x="-17" y="-14" width="34" height="28" rx="6" fill="#3b3f57" stroke={RED} strokeWidth="2.6" /><path d="M-8-4l5 3M8-4l-5 3M-7 7q7-6 14 0" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" /></g>}
      <Txt x={L.tall ? (skin === 'shop' ? 36 : 56) : 0} y={L.tall ? 0 : 44} s={L.tall ? 13 : 16} c="s-bad s-line">{say.thief}</Txt>
    </g>
  )
}

// ---- the picture

export function Stage({ sim, skin, step, tall, change }) {
  const { L, people, slips, homeOf } = placesOf(sim, tall, skin)
  const { cfg } = sim
  const say = words[skin]
  const machine = skin === 'computer'
  const print = cfg.scene === 'print'
  const k = L.k
  const town = sim.askers.filter((a) => a.kind === 'town')

  // Red faces are only for people who got nothing.
  const sad = (p) => (p.helper ? p.order?.failed && p.order.phase === 'back' : p.order ? p.order.failed : p.who.has && !p.who.has.got)
  const nothing = (o) => o.failed && ['back', 'take', 'home'].includes(o.phase)
  const near = (s) => slips.some((x) => x !== s && x.key < s.key && Math.abs(x.x - s.x) < 40 * k && Math.abs(x.y - s.y) < 25 * k)
  const atEdge = (s) => s.x < (tall ? 17 : 21) || s.y < 24 || s.x > L.W - 17 // somebody who only just comes into the picture, or leaves it
  const deskWork = slips.filter((s) => machine && (s.order.phase === 'desk' ? s.order.t > 0.45 : s.order.phase === 'pack' && sim.desk && !s.order.copied && s.order.t < 0.45))
  const drawSlip = (s) => {
    const { order: o } = s
    if (o.no && ['take', 'home'].includes(o.phase)) return <Nothing machine={machine} no skin={skin} />
    if (nothing(o)) return <Nothing machine={machine} skin={skin} />
    if (o.phase === 'drop') return <g opacity={1 - o.t * 0.7}><Slip {...{ o: { ...o, ...o.lostIn, failed: false }, sim, skin, tall }} hideName /><Cross r={11} w={5} /></g>
    if (o.failed && ['ret', 'pack'].includes(o.phase)) return <g><Slip {...{ o, sim, skin, tall, hideName: near(s) }} /><Cross r={8} /></g>
    return <Slip {...{ o, sim, skin, tall, mark: o.box && cfg.rule?.thing !== undefined && cfg.rule.thing === o.thing, hideName: near(s) || atEdge(s) || (machine && ['desk', 'pack'].includes(o.phase)) }} />
  }
  const named = cfg.single && slips.find((s) => sim.isClosed(s.order) && !['desk', 'pack'].includes(s.order.phase))
  const tag = named && tagOf(L, named)

  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role={change ? 'group' : 'img'} aria-label={step?.title}>
      <rect x={L.road.x} y={L.road.y} width={L.road.w} height={L.road.h} fill={machine ? '#e4e9f8' : '#dfe2ec'} />
      <path d={tall ? `M0 ${L.road.y + L.road.h / 2}H${L.W}` : `M${L.road.x + L.road.w / 2} 0V${L.H}`} stroke="#fff" strokeWidth="4" strokeDasharray="16 14" />
      {!print && sim.helper === 'gate' && (
        <g stroke="#7a4a21" strokeWidth="8" strokeLinecap="round">
          {tall
            ? <path d={`M4 ${L.wall.y}H${L.base.x - 34}M${L.base.x + 34} ${L.wall.y}H376`} />
            : <path d={`M${L.wall.x} 4V${L.base.y - 44}M${L.wall.x} ${L.base.y + (machine ? 90 : 74)}V${L.H - 4}`} />}
        </g>
      )}
      {tag?.string && <path d={`M${tag.string[0].x} ${tag.string[0].y}L${tag.string[1].x} ${tag.string[1].y}`} stroke={INK} strokeWidth="1.8" />}
      <Hostel {...{ L, sim, skin }} />
      {town.map((a) => {
        const { x, y } = homeOf(a)
        const here = !a.order && a.has
        const c = here && !a.has.got ? '#fde3e0' : '#fff'
        const h = tall ? 15 : 14
        return (
          <g key={a.i} transform={`translate(${x} ${y})`}>
            {machine ? <rect x={-h * 0.8} y={-h * 1.050} width={h * 1.6} height={h * 2.1} rx="4" fill={c} stroke={INK} strokeWidth="2" /> : <path d={`M${-h} ${h}V-3L0 ${-h}L${h}-3V${h}z`} fill={c} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />}
            {here && <g transform="scale(.62)"><Had has={a.has} sim={sim} skin={skin} /></g>}
          </g>
        )
      })}
      {!print && <Shops {...{ L, sim, skin }} />}
      {print && (
        <g>
          <rect x={L.building.x} y={L.building.y} width={L.building.w} height={L.building.h} rx={machine ? 16 : 4} fill={machine ? '#edf0fb' : '#fff6e3'} stroke={INK} strokeWidth="2.6" />
          {sim.desk && (tall
            ? <path d={`M${L.door.x - 40} ${L.front}h80`} stroke={machine ? '#edf0fb' : '#fff6e3'} strokeWidth="8" />
            : <path d={`M${L.front} ${L.door.y - 46}v92`} stroke={machine ? '#edf0fb' : '#fff6e3'} strokeWidth="8" />)}
          <Rooms {...{ L, sim, skin }} />
          {!sim.desk && L.places.map((p, i) => <path key={i} d={tall ? `M${p.name.x - 22} ${L.front}h44` : `M${L.front} ${p.entry.y - 24}v48`} stroke="#c98a4b" strokeWidth="8" />)}
          {cfg.cupboard && <Cupboard {...{ L, sim, skin }} />}
          {!sim.desk && <List box={L.knows} title={say.knows} places={sim.known} {...{ skin, tall }} door />}
          {sim.desk && !cfg.copies && !cfg.lock && !cfg.share && !cfg.second && <List box={L.list} title={say.list} places={sim.list} {...{ skin, tall }} fresh={sim.time - Math.max(sim.movedAt, sim.listAt ?? -9) < 2.5} />}
          {sim.desk && (change || cfg.single) && <Book box={L.book} title={say.book} lines={sim.book.map((l) => ({ ...l, text: byName(l, skin) }))} {...{ skin, tall }} what />}
          {cfg.copies && <Pile {...{ L, sim, skin }} />}
          {cfg.lock && <Lock {...{ L, sim, skin }} />}
          {cfg.thief && <Thief {...{ L, sim, skin }} />}
          {sim.desk && !machine && <Desk {...{ L, sim, skin, change }} />}
          {sim.desk && sim.box && !machine && <g transform={`translate(${L.keyAt.x} ${L.keyAt.y})`} opacity={sim.keeper ? 1 : 0.4}><Key k={tall ? 0.8 : 1.1} /></g>}
        </g>
      )}
      {cfg.rule && (
        <g>
          <rect x={L.card.x} y={L.card.y} width={L.card.w} height={L.card.h} rx="6" fill="#fff" stroke={RED} strokeWidth="2.4" />
          {say.rule[cfg.rule.may ? 'may' : cfg.rule.thing ? 'thing' : 'shop'].map((w, i) => <Txt key={w} x={L.card.x + L.card.w / 2} y={L.card.y + L.card.h / 2 + (i ? 1 : 0) * (tall ? 17 : 21) - (tall ? 4 : 5)} s={tall ? 13 : 17}>{w}</Txt>)}
        </g>
      )}
      {!machine && <Helper {...{ L, sim, skin, change }} />}
      {cfg.notes && <Book box={L.notes} title={say.notes} lines={sim.notes.map((l) => ({ ...l, text: `${byName(l, skin)}: ${say.shops[l.need]}` }))} {...{ skin, tall }} count={`${sim.notes.length} ${sim.notes.length === 1 ? 'line' : 'lines'}`} />}

      {!machine && [...people].sort((a, b) => a.y - b.y).map((p) => (
        // A tap on the helper himself works too, wherever he is. All the others let a tap through.
        <g key={p.key} transform={`translate(${p.x} ${p.y}) scale(${p.home && tall ? 0.95 : k})`} {...(p.helper && change ? { className: 'tap', onClick: () => change((x) => x.tapHelper()) } : { pointerEvents: 'none' })}>
          {p.helper && change && <circle r="21" fill="transparent" />}
          <Person shirt={p.helper ? (sim.helper === 'guru' ? '#5b6078' : YELLOW) : p.who.kind === 'student' ? SHIRTS[p.who.i] : TOWN[p.who.i % 8]}
            staff={p.helper && sim.helper !== 'guru'} look={p.helper ? (sim.helper === 'guru' ? 'dark' : '') : p.who.kind === 'student' ? (p.who.i % 2 ? '' : 'long') : p.who.i % 3 ? '' : 'long'} sad={sad(p)} />
          {p.home && p.who.has && <g transform={tall ? 'translate(11 9) scale(.75)' : 'translate(14 9) scale(.85)'}><Had has={p.who.has} sim={sim} skin={skin} /></g>}
        </g>
      ))}
      {slips.filter((s) => !deskWork.includes(s)).map((s) => (
        <g key={s.key} transform={`translate(${s.x} ${s.y + (machine || !['hand', 'yard', 'out', 'line', 'back', 'home', 'look'].includes(s.order.phase) ? 0 : 9 * k)}) scale(${k})`} pointerEvents="none">{drawSlip(s)}</g>
      ))}
      {machine && print && sim.desk && <Desk {...{ L, sim, skin, change }} />}
      {machine && print && sim.desk && sim.box && deskWork.length > 0 && <g pointerEvents="none" transform={`translate(${(sim.keeper === 'latha' ? L.second : L.desk).x + 24} ${L.desk.y + (sim.keeper === 'latha' ? L.second.y - L.desk.y : 0) - 22})`}><Padlock k={1.2} open={deskWork.some((s) => s.order.phase === 'desk')} /></g>}
      {machine && <Helper {...{ L, sim, skin, change }} />}
      {tag && <Tag {...{ o: named.order, tag, tall, skin }} />}
    </svg>
  )
}

// The names outside the box: where it goes, and who sent it.
function Tag({ o, tag, tall, skin }) {
  const say = words[skin]
  const me = skin === 'shop' ? `Room ${o.who.i + 1}` : say.names[o.who.i]
  const mani = skin === 'shop' ? 'Mani' : PROXY
  const first = ['hand', 'yard', 'give', 'look', 'take', 'home'].includes(o.phase) // before the helper, or after him
  const lines = o.got ? [`To: ${first ? me : mani}`, `From: ${say.to}`] : [`To: ${say.to}`, `From: ${first ? me : mani}`]
  // Green when the shop reads only the name of the one in the middle: that is the good part.
  return (
    <g transform={`translate(${tag.x} ${tag.y})`} pointerEvents="none">
      <rect width={tag.w} height={tag.h} rx="5" fill="#fff" stroke={INK} strokeWidth="1.8" />
      {lines.map((l, i) => <Txt key={i} x="7" y={(tall ? 14 : 17) + i * (tall ? 14 : 17)} s={tall ? 12.5 : 15.5} textAnchor="start" c={!o.got && !first && i === 1 ? 's-good' : ''}>{l}</Txt>)}
    </g>
  )
}
