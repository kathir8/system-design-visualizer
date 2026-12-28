import { OPEN, DROP } from './sim.js'
import { cordAt, placesOf, slipAt, vanAt } from './places.js'
import { words } from './words.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const BLUE = '#2340c7'
const GREY = '#9aa1b9'
const SKIN = '#8d5a3b'
const SHIRTS = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const BANGLES = ['#d6372c', '#0f8a67', '#8a4bd0', '#2340c7', '#e2711d']

const HALO = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: 3.5, strokeLinejoin: 'round' } // keeps a name readable above lines
const Txt = ({ x = 0, y = 0, s = 13, c = '', halo, children, ...more }) => <text x={x} y={y} className={`s-small ${c}`} style={{ fontSize: s, ...(halo ? HALO : {}), ...more }}>{children}</text>

// ---- people and requests

function Person({ shirt, sad, look, cap }) {
  return (
    <g>
      <path d="M-11 15v-9a11 11 0 0 1 22 0v9z" fill={shirt} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {look % 2 === 1 && <path d="M-9-13q-3 12 1 15M9-13q3 12-1 15" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />}
      <circle cy="-11" r="8.500" fill={sad ? RED : SKIN} stroke={INK} strokeWidth="1.400" />
      <path d="M-8.500-12q8.500-13 17 0q-8-5-17 0z" fill={INK} />
      {cap && <path d="M-8.500-13q1-9 8.500-9t8.500 9h4v2h-21z" fill={YELLOW} stroke={INK} strokeWidth="1.300" strokeLinejoin="round" />}
      <path d={sad ? 'M-3-10v1M3-10v1M-3-4q3-3 6 0' : 'M-3-10v1M3-10v1M-3-6q3 3 6 0'} stroke="#fff" strokeWidth="1.600" fill="none" strokeLinecap="round" />
    </g>
  )
}

const Bangle = ({ x = 0, y = 0, big, c }) => <g><circle cx={x} cy={y} r={big ? 6.800 : 4.200} fill="none" stroke={INK} strokeWidth="4.200" /><circle cx={x} cy={y} r={big ? 6.800 : 4.200} fill="none" stroke={c} strokeWidth="2.200" /></g>
const Paper = ({ x = 0, y = 0, two, bad }) => (
  <g transform={`translate(${x} ${y})`}>
    {two && <g><path d="M-1-9h10v12H-1z" fill="#fff" stroke={INK} strokeWidth="1.200" /><circle cx="1" cy="-7" r="2" fill={RED} /></g>}
    <path d="M-5-6h10V6H-5z" fill="#fff" stroke={bad ? RED : INK} strokeWidth="1.300" />
    <path d={bad ? 'M-3-3l3 3-2 2 4 2' : 'M-3-3h6M-3 0h6M-3 3h4'} stroke={bad ? RED : INK} strokeWidth="1.100" fill="none" />
    {two && <circle cx="3.500" cy="-4.500" r="1.800" fill={RED} />}
  </g>
)
const Price = ({ x = 0, y = 0 }) => <g transform={`translate(${x} ${y})`}><path d="M-9-5H5l5 5-5 5H-9z" fill={YELLOW} stroke={INK} strokeWidth="1.200" strokeLinejoin="round" /><path d="M-5-2.500h5M-5 0h5M-4-2.500q4 .5 2 3q-1 .5-3 .3l3 2.500" stroke={INK} strokeWidth="1" fill="none" /></g>

// A customer with a helper, or a request. In front of the stand customers come alone.
function Somebody({ q, sim, machine }) {
  const { p, k, sad } = q
  const { cfg } = sim
  const gone = p.phase === 'lost' || p.empty
  const happy = p.phase === 'go' || (p.phase === 'run' && !p.empty)
  const alone = cfg.solo || cfg.stand
  if (machine) {
    const app = cfg.solo && !p.price && !p.two
    const edge = gone || sad ? RED : happy ? INK : BLUE
    return (
      <g transform={`scale(${k * 1.1})`}>
        <rect x="-12" y="-10" width="24" height="20" rx="4" fill={happy ? GREEN : gone ? RED : sad ? '#fde3e0' : '#fff'} stroke={gone ? INK : edge} strokeWidth="2" />
        {app && !happy && !gone && <path d="M-11-6v-1q0-2 2-2H9q2 0 2 2v1z" fill={edge} />}
        {happy ? <path d="M-5 0l3.500 4 6.500-7.500" stroke="#fff" strokeWidth="2.800" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : gone ? <path d="M-4.500-4.500l9 9M4.500-4.500l-9 9" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
          : p.two ? <path d="M-6-4H5M2-7l3 3-3 3M-6 4H5M2 1l3 3-3 3" stroke={RED} strokeWidth="1.900" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : app ? <path d="M-6-1h12M-6 4h8" stroke={INK} strokeWidth="1.800" strokeLinecap="round" />
          : <path d="M-5 0H5M1-4l4 4-4 4" stroke={INK} strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    )
  }
  const holds = ['come', 'wait', 'walk'].includes(p.phase) || (p.phase === 'use' && p.sent === 0) || (p.phase === 'sit' && (p.state === 'ask' || p.state === 'fly'))
  return (
    <g transform={`scale(${k})`}>
      {!alone && <g transform="translate(11 -4) scale(.86)"><Person shirt="#147a94" cap sad={sad && p.phase !== 'go'} /></g>}
      <Person shirt={SHIRTS[p.look]} look={p.look} sad={sad || gone} />
      {holds && p.state !== 'fly' && <Paper x={-8} y={5} two={p.two} />}
      {p.phase === 'aside' && <g><Paper x={-9} y={5} /><path d="M-2 0l-6 6" stroke={INK} strokeWidth="2.200" strokeLinecap="round" /></g>}
      {happy && (p.price ? <Price x={-7} y={6} /> : p.got.slice(0, 3).map((g, i) => <Bangle key={i} x={-9 + i * 7} y={6} big={g === 'big'} c={BANGLES[p.look]} />))}
      {p.phase === 'use' && p.got.length > 0 && p.got.slice(0, 3).map((g, i) => <Bangle key={i} x={-9 + i * 7} y={7} big={g === 'big'} c={BANGLES[p.look]} />)}
    </g>
  )
}

// ---- ropes and baskets

function Load({ r, machine, k }) {
  const p = r.user
  const down = r.stage === 'down'
  const bad = p.bad && !p.again && p.sent === 1
  const bill = p.slips === 2 && p.sent === 2
  const big = r.tag
  if (machine) {
    return (
      <g transform={`scale(${k})`}>
        <rect x="-10" y="-8" width="20" height="16" rx="3" fill={!down ? (bad ? '#fde3e0' : '#fff') : bad ? RED : GREEN} stroke={bad ? RED : down ? INK : BLUE} strokeWidth="1.800" />
        {down ? <path d={bad ? 'M0-4.500v5M0 4v.5' : 'M-4.500 0l3 3.500 6-6.500'} stroke="#fff" strokeWidth="2.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M-3-2.500q0-3 3-3t3 2.500q0 1.500-3 3v1M0 4.500v.2" stroke={bad ? RED : INK} strokeWidth="1.900" fill="none" strokeLinecap="round" />}
      </g>
    )
  }
  return (
    <g transform={`scale(${k})`}>
      <path d="M-8 0Q-8-12 0-12T8 0" fill="none" stroke={INK} strokeWidth="1.500" />
      {!down ? <Paper y={-2} bad={bad} /> : bad ? null : p.price ? <Price y={-2} /> : bill ? <Paper y={-2} /> : <Bangle y={-2} big={Boolean(big)} c={BANGLES[p.look]} />}
      <path d="M-10 0H10L8 9H-8z" fill="#d99a4e" stroke={INK} strokeWidth="1.500" strokeLinejoin="round" />
      <path d="M-9 3.500H9M-4 0l1 9M4 0l-1 9" stroke="#7a4a21" strokeWidth="1" />
    </g>
  )
}

function Rope({ q, L, machine, sim }) {
  const { r, x, top, sill, shown, part, fall } = q
  const { tall } = L
  const pole = r.state === 'pole'
  const lent = r.state === 'used' || Boolean(r.next) || (r.state === 'opening' && r.user)
  const start = r.loose ? { x: top.x, y: L.sill } : top
  const d = `M${start.x} ${start.y}${(r.loose ? shown.slice(1) : shown).map((p) => `L${p.x} ${p.y}`).join('')}`
  const w = tall ? 3 : 4.200
  const no = L.many ? { x: top.x, y: tall ? 44 : 51 } : { x: sill.x + (tall ? 15 : 24), y: L.sill + (tall ? 25 : 27) }
  if (part <= 0) return null
  return (
    <g transform={`translate(0 ${fall * fall * (tall ? 190 : 210)})`} opacity={fall > 0.75 ? (1 - fall) * 4 : 1}>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + 2.400} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={pole ? RED : lent ? YELLOW : '#b9bfd2'} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={machine ? undefined : '7 1.500'} />
      {r.loose && <g><path d={`M${start.x} ${start.y}q-3-7-9-5`} fill="none" stroke={INK} strokeWidth={w + 2} strokeLinecap="round" /><path d={`M${start.x} ${start.y}q-3-7-9-5`} fill="none" stroke="#b9bfd2" strokeWidth={w} strokeLinecap="round" /><circle cx={start.x - 10} cy={start.y - 6} r={tall ? 4 : 5.500} fill={RED} stroke={INK} strokeWidth="1.200" /></g>}
      {part === 1 && !fall && r.stage !== 'fall' && <g transform={`translate(${no.x} ${no.y})`}><circle r={tall ? 8 : 10.500} fill="#fff" stroke={INK} strokeWidth="1.400" /><Txt y={tall ? 4 : 5.500} s={tall ? 12 : 16}>{r.no}</Txt></g>}
      {r.tag && <g transform={`translate(${top.x} ${(tall ? 43 : 50)})`}><rect x={machine ? (tall ? -23 : -31) : tall ? -13 : -17} y={tall ? -9 : -12} width={machine ? (tall ? 46 : 62) : tall ? 26 : 34} height={tall ? 17 : 23} rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.300" /><Txt y={tall ? 4 : 5.500} s={tall ? 12 : 16}>{words[machine ? 'computer' : 'shop'].sizes[1]}</Txt></g>}
      {pole && <Pole x={x} L={L} say={words[machine ? 'computer' : 'shop']} machine={machine} />}
    </g>
  )
}
function Pole({ x, L, say, machine }) {
  const u = L.tall ? 1 : 1.35
  const y = L.spot
  return (
    <g>
      {machine ? <g transform={`translate(${x} ${y - 6 * u}) scale(${u})`}><rect x="-10" y="-9" width="20" height="18" rx="4" fill="#fff" stroke={RED} strokeWidth="2" strokeDasharray="4 3" /><path d="M-3.500-3.500l7 7M3.500-3.500l-7 7" stroke={RED} strokeWidth="2" /></g>
        : <g transform={`translate(${x} ${y}) scale(${u})`}><path d="M0-22V14" stroke={INK} strokeWidth="8" /><path d="M0-21V13" stroke="#7a4a21" strokeWidth="5.500" /><path d="M-5-11h10M-5-7h10" stroke={RED} strokeWidth="3" strokeLinecap="round" /></g>}
      {/* The word hangs on the rope itself, where nobody walks and no basket passes. */}
      <rect x={x - (L.tall ? 15 : 22)} y={L.sill + (L.tall ? 43 : 42)} width={L.tall ? 30 : 44} height={L.tall ? 17 : 23} rx="4" fill="#fff" stroke={RED} strokeWidth="1.500" />
      <Txt x={x} y={L.sill + (L.tall ? 56 : 59)} s={L.tall ? 12 : 16} c="s-bad">{say.forgot}</Txt>
    </g>
  )
}

// A new rope: the bell, the question, the list. Then the rope comes down.
function Opening({ q, L, machine, sim }) {
  const { r, x, top } = q
  const { tall } = L
  const u = tall ? 1 : 1.4
  const say = words[machine ? 'computer' : 'shop']
  const part = r.t / 0.8
  if (r.t >= OPEN - DROP) return null
  if (sim.cfg.list && part >= 1) return null // step 1 shows this in big
  const y = L.sill + (tall ? 23 : 26) // below the window, where no face and no core is
  if (part < 1) {
    const by = L.rail + (tall ? 2 : 4)
    return machine
      ? <path d={`M${x} ${L.rail}L${x + (top.x - x) * part} ${L.rail + (L.sill - L.rail) * part}`} stroke={BLUE} strokeWidth={3 * u} strokeDasharray="4 5" strokeLinecap="round" />
      : <g transform={`translate(${x} ${by}) rotate(${Math.sin(r.t * 38) * 16}) scale(${u})`}><path d="M-9 7q3-3 3-9a6 6 0 0 1 12 0q0 6 3 9zM-2 9h4" fill={YELLOW} stroke={INK} strokeWidth="1.700" strokeLinejoin="round" /></g>
  }
  const w = tall ? 38 : 58
  return (
    <g>
      <path d={`M${top.x - 6 * u} ${y - 9 * u}L${top.x} ${L.sill + 2}L${top.x + 6 * u} ${y - 9 * u}z`} fill="#fff" stroke={INK} strokeWidth="1.400" />
      <rect x={top.x - w / 2} y={y - (tall ? 11 : 15)} width={w} height={tall ? 20 : 28} rx="6" fill="#fff" stroke={INK} strokeWidth="1.400" />
      {part < 2 ? <Txt x={top.x} y={y + (tall ? 4 : 6)} s={tall ? 12 : 17}>{say.who}</Txt> : <path transform={`translate(${top.x} ${y}) scale(${u})`} d="M-6-1l4 5 8-9" stroke={GREEN} strokeWidth="3.500" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  )
}

// ---- upstairs

function Upstairs({ L, sim, machine }) {
  const { tall, beam } = L
  const { hands } = sim
  const four = hands.length === 4
  const say = words[machine ? 'computer' : 'shop']
  const u = tall ? 1 : 1.35
  return (
    <g>
      <rect x={beam.x} y={beam.y} width={beam.w} height={L.sill - beam.y} fill={machine ? '#e4eaff' : '#ffe9b8'} stroke={INK} strokeWidth="2" />
      {!machine && [0, 1].map((k) => <g key={k}>{[0, 1, 2].map((i) => <Bangle key={i} x={beam.x + (k ? beam.w - 10 : 10)} y={L.hook + (tall ? 18 : 26) + i * (tall ? 14 : 20)} big c={BANGLES[i + k]} />)}</g>)}
      <rect x={beam.x} y={beam.y} width={beam.w} height={beam.h} fill={machine ? BLUE : '#7a4a21'} stroke={INK} strokeWidth="2" />
      <Txt x={beam.x + beam.w / 2} y={beam.y + beam.h / 2 + (tall ? 4.500 : 6)} s={tall ? 12.5 : 17} fill="#fff">{say.boss[four ? 1 : 0]}</Txt>
      {L.hooks.map((h, i) => {
        const r = sim.ropes[i]
        const taken = r && !r.loose
        return machine
          ? <rect key={i} x={h.x - 6 * u} y={h.y - 5 * u} width={12 * u} height={10 * u} rx="2" fill={taken ? INK : '#fff'} stroke={INK} strokeWidth="1.800" strokeDasharray={taken ? undefined : '3 2'} />
          : <path key={i} d={`M${h.x} ${h.y - 5 * u}v${5 * u}a${4 * u} ${4 * u} 0 1 0 ${4 * u} ${4 * u}`} fill="none" stroke={taken ? INK : GREY} strokeWidth={taken ? 3.600 * u : 2.600 * u} strokeLinecap="round" />
      })}
    </g>
  )
}
// Raju stands in front of the ropes, so no rope hangs across his face.
function Raju({ L, sim }) {
  const { tall } = L
  const { hands } = sim
  const u = tall ? 1 : 1.35
  const xOf = (at) => L.hooks[0].x + at * L.pitch
  const y = tall ? 74 : 92
  return (
    <g>
      {(hands.length === 4 ? [[0, 1], [2, 3]] : [[0, 1]]).map((pair, i) => {
        const x = Math.max(xOf(0), Math.min(xOf(5), pair.reduce((s, h) => s + xOf(hands[h].at), 0) / 2))
        return (
          <g key={i}>
            {pair.map((h, side) => <path key={h} d={`M${x + (side ? 9 : -9) * u} ${y + 4}Q${(x + xOf(hands[h].at)) / 2} ${y + 14 * u} ${xOf(hands[h].at)} ${L.window - 4}`} fill="none" stroke={i ? '#8a4bd0' : '#0f8a67'} strokeWidth={6 * u} strokeLinecap="round" />)}
            <g transform={`translate(${x} ${y}) scale(${u})`}><Person shirt={i ? '#8a4bd0' : '#0f8a67'} />{sim.running && <path d="M13-20q4 2 3 6M-13-20q-4 2-3 6" stroke={BLUE} strokeWidth="2" fill="none" strokeLinecap="round" />}</g>
          </g>
        )
      })}
    </g>
  )
}
function Hands({ L, sim, machine }) {
  const u = L.tall ? 1 : 1.35
  return sim.hands.map((h, i) => {
    const x = L.hooks[0].x + h.at * L.pitch
    const on = h.rope && h.run <= 0
    return machine
      ? <g key={i} transform={`translate(${x} ${L.window - (L.tall ? 30 : 40)}) scale(${u})`}><path d="M-10-5h20M-10 0h20M-10 5h20M-5-10v20M0-10v20M5-10v20" stroke={INK} strokeWidth="1.300" /><rect x="-7.500" y="-7.500" width="15" height="15" rx="2" fill={on ? '#55e0b0' : '#c9cede'} stroke={INK} strokeWidth="1.600" />{on && <path d="M0 8v13" stroke={GREEN} strokeWidth="3" strokeDasharray="3 2" />}</g>
      : <circle key={i} cx={x} cy={L.window - 4} r={5.200 * u} fill={SKIN} stroke={INK} strokeWidth="1.400" />
  })
}

// Step 1 shows in big how Raju asks and looks into his list.
function BigList({ L, sim, machine }) {
  const r = sim.ropes.find((x) => x?.state === 'opening')
  const say = words[machine ? 'computer' : 'shop']
  const { tall } = L
  const ask = r && r.t >= 0.8 && r.t < 1.6
  const read = r && r.t >= 1.6
  const x = L.hooks[4].x + (tall ? 8 : 20)
  const w = tall ? 72 : 110
  return (
    <g>
      <g transform={`translate(${x} ${tall ? 36 : 48})`}>
        <rect x={tall ? -22 : -36} width={tall ? 44 : 72} height={tall ? 62 : 80} rx="3" fill="#fff" stroke={INK} strokeWidth="1.600" />
        <Txt y={tall ? 14 : 20} s={tall ? 12 : 16}>{say.list}</Txt>
        {[0, 1, 2].map((i) => <g key={i}><rect x={tall ? -18 : -30} y={(tall ? 20 : 27) + i * (tall ? 13 : 17)} width={tall ? 36 : 60} height={tall ? 11 : 14} rx="2" fill={read && i === (sim.done % 3) ? YELLOW : '#eef1fa'} /><path d={`M${tall ? -14 : -24} ${(tall ? 26 : 34) + i * (tall ? 13 : 17)}h${tall ? 14 : 26}`} stroke={GREY} strokeWidth="2.400" />{read && i === (sim.done % 3) && r.t > 2 && <path d={`M${tall ? 6 : 10} ${(tall ? 26 : 34) + i * (tall ? 13 : 17)}l3 3 6-7`} stroke={GREEN} strokeWidth="2.600" fill="none" strokeLinecap="round" />}</g>)}
      </g>
      {ask && <g><path d={`M${L.hooks[1].x + w / 2 - 20} ${tall ? 60 : 78}l${tall ? 24 : 32} 6l${tall ? -30 : -42} 2z`} fill="#fff" stroke={INK} strokeWidth="1.400" /><rect x={L.hooks[1].x - w / 2 - (tall ? 8 : 0)} y={tall ? 42 : 54} width={w} height={tall ? 22 : 30} rx="7" fill="#fff" stroke={INK} strokeWidth="1.400" /><Txt x={L.hooks[1].x - (tall ? 8 : 0)} y={tall ? 57 : 75} s={tall ? 12.5 : 18}>{say.ask}</Txt></g>}
    </g>
  )
}

// ---- the shop, the stand, and the board on the wall

function Rail({ L, sim, machine }) {
  const { tall } = L
  const { cfg } = sim
  const say = words[machine ? 'computer' : 'shop']
  const h = tall ? 15 : 21
  const board = (x, w, key) => (machine
    ? <rect key={key} x={x} y={L.rail - (tall ? 9 : 13)} width={w} height={h + (tall ? 8 : 11)} rx="7" fill="#e9edfb" stroke={BLUE} strokeWidth="2" strokeDasharray="6 4" />
    : <rect key={key} x={x} y={L.rail - 2} width={w} height={h} rx="3" fill="#c98a4b" stroke={INK} strokeWidth="1.600" />)
  const text = (x, words_, key, c) => <Txt key={key} x={x} y={L.rail + (tall ? 10 : 14)} s={tall ? 12 : 16} fill={c}>{words_}</Txt>
  if (cfg.shops > 1 && !cfg.seats) {
    return sim.lines.map((_, i) => {
      const c = L.centre(i)
      return <g key={i}>{board(c - (tall ? 61 : 136), tall ? 122 : 272, 'b')}{text(c - (tall ? 36 : 88), `${say.shop} ${i + 1}`, 't', machine ? INK : '#fff')}</g>
    })
  }
  if (cfg.fresh && !sim.pool) return null
  return <g>{board(L.beam.x, L.beam.w, 'b')}{machine && !cfg.stand && text(tall ? 17 : 76, say.pool, 't', BLUE)}</g>
}

const Sign = ({ x, y, tall, machine, children }) => (
  <g>
    <rect x={x - (tall ? 27 : 38)} y={y - (tall ? 8 : 11)} width={tall ? 54 : 76} height={tall ? 17 : 23} rx="3" fill={machine ? '#fff' : '#c98a4b'} stroke={machine ? BLUE : INK} strokeWidth="1.500" />
    <Txt x={x} y={y + (tall ? 5 : 6)} s={tall ? 12 : 16} fill={machine ? INK : '#fff'}>{children}</Txt>
  </g>
)

function Keeper({ L, sim, machine }) {
  const { x, y } = L.boss
  const { tall } = L
  const { cfg } = sim
  const say = words[machine ? 'computer' : 'shop']
  if (cfg.shops > 1 && !cfg.stand) return null
  const u = tall ? 1 : 1.45
  const here = !cfg.stand || sim.keeper
  const name = !here ? say.away : cfg.stand ? say.stand : say.keeper
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${u})`}>
        {machine
          ? <g><rect x="-17" y="-16" width="34" height="28" rx="4" fill={here ? '#fff' : '#e3e5ee'} stroke={here ? INK : RED} strokeWidth="1.800" strokeDasharray={here ? undefined : '4 3'} /><path d="M-17-9h34" stroke={here ? INK : RED} strokeWidth="1.600" />{here ? <path d="M-10-2h20M-10 3h20M-10 8h12" stroke={BLUE} strokeWidth="2.200" /> : <path d="M-5-3l10 10M5-3l-10 10" stroke={RED} strokeWidth="2.600" />}</g>
          : here && <Person shirt={cfg.stand ? '#c2307a' : '#e2711d'} look={1} />}
      </g>
      <Txt x={x} y={y + (tall ? 28 : 42)} s={tall ? 12.5 : 17} c={here ? '' : 's-bad'} halo>{name}</Txt>
    </g>
  )
}

function Panel({ L, sim, machine }) {
  const { tall } = L
  const { cfg } = sim
  const say = words[machine ? 'computer' : 'shop']
  const said = sim.said && sim.clock - sim.said.at < 1.7 ? sim.said.what : null
  let lines = null
  let tone = '#fff'
  if (cfg.show === 'bars') return <Bars {...{ L, sim, say }} />
  if (said && (said !== 'one' || sim.keeper)) { lines = say[said]; tone = said === 'full' ? '#fde3e0' : YELLOW } else if (cfg.show === 'trip' && sim.trip) lines = [say.trip, `${sim.trip.toFixed(1)} s`]
  else if (cfg.show === 'rule' && sim.rule) lines = say.rule
  else if (cfg.show === 'clock' && sim.testing) lines = say.test
  else if (cfg.show === 'count') lines = [say.tied[0], `${say.tied[1]} ${sim.tied}`]
  else if (cfg.show === 'fixed') lines = sim.size === 1 ? say.fixedOne : say.fixed
  else if (cfg.show === 'grow') lines = say.grow
  if (!lines) return null
  const { x, y, w, h } = L.panel
  const bubble = said && said !== 'full'
  return (
    <g>
      {bubble && <path d={`M${x + w * 0.4} ${y + h - 2}l${w * 0.05} ${tall ? 11 : 18}l${w * 0.08} ${tall ? -11 : -18}z`} fill={tone} stroke={INK} strokeWidth="1.600" />}
      <rect x={x} y={y} width={w} height={h} rx="7" fill={tone} stroke={said === 'full' ? RED : INK} strokeWidth="1.800" />
      {lines.map((l, i) => <Txt key={l} x={x + w / 2} y={y + h / 2 + (tall ? 4 : 6) + (i - 0.5) * (tall ? 15 : 26)} s={tall ? 12.5 : 18} c={said === 'full' ? 's-bad' : ''}>{l}</Txt>)}
    </g>
  )
}
function Bars({ L, sim, say }) {
  const { x, y, w, h } = L.bars
  const { tall } = L
  const values = [sim.ropeTime, sim.workTime]
  const most = Math.max(14, ...values)
  const left = tall ? 74 : 10
  const wide = tall ? w - left - 46 : w - 70
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="7" fill="#fff" stroke={INK} strokeWidth="1.800" />
      {values.map((v, i) => {
        const by = y + (tall ? 8 + i * 21 : 32 + i * 50)
        return (
          <g key={i}>
            <Txt x={x + (tall ? left - 6 : 10)} y={tall ? by + 11 : by - 5} s={tall ? 12.5 : 17} textAnchor={tall ? 'end' : 'start'}>{say.bars[i]}</Txt>
            <rect x={x + left} y={by} width={Math.max(1, (wide * v) / most)} height={tall ? 14 : 20} fill={i ? GREEN : YELLOW} stroke={INK} strokeWidth="1.200" />
            <Txt x={x + w - 6} y={by + (tall ? 11 : 16)} s={tall ? 12.5 : 17} textAnchor="end">{`${Math.round(v)} s`}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// The hands of the clock run while the shop is quiet.
function Clock({ L, sim }) {
  const { x, y, r } = L.clock
  const t = sim.clock
  const fast = Math.min(t, 4) + Math.max(0, Math.min(t, 23) - 18) // two quiet times
  const m = fast * 200 + t * 6
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#fff" stroke={INK} strokeWidth="2" />
      <path d={`M0 0V${-r * 0.5}`} transform={`rotate(${m / 12})`} stroke={INK} strokeWidth="2.600" strokeLinecap="round" /><path d={`M0 0V${-r * 0.8}`} transform={`rotate(${m})`} stroke={RED} strokeWidth="1.800" strokeLinecap="round" />
    </g>
  )
}

function Van({ L, sim, machine }) {
  const v = vanAt(L, sim)
  if (!v) return null
  const { x, y, w, h, dx } = v
  const horn = sim.cfg.happens && sim.clock - sim.ringAt < 1.6
  const say = words[machine ? 'computer' : 'shop']
  return (
    <g>
      {machine ? (
        <g transform={`translate(${x + dx + w / 2} ${y + h / 2}) scale(${L.tall ? 1 : 1.6})`}>
          {[-22, 0, 22].map((d) => <g key={d} transform={`translate(${d} 0)`}><rect x="-8" y="-15" width="16" height="29" rx="3" fill={YELLOW} stroke={INK} strokeWidth="1.700" /><path d="M-4-8h8M-4-4h8M-1.500 10h3" stroke={INK} strokeWidth="1.500" /></g>)}
        </g>
      ) : (
        <g transform={`translate(${x + dx} ${y})`}>
          <rect y={h * 0.08} width={w} height={h * 0.74} rx="6" fill={sim.cfg.van === 'bus' ? RED : '#e2711d'} stroke={INK} strokeWidth="2" />
          {[0.08, 0.32, 0.74].map((f) => <rect key={f} x={w * f} y={h * 0.2} width={w * 0.18} height={h * 0.24} rx="2" fill="#dbe3ff" stroke={INK} strokeWidth="1.300" />)}
          <rect x={w * 0.54} y={h * 0.2} width={w * 0.15} height={h * 0.6} rx="2" fill="#fff" stroke={INK} strokeWidth="1.300" />
          {[0.24, 0.8].map((f) => <circle key={f} cx={w * f} cy={h * 0.84} r={h * 0.12} fill="#fff" stroke={INK} strokeWidth="3" />)}
        </g>
      )}
      {horn && dx < 1 && <Txt x={x + w / 2} y={y - (L.tall ? 5 : 8)} s={L.tall ? 13 : 18} c="s-bad" halo>{say.horn}</Txt>}
    </g>
  )
}

// What stands at a seat: a thought, the size somebody wants, and the cord to a borrowed rope.
function SeatWords({ q, L, sim, machine }) {
  const { p } = q
  const { tall } = L
  const say = words[machine ? 'computer' : 'shop']
  if (p.phase !== 'sit' && p.phase !== 'use') return null
  const thinks = p.state === 'think' || (p.phase === 'use' && sim.ropes[p.rope]?.stage === 'think')
  const wrong = p.wrongAt !== undefined && sim.clock - p.wrongAt < 2.6 && p.state !== 'rope'
  const u = tall ? 1 : 1.4
  return (
    <g>
      {thinks && !wrong && <g transform={`translate(${q.x + 15 * u} ${q.y - 27 * u}) scale(${u})`}><circle cx="-10" cy="11" r="2" fill="#fff" stroke={INK} /><rect x="-11" y="-8" width="25" height="15" rx="7.500" fill="#fff" stroke={INK} strokeWidth="1.300" />{[-5, 1.500, 8].map((x) => <circle key={x} cx={x} r="1.700" fill={INK} />)}</g>}
      {wrong && <Txt x={q.x} y={q.y - (tall ? 22 : 34)} s={tall ? 12 : 16} c="s-bad" halo>{say.wrong}</Txt>}
      {sim.cfg.keepsNote && <Txt x={q.x} y={q.y + (tall ? 24 : 34)} s={tall ? 12 : 16} halo>{say.sizes[p.wish ? 1 : 0]}</Txt>}
    </g>
  )
}

export function Stage({ sim, skin, tall, step, change }) {
  const { L, people, hidden, ropes } = placesOf(sim, tall)
  const machine = skin === 'computer'
  const { cfg } = sim
  const say = words[skin]
  const order = [...people].sort((a, b) => a.y - b.y)
  const sits = (q) => q.p.phase === 'sit'
  const k = tall ? 1 : 1.35
  const calls = sim.ropes.find((r) => r?.stage === 'call')
  const caller = calls && people.find((q) => q.p === calls.user)
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role="img" aria-label={step?.title}>
      <rect x="1" y={L.rail - (tall ? 17 : 26)} width={L.W - 2} height={L.H - L.rail + (tall ? 16 : 25)} rx="6" fill={machine ? '#eef1ff' : '#fff6e2'} stroke="#c5cbe0" strokeWidth="1.500" />
      <Upstairs {...{ L, sim, machine }} />
      {cfg.list && <BigList {...{ L, sim, machine }} />}
      {L.many && Array.from({ length: 2 }, (_, i) => <path key={i} d={`M${L.first + L.shop * (i + 0.5)} ${L.rail + (tall ? 30 : 34)}V${L.H}`} stroke="#c5cbe0" strokeWidth="2" strokeDasharray="5 6" />)}
      <Rail {...{ L, sim, machine }} />
      {cfg.seats && people.filter((q) => sits(q) && q.p.state === 'rope').map((q) => <path key={q.p.id} d={cordAt(L, q.p).map((c, i) => `${i ? 'L' : 'M'}${c.x} ${c.y}`).join('')} stroke={INK} strokeWidth={tall ? 4.500 : 6.500} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}
      {cfg.seats && people.filter((q) => sits(q) && q.p.state === 'rope').map((q) => <path key={q.p.id} d={cordAt(L, q.p).map((c, i) => `${i ? 'L' : 'M'}${c.x} ${c.y}`).join('')} stroke={YELLOW} strokeWidth={tall ? 2.500 : 3.800} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}
      {cfg.seats && people.map(({ p }) => { const at = slipAt(L, p, sim); return at && <g key={p.id} transform={`translate(${at.x} ${at.y}) scale(${k})`}>{p.state === 'back' ? (machine ? <circle r="6" fill={GREEN} stroke={INK} strokeWidth="1.500" /> : <Bangle big={p.got[0] === 'big'} c={BANGLES[p.look]} />) : machine ? <rect x="-7" y="-6" width="14" height="12" rx="2" fill="#fff" stroke={BLUE} strokeWidth="1.800" /> : <Paper />}</g> })}
      {L.many && cfg.seats && sim.lines.map((_, i) => <Sign key={i} x={L.centre(i) + L.sign.x} y={L.sign.y} tall={tall} machine={machine}>{`${say.shop} ${i + 1}`}</Sign>)}
      {cfg.show === 'clock' && <Clock {...{ L, sim }} />}
      {ropes.map((q) => <Rope key={q.r.hook} {...{ q, L, machine, sim }} />)}
      {!machine && <Raju {...{ L, sim }} />}
      {ropes.map((q) => q.basket && <g key={q.r.hook} transform={`translate(${q.basket.x} ${q.basket.y})`}><Load r={q.r} machine={machine} k={k} /></g>)}
      <Hands {...{ L, sim, machine }} />
      {ropes.map((q) => q.r.state === 'opening' && <Opening key={q.r.hook} {...{ q, L, machine, sim }} />)}
      <Keeper {...{ L, sim, machine }} />
      <Panel {...{ L, sim, machine }} />
      <Van {...{ L, sim, machine }} />
      <g pointerEvents="none">{order.map((q) => <g key={q.p.id} data-who={q.p.phase} transform={`translate(${q.x} ${q.y})`}><Somebody {...{ q, sim, machine }} /></g>)}</g>
      {order.map((q) => <SeatWords key={q.p.id} {...{ q, L, sim, machine }} />)}
      {order.map((q) => q.p.phase === 'aside' && q.p.write > 0 && q.p.t > 0.7 && !people.some((o) => o.p.phase === 'walk' && o.p.aside) && <Txt key={q.p.id} x={q.x} y={q.y - (tall ? 21 : 28)} s={tall ? 12 : 16} halo>{say.aside}</Txt>)}
      {caller && <Bubble x={caller.x} y={caller.y} L={L} text={say.call} />}
      {hidden.map((n, i) => n > 0 && <Txt key={i} x={(L.many ? L.centre(i) + (tall ? 24 : 50) : tall ? 360 : 740)} y={L.line + (L.many ? L.row : 0) + 6} s={tall ? 13 : 18} c="s-bad" halo>{`+${n}`}</Txt>)}
      {change && ropes.filter((q) => q.r.state === 'pole').map((q) => <rect key={q.r.hook} data-tap={q.r.hook} x={q.x - (tall ? 28 : 40)} y={L.sill + (tall ? 40 : 38)} width={tall ? 56 : 80} height={L.spot - L.sill - (tall ? 20 : 10)} fill="transparent" style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={machine ? 'Bring the connection back' : 'Bring the rope back'} onClick={() => change((s) => s.tap(q.r))} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); change((s) => s.tap(q.r)) } }} />)}
      {sim.curtain > 0 && <g opacity={sim.curtain}><rect width={L.W} height={L.H} fill="#eef1fa" /><Txt x={L.W / 2} y={L.H * 0.62} s={tall ? 20 : 30}>From the start</Txt></g>}
    </svg>
  )
}
function Bubble({ x, y, L, text }) {
  const { tall } = L
  const w = text.length * (tall ? 6.600 : 9.300) + 12
  const cx = x + (tall ? 14 : 22) + w / 2
  const cy = y - (tall ? 30 : 42)
  return <g><path d={`M${x + (tall ? 8 : 12)} ${y - (tall ? 14 : 18)}L${cx - w / 2 + 8} ${cy}L${cx - w / 2 + 20} ${cy}z`} fill={YELLOW} stroke={INK} strokeWidth="1.400" /><rect x={cx - w / 2} y={cy - (tall ? 13 : 18)} width={w} height={tall ? 21 : 30} rx="6" fill={YELLOW} stroke={INK} strokeWidth="1.500" /><Txt x={cx} y={cy + (tall ? 2 : 3)} s={tall ? 12.5 : 17}>{text}</Txt></g>
}
