import { held, home, layout, mostSlips, slipsIn, spot } from './layout.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const SKIN = '#8d5a3b'
const WEAR = ['#2340c7', '#0f8a67', '#e0457b', '#8a4bd0', '#b8600a']
const wear = (id) => WEAR[id % WEAR.length]

const words = {
  shop: {
    counter: 'Counter', tray: 'Tray', noTray: 'No tray', ready: 'Ready', odd: 'Other box', worker: 'Worker', free: 'Free place',
    waits: 'Waits for the photo', takes: 'Takes an order', rests: 'Open',
    got: { token: 'Come later', photo: 'Photo!', none: 'Too long!' },
    state: { idle: 'Waits', take: 'Takes a slip', work: 'Prints', put: 'Ready!', home: 'Went home', shut: 'Eats', look: 'Cannot read it', back: 'Puts it back', throw: 'Other box' },
    lost: (id) => `Slip ${id} is gone`, order: (s) => `${s.part * 10} photos`, old: 'Old number!', people: 'more',
  },
  computer: {
    counter: 'Web server', tray: 'Queue', noTray: 'No queue', ready: 'Sent', odd: 'Dead letters', worker: 'Worker', free: 'Not started',
    waits: 'Waits for the ticket', takes: 'Answers', rests: 'Online',
    got: { token: 'Booked', photo: 'Ticket!', none: 'Gives up' },
    state: { idle: 'Waits', take: 'Takes one', work: 'Makes ticket', put: 'Done!', home: 'Stopped', shut: 'Down', look: 'Cannot read it', back: 'Sends it back', throw: 'Takes it out' },
    lost: (id) => `No. ${id} is gone`, order: (s) => `${s.part * 10} seats`, old: 'Old number!', people: 'more',
  },
}

// The delay queue has another job: frames in the shop, and unpaid seats in the computer.
const later = {
  shop: { ready: 'Framed', work: 'Makes the frame', put: 'Framed!' },
  computer: { ready: 'Checked', work: 'Is it paid?', put: 'Checked!', got: 'Pay soon' },
}
function wordsFor(sim, skin) {
  const say = words[skin]
  if (!sim.dry && !sim.opens) return say
  const own = later[skin]
  return { ...say, ready: own.ready, state: { ...say.state, work: own.work, put: own.put }, got: { ...say.got, token: own.got ?? say.got.token } }
}

const Person = ({ id, color, sad, walks, time, flip }) => {
  const leg = walks ? Math.sin(time * 11 + id) * 6 : 0
  return (
    <g>
      <path d={`M-4 12L${-5 - leg} 25M4 12L${5 + leg} 25`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M-11 15v-10a11 10 0 0 1 22 0v10z" fill={color} stroke={INK} strokeWidth="1.4" />
      <circle cy="-11" r="9" fill={SKIN} stroke="#fff" strokeWidth="1" />
      <g transform={flip ? 'scale(-1 1)' : undefined}><circle cx="1.5" cy="-12.600" r="1.300" fill="#fff" /><circle cx="6" cy="-12.600" r="1.300" fill="#fff" /><path d={sad ? 'M0-6q3-3 6 0' : 'M0-8q3 3 6 0'} stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" /></g>
    </g>
  )
}
const Phone = ({ color, sad }) => (
  <g><rect x="-13" y="-22" width="26" height="46" rx="5" fill={INK} /><rect x="-10" y="-17" width="20" height="35" rx="2" fill="#fff" />
    <circle cy="-7" r="6" fill={sad ? RED : color} /></g>
)

// A customer in the shop, or a phone that books. The number is the number of the order.
// Near the edge of the picture the number would be cut, so it is not there.
function Customer({ c, shop, time, walks, sad, flip, edge }) {
  return (
    <g>
      {shop ? <Person id={c.id} color={wear(c.id)} {...{ sad, walks, time, flip }} /> : <Phone color={wear(c.id)} sad={sad} />}
      {!edge && <text y="13" className="s-small" style={{ fill: shop ? '#fff' : INK, fontSize: 12 }}>{c.id}</text>}
    </g>
  )
}

const Talk = ({ text, tone }) => {
  const wide = text.length * 7 + 14
  return <g><rect x={-wide / 2} y="-11" width={wide} height="22" rx="6" fill={tone === 'bad' ? '#fbe3e1' : tone === 'good' ? '#d9f3e9' : '#fff'} stroke={tone === 'bad' ? RED : INK} strokeWidth="1.600" /><text y="4.500" className={`s-small ${tone === 'bad' ? 's-bad' : ''}`}>{text}</text></g>
}

// A slip with its number, or a message. The clip says that somebody works on it.
function Slip({ s, sim, shop, pale, big }) {
  const wait = sim.dry || sim.opens ? Math.max(0, s.due - sim.time) : 0
  const share = sim.opens ? wait / sim.opens : sim.dry ? wait / sim.dry : 0
  const text = s.bad ? '~?~' : s.part ? `${s.who}: ${s.part * 10}` : s.id
  return (
    <g transform={big ? 'scale(1.150)' : undefined}>
      <g opacity={pale ? 0.45 : 1}>
        <rect x="-22" y="-13" width="44" height="26" rx={shop ? 2 : 5} fill={s.bad ? '#fbe3e1' : shop ? '#fff6dc' : '#fff'} stroke={s.urgent || s.bad ? RED : INK} strokeWidth={s.urgent ? 2.600 : 1.600} />
        {!shop && <path d="M-21-11L0-3L21-11" fill="none" stroke={s.urgent || s.bad ? RED : '#aab2cf'} strokeWidth="1.500" />}
        {s.urgent && <path d="M8-13h14v14z" fill={RED} />}
        <text x={sim.dry || sim.opens ? -7 : 0} y={shop ? 5 : 8} className={`s-small ${s.bad ? 's-bad' : ''}`}>{text}</text>
      </g>
      {(sim.dry > 0 || sim.opens > 0) && <g transform="translate(12 0)"><circle r="7.500" fill={wait ? '#fff' : GREEN} stroke={INK} strokeWidth="1.400" />{share > 0.01 && <path d={`M0 0V-7A7 7 0 ${share > 0.5 ? 1 : 0} 1 ${7 * Math.sin(Math.min(share, 0.999) * 2 * Math.PI)} ${-7 * Math.cos(Math.min(share, 0.999) * 2 * Math.PI)}z`} fill={YELLOW} />}</g>}
      {pale && <g transform={sim.dry || sim.opens ? 'translate(-32 0)' : undefined}>{shop ? <path d="M13-19v13a3.500 3.500 0 0 0 7 0v-11a2.200 2.200 0 0 0-4.400 0v10" fill="none" stroke={BLUE} strokeWidth="2.200" strokeLinecap="round" />
        : <g transform="translate(16 -11)"><path d="M-4-1v-4a4 4 0 0 1 8 0v4" fill="none" stroke={BLUE} strokeWidth="2" /><rect x="-6" y="-2" width="12" height="9" rx="2" fill={BLUE} /></g>}</g>}
    </g>
  )
}

// What comes out of the print room: a photo, or a ticket.
const Made = ({ id, shop, seen }) => (seen && !shop ? <g><circle r="15" fill={GREEN} stroke="#fff" strokeWidth="2" /><text y="5" className="s-small" style={{ fill: '#fff' }}>{id}</text></g> : shop
  ? <g><rect x="-17" y="-19" width="34" height="38" fill={seen ? '#e2b987' : '#fff'} stroke={INK} strokeWidth={seen ? 3 : 1.6} /><rect x="-12" y="-14" width="24" height="17" fill={YELLOW} /><circle cy="-7" r="3.500" fill={SKIN} /><path d="M-6 3a6 6 0 0 1 12 0z" fill={BLUE} /><text y="15.500" className="s-small" style={{ fontSize: 12 }}>{id}</text></g>
  : <g><path d="M-23-13h46v8a5 5 0 0 0 0 10v8h-46v-8a5 5 0 0 0 0-10z" fill={YELLOW} stroke={INK} strokeWidth="1.600" /><text y="4.500" className="s-small">{id}</text></g>)

function Counter({ sim, L, skin }) {
  const say = wordsFor(sim, skin)
  const shop = skin === 'shop'
  const { x, y } = L.counter
  const waits = sim.desk?.waits
  const state = waits ? say.waits : sim.desk ? say.takes : say.rests
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${L.people})`}>
        {shop ? (
          <g>
            <Person id={0} color="#8a4bd0" sad={waits} flip />
            <path d="M-34 6h48v26h-48z" fill="#c98744" stroke={INK} strokeWidth="1.800" /><path d="M-38 3h56v7h-56z" fill="#e2b987" stroke={INK} strokeWidth="1.600" />
          </g>
        ) : [-26, -8, 10].map((dy) => <g key={dy}><rect x="-26" y={dy} width="52" height="16" rx="3" fill={sim.desk ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.700" /><circle cx="-18" cy={dy + 8} r="2.800" fill={GREEN} /><path d={`M-9 ${dy + 8}h26`} stroke={INK} strokeWidth="2" /></g>)}
      </g>
      {L.tall ? <text x="70" y="20" className={`s-small s-line ${waits ? 's-bad' : ''}`} style={{ textAnchor: 'start' }}>{say.counter}: {state}</text>
        : <><text x={x - 14} y={y + 52} className="s-label">{say.counter}</text><text x={x - 14} y={y + 70} className={`s-small s-line ${waits ? 's-bad' : 's-soft'}`}>{state}</text></>}
    </g>
  )
}

function Tray({ sim, L, skin }) {
  const say = wordsFor(sim, skin)
  const { x, y, w, h } = L.tray
  const more = sim.tray.length - mostSlips(L)
  const at = L.tall ? { x: x + 326, y: y + 40 } : { x: x + w / 2, y: y + 26 }
  if (!sim.queue) return <g><rect {...{ x, y }} width={w} height={h} rx="8" fill="none" stroke="#c3c7d6" strokeWidth="2.500" strokeDasharray="6 8" /><text {...at} className="s-small s-soft">{say.noTray}</text></g>
  return (
    <g>
      <rect {...{ x, y }} width={w} height={h} rx={skin === 'shop' ? 5 : 14} fill={skin === 'shop' ? '#f3dfc4' : '#eef1fb'} stroke={INK} strokeWidth="2.400" />
      {L.tall ? <><text {...at} className="s-small">{say.tray}</text><text x={at.x} y={at.y + 19} className="s-small">{sim.waiting} waiting</text></>
        : <text {...at} className="s-label" style={{ stroke: 'none' }}>{say.tray}: {sim.waiting} waiting</text>}
      {more > 0 && <text x={L.tall ? at.x : x + w / 2} y={L.tall ? at.y + 38 : y + h - 12} className="s-small s-bad">+{more} {say.people}</text>}
    </g>
  )
}

// In the delay queue the worker makes frames: the wood goes around the photo, bit by bit.
const FrameTable = ({ part }) => (
  <g stroke={INK} strokeWidth="1.800" strokeLinejoin="round">
    <path d="M-20 12v14M20 12v14" /><rect x="-28" y="6" width="56" height="8" rx="2" fill="#c98744" />
    {part !== null && <g><rect x="-14" y="-24" width="28" height="26" fill="#fff" strokeWidth="1" /><circle cy="-15" r="4" fill={SKIN} stroke="none" /><path d="M-8-2a8 8 0 0 1 16 0z" fill={BLUE} stroke="none" /><rect x="-14" y="-24" width="28" height="26" fill="none" stroke="#8a4b16" strokeWidth="5" pathLength="100" strokeDasharray={`${100 * Math.min(1, part)} 200`} /></g>}
  </g>
)

function Worker({ w, sim, L, skin }) {
  const say = wordsFor(sim, skin)
  const shop = skin === 'shop'
  const at = L.staff[w.i]
  const away = w.at === 'home' || (w.at === 'idle' && (sim.shut || !w.on))
  const part = w.slip?.bad ? 0 : w.at === 'work' ? 1 - w.left / (w.slip.work * w.speed) : w.at === 'put' ? 1 : 0
  const state = w.at === 'home' ? say.state.home : away ? (w.on ? say.state.shut : say.free) : w.at === 'work' && w.slip.bad ? say.state.look : say.state[w.at]
  const tone = w.at === 'home' || (away && w.on) || w.slip?.bad ? 's-bad' : w.at === 'put' ? 's-good' : 's-soft'
  const frames = sim.dry > 0 || sim.opens > 0
  const gone = sim.gone.find((g) => g.i === w.i && g.t < 3.5)
  const name = sim.staff.length > 1 ? `${say.worker} ${w.i + 1}` : say.worker
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size})`}>
        <g transform="translate(20 4)" opacity={away ? 0.45 : 1}>
          {shop && frames ? <FrameTable part={w.at === 'work' || w.at === 'put' ? part : null} /> : shop ? <g stroke={INK} strokeWidth="1.800" strokeLinejoin="round"><path d="M-14-16v-12h28v12" fill="#fff" /><rect x="-26" y="-16" width="52" height="34" rx="4" fill="#8d91a8" /><path d="M-16 8h32v16h-32z" fill="#fff" />{part > 0.1 && <path d={`M-11 11h${22 * Math.min(1, part)}v9h${-22 * Math.min(1, part)}z`} fill={YELLOW} strokeWidth="1" />}</g>
            : [-24, -6, 12].map((dy) => <g key={dy}><rect x="-28" y={dy} width="56" height="15" rx="3" fill={w.slip ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.700" /><circle cx="-20" cy={dy + 7.500} r="2.800" fill={away ? RED : GREEN} /><path d={`M-11 ${dy + 7.5}h28`} stroke={INK} strokeWidth="2" /></g>)}
        </g>
        {shop && !away && <g transform="translate(-26 4)"><Person id={w.i} color="#b8600a" sad={w.slip?.bad} /></g>}
        <rect x="-36" y="32" width="84" height="8" rx="4" fill="#fff" stroke={INK} strokeWidth="1.300" />
        {part > 0.03 && <rect x="-34.500" y="33.500" width={81 * Math.min(1, part)} height="5" rx="2.500" fill={GREEN} />}
      </g>
      <text x="4" y={L.tall ? 50 : 58} className={L.tall ? 's-small s-line' : 's-label'}>{name}{!L.tall && <tspan className={tone}>: {state}</tspan>}</text>
      {L.tall && <text x="4" y="66" className={`s-small s-line ${tone}`}>{state}</text>}
      {gone && <g transform="translate(4 0)"><Talk text={say.lost(gone.id)} tone="bad" /></g>}
    </g>
  )
}

// What is ready: the number, and the newest ones.
function Ready({ sim, L, skin }) {
  const say = wordsFor(sim, skin)
  const { x, y, w, h } = L.ready
  const top = sim.ready[0]
  const newest = sim.pair ? sim.ready.slice(0, 1) : sim.ready.slice(0, 3)
  const line = (r) => (sim.pair ? `${r.who}: ${say.order(r)}` : `No. ${r.id}`)
  return (
    <g>
      <rect {...{ x, y }} width={w} height={h} rx="7" fill="#d9f3e9" stroke={INK} strokeWidth="2" />
      <text x={x + w / 2} y={y + (L.tall ? 21 : 26)} className={L.tall ? 's-small' : 's-label'} style={{ stroke: 'none' }}>{say.ready}: {sim.done}</text>
      {L.tall ? top && <text x={x + w / 2} y={y + 43} className={`s-small ${top.old ? 's-bad' : ''}`}>{newest.map(line).join(', ')}{top.old ? `. ${say.old}` : ''}</text>
        : newest.map((r, k) => <text key={r.id} x={x + w / 2} y={y + 116 + k * 26} className={`s-small ${r.old ? 's-bad' : ''}`}>{line(r)}</text>)}
      {!L.tall && top?.old && <text x={x + w / 2} y={y + 142} className="s-small s-bad">{say.old}</text>}
      {!L.tall && <g transform={`translate(${x + w / 2} ${y + 62})`}>{skin === 'shop' ? <g stroke={INK} strokeWidth="1.600"><rect x="-20" y="-20" width="40" height="38" fill={sim.dry || sim.opens ? '#8a4b16' : '#fff'} /><rect x="-15" y="-15" width="30" height="22" fill={YELLOW} /><circle cy="-7" r="4.500" fill={SKIN} stroke="none" /><path d="M-8 7a8 8 0 0 1 16 0z" fill={BLUE} stroke="none" /></g> : sim.dry || sim.opens ? <g><circle r="18" fill={GREEN} /><path d="M-8 0l6 7 11-13" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g> : <g stroke={INK} strokeWidth="1.600"><path d="M-24-14h48v9a5 5 0 0 0 0 10v9h-48v-9a5 5 0 0 0 0-10z" fill={YELLOW} /><path d="M8-10v20" strokeDasharray="3 3" /></g>}</g>}
    </g>
  )
}

function Odd({ sim, L, skin }) {
  if (!L.odd) return null
  const say = wordsFor(sim, skin)
  const { x, y, w, h } = L.odd
  return (
    <g opacity={sim.box ? 1 : 0.55}>
      <rect {...{ x, y }} width={w} height={h} rx="7" fill={sim.box ? '#fbe3e1' : '#fff'} stroke={sim.box ? RED : '#8d91a8'} strokeWidth="2" strokeDasharray={sim.box ? undefined : '6 6'} />
      <text x={x + w / 2} y={y + (L.tall ? 21 : 26)} className="s-small">{say.odd}</text>
      <text x={x + w / 2} y={y + (L.tall ? 43 : 100)} className="s-small">{sim.box ? sim.odd.length : 'Not used'}</text>
      {!L.tall && sim.odd.length > 0 && <g transform={`translate(${x + w / 2} ${y + 58})`}><Slip s={sim.odd.at(-1)} sim={{}} shop={skin === 'shop'} /></g>}
    </g>
  )
}

export function Stage({ sim, skin, step, tall }) {
  const L = layout(tall, sim)
  const shop = skin === 'shop'
  const say = wordsFor(sim, skin)
  const shown = sim.line.filter((c) => c.spot < L.spots - 0.4)
  const more = sim.line.length - L.spots
  const size = tall ? 0.92 : 1
  const wide = L.box[0]
  const edge = (x) => x < 12 || x > wide - 12
  return (
    <svg viewBox={`0 0 ${L.box[0]} ${L.box[1]}`} role="img" aria-label={step.title}>
      <path d={tall ? 'M0 84H236' : `M0 ${L.line.y + 27}H${L.counter.x - 40}`} stroke="#c3c7d6" strokeWidth="2.500" strokeDasharray="2 8" strokeLinecap="round" />
      <Tray {...{ sim, L, skin }} />
      <Ready {...{ sim, L, skin }} />
      <Odd {...{ sim, L, skin }} />
      {sim.staff.map((w) => <Worker key={w.i} {...{ w, sim, L, skin }} />)}
      <Counter {...{ sim, L, skin }} />
      {shown.map((c) => { const at = spot(L, c.spot); return <g key={c.id} transform={`translate(${at.x} ${at.y}) scale(${L.people})`}><Customer {...{ c, shop }} edge={edge(at.x)} time={sim.time} walks={c.spot > sim.line.indexOf(c) + 0.02} sad={sim.time - c.born > 9} /></g> })}
      {more > 0 && !tall && <text x="60" y={L.line.y - 34} className="s-small s-line">+{more} {say.people}</text>}
      {sim.out.map((c) => {
        const at = home(L, c)
        const none = c.got === 'none'
        const flip = none || !tall
        return (
          <g key={c.id} transform={`translate(${at.x} ${at.y}) scale(${L.people})`}>
            <Customer {...{ c, shop, flip }} edge={edge(at.x)} time={sim.time} walks sad={none} />
            {at.x > (tall ? 35 : 44) && at.x < wide - 40 && at.y > (tall ? 106 : 0) && c.t > (tall ? 0.12 : 0.3) && <g transform={`translate(0 ${tall ? -29 : 40})`}><Talk text={say.got[c.got]} tone={none ? 'bad' : c.got === 'photo' ? 'good' : ''} /></g>}
          </g>
        )
      })}
      {slipsIn(sim, L).map(({ s, x, y }) => <g key={s.id} transform={`translate(${x} ${y}) scale(${size})`}><Slip {...{ s, sim, shop }} pale={Boolean(s.clip)} /></g>)}
      {sim.staff.map((w) => { const at = held(sim, L, w); return at && <g key={w.i} transform={`translate(${at.x} ${at.y}) scale(${size})`}>{w.at === 'put' ? <Made id={w.slip.part ? `${w.slip.who}: ${w.slip.part * 10}` : w.slip.id} shop={shop} seen={sim.dry > 0 || sim.opens > 0} /> : <Slip {...{ sim, shop }} s={w.slip} big />}</g> })}
    </svg>
  )
}
