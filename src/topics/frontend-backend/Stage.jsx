import { useRef } from 'react'
import { COLOURS, MODELS } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const PAPER = '#fff6dc'
const SHOE = ['#e0322b', '#2f62e8', '#1c9a6c', '#30344f']
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#b8600a']
const LOOKS = ['#ffe08a', '#bfe8d6', '#f7c4d8', '#c5d3ff'] // the front in its colours, one after the other
const FORMS = ['#ffc931', '#7ed9b5', '#f7a6c4', '#9db7ff'] // each kind of slip has its own colour
const TILE = { w: 120, h: 100 }

const words = {
  shop: {
    seat: 'Seat', shop: 'Shop', stall: 'Stall', van: 'Van', family: 'Family', school: 'School',
    front: 'Front', fronts: 'Many fronts', back: 'Back room', behind: 'Back', rented: 'Rented store', solo: 'Shelves', helper: 'Helper', others: 'Other shops',
    paint: 'Closed for painting', off: 'No light', book: 'Book', form: 'Slip',
    forgot: 'This one!', own: 'Writes “Paid”', print: 'With a name?', fix: 'Which size?', told: 'No size on it', wait: 'Waiting', got: 'Here it is!',
    none: 'Nothing', unread: 'Nothing', notPrinted: 'Not possible', unpaid: 'Not paid', free: 'Never paid!', wrongSize: 'Wrong size!', gone: 'Too slow!', closed: 'Closed',
  },
  computer: {
    seat: 'Phone', shop: 'Laptop', stall: 'Phone', van: 'Tablet', family: 'Phone', school: 'Laptop',
    front: 'Frontend', fronts: 'Many frontends', back: 'Backend', behind: 'Backend', rented: 'Ready-made backend', solo: 'One program', helper: 'Small backend', others: 'Other apps',
    paint: 'Starting again', off: 'Stopped', book: 'Data', form: 'Form',
    forgot: 'Buy this!', own: 'Sends “Paid”', print: 'With a name?', fix: 'Size missing', told: 'Size missing', wait: 'Waiting', got: 'Order done',
    none: 'Try again later', unread: 'Order failed', notPrinted: 'Order failed', unpaid: 'Not paid', free: 'Never paid!', wrongSize: 'Wrong size!', gone: 'Gives up', closed: 'No answer',
  },
}
const REPLY = { none: 'none', form: 'unread', print: 'notPrinted', size: 'told' }

// Wide picture for laptops: front on the left, back on the right. Tall picture for phones: back above, front below.
// On phones the top right corner stays empty, because Pause and Restart are there.
function layout(tall, n, rented) {
  if (tall) {
    const gap = 372 / n
    const size = Math.min(1, (gap - 7) / TILE.w)
    const y = 384 - (TILE.h / 2) * size
    const hatch = (i) => ({ x: 176 + (i - (n - 1) / 2) * 44, y: 164 })
    return {
      box: [380, 440], size, tall,
      seats: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y })),
      door: (i) => ({ x: 4 + gap * (i + 0.5), y: y - (TILE.h / 2) * size - 12 }),
      hatch,
      back: { x: 4, y: 4, w: 252, h: 152 }, front: { x: 3, y: 172, w: 374, h: 265 },
      room: 'M4 14q0-10 10-10h232q10 0 10 10v158h111q10 0 10 10v245q0 10-10 10H14q-10 0-10-10z',
      wall: { x: 3, y: 159, w: 374, h: 9 }, strip: { x: 3, y: 419, w: 374, h: 18 },
      bench: (i, all) => ({ x: 190 + (i - (all - 1) / 2) * 42, y: 133 }),
      helper: (i) => ({ x: [94, 286][i], y: 214 }),
      other: { from: { x: 372, y: 104 }, to: { x: 264, y: 104 }, label: { x: 318, y: 136 } },
    }
  }
  const gap = 430 / n
  const size = n > 3 ? 0.82 : 1.1
  const mid = (i) => 40 + gap * (i + 0.5)
  return {
    box: [860, 480], size,
    seats: Array.from({ length: n }, (_, i) => ({ x: 100, y: mid(i) - 10 })),
    door: (i) => ({ x: 192, y: mid(i) }),
    hatch: (i) => ({ x: 576, y: 262 + (i - (n - 1) / 2) * 62 }),
    back: { x: 602, y: 8, w: 250, h: rented ? 396 : 464 }, front: { x: 8, y: 8, w: 542, h: 464 },
    room: 'M18 8h824q10 0 10 10v444q0 10-10 10H18q-10 0-10-10V18q0-10 10-10z',
    wall: { x: 567, y: 8, w: 18, h: 464 }, strip: { x: 8, y: 8, w: 542, h: 28 },
    bench: (i, all) => ({ x: 727 + (i - (all - 1) / 2) * 76, y: 356 }),
    helper: (i) => ({ x: 470, y: [147, 362][i] }),
    other: { from: { x: 727, y: 470 }, to: { x: 727, y: 414 }, label: { x: 802, y: 450 } },
  }
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })

function place(r, sim, L) {
  const other = r.seat < 0
  const door = other ? L.other.from : L.door(r.seat)
  const hatch = other ? L.other.to : L.hatch(r.seat)
  const helper = r.helper === null ? null : L.helper(r.helper)
  const beside = helper && (L.tall ? { x: helper.x + (r.seat % 2 ? 62 : -62), y: helper.y + 8 } : { x: helper.x + (r.answer ? -60 : 60), y: helper.y + (r.seat % 2 ? 22 : -22) })
  switch (r.phase) {
    case 'go': return mix(door, hatch, r.t)
    case 'toHelper': return mix(door, beside, r.t)
    case 'atHelper': case 'withHelper': return beside
    case 'up': return mix(beside, hatch, r.t)
    case 'wait': return hatch
    case 'work': { const all = sim.back.workers; return L.bench(all.findIndex((w) => w.busy === r), all.length) }
    case 'down': return mix(hatch, beside, r.t)
    case 'back': return mix(beside ?? hatch, door, r.t)
  }
}

const Shoe = ({ color }) => (
  <g>
    <path d="M-21 7v-15q7 5 13 0l13 8q14 1 15 9v0z" fill={color} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M-22 7h43v4h-43z" fill="#fff" stroke={INK} strokeWidth="1.5" />
    <path d="M-6-3l5-4M-1 0l5-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
  </g>
)

const Box = ({ color, big, bad }) => (
  <g transform={big ? 'scale(1.35)' : undefined}>
    <rect x="-19" y="-9" width="38" height="20" rx="2" fill={big ? '#d9a86a' : '#e6c79a'} stroke={INK} strokeWidth="1.8" />
    <rect x="-21" y="-13" width="42" height="8" rx="2" fill={color} stroke={INK} strokeWidth="1.8" />
    {bad && <path d="M-5 0l9 8M4 0l-9 8" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />}
  </g>
)

function Person({ x, y = 34, color, sad, cap, badge, small }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${small ? 0.72 : 1})`}>
      <path d="M-15 34a15 21 0 0 1 30 0z" fill={color} stroke={badge ? INK : 'none'} strokeWidth="1.5" />
      <circle r="11" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
      {cap && <path d="M-11-3a11 10 0 0 1 22 0h5v3h-27z" fill={YELLOW} stroke={INK} strokeWidth="1.3" />}
      <path d={sad ? 'M-4-1v1.5M4-1v1.5M-4 7q4-5 8 0' : 'M-4-1v1.5M4-1v1.5M-4 4q4 4 8 0'} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

// What the learner sees at one seat, as a state word and a face.
function look(s, sim, say) {
  const closed = !sim.front.on
  if (closed) return { here: sim.lost % sim.seats.length === s.i && sim.time > 0, text: say.closed, bad: true, sad: true }
  if (s.phase === 'empty') return { here: false }
  const what = s.answer?.what
  const has = s.phase === 'got' || (['no', 'leave'].includes(s.phase) && ['box', 'free', 'wrongSize'].includes(what))
  const served = sim.solo && sim.solo.seat === s.i && s.phase === 'wait'
  const { habit, print, model } = s.wish
  const size = `Size ${s.size}?`
  const base = { here: true, has, sad: false }
  switch (s.phase) {
    case 'sit': return base
    case 'ask': return { ...base, text: sim.small ? `In ${COLOURS[s.next].toLowerCase()}?` : habit === 'forgets' ? say.forgot : habit === 'cheats' ? say.own : print ? say.print : sim.models ? `${MODELS[model]}?` : size, bad: habit === 'cheats' }
    case 'fix': return { ...base, text: say.fix, warn: true }
    case 'told': return { ...base, text: say.told, warn: true, bad: true }
    case 'wait': return served && sim.solo.stage === 'hear' ? { ...base, text: size } : { ...base, text: say.wait, wait: true, sad: Boolean(sim.solo) && sim.time - s.since > 4 }
    case 'got': return s.answer.price !== undefined && sim.priced ? { ...base, text: `₹${sim.price(s.answer.price)}${s.answer.old ? ', old' : ''}`, bad: s.answer.old, good: !s.answer.old } : { ...base, text: say.got, good: true }
    case 'no': return { ...base, text: say[REPLY[what] ?? what], bad: true, sad: what !== 'free' }
    default: return { ...base, sad: !has && !sim.small }
  }
}

function SeatTile({ s, v, sim }) {
  const kind = sim.kinds?.[s.i]
  const color = SHOE[s.colour]
  const staff = !sim.solo && sim.front.on
  const kids = Boolean(sim.kinds) && !sim.helpers.length // the day before school opens
  const cloth = CLOTHES[s.who % 5]
  return (
    <g>
      {kind === 'stall' && <g><path d="M8 14v72M112 14v72" stroke="#7a4a1f" strokeWidth="4" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${k * 20} 0h20v11a10 6 0 0 1-20 0z`} fill={k % 2 ? '#fff' : RED} stroke={INK} strokeWidth="1.2" />)}</g>}
      {kind === 'van' && <g><path d="M4 90V12q0-8 8-8h84q6 0 10 8l12 28v50z" fill="#bfe0f5" stroke={INK} strokeWidth="2" /><circle cx="26" cy="91" r="9" fill={INK} /><circle cx="94" cy="91" r="9" fill={INK} /></g>}
      {v.here && kind === 'school' && <Person x={44} y={42} color={cloth} sad={v.sad} small />}
      {v.here && <Person x={kind === 'family' || kind === 'school' ? 18 : 24} color={cloth} sad={v.sad} cap={kind === 'school' || kids} small={kids} y={kids ? 42 : 34} />}
      {v.here && kind === 'family' && <Person x={42} y={42} color={CLOTHES[(s.who + 2) % 5]} sad={v.sad} small />}
      {staff && <Person x={98} color="#fff" badge sad={v.bad && sim.wrong > 0 && v.has} />}
      <rect x="3" y="64" width="114" height="22" rx="4" fill={sim.front.on ? '#c98744' : '#c9ccd8'} stroke={INK} strokeWidth="1.8" />
      {!sim.solo && sim.front.on && SHOE.map((c, k) => <circle key={k} cx={36 + k * 16} cy="75" r={k === s.colour ? 6 : 4.4} fill={c} stroke="#fff" strokeWidth={k === s.colour ? 2.4 : 1.2} />)}
      {sim.front.on && <g transform="translate(62 52)">{v.has ? <g transform={kind === 'school' ? 'translate(0 -4)' : undefined}><Box color={color} big={kind === 'school' && sim.helpers.length > 0} bad={s.answer?.what === 'wrongSize'} /></g> : (!sim.solo || v.here) && s.phase !== 'empty' && !(sim.solo) && <Shoe color={color} />}</g>}
    </g>
  )
}

function DeviceTile({ s, v, sim }) {
  const kind = sim.kinds?.[s.i]
  const laptop = kind === 'shop' || kind === 'school'
  const [x, y, w, h] = laptop ? [10, 4, 100, 72] : kind === 'van' ? [22, 2, 76, 92] : [32, 2, 56, 94]
  const mid = x + w / 2
  const on = sim.front.on && v.here
  // One program draws every screen, so only the phone that it works for can change. The others stand still.
  const frozen = sim.solo && !v.has && !(sim.solo.seat === s.i && sim.solo.stage !== 'away')
  const blank = frozen && sim.solo.seat !== s.i
  const list = kind === 'school' && sim.helpers.length > 0 && v.has
  const fail = v.bad && v.sad
  return (
    <g>
      {laptop && <path d="M0 92l10-12h100l10 12z" fill="#8d91a8" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />}
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx="8" fill={INK} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill={!sim.front.on ? (v.here ? '#fbe3e1' : '#4a4f6b') : !v.here ? '#4a4f6b' : frozen ? '#d9dbe4' : '#fff'} />
      {on && !frozen && <rect x={x} y={y} width={w} height="9" rx="3" fill={LOOKS[sim.front.look % 4]} />}
      {!sim.front.on && v.here && <path d={`M${mid - 11} ${y + h / 2 - 11}l22 22M${mid + 11} ${y + h / 2 - 11}l-22 22`} stroke={RED} strokeWidth="5" strokeLinecap="round" />}
      {on && (
        <g>
          {blank ? null : list ? <g>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${x + 14} ${y + 19 + k * 13})`}><g transform="scale(.36)"><Shoe color={SHOE[k]} /></g><path d="M14 1h54" stroke="#8d91a8" strokeWidth="4" strokeLinecap="round" /></g>)}</g> : (
            <g transform={`translate(${laptop ? x + 30 : mid} ${y + (laptop ? 34 : 28)}) scale(${laptop ? 1.05 : 0.95})`} opacity={frozen ? 0.35 : 1}><Shoe color={SHOE[s.colour]} /></g>
          )}
          {!sim.solo && !list && SHOE.map((c, k) => <circle key={k} cx={(laptop ? x + 30 : mid) - 18 + k * 12} cy={y + (laptop ? 59 : 49)} r={k === s.colour ? 5 : 3.4} fill={c} stroke={k === s.colour ? YELLOW : 'none'} strokeWidth="2" />)}
          {!list && <g transform={`translate(${laptop ? x + 76 : mid} ${y + (laptop ? 38 : h - 22)})`}>
            {frozen ? <g fill="#6b708c">{[-10, 0, 10].map((d) => <circle key={d} cx={d} r="3" />)}</g>
              : v.has ? <path d="M-11 0l8 8 15-16" fill="none" stroke={v.bad ? RED : GREEN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              : fail ? <path d="M-8-7l16 14M8-7l-16 14" stroke={RED} strokeWidth="5" strokeLinecap="round" />
              : v.warn ? <g><rect x="-20" y="-8" width="40" height="16" rx="3" fill="#fbe3e1" stroke={RED} strokeWidth="2.4" /><path d="M0-4v5M0 4v.6" stroke={RED} strokeWidth="2.8" strokeLinecap="round" /></g>
              : v.wait ? <circle r="8" fill="none" stroke={BLUE} strokeWidth="4" strokeDasharray="34 17" transform={`rotate(${(sim.time * 300) % 360})`} />
              : !sim.small && <rect x="-20" y="-7" width="40" height="14" rx="7" fill={s.phase === 'ask' ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.4" />}
          </g>}
        </g>
      )}
    </g>
  )
}

function Seat({ s, at, L, sim, skin }) {
  const say = words[skin]
  const v = look(s, sim, say)
  const kind = sim.kinds?.[s.i]
  const name = kind ? say[kind] : `${say.seat} ${s.i + 1}`
  const below = (TILE.h / 2) * L.size
  const text = v.here && v.text
  const tone = v.bad || v.warn ? 's-bad' : v.good ? 's-good' : ''
  const Tile = skin === 'shop' ? SeatTile : DeviceTile
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.size}) translate(${-TILE.w / 2} ${-TILE.h / 2})`}><Tile {...{ s, v, sim }} /></g>
      {L.tall ? (
        <><text y={below + 15} className="s-small s-line">{name}</text>{text && <text y={below + 30} className={`s-small s-line ${tone}`}>{text}</text>}</>
      ) : <text y={below + 17} className="s-label">{name}{text && <tspan className={tone}>: {text}</tspan>}</text>}
    </g>
  )
}

const Worker = ({ busy, on }) => (
  <g>
    <path d="M-21 34a21 25 0 0 1 42 0z" fill="#b8600a" stroke={INK} strokeWidth="1.8" />
    <circle r="13" cy="-4" fill="#8d5a3b" stroke="#fff" strokeWidth="1" />
    <path d={on ? 'M-5-6v3M5-6v3M-5 4q5 4 10 0' : 'M-7-5h4M3-5h4M-4 5h8'} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    {busy && <path d="M-20 22l-8-12M20 22l8-12" stroke="#8d5a3b" strokeWidth="6" strokeLinecap="round" />}
  </g>
)

const Rack = ({ busy, on }) => (
  <g>{[-18, -1, 16].map((y) => <g key={y}><rect x="-26" y={y} width="52" height="15" rx="3" fill={busy ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.8" /><circle cx="-18" cy={y + 7.5} r="3" fill={on ? GREEN : RED} /><path d={`M-9 ${y + 7.5}h26`} stroke={INK} strokeWidth="2" /></g>)}</g>
)

// The shelves of the shop, or the data of the app.
function Store({ w, h, rows, skin }) {
  if (skin === 'computer') {
    const r = Math.min(h * 0.62, w / 2 - 6)
    return <g transform={`translate(${w / 2} 0)`} fill="#dbe3ff" stroke={INK} strokeWidth="1.8"><path d={`M${-r} 8v${h - 16}a${r} 8 0 0 0 ${r * 2} 0v${16 - h}`} />{[1, 2].map((k) => <path key={k} d={`M${-r} ${8 + ((h - 16) * k) / 3}a${r} 8 0 0 0 ${r * 2} 0`} fill="none" />)}<ellipse cy="8" rx={r} ry="8" fill="#fff" /></g>
  }
  const cols = Math.floor(w / 27)
  const gap = h / rows
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} transform={`translate(0 ${gap * (i + 1)})`}>
          {Array.from({ length: cols }, (_, k) => <g key={k} transform={`translate(${(w / cols) * (k + 0.5)} -11) scale(.52)`}><Box color={SHOE[(k * 3 + i) % 4]} /></g>)}
          <path d={`M0-3h${w}`} stroke="#7a4a1f" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </g>
  )
}

// What only this scene needs in the back: its own book, the price, the kind of slip, or the newest shoe.
function note(sim, say) {
  const now = sim.back.workers.find((w) => w.busy?.own)?.busy ?? (sim.saidNo?.until > sim.time ? sim.saidNo : null)
  if (sim.book) return now && sim.backCheck && sim.back.on ? { text: `${now.seat + 1}: not paid`, bad: true } : { text: `${say.book}: 1, 2 paid` }
  if (sim.priced) return { text: `Price ₹${sim.price(sim.back.price)}` }
  if (sim.forms) return { text: say.form, form: sim.back.form }
  if (sim.models) return { text: `New: ${MODELS[sim.back.model]}` }
  return null
}

const Slip = ({ form }) => <g><rect x="-8" y="-9" width="16" height="18" rx="2" fill={FORMS[(form - 1) % 4]} stroke={INK} strokeWidth="1.5" /><path d="M-4-3h8M-4 2h8" stroke={INK} strokeWidth="1.4" /></g>

function Back({ L, sim, skin }) {
  const { x, y, w, h } = L.back
  const say = words[skin]
  const tall = L.tall
  const on = sim.back.on
  const n = sim.solo ? null : note(sim, say)
  const head = sim.solo ? say.solo : sim.room === 'rented' ? say.rented : sim.room === 'one' ? say.behind : say.back
  const strip = tall ? 20 : 28
  const store = tall ? { x: 12, y: 28, w: 112, h: n ? 66 : 92, rows: n ? 2 : 3 } : { x: 25, y: 46, w: 200, h: 120, rows: 3 }
  const at = tall ? { x: 12, y: 104, w: 112 } : { x: 45, y: 188, w: 160 }
  const Who = skin === 'shop' ? Worker : Rack
  const sign = tall ? { x: 68, y: 72 } : { x: w / 2, y: 206 }
  const dark = !on && sim.front.on
  return (
    <g transform={`translate(${x} ${y})`}>
      {sim.room !== 'one' && !sim.solo && <rect width={w} height={h} rx="10" fill="#fff" stroke={INK} strokeWidth="2.6" />}
      <path d={`M0 ${strip}V10q0-10 10-10h${w - 20}q10 0 10 10v${strip - 10}z`} fill={sim.room === 'rented' ? '#d9c8f5' : '#dbe3ff'} stroke={INK} strokeWidth="1.8" />
      <text x={w / 2} y={strip - (tall ? 5 : 8)} className={tall ? 's-small' : 's-label'} style={tall ? undefined : { stroke: 'none' }}>{head}</text>
      <g transform={`translate(${store.x} ${store.y})`}><Store {...store} skin={skin} /></g>
      {!sim.solo && sim.back.workers.map((wk, i) => {
        const b = L.bench(i, sim.back.workers.length)
        const k = tall ? (sim.back.workers.length > 1 ? 0.68 : 0.95) : 1.2
        return <g key={i} transform={`translate(${b.x - x} ${b.y - y - (tall ? 54 : 82)}) scale(${k})`}><Who busy={Boolean(wk.busy)} on={on} /></g>
      })}
      {!sim.solo && skin === 'shop' && <rect x={tall ? 130 : 14} y={tall ? 122 : 330} width={tall ? 114 : w - 28} height={tall ? 24 : 40} rx="4" fill="#f1e2cc" stroke={INK} strokeWidth="1.6" />}
      {n && <g transform={`translate(${at.x} ${at.y})`}><rect width={at.w} height="26" rx="4" fill={n.bad ? '#fbe3e1' : PAPER} stroke={n.bad ? RED : INK} strokeWidth="1.8" /><text x={at.w / 2 - (n.form ? 12 : 0)} y="18" className={`s-small ${n.bad ? 's-bad' : ''}`}>{n.text}</text>{n.form && <g transform={`translate(${at.w / 2 + 20} 13)`}><Slip form={n.form} /></g>}</g>}
      {dark && <g><rect x="1" y={strip} width={w - 2} height={h - strip - 1} rx="8" fill="#171b3a" opacity=".78" /><rect x={sign.x - 44} y={sign.y - 19} width="88" height="28" rx="5" fill="#fff" stroke={RED} strokeWidth="2" /><text x={sign.x} y={sign.y} className="s-small s-bad">{say.off}</text></g>}
    </g>
  )
}

function Trip({ r, x, y, sim, skin }) {
  const home = ['down', 'back'].includes(r.phase) || Boolean(r.answer)
  const good = home && ['box', 'free', 'wrongSize'].includes(r.answer?.what)
  const failed = home && !good
  const other = r.seat < 0
  // A backend that is off sends nothing back, so in the computer view the request ends there.
  const lost = skin === 'computer' && r.answer?.what === 'none'
  if (lost && r.t > 0.5) return null
  const color = other ? '#b9a3e6' : failed ? RED : sim.forms ? FORMS[(r.form - 1) % 4] : '#fff'
  const big = r.phase === 'back' && r.helper === 1
  const tag = home || other ? null : r.own ? 'Paid' : r.size === null ? '?' : r.print ? 'Name' : r.size
  return (
    <g transform={`translate(${x} ${y})`} opacity={lost ? 1 - r.t * 2 : 1}>
      {skin === 'shop' ? (
        <g>
          <path d="M-14 0a14 15 0 0 1 28 0" fill="none" stroke="#7a4a1f" strokeWidth="2" />
          {good && <g transform={`translate(0 -4) scale(${big ? 0.72 : 0.56})`}><Box color={other ? '#8a6bd0' : SHOE[r.colour]} big={big} /></g>}
          {!home && <rect x="-7" y="-12" width="14" height="14" rx="1.5" fill={color} stroke={INK} strokeWidth="1.4" />}
          <path d="M-15 0h30l-4 13h-22z" fill={other ? '#b9a3e6' : '#e0b06a'} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {failed && <path d="M-6-9l12 11M6-9l-12 11" stroke={RED} strokeWidth="3.4" strokeLinecap="round" />}
        </g>
      ) : (
        <g transform={big ? 'scale(1.3)' : undefined}>
          <rect x="-15" y="-10" width="30" height="20" rx="3" fill={good && !other ? '#7ed9b5' : color} stroke={INK} strokeWidth="1.8" />
          {failed ? <path d="M-5-5l10 10M5-5l-10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" /> : good ? <path d={big ? 'M-9-5h18M-9-1h18M-9 3h18M-9 6.5h12' : 'M-9-2h18M-9 3h9'} stroke={INK} strokeWidth="1.8" /> : <path d="M-14-9l14 11 14-11" fill="none" stroke={INK} strokeWidth="1.8" />}
        </g>
      )}
      {tag !== null && <text y="-16" className={`s-small s-line ${r.own || r.size === null ? 's-bad' : ''}`}>{tag}</text>}
    </g>
  )
}

// One person, or one program, for the front and the back.
function Solo({ sim, L, skin, at }) {
  const p = sim.solo
  const say = p.stage === 'away' ? (skin === 'shop' ? 'At the shelves' : 'Searching') : p.seat === null ? '' : skin === 'shop' ? `With seat ${p.seat + 1}` : `Draws screen ${p.seat + 1}`
  if (skin === 'shop') return <g transform={`translate(${at.x} ${at.y}) scale(${L.tall ? 0.95 : 1.5})`}><Worker on busy={p.stage === 'away' && p.left < 1.4} />{(p.stage === 'give' || (p.stage === 'away' && p.left < 1.4)) && <g transform="translate(0 20) scale(.8)"><Box color={SHOE[sim.seats[p.seat].colour]} /></g>}</g>
  const b = L.bench(0, 1)
  return (
    <g>
      {p.seat !== null && p.stage !== 'away' && <path d={L.tall ? `M190 160L${L.door(p.seat).x} ${L.door(p.seat).y}` : `M600 262L${L.door(p.seat).x} ${L.door(p.seat).y}`} stroke={YELLOW} strokeWidth="7" strokeLinecap="round" />}
      <g transform={`translate(${b.x} ${b.y - (L.tall ? 66 : 82)}) scale(${L.tall ? 1 : 1.4})`}><Rack on busy={p.stage !== 'free'} /></g>
      <text x={b.x} y={b.y + (L.tall ? 6 : 0)} className="s-small s-line">{say}</text>
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const n = sim.seats.length
  const L = layout(tall, n, sim.room === 'rented')
  const say = words[skin]
  const before = seen.current
  const now = new Map()
  const ease = (id, to, k) => {
    const old = before.get(id)
    now.set(id, old && playing ? { x: old.x + (to.x - old.x) * k, y: old.y + (to.y - old.y) * k } : to)
  }
  for (const r of sim.trips) ease(r.id, place(r, sim, L), 0.35)
  if (sim.solo) {
    const { stage, seat, left } = sim.solo
    const shelf = tall ? { x: 190, y: 92 } : { x: 727, y: 262 }
    const door = seat === null ? null : L.door(seat)
    const by = door && (tall ? { x: door.x, y: door.y - 30 } : { x: door.x + 40, y: door.y - 10 })
    ease('solo', stage === 'away' ? (left < 0.5 ? by : shelf) : by ?? before.get('solo') ?? shelf, 0.12)
  }
  seen.current = now
  const { wall } = L
  // The small backends stand between the two sides, so they are not inside the frontend.
  const slim = skin === 'computer' && sim.helpers.length > 0
  const front = !slim ? L.front : tall ? { ...L.front, y: 276, h: 161 } : { ...L.front, w: 270 }
  const strip = slim && !tall ? { ...L.strip, w: 270 } : L.strip
  const open = sim.front.on
  const one = sim.solo || sim.room === 'one'
  const apart = sim.kinds && !sim.helpers.length // a stall and a van do not stand in one room
  const title = !open ? say.paint : sim.solo ? '' : `${apart ? say.fronts : say.front}${sim.models ? `. New: ${MODELS[sim.front.model]}` : ''}`
  const end = skin === 'computer' && !one ? (tall ? { x: 0, y: -8 } : { x: 26, y: 0 }) : { x: 0, y: 0 } // the line ends at the backend
  const tone = LOOKS[sim.front.look % 4]
  return (
    <svg viewBox={`0 0 ${L.box[0]} ${L.box[1]}`} role="img" aria-label={step.title}>
      {one ? <path d={L.room} fill={sim.solo ? '#fff' : '#fffdf6'} stroke={INK} strokeWidth="2.6" /> : (
        <>
          {!apart && <rect {...{ x: front.x, y: front.y, width: front.w, height: front.h }} rx="10" fill={skin === 'shop' ? '#fffdf6' : '#fff'} stroke={INK} strokeWidth="2.6" />}
          {skin === 'shop' && <rect {...{ x: wall.x, y: wall.y, width: wall.w, height: wall.h }} rx="3" fill="#c9a27c" stroke={INK} strokeWidth="1.6" />}
        </>
      )}
      {!sim.solo && <rect {...{ x: strip.x + 1, y: strip.y + 1, width: strip.w - 2, height: strip.h - 1 }} rx="8" fill={open ? tone : '#fbe3e1'} stroke={INK} strokeWidth="1.4" />}
      {title && <text x={strip.x + strip.w / 2 - (sim.forms ? 14 : 0)} y={strip.y + (tall ? 14 : 20)} className={`${tall ? 's-small' : 's-label'} ${open ? '' : 's-bad'}`} style={{ stroke: 'none' }}>{title}</text>}
      {sim.forms && <g transform={`translate(${strip.x + strip.w / 2 + 34} ${strip.y + strip.h / 2 + 0.5}) scale(${tall ? 0.8 : 1.1})`}><Slip form={sim.front.form} /></g>}
      <Back {...{ L, sim, skin }} />
      {!sim.solo && (
        <g stroke={skin === 'shop' ? '#b08a5c' : '#b4bdd9'} strokeWidth="2.6" strokeLinecap="round" fill="none" strokeDasharray={sim.back.on ? undefined : '2 9'}>
          {sim.seats.map((_, i) => {
            const [a, b] = [L.door(i), L.hatch(i)]
            const h = sim.helpers.length ? L.helper(i < n / 2 ? 0 : 1) : null
            return <path key={i} d={h ? `M${a.x} ${a.y}L${h.x} ${h.y}L${b.x + end.x} ${b.y + end.y}` : `M${a.x} ${a.y}L${b.x + end.x} ${b.y + end.y}`} />
          })}
          {sim.others && <path d={`M${L.other.from.x} ${L.other.from.y}L${L.other.to.x} ${L.other.to.y}`} stroke="#8a6bd0" />}
        </g>
      )}
      {skin === 'shop' && !one && sim.seats.map((_, i) => { const h = L.hatch(i); return <rect key={i} x={h.x - (tall ? 15 : 9)} y={h.y - (tall ? 5 : 15)} width={tall ? 30 : 18} height={tall ? 9 : 30} fill="#fff" stroke={INK} strokeWidth="1.4" /> })}
      {sim.others && <text x={L.other.label.x} y={L.other.label.y} className="s-small s-line">{say.others}</text>}
      {sim.helpers.map((h, i) => {
        const at = L.helper(i)
        return (
          <g key={i} transform={`translate(${at.x} ${at.y})`}>
            <g transform={`scale(${tall ? 0.72 : 1.05})`}>{skin === 'shop' ? <Person x={0} y={-6} color={h.kind === 'family' ? '#e0457b' : BLUE} badge /> : <Rack on busy={Boolean(h.busy)} />}</g>
            <text y={tall ? 38 : 56} className="s-small s-line">{say.helper}</text>
            {sim.priced && <text y={tall ? 53 : -30} className={`s-small s-line ${h.price === sim.back.price ? '' : 's-bad'}`}>₹{sim.price(h.price)}</text>}
          </g>
        )
      })}
      {sim.solo && skin === 'computer' && <Solo {...{ sim, L, skin }} />}
      {sim.seats.map((s, i) => <Seat key={i} at={L.seats[i]} {...{ s, L, sim, skin }} />)}
      {sim.trips.map((r) => <Trip key={r.id} {...{ r, sim, skin }} {...now.get(r.id)} />)}
      {sim.solo && skin === 'shop' && <Solo {...{ sim, L, skin }} at={now.get('solo')} />}
    </svg>
  )
}
