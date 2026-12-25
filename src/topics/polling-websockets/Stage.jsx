import { layout, place } from './layout.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const GREY = '#8d91a8'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0']

const words = {
  shop: {
    home: 'Home', name: 'Cycle repair shop', shelf: 'Ready', phone: 'On the phone', work: 'Repairing', free: 'Nothing to do', lines: 'Lines',
    look: { ask: 'Is it ready?', hello: 'Calls the shop', held: 'On the line', open: 'On the line', listen: 'Listens', cut: 'So quiet...', none: 'Not yet', news: 'Ready!', busy: 'Busy tone', full: 'Busy tone', ok: 'Bell is coming', wish: 'Wants a bell', wait: 'Waiting' },
    say: { ask: 'Ready?', none: 'Not yet', news: 'Ready!', hello: 'Hello', wish: '+ Bell', ok: 'OK', busy: 'Beep' },
  },
  computer: {
    home: 'App', name: 'Server', shelf: 'News', phone: 'Talking', work: 'Working', free: 'Nothing to do', lines: 'Open',
    look: { ask: 'Asks', hello: 'Connects', held: 'Still waiting', open: 'Connected', listen: 'Listens', cut: 'No sign...', none: 'Nothing new', news: 'Got news!', busy: 'Refused', full: 'Refused', ok: 'Was sent', wish: 'Sends', wait: 'Waiting' },
    say: { ask: 'News?', none: 'Not yet', news: 'News!', hello: 'Open', wish: 'Hi!', ok: 'OK', busy: 'Full' },
  },
}
const FILL = { ask: '#fff', hello: '#fff', none: '#e6e9f5', news: YELLOW, wish: '#dbe3ff', ok: '#d9f3e9', busy: '#fbe3e1' }

// `empty` is the dashed shape of a cycle that is not here.
const Cycle = ({ colour = RED, empty, bell }) => (
  <g fill="none" stroke={empty ? GREY : INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={empty ? '3 4' : undefined}>
    <circle cx="-15" cy="6" r="9" /><circle cx="15" cy="6" r="9" />
    <path d="M-15 6l8-15h14l8 15M-7-9l7 15l7-15M-15 6h15" stroke={empty ? GREY : colour} strokeWidth="3" />
    <path d="M-7-9v-4M-11-13h8M7-9l-1-6h7" />
    {bell && <circle cx="15" cy="-17" r="4.5" fill={YELLOW} strokeWidth="1.8" />}
  </g>
)
const Letter = ({ empty }) => (
  <g fill={empty ? 'none' : YELLOW} stroke={empty ? GREY : INK} strokeWidth="2" strokeLinejoin="round" strokeDasharray={empty ? '3 4' : undefined}>
    <rect x="-18" y="-13" width="36" height="26" rx="3" /><path d="M-17-11l17 14 17-14" fill="none" />
  </g>
)
const Face = ({ sad }) => <g><circle r="11" fill="#8d5a3b" stroke="#fff" strokeWidth="1" /><path d={sad ? 'M-4-1v1.5M4-1v1.5M-4 7q4-5 8 0' : 'M-4-1v1.5M4-1v1.5M-4 4q4 4 8 0'} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></g>
const Receiver = () => <path d="M-3-11h5q2 0 2 3v3q0 2-3 2v6q3 0 3 2v3q0 3-2 3h-5q-3 0-3-4v-14q0-4 3-4z" fill={YELLOW} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />

const Mechanic = ({ phone, busy, time }) => {
  const turn = busy ? Math.sin(time * 9) * 16 : 0
  return (
    <g>
      <path d="M-21 34a21 25 0 0 1 42 0z" fill="#b8600a" stroke={INK} strokeWidth="1.8" />
      <circle r="13" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
      <path d="M-13-6a13 12 0 0 1 26 0z" fill={BLUE} stroke={INK} strokeWidth="1.5" />
      <path d={`M-5-3v2.5M5-3v2.5${phone ? 'M-3 5h6' : 'M-5 4q5 4 10 0'}`} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {phone && <g><path d="M18 26l5-16" stroke="#8d5a3b" strokeWidth="6" strokeLinecap="round" /><g transform="translate(18 -1)"><Receiver /></g></g>}
      {busy && <g transform={`translate(20 22) rotate(${turn})`}><path d="M0 0l12-5" stroke="#8d5a3b" strokeWidth="6" strokeLinecap="round" /><path d="M10 3l8-16M15-17l1 5 5 2" stroke={GREY} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  )
}
const Rack = ({ phone, busy }) => (
  <g>{[-18, -1, 16].map((y) => <g key={y}><rect x="-26" y={y} width="52" height="15" rx="3" fill={phone ? '#fbe3e1' : busy ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.8" /><circle cx="-18" cy={y + 7.5} r="3" fill={phone ? RED : GREEN} /><path d={`M-9 ${y + 7.5}h26`} stroke={INK} strokeWidth="2" /></g>)}</g>
)

// What the learner reads at one home, and how the people there feel.
function look(h, say) {
  const text = say.look
  if (h.heard === 'news') return { text: text.news, good: true }
  // A line that just broke looks normal at home. Only after a while somebody notices the silence.
  if (h.line === 'cut') return h.left > 1.1 ? { text: text.open, on: true } : { text: text.cut, bad: true }
  if (h.heard === 'full') return { text: text.full, bad: true }
  if (h.second === 'in' || h.second === 'ring') return { text: text.wish, on: true }
  if (h.heard === 'ok') return { text: text.ok, on: true }
  if (h.line === 'in' || h.line === 'ring') return { text: h.how === 'open' || h.how === 'stream' ? text.hello : text.ask, on: true, asks: true }
  if (h.line === 'held') return { text: text.held, on: true, asks: true }
  if (h.line === 'open') return { text: h.how === 'stream' ? text.listen : text.open, on: true }
  if (h.line === 'out') return { text: h.how === 'long' ? text.held : text.ask, on: true, asks: true }
  if (h.heard === 'busy') return { text: text.busy, bad: true }
  if (h.heard === 'none') return { text: text.none, sad: true }
  return { text: text.wait }
}

function Home({ h, L, skin, time }) {
  const say = words[skin]
  const v = look(h, say)
  const at = L.homes[h.i]
  const name = `${say.home} ${h.i + 1}`
  const tone = v.bad ? 's-bad' : v.good ? 's-good' : ''
  const Thing = skin === 'shop' ? Cycle : Letter
  const thing = <Thing empty={!h.glad} colour={CLOTHES[h.i]} bell={h.glad > 0 && h.got} />
  const below = 31 * L.size
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size}) translate(-59 -33)`}>
        {skin === 'shop' ? (
          <g>
            <rect x="6" y="24" width="44" height="38" fill="#fbe7d3" stroke={INK} strokeWidth="1.8" />
            <path d="M0 26L28 3l28 23z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M13 62v-9a14 13 0 0 1 28 0v9z" fill={CLOTHES[h.i]} /><g transform="translate(27 38)"><Face sad={v.bad || v.sad} /></g>
            {(v.on || v.good || v.bad) && h.line !== 'none' && <g transform="translate(43 39)"><Receiver /></g>}
            <g transform="translate(88 45)">{thing}</g>
          </g>
        ) : (
          <g>
            <rect y="2" width="118" height="61" rx="8" fill={INK} />
            <rect x="4" y="6" width="110" height="53" rx="4" fill="#fff" />
            <rect x="4" y="6" width="110" height="8" rx="3" fill={YELLOW} />
            <g transform="translate(30 37)">
              {v.good ? <path d="M-11 0l8 8 15-16" fill="none" stroke={GREEN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                : v.bad ? <path d="M-8-8l16 16M8-8l-16 16" stroke={RED} strokeWidth="5" strokeLinecap="round" />
                : v.asks ? <circle r="9" fill="none" stroke={BLUE} strokeWidth="4" strokeDasharray="38 19" transform={`rotate(${(time * 300) % 360})`} />
                : <circle r="8" fill={v.on ? '#7ed9b5' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" />}
            </g>
            <g transform="translate(82 37)">{thing}</g>
          </g>
        )}
      </g>
      {L.tall ? (
        <><text y={below + 14} className="s-small s-line">{name}</text><text y={below + 28} className={`s-small s-line ${tone}`}>{v.text}</text></>
      ) : <text y={below + 18} className="s-label">{name}: <tspan className={tone}>{v.text}</tspan></text>}
    </g>
  )
}

const WIRE = { in: BLUE, ring: BLUE, out: BLUE, held: GREEN, open: GREEN, cut: RED }

// A line between two points, along the wire of one home.
function Wire({ x, L, off = 0, colour, broken }) {
  const line = (a, b) => (L.tall ? `M${x + off} ${a}V${b}` : `M${a} ${x + off}H${b}`)
  const mid = (L.from + L.to) / 2
  const gap = L.tall ? -14 : 24
  if (!colour) return <path d={line(L.from, L.to)} stroke="#c3c7d6" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" />
  if (!broken) return <path d={line(L.from, L.to)} stroke={colour} strokeWidth="5" strokeLinecap="round" />
  return (
    <g stroke={colour} strokeWidth="5" strokeLinecap="round">
      <path d={line(L.from, mid - gap)} /><path d={line(mid + gap, L.to)} />
      <g transform={L.tall ? `translate(${x + off} ${mid})` : `translate(${mid} ${x + off})`}><path d="M-7-7l14 14M7-7l-14 14" /></g>
    </g>
  )
}

function Line({ h, L }) {
  const x = L.tall ? L.homes[h.i].x : L.homes[h.i].y
  // Where the home needs a second line for its own words, the two lines lie side by side.
  const pair = h.wish > 0 && h.how !== 'open'
  return (
    <g>
      <Wire {...{ x, L }} off={pair ? L.side : 0} colour={WIRE[h.line]} broken={h.line === 'cut'} />
      {pair && <Wire {...{ x, L }} off={-L.side} colour={h.second && BLUE} />}
    </g>
  )
}

function Word({ w, h, L, skin }) {
  const text = words[skin].say[w.kind]
  const wide = text.length * 6.6 + 14
  const at = place(w, h, L, L.tall ? 12 : wide / 2)
  const dead = w.dead || w.kind === 'busy'
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <rect x={-wide / 2} y="-12" width={wide} height="24" rx="8" fill={w.dead ? '#fbe3e1' : FILL[w.kind]} stroke={dead ? RED : INK} strokeWidth="1.8" />
      <text y="4.5" className={`s-small ${dead ? 's-bad' : ''}`}>{text}</text>
    </g>
  )
}

// What is on the table: a cycle that is being repaired, or a sheet that fills up.
const Work = ({ work, stopped, skin }) => {
  const part = work ? 1 - work.left / work.all : 0
  return (
    <g>
      {work && (skin === 'shop' ? <g transform="translate(0 -12)" opacity={stopped ? 0.55 : 1}><Cycle colour={CLOTHES[work.home]} bell={work.bell} /></g>
        : <g opacity={stopped ? 0.55 : 1}><rect x="-17" y="-33" width="34" height="38" rx="3" fill="#fff" stroke={INK} strokeWidth="1.8" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-10 ${-25 + i * 8}h20`} stroke={part > (i + 0.5) / 4 ? BLUE : '#d5d9e8'} strokeWidth="3.4" strokeLinecap="round" />)}</g>)}
      <rect x="-46" y="10" width="92" height="9" rx="4.5" fill="#fff" stroke={INK} strokeWidth="1.6" />
      {part > 0.03 && <rect x="-44" y="12" width={88 * part} height="5" rx="2.5" fill={stopped ? GREY : GREEN} />}
    </g>
  )
}

const Lamps = ({ sim, step }) => Array.from({ length: sim.lines }, (_, i) => <circle key={i} cx={(i - (sim.lines - 1) / 2) * step} r="7" fill={i < sim.used ? RED : '#7ed9b5'} stroke={INK} strokeWidth="1.8" />)

function Shop({ sim, L, skin }) {
  const { tall } = L
  const say = words[skin]
  const phone = sim.onPhone
  const busy = !phone && sim.work !== null
  const Who = skin === 'shop' ? Mechanic : Rack
  const Thing = skin === 'shop' ? Cycle : Letter
  const state = phone ? say.phone : busy ? say.work : say.free
  const few = sim.lines < 9
  const k = Math.min(0.95, L.size * 0.95)
  const fill = skin === 'shop' ? '#fffdf6' : '#fff'
  const head = skin === 'shop' ? YELLOW : '#dbe3ff'
  const low = few ? 0 : 38
  return (
    <g>
      {tall ? (
        <>
          <path d="M12 4h236q8 0 8 8v92h112q8 0 8 8v82q0 8-8 8H12q-8 0-8-8V12q0-8 8-8z" fill={fill} stroke={INK} strokeWidth="2.4" />
          <path d="M4 24V12q0-8 8-8h236q8 0 8 8v12z" fill={head} stroke={INK} strokeWidth="1.8" />
          <text x="130" y="19" className="s-small">{say.name}</text>
          <path d="M10 110H370" stroke={skin === 'shop' ? '#e2b987' : '#dbe3ff'} strokeWidth="3" />
        </>
      ) : (
        <>
          <rect x="470" y="6" width="382" height="466" rx="9" fill={fill} stroke={INK} strokeWidth="2.4" />
          <path d="M470 34V15q0-9 9-9h364q9 0 9 9v19z" fill={head} stroke={INK} strokeWidth="1.8" />
          <text x="661" y="25.5" className="s-label" style={{ stroke: 'none' }}>{say.name}</text>
          <path d="M654 46V462" stroke={skin === 'shop' ? '#e2b987' : '#dbe3ff'} strokeWidth="3" />
        </>
      )}
      {sim.homes.map((h) => {
        const at = tall ? { x: L.homes[h.i].x, y: 146 } : { x: 562, y: L.homes[h.i].y }
        const list = sim.waits(h.i)
        const gap = tall ? 46 * L.size : 70
        const size = tall ? 0.86 * L.size : 1.2
        return (
          <g key={h.i} transform={`translate(${at.x} ${at.y})`}>
            {list.map((r, i) => <g key={r.id} transform={`translate(${(i - (list.length - 1) / 2) * gap} 0) scale(${size})`}><Thing colour={CLOTHES[h.i]} bell={r.bell} /></g>)}
            <path d={tall ? `M${-44 * L.size} 19H${44 * L.size}` : 'M-74 24H74'} stroke={skin === 'shop' ? '#7a4a1f' : GREY} strokeWidth="3.4" strokeLinecap="round" />
            <text y={tall ? 36 : 43} className="s-small">{`${tall && L.size < 1 ? '' : `${say.shelf}: `}${say.home} ${h.i + 1}`}</text>
          </g>
        )
      })}
      {tall ? (
        <g>
          <g transform="translate(40 60) scale(.86)"><Who {...{ phone, busy }} time={sim.time} /></g>
          <g transform={`translate(${few ? 130 : 150} 62)`}><g transform={`scale(${k})`}><Work work={sim.work} stopped={phone} skin={skin} /></g></g>
          <text x={few ? 130 : 150} y="99" className={`s-small ${phone ? 's-bad' : ''}`}>{state}</text>
          {few && <g transform="translate(216 58)"><Lamps sim={sim} step={19} /><text y="28" className="s-small">{`${sim.used} of ${sim.lines}`}</text></g>}
        </g>
      ) : (
        <g transform={`translate(753 ${low})`}>
          <text y="66" className={`s-label ${phone ? 's-bad' : ''}`}>{state}{(phone || busy) && `: ${say.home} ${(phone ? sim.jobs[0].home : sim.work.home) + 1}`}</text>
          <g transform="translate(-6 118) scale(1.5)"><Who {...{ phone, busy }} time={sim.time} /></g>
          <rect x="-88" y="272" width="176" height="14" rx="4" fill={skin === 'shop' ? '#e2b987' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" />
          <g transform="translate(0 242) scale(1.5)"><Work work={sim.work} stopped={phone} skin={skin} /></g>
          {few && <g transform="translate(0 372)"><rect x="-80" y="-44" width="160" height="84" rx="8" fill="#eef1fb" stroke={INK} strokeWidth="1.6" /><text y="-20" className="s-label" style={{ stroke: 'none' }}>{`${say.lines}: ${sim.used} of ${sim.lines}`}</text><g transform="translate(0 10) scale(1.4)"><Lamps sim={sim} step={24} /></g></g>}
        </g>
      )}
    </g>
  )
}

export function Stage({ sim, skin, step, tall }) {
  const L = layout(tall, sim)
  return (
    <svg viewBox={`0 0 ${L.box[0]} ${L.box[1]}`} role="img" aria-label={step.title}>
      {sim.homes.map((h) => <Line key={h.i} {...{ h, L }} />)}
      <Shop {...{ sim, L, skin }} />
      {sim.homes.map((h) => <Home key={h.i} {...{ h, L, skin }} time={sim.time} />)}
      {sim.words.map((w) => <Word key={w.id} w={w} h={sim.homes[w.home]} {...{ L, skin }} />)}
    </svg>
  )
}
