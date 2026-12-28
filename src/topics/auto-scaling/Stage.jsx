import { placesOf } from './places.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const BLUE = '#2340c7'
const SKIN = '#8d5a3b'
const PALM = '#d9a179'
const GREY = '#9aa1b9'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const ARTIST = '#147a94' // every artist wears the same colour, so that nobody takes her for a guest

const words = {
  shop: {
    one: 'Table', next: ['Next,', 'please'], boss: 'Rani', far: 'Rani, at home', bell: 'Bell', ride: 'On the way', closing: 'Closed', free: 'Free', waits: 'No cone', changing: 'Closed', door: 'No place',
    room: 'Room', locked: 'Locked', opening: 'Cleaning', slow: 'Grandmother', film: 'Cinema',
    say: { call: 'Come!', home: 'Go home!', ring: 'Ring!', room: 'Open it!', grow: 'Change it!' },
    rule: ['Rule: 2 for', 'each artist'], busy: ['Rule: all busy?', 'Call 1 more'], up: ['Too much work?', 'Bigger table'], bell2: ['The bell rings:', 'send 1 artist'],
    list: ['More than 3: call 1', 'More than 8: call 3'], limits: (r) => [`At least ${r.min ?? 1}`, `At most ${r.max ?? 5}`], off: ['No rule.', 'You choose.'], part: ['', 'No timer', 'With timer'],
  },
  computer: {
    one: 'Server', next: ['Load', 'balancer'], boss: 'Auto scaler', far: 'Watcher', bell: 'Orders', ride: 'Starting', closing: 'Draining', free: 'Idle', waits: 'Waits', changing: 'Restarting', door: 'No space',
    room: 'Machine', locked: 'Off', opening: 'Starting', slow: 'Database', film: 'Users',
    say: { call: 'Start 1!', home: 'Stop 1!', ring: 'New order!', room: 'Start it!', grow: 'Restart!' },
    rule: ['Rule: 2 for', 'each server'], busy: ['Rule: all busy?', 'Start 1 more'], up: ['Too much work?', 'More cores'], bell2: ['New order:', 'start 1 server'],
    list: ['More than 3: start 1', 'More than 8: start 3'], limits: (r) => [`At least ${r.min ?? 1}`, `At most ${r.max ?? 5}`], off: ['Auto scaling', 'is off'], part: ['', 'No cooldown', 'With cooldown'],
  },
}

const HALO = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: 3.5, strokeLinejoin: 'round' } // keeps a name readable above rain and lines
const Txt = ({ x = 0, y = 0, s = 13, c = '', halo, children, ...more }) => <text x={x} y={y} className={`s-small ${c}`} style={{ fontSize: s, ...(halo ? HALO : {}), ...more }}>{children}</text>

// ---- hands and people

const PIECES = [
  'M-3 5a3 3 0 1 1 6 0a3 3 0 1 1-6 0', 'M0 5v.1', 'M-5.600-1.500v-6', 'M-1.900-2v-8', 'M1.900-2v-8', 'M5.600-1.500v-6', 'M-5 9q5 3.500 10 0', 'M8 5l3-3',
  'M-4.500 14h9', 'M-4 17l2.700 2.700L1.300 17L4 19.700', 'M-4.500 23h9', 'M0 27v.1', 'M-4 30q4 3 8 0',
]
// An open hand. The red pattern grows on it: `part` is 0 to 1. A bride also gets it on her arm.
function Hand({ part = 0, arm, flower }) {
  const list = flower ? PIECES.slice(0, 2) : arm ? PIECES : PIECES.slice(0, 8)
  const shape = `M-7.500 0V-7a1.800 1.800 0 0 1 3.600 0V-9.500a1.800 1.800 0 0 1 3.700 0V-9.500a1.800 1.800 0 0 1 3.800 0V-7a1.800 1.800 0 0 1 3.700 0V1l2.500-2.600a1.800 1.800 0 0 1 2.600 2.500L7.300 8Q6 11 5 11.500${arm ? 'V34H-5V11.500' : 'H-5'}Q-7.500 9-7.500 0z`
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={shape} fill={PALM} stroke={INK} strokeWidth="1.3" />
      <g fill="none" stroke={RED} strokeWidth="1.9">{list.slice(0, Math.round(part * list.length)).map((d) => <path key={d} d={d} />)}</g>
    </g>
  )
}

function Person({ shirt, sad, look, k = 1 }) {
  return (
    <g transform={`scale(${k})`}>
      <path d="M-11 15v-9a11 11 0 0 1 22 0v9z" fill={shirt} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {look === 'long' && <path d="M-9-13q-3 12 1 15M9-13q3 12-1 15" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />}
      {look === 'bride' && <path d="M-12 5q-3-26 12-27q15 1 12 27l-4-3v-11h-16v11z" fill={RED} stroke={INK} strokeWidth="1.3" />}
      {(look === 'artist' || look === 'boss') && <circle cy="-20.500" r="4.200" fill={look === 'boss' ? INK : YELLOW} stroke={INK} strokeWidth="1.2" />}
      {look === 'old' && <circle cy="-20" r="4" fill="#e9e9ef" stroke={INK} strokeWidth="1.2" />}
      <circle cy="-11" r="8.500" fill={sad ? RED : SKIN} stroke={INK} strokeWidth="1.400" />
      <path d="M-8.500-12q8.500-13 17 0q-8-5-17 0z" fill={look === 'old' ? '#e9e9ef' : INK} stroke={look === 'old' ? INK : 'none'} />
      <path d={sad ? 'M-3-12v1M3-12v1M-3-5q3-3 6 0' : 'M-3-12v1M3-12v1M-3-7q3 3 6 0'} stroke="#fff" strokeWidth="1.600" fill="none" strokeLinecap="round" />
    </g>
  )
}

// Somebody in the picture: a guest with an open hand, or a request and later its answer.
function Traveller({ p, k, sad, machine }) {
  const done = p.phase === 'go'
  const lost = p.phase === 'lost'
  if (machine) {
    const big = p.kind === 'bride' ? 1.45 : p.kind === 'kid' ? 0.75 : 1
    return (
      <g transform={`scale(${k * big})`}>
        <rect x="-10.500" y="-9" width="21" height="18" rx="4" fill={done ? GREEN : lost ? RED : sad ? '#fde3e0' : '#fff'} stroke={done || lost ? INK : sad ? RED : BLUE} strokeWidth="2" />
        {done ? <path d="M-5 0l3.500 4 6.500-7.500" stroke="#fff" strokeWidth="2.800" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : lost ? <path d="M-4.500-4.500l9 9M4.500-4.500l-9 9" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
          : p.kind === 'bride' ? <path d="M-6-4.500H6M-6-1H6M-6 2.500H6M-6 6H2" stroke={INK} strokeWidth="1.500" /> : <path d="M-5 0H5M1-4l4 4-4 4" stroke={INK} strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    )
  }
  const size = p.kind === 'kid' ? 0.8 : 1
  return (
    <g transform={`translate(0 ${size < 1 ? 3 * k : 0})`}>
      <Person shirt={p.kind === 'bride' ? YELLOW : CLOTHES[p.look]} look={p.kind === 'bride' ? 'bride' : p.look % 2 ? 'long' : ''} sad={sad} k={k * size} />
      {(done || lost) && <g transform={`translate(${13 * k} ${-1 * k}) scale(${k * 0.95})`}><Hand part={done ? 1 : 0} flower={p.kind === 'kid'} /></g>}
    </g>
  )
}

// ---- tables and servers

const progress = (g) => (g?.phase === 'sit' ? Math.max(0, Math.min(1, 1 - g.left / g.need)) : 0)

function ShopTable({ s, arms, own }) {
  const g = s.guest?.phase === 'sit' ? s.guest : null
  const needs = s.cone === 'want' || s.cone === 'bring'
  const top = arms > 1 ? 48 : 24
  return (
    <g>
      <path d="M-31 4v13M-31 13h13v4" fill="none" stroke="#7a4a21" strokeWidth="2.600" strokeLinecap="round" />
      {arms > 1 && [13, 32].map((x) => <g key={x} transform={`translate(${x} -15)`}><Person shirt={ARTIST} look="artist" k={0.72} /></g>)}
      <g transform={`translate(${arms > 1 ? 50 : 23} 2)`}>
        <Person shirt={ARTIST} look="artist" k={0.78} />
        {needs && <g transform="translate(10 -15) rotate(14) scale(.62)"><Hand /></g>}
      </g>
      <path d={`M-12 5h${top}v4h-3v8M-12 9h4v8`} fill="none" stroke="#7a4a21" strokeWidth="2.400" />
      <rect x="-13" y="3" width={top + 2} height="5" rx="1.500" fill="#c98a4b" stroke={INK} strokeWidth="1.300" />
      {g ? <g transform={`translate(${arms > 1 ? 4 : -1} ${g.kind === 'bride' ? -15 : -8}) scale(${g.kind === 'bride' ? 0.8 : 0.92})`}><Hand part={progress(g)} arm={g.kind === 'bride'} flower={g.kind === 'kid'} /></g>
        : own && <path d="M-6 2l3-10 3 10zM2 2l3-10 3 10z" fill="#7d8f2f" stroke={INK} strokeWidth="1.100" strokeLinejoin="round" />}
      {g && s.cone === 'have' && <path d="M8 1l3-9 3 9z" fill="#7d8f2f" stroke={INK} strokeWidth="1.100" strokeLinejoin="round" />}
    </g>
  )
}

function ServerBox({ s, arms, cores, tall }) {
  const g = s.guest?.phase === 'sit' ? s.guest : null
  const off = s.phase === 'changing'
  const waits = s.cone === 'want' || s.cone === 'bring'
  const h = 46
  return (
    <g>
      <rect x="-31" y="-26" width="62" height={h} rx="6" fill={off ? '#e9e9ef' : s.phase === 'closing' ? '#eceef7' : '#fff'} stroke={INK} strokeWidth={tall ? 2 : 1.500} strokeDasharray={off ? '5 4' : undefined} />
      <path d="M-31-15v-5a6 6 0 0 1 6-6h50a6 6 0 0 1 6 6v5z" fill={off ? GREY : INK} />
      <circle cx="-23" cy="-20.500" r="3" fill={off ? '#c9cede' : g ? '#55e0b0' : '#8ea0e8'} />
      <path d="M-14-20.500H24" stroke="#fff" strokeWidth="1.600" strokeDasharray="3 3" opacity=".6" />
      {cores && Array.from({ length: arms }, (_, k) => <rect key={k} x={-26 + (arms > 1 ? k * 18 : 18)} y="8" width="16" height="8" rx="2" fill={g ? GREEN : '#c9cede'} stroke={INK} strokeWidth="1.200" />)}
      {!cores && g && !waits && <g><rect x="-25" y="12" width="50" height="4" rx="2" fill="#dfe4f4" /><rect x="-25" y="12" width={50 * progress(g)} height="4" rx="2" fill={GREEN} /></g>}
      {cores && g && <rect x="-25" y="17.500" width={50 * progress(g)} height="2" fill={GREEN} />}
    </g>
  )
}

function Station({ s, i, at, L, sim, skin }) {
  const machine = skin === 'computer'
  const say = words[skin]
  const { s: size, tall } = L
  const name = `${sim.cfg.rooms && machine ? 'Copy' : say.one} ${i + 1}`
  const small = tall ? 12 : 15
  const y1 = (tall ? 34 : 32) * size
  const halo = !sim.cfg.rooms
  const label = (text, c) => text && <Txt y={y1 + (tall ? 13 : 18)} s={small} c={c} halo={halo}>{text}</Txt>
  if (s.phase === 'ride' || s.phase === 'door') {
    if (s.phase === 'door') return null
    return (
      <g transform={`translate(${at.x} ${at.y})`}>
        <g transform={`scale(${size})`}>
          {machine
            ? <g><rect x="-31" y="-26" width="62" height="46" rx="6" fill="#f5f7fd" stroke={GREY} strokeWidth="2" strokeDasharray="5 4" /><rect x="-24" y="-7" width="48" height="8" rx="4" fill="#dfe4f4" /><rect x="-24" y="-7" width={48 * s.t} height="8" rx="4" fill={YELLOW} stroke={INK} strokeWidth=".8" /></g>
            : <path d="M-13 3h26v5h-26zM-9 9v8M9 9v8M-31 4v13M-31 13h13v4" fill="none" stroke={GREY} strokeWidth="1.800" strokeDasharray="4 3" />}
        </g>
        <Txt y={y1} s={tall ? 12.5 : 16} c="s-soft" halo={halo}>{name}</Txt>
        {label(say.ride, 's-slow')}
      </g>
    )
  }
  const waits = s.cone === 'want' || s.cone === 'bring'
  const state = s.phase === 'closing' ? [say.closing, 's-slow'] : s.phase === 'changing' ? [machine && say.changing, 's-bad'] : s.stop ? [say.changing, 's-bad'] : waits ? [say.waits, 's-bad'] : !s.guest && sim.cfg.show[0] !== 'bell' && !sim.cfg.rooms ? [say.free, 's-soft'] : []
  const coin = sim.lastCoin && sim.clock - sim.lastCoin < 1.4 && s.since < sim.lastCoin ? (sim.clock - sim.lastCoin) / 1.4 : null
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${size})`}>
        {s.phase === 'changing' && !machine
          ? <g transform="translate(9 0)"><rect x="-26" y="-14" width="52" height="24" rx="3" fill="#fff" stroke={RED} strokeWidth="2" /><rect x="-20" y="2" width={40 * s.t} height="4" rx="2" fill={YELLOW} /><Txt y="-1" s="11" c="s-bad">{say.changing}</Txt></g>
          : machine ? <ServerBox {...{ s, tall }} arms={sim.arms} cores={Boolean(sim.cfg.grow)} /> : <ShopTable s={s} arms={sim.arms} own={!sim.cones} />}
        {machine && s.phase === 'changing' && <rect x="-24" y="-6" width={48 * s.t} height="7" rx="3" fill={YELLOW} stroke={INK} strokeWidth=".8" />}
        {coin !== null && (sim.arms > 1 ? (machine ? [-12, 6, 24] : [13, 32, 50]) : [machine ? 24 : 27]).map((cx) => (
          <g key={cx} transform={`translate(${cx} ${(sim.arms > 1 && !machine ? -52 : -40) + 13 * Math.min(1, coin * 1.8)})`} opacity={coin > 0.75 ? (1 - coin) * 4 : 1}>
            <circle r="7.500" fill={YELLOW} stroke={INK} strokeWidth="1.300" /><path d="M-3-3.500h6M-3-1h6M-1.500-3.500q4 0 2.500 2.600q-1 1.200-3.500 .9L1.500 4" fill="none" stroke={INK} strokeWidth="1.200" />
          </g>
        ))}
      </g>
      <Txt y={y1} s={tall ? 12.5 : 16} halo={halo}>{name}</Txt>
      {label(...state)}
    </g>
  )
}

function Rooms({ L, sim, skin }) {
  const { room, cfg } = sim
  const say = words[skin]
  const top = L.table - (skin === 'shop' ? 26 : 30) * L.s
  const nameY = L.table + (L.tall ? 34 : 32) * L.s + (L.tall ? 13 : 20)
  const h = nameY + (L.tall ? 5 : 7) - top
  return [0, 1].map((k) => {
    const x = L.tables[k * cfg.rooms].x - L.pitch / 2 + 2
    const w = L.pitch * cfg.rooms - 4
    const open = !k || room.state === 'open'
    const mid = x + w / 2
    return (
      <g key={k}>
        <rect x={x} y={top} width={w} height={h} rx={skin === 'shop' ? 3 : 12} fill={open ? (skin === 'shop' ? '#fff3d6' : '#e9edfb') : room.state === 'opening' ? '#a9afc6' : '#4a4f6e'} stroke={INK} strokeWidth="2.200" />
        <Txt x={mid} y={nameY} s={L.tall ? 12.5 : 16} fill={open || room.state === 'opening' ? INK : '#fff'}>{`${say.room} ${k + 1}`}</Txt>
        {!open && <Txt x={mid} y={top + h / 2 - 4} s={L.tall ? 13 : 17} fill={room.state === 'opening' ? INK : '#fff'}>{room.state === 'opening' ? say.opening : say.locked}</Txt>}
        {!open && room.state === 'opening' && <g><rect x={mid - w * 0.35} y={top + h / 2 + 5} width={w * 0.7} height="9" rx="4" fill="#fff" stroke={INK} /><rect x={mid - w * 0.35} y={top + h / 2 + 5} width={w * 0.7 * room.t} height="9" rx="4" fill={YELLOW} stroke={INK} /></g>}
        {k > 0 && skin === 'shop' && <path d={`M${x + 8} ${top + h}h${w * 0.3}`} stroke={open ? '#fff3d6' : '#c98a4b'} strokeWidth="5" />}
      </g>
    )
  })
}

// She is here, but she has no table: she stands at the door of the next room.
function AtDoor({ L, sim, skin }) {
  const i = sim.slots.findIndex((s) => s?.phase === 'door')
  if (i < 0) return null
  const at = { x: L.tables[i].x, y: L.road.y + L.road.h / 2 }
  const k = L.tall ? 0.95 : 1.35
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      {skin === 'shop' ? <Person shirt={ARTIST} look="artist" sad k={k} /> : <rect x={-24 * k} y={-16 * k} width={48 * k} height={32 * k} rx="5" fill="#fff" stroke={RED} strokeWidth="2.400" strokeDasharray="5 4" />}
      {skin === 'computer' && <Txt y="5" s={L.tall ? 12 : 15}>{`Copy ${i + 1}`}</Txt>}
      <Txt x={L.tall ? 56 : 84} y="5" s={L.tall ? 12.5 : 16} c="s-bad">{words[skin].door}</Txt>
    </g>
  )
}

function Scooter({ home }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(5 -22)"><Person shirt={ARTIST} look="artist" k={0.8} /></g>
      <path d="M-13-6l-5-16M-22-22h7M-13-6H8l3-9h8q3 6 1 9" fill="none" stroke={INK} strokeWidth="6" />
      <path d="M-13-6l-5-16M-22-22h7M-13-6H8l3-9h8q3 6 1 9" fill="none" stroke={home ? GREY : YELLOW} strokeWidth="3" />
      {[-14, 14].map((x) => <circle key={x} cx={x} cy="-3" r="5" fill="#fff" stroke={INK} strokeWidth="2.600" />)}
    </g>
  )
}

// ---- Rani, the sign, and what stands beside the line

function Boss({ L, sim, skin }) {
  const { x, y } = L.rani
  const { tall } = L
  const say = words[skin]
  const { cfg } = sim
  const k = tall ? 0.92 : 1.45
  const acting = sim.acting
  const team = cfg.show[0] === 'none' || (cfg.show[0] === 'try' && !sim.rule)
  const text = acting && (acting === 'call' && sim.cfg.plan ? say.say.call : say.say[acting])
  const size = tall ? 12.5 : 16
  const w = text ? text.length * size * 0.53 + 14 : 0
  const u = tall ? 1 : 1.55
  return (
    <g>
      {cfg.far && skin === 'shop' && <path d={`M${x - 27 * u} ${y + 18 * u}V${y - 14 * u}L${x} ${y - 33 * u}L${x + 27 * u} ${y - 14 * u}V${y + 18 * u}z`} fill="#fff3d6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />}
      <g transform={`translate(${x} ${y})`}>
        {skin === 'shop' || team ? (
          <g>
            <Person shirt={team && skin === 'computer' ? BLUE : '#c2307a'} look={skin === 'shop' ? 'boss' : ''} k={k} />
            {skin === 'shop' && (acting === 'call' || acting === 'home' || acting === 'ring') && (
              <g transform={`scale(${k})`}>
                <rect x="8" y="-17" width="7" height="13" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.500" />
                <path d="M18-16q3 5 0 10M21-19q5 8 0 16" fill="none" stroke={INK} strokeWidth="1.700" strokeLinecap="round" />
              </g>
            )}
            {skin === 'computer' && <path transform={`scale(${k})`} d="M-9 4H9V14H-9zM-12 15.500H12" fill="#dbe3ff" stroke={INK} strokeWidth="1.700" />}
          </g>
        ) : cfg.far ? (
          <g transform={`scale(${tall ? 1 : 1.6})`}><path d="M-18 0Q0-19 18 0Q0 19-18 0z" fill="#fff" stroke={INK} strokeWidth="2" /><circle cx={Math.sin(sim.time * 1.5) * 5} r="6" fill={BLUE} /><circle cx={Math.sin(sim.time * 1.5) * 5} r="2.500" fill={INK} /></g>
        ) : (
          <g transform={`scale(${tall ? 1 : 1.6})`}><rect x="-17" y="-16" width="34" height="31" rx="7" fill={acting ? YELLOW : '#fff'} stroke={INK} strokeWidth="2" /><path d="M-7 8V-7M-11-3l4-5 4 5M7-8V7M3 3l4 5 4-5" fill="none" stroke={INK} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></g>
        )}
      </g>
      <Txt x={x} y={y + (tall ? 33 : 45)} s={size} halo>{cfg.far ? say.far : team && skin === 'computer' ? 'The team' : say.boss}</Txt>
      {text && (
        <g>
          <path d={`M${L.say.x - 5} ${L.say.y + 10}l5 ${tall ? 15 : 14}l5 ${tall ? -15 : -14}z`} fill={YELLOW} stroke={INK} strokeWidth="1.500" />
          <rect x={L.say.x - w / 2} y={L.say.y - size * 0.95} width={w} height={size * 1.75} rx="7" fill={YELLOW} stroke={INK} strokeWidth="1.600" />
          <Txt x={L.say.x} y={L.say.y + size * 0.3} s={size}>{text}</Txt>
        </g>
      )}
    </g>
  )
}

function Head({ L, sim, skin }) {
  const { x, y } = L.sign
  const { tall } = L
  const say = words[skin]
  const size = tall ? 12 : 15
  const ring = sim.acting === 'ring' ? Math.sin(sim.time * 40) * 14 : 0
  if (sim.cfg.far) {
    return (
      <g transform={`translate(${x} ${y})`}>
        <path d={`M0 ${tall ? 18 : 28}V${tall ? -18 : -28}`} stroke="#7a4a21" strokeWidth="4" />
        <g transform={`translate(0 ${tall ? -20 : -28}) scale(${tall ? 1 : 1.5}) rotate(${ring})`}>
          {skin === 'shop' ? <path d="M-9 8q3-3 3-9a6 6 0 0 1 12 0q0 6 3 9zM0 8v4" fill={YELLOW} stroke={INK} strokeWidth="1.800" /> : <path d="M-11-6h22v15h-22zM-11 2h6l2 3h6l2-3h6" fill={YELLOW} stroke={INK} strokeWidth="1.800" />}
        </g>
        <Txt y={tall ? -36 : -50} s={size}>{say.bell}</Txt>
      </g>
    )
  }
  const lines = say.next.map((w, i) => <Txt key={w} y={(tall ? -39 : -52) + i * (tall ? 12 : 16)} s={size}>{w}</Txt>)
  if (skin === 'shop') {
    return (
      <g transform={`translate(${x} ${y})`}>
        <path d={`M0 ${tall ? 18 : 24}V${tall ? -28 : -36}`} stroke="#7a4a21" strokeWidth="4" />
        <rect x={tall ? -21 : -28} y={tall ? -52 : -70} width={tall ? 42 : 56} height={tall ? 30 : 42} rx="4" fill="#fff" stroke={INK} strokeWidth="1.800" />
        {lines}
      </g>
    )
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`scale(${tall ? 0.5 : 0.78})`}><circle r="31" fill={YELLOW} stroke={INK} strokeWidth="3" /><path d="M-18 0h10M-8 0L10-13M-8 0h20M-8 0l18 13M4-15l7-1-2 7M8-4l6 4-6 4M9 6l2 8-8-1" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" /></g>
      {lines}
    </g>
  )
}

// A cinema, a bus or the users with their phones: here the crowd comes from.
function Place({ L, sim, skin }) {
  const { x, y, w, h } = L.place
  const { tall } = L
  const u = tall ? 1 : 1.5
  const from = sim.cfg.from
  if (skin === 'computer') {
    return (
      <g transform={`translate(${x + w / 2} ${y + h / 2})`}>
        {[-16, 0, 16].map((dx) => <g key={dx} transform={`translate(${dx * u} ${tall ? -2 : -4}) scale(${u})`}><rect x="-6.500" y="-12" width="13" height="23" rx="2.500" fill={dx ? '#dbe3ff' : YELLOW} stroke={INK} strokeWidth="1.700" /><path d="M-1.500 7.500h3" stroke={INK} strokeWidth="1.500" /></g>)}
        <Txt y={tall ? 24 : 33} s={tall ? 12 : 15} halo>{sim.cfg.tag ?? 'Users'}</Txt>
      </g>
    )
  }
  if (from === 'film') {
    return (
      <g transform={`translate(${x} ${y})`}>
        <rect width={w} height={h} rx="3" fill="#ffd9e6" stroke={INK} strokeWidth="2" />
        <rect x="3" y="3" width={w - 6} height={tall ? 16 : 23} fill={INK} />
        <Txt x={w / 2} y={tall ? 15 : 20} s={tall ? 12.5 : 16} fill={YELLOW}>Cinema</Txt>
        <rect x={w * 0.36} y={h * 0.45} width={w * 0.28} height={h * 0.55} fill="#7a4a21" stroke={INK} strokeWidth="1.500" />
      </g>
    )
  }
  if (from !== 'bus') return null
  // The bus stops, people get off, and it drives on.
  const t = sim.bus ? sim.bus.t : Math.min(...(sim.cfg.groups ?? []).map((g) => sim.clock - g.at).filter((d) => d > -1), 99)
  if (t > 3.5) return null
  const dx = t < 0 ? t * w * 1.4 : t > 2.5 ? -(t - 2.5) * w * 1.4 : 0
  return (
    <g transform={`translate(${x + dx} ${y})`}>
      <rect y={h * 0.08} width={w} height={h * 0.74} rx="6" fill="#e2711d" stroke={INK} strokeWidth="2" />
      {[0.08, 0.32, 0.74].map((f) => <rect key={f} x={w * f} y={h * 0.2} width={w * 0.18} height={h * 0.24} rx="2" fill="#dbe3ff" stroke={INK} strokeWidth="1.300" />)}
      <rect x={w * 0.54} y={h * 0.2} width={w * 0.15} height={h * 0.6} rx="2" fill="#fff" stroke={INK} strokeWidth="1.300" />
      {[0.24, 0.8].map((f) => <circle key={f} cx={w * f} cy={h * 0.84} r={h * 0.12} fill="#fff" stroke={INK} strokeWidth="3" />)}
    </g>
  )
}

const clockText = (m) => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`

function Timer({ x, y, k, sim, skin }) {
  const part = Math.min(1, sim.sand / sim.timer)
  if (skin === 'computer') {
    const a = part * 2 * Math.PI
    return (
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <circle r="13" fill="#fff" stroke={INK} strokeWidth="2" />
        {part > 0.01 && <path d={`M0 0V-11A11 11 0 ${part > 0.5 ? 1 : 0} 1 ${11 * Math.sin(a)} ${-11 * Math.cos(a)}z`} fill={YELLOW} />}
        <path d="M0 0V-9M0 0l5 3" stroke={INK} strokeWidth="1.800" strokeLinecap="round" />
      </g>
    )
  }
  const up = 11 * (1 - part)
  const low = 11 * part
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-9-13H9L1.500 0L9 13H-9L-1.500 0z" fill="#fff" />
      <path d={`M${-up * 0.7} ${-up - 1}H${up * 0.7}L0 0z`} fill="#e2a23b" />
      <path d={`M-8 12.500H8L${8 - low * 0.55} ${12.5 - low}H${-8 + low * 0.55}z`} fill="#e2a23b" />
      {part > 0 && part < 1 && <path d="M0 0V11" stroke="#e2a23b" strokeWidth="1.600" />}
      <path d="M-9-13H9L1.500 0L9 13H-9L-1.500 0zM-11-14H11M-11 14H11" fill="none" stroke={INK} strokeWidth="2.200" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  )
}

function Panel({ L, sim, skin }) {
  const { x, y, w, h } = L.panel
  const { tall } = L
  const { cfg } = sim
  const say = words[skin]
  let show = cfg.show
  if (show[0] === 'none') return null
  if (show[0] === 'try') show = sim.rule ? ['limits', 'timer'] : ['off']
  const has = (what) => show.includes(what)
  const timer = has('timer') && sim.timer > 0
  const size = tall ? 12.5 : 17
  const row = tall ? 16 : 25
  const mid = y + h / 2
  const sky = has('sky') && (cfg.day.findLast(([at]) => sim.clock >= at) ?? cfg.day[0])[1]
  const skyW = sky ? (tall ? 36 : 62) : 0
  const right = has('timer') && (timer || cfg.timerFrom === undefined) ? (tall ? 34 : 56) : 0
  const cx = x + skyW + (w - skyW - right) / 2
  const minutes = cfg.hours && (() => {
    const k = Math.max(0, cfg.hours.findLastIndex(([at]) => sim.clock >= at))
    const [a, b] = [cfg.hours[k], cfg.hours[k + 1] ?? cfg.hours[k]]
    return a[1] + (b[0] > a[0] ? ((b[1] - a[1]) * (sim.clock - a[0])) / (b[0] - a[0]) : 0)
  })()
  const two = (lines, extra = () => '') => lines.map((l, i) => <Txt key={l} x={cx} y={mid + size * 0.34 + (i - (lines.length - 1) / 2) * row} s={size} c={extra(i)}>{l}</Txt>)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff" stroke={INK} strokeWidth="2" />
      {has('rule') && two(cfg.rooms && skin === 'computer' ? ['Rule: 2 for', 'each copy'] : say.rule)}
      {has('busy') && two(say.busy)}
      {has('up') && two(say.up)}
      {has('bell') && two(say.bell2)}
      {has('off') && two(say.off)}
      {has('limits') && two(say.limits(sim.rule))}
      {has('part') && two([say.part[sim.part]], () => (sim.part === 1 ? 's-slow' : 's-good'))}
      {has('list') && [0, 1].map((i) => {
        const on = sim.row === i + 1 && sim.clock - sim.rowAt < 4
        const cy = mid + (i - 0.5) * (tall ? 19 : 44)
        return <g key={i}><rect x={x + 4} y={cy - (tall ? 8.5 : 17)} width={w - 8} height={tall ? 17 : 34} rx="4" fill={on ? YELLOW : '#eef1fa'} /><Txt x={x + w / 2} y={cy + size * 0.34} s={tall ? 12.5 : 17}>{say.list[i]}</Txt></g>
      })}
      {sky && (
        <g transform={`translate(${x + 3} ${y + 3})`}>
          <rect width={skyW - 3} height={h - 6} rx="4" fill={{ Morning: '#cfe6ff', Evening: '#f7b267', Night: '#262b57' }[sky]} />
          {sky === 'Night'
            ? <path transform={`translate(${skyW / 2 - 2} ${h / 2 - 3}) scale(${tall ? 1 : 1.7})`} d="M3-9A9 9 0 1 0 8 6A8 8 0 0 1 3-9z" fill="#fff3c4" />
            : <circle cx={skyW / 2 - 2} cy={sky === 'Morning' ? h * 0.36 : h * 0.66} r={tall ? 8 : 14} fill={sky === 'Morning' ? YELLOW : '#d6372c'} stroke={INK} strokeWidth="1.400" />}
        </g>
      )}
      {sky && !has('limits') && two([sky])}
      {has('clock') && (
        <g>
          <g transform={`translate(${x + (tall ? 22 : 48)} ${mid}) scale(${tall ? 1 : 2.1})`}>
            <circle r="16.500" fill="#fff" stroke={INK} strokeWidth="2" />
            {[0, 90, 180, 270].map((a) => <path key={a} d="M0-14v2.500" transform={`rotate(${a})`} stroke={INK} strokeWidth="1.600" />)}
            <path d="M0 0V-8" transform={`rotate(${minutes / 2})`} stroke={INK} strokeWidth="2.600" strokeLinecap="round" /><path d="M0 0V-12" transform={`rotate(${minutes * 6})`} stroke={RED} strokeWidth="1.800" strokeLinecap="round" />
          </g>
          <Txt x={x + (tall ? 100 : 165)} y={mid - (tall ? 3 : 8)} s={tall ? 16 : 28}>{clockText(minutes)}</Txt>
          <Txt x={x + (tall ? 100 : 165)} y={mid + (tall ? 14 : 26)} s={tall ? 12 : 15} c="s-soft">{cfg.says}</Txt>
        </g>
      )}
      {has('book') && (
        <g>
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(${x + (tall ? 5 + k * 35 : 10 + k * 52)} ${y + (tall ? 25 : 76)}) scale(${tall ? 1 : 1.5})`}>
              {[0.25, 0.4, 1, 0.6, 0.2].map((b, i) => <rect key={i} x={i * 6} y={-20 * b * (tall ? 1 : 1.7)} width="5" height={20 * b * (tall ? 1 : 1.7)} fill={i === 2 ? '#e2711d' : '#b4bdd9'} />)}
              <path d="M-1 .7H31" stroke={INK} strokeWidth="1.400" />
            </g>
          ))}
          {[0, 1, 2].map((k) => <Txt key={k} x={x + (tall ? 20 + k * 35 : 32 + k * 52)} y={y + (tall ? 38 : 98)} s={tall ? 12 : 15}>{'Fri'}</Txt>)}
          <Txt x={x + w - (tall ? 28 : 38)} y={mid - (tall ? 2 : 6)} s={tall ? 15 : 22}>{clockText(minutes)}</Txt>
          <Txt x={x + w - (tall ? 28 : 38)} y={mid + (tall ? 14 : 18)} s={tall ? 12 : 15} c="s-soft">Friday</Txt>
        </g>
      )}
      {timer && <Timer x={x + w - (tall ? 20 : 34)} y={mid} k={tall ? 1.1 : 1.8} sim={sim} skin={skin} />}
    </g>
  )
}

// The one slow part that everybody needs.
function Slow({ L, sim, skin }) {
  const { x, y, w } = L.grandma
  const { tall } = L
  const c = sim.cones
  const size = tall ? 12 : 15
  if (skin === 'computer') {
    const k = tall ? 1 : 1.9
    const at = { x: x + w / 2, y: y + (tall ? 19 : 52) }
    return (
      <g>
        {sim.slots.map((s, i) => (s?.cone === 'want' || s?.cone === 'bring') && <path key={i} d={`M${at.x} ${y + L.grandma.h + 2}L${L.tables[i].x} ${L.table - 27 * L.s}`} stroke={c.for === i || s.cone === 'bring' ? GREEN : RED} strokeWidth={c.for === i || s.cone === 'bring' ? 5 : 2.200} strokeDasharray={c.for === i || s.cone === 'bring' ? undefined : '3 7'} strokeLinecap="round" opacity=".75" />)}
        <g transform={`translate(${at.x} ${at.y}) scale(${k})`}>
          <path d="M-17-11v21a17 6 0 0 0 34 0v-21" fill="#ffe9b8" stroke={INK} strokeWidth="1.800" /><ellipse cy="-11" rx="17" ry="6" fill="#fff" stroke={INK} strokeWidth="1.800" />
          <rect x="-12" y="3" width={24 * c.t} height="5" rx="2" fill={GREEN} />
        </g>
        <Txt x={at.x} y={y + (tall ? 49 : 116)} s={size}>Database</Txt>
      </g>
    )
  }
  const k = tall ? 0.82 : 1.5
  const at = { x: x + w * 0.36, y: y + (tall ? 23 : 52) }
  return (
    <g>
      <g transform={`translate(${at.x} ${at.y})`}><Person shirt="#7a8f4f" look="old" k={k} /></g>
      <g transform={`translate(${x + w * 0.76} ${at.y + 8 * k}) scale(${tall ? 1.3 : 2.2})`}><path d="M-5 6L0-9L5 6z" fill="none" stroke={GREY} strokeWidth="1.200" strokeDasharray="2 2" /><path d={`M${-5 * c.t} 6L0 ${6 - 15 * c.t}L${5 * c.t} 6z`} fill="#7d8f2f" stroke={INK} strokeWidth="1.100" /></g>
      <Txt x={x + w / 2} y={y + (tall ? 49 : 116)} s={size}>Grandmother</Txt>
      {sim.slots.map((s, i) => {
        if (s?.cone !== 'bring') return null
        const from = { x: x + w * 0.76, y: at.y }
        const to = { x: L.tables[i].x + 11 * L.s, y: L.table - 4 * L.s }
        return <path key={i} transform={`translate(${from.x + (to.x - from.x) * s.bring} ${from.y + (to.y - from.y) * s.bring}) scale(${tall ? 1.2 : 2})`} d="M-4 5L0-7L4 5z" fill="#7d8f2f" stroke={INK} strokeWidth="1.100" />
      })}
    </g>
  )
}

export function Stage({ sim, skin, tall, step }) {
  const { L, people, scooters, more, moreAt } = placesOf(sim, tall, skin)
  const machine = skin === 'computer'
  const { cfg } = sim
  // The line stands behind those who walk, and who has just been served walks in front.
  const order = [...people].sort((a, b) => a.y - b.y)
  const sit = (p) => p.p.phase === 'sit'
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role="img" aria-label={step?.title}>
      {!machine && <g><rect y={L.road.y} width={L.W} height={L.road.h} fill="#dfe2ec" /><path d={`M0 ${L.road.y + L.road.h * 0.5}H${L.W}`} stroke="#fff" strokeWidth="3" strokeDasharray="14 12" /></g>}
      {cfg.rain && <path d={Array.from({ length: 44 }, (_, i) => { const x = (i * 97 + 13) % L.W; const y = (i * 61 + sim.time * 330) % (L.H + 20) - 20; return `M${x} ${y}l-4 15` }).join('')} stroke="#5b8bd6" strokeWidth="2.200" strokeLinecap="round" />}
      {sim.room && <Rooms {...{ L, sim, skin }} />}
      <Place {...{ L, sim, skin }} />
      {sim.cones && <Slow {...{ L, sim, skin }} />}
      <Panel {...{ L, sim, skin }} />
      {!machine && order.filter(sit).map((q) => <g key={q.p.id} data-who="sit" transform={`translate(${q.x} ${q.y})`}><Traveller {...q} /></g>)}
      {sim.slots.map((s, i) => s && <Station key={i} {...{ s, i, L, sim, skin }} at={L.tables[i]} />)}
      {machine && order.filter(sit).map((q) => <g key={q.p.id} data-who="sit" transform={`translate(${q.x} ${q.y})`}><Traveller {...q} k={L.s * 0.78} machine /></g>)}
      {sim.room && <AtDoor {...{ L, sim, skin }} />}
      {!machine && scooters.map((s, k) => <g key={k} data-who="scooter" transform={`translate(${s.x} ${s.y}) scale(${tall ? 0.95 : 1.4})`}><Scooter home={s.home} /></g>)}
      <Head {...{ L, sim, skin }} />
      <Boss {...{ L, sim, skin }} />
      <g pointerEvents="none">{order.filter((q) => !sit(q)).map((q) => <g key={q.p.id} data-who={q.p.phase} transform={`translate(${q.x} ${q.y})`}><Traveller {...q} machine={machine} /></g>)}</g>
      {more > 0 && <Txt {...moreAt} s={tall ? 12.5 : 16} c="s-bad">{`+${more}`}</Txt>}
      {sim.curtain > 0 && <g opacity={sim.curtain}><rect width={L.W} height={L.H} fill="#eef1fa" /><Txt x={L.W / 2} y={L.H / 2} s={tall ? 20 : 30}>From the start</Txt></g>}
    </svg>
  )
}

