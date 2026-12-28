// The small drawings of this topic: paintings, people, phones, coins.
export const INK = '#171b3a'
export const RED = '#d6372c'
export const YELLOW = '#ffc931'
export const GREEN = '#0f8a67'
export const GREY = '#9aa1b9'
export const BLUE = '#2340c7'
const SKIN = '#8d5a3b'
const SHIRTS = ['#e0457b', '#2340c7', '#0f8a67', '#e2711d', '#8a4bd0', '#147a94']

export const Txt = ({ x = 0, y = 0, s = 13, c = '', children, ...more }) => <text x={x} y={y} className={`s-small ${c}`} style={{ fontSize: s, ...more }}>{children}</text>
export const Cross = ({ r = 7, w = 3.4 }) => <path d={`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`} stroke={RED} strokeWidth={w} strokeLinecap="round" />
export const Say = ({ x, y, lines, s, c = '', fill = '#fff', edge = INK }) => {
  const w = Math.max(...lines.map((l) => l.length)) * s * 0.54 + 12
  const h = lines.length * (s + 1) + 6
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="7" fill={fill} stroke={edge} strokeWidth="1.6" />
      {lines.map((l, i) => <Txt key={i} y={-h / 2 + 3 + (i + 0.8) * (s + 1)} s={s} c={c}>{l}</Txt>)}
    </g>
  )
}

const SKY = ['#dff1dc', '#cfe8fb', '#bfe6f2', '#fdeccb', '#fbe0ea', '#cdebf7']
const things = [
  <g key="e"><path d="M-13 9v-10q0-7 8-7h7q3-5 8-3q5 2 4 8q-1 5 2 6" fill="none" stroke="#7484a3" strokeWidth="3.6" strokeLinecap="round" /><path d="M-13 9v-9q0-8 8-8h8q8 0 8 8v1q0 5-5 5h-2v3h-5v-4h-6v4z" fill="#7484a3" /><circle cx="7" cy="-3" r="1.300" fill="#fff" /><path d="M0-5q-4 5 1 8q4-3-1-8" fill="#5b6a88" /></g>,
  <g key="k"><path d="M2-13l10 9-10 12-9-12z" fill="#e0457b" stroke={INK} strokeWidth="1" /><path d="M2-13V8M-7-4h19" stroke="#fff" strokeWidth="1.3" /><path d="M2 8q-9 0-9 5" stroke={INK} strokeWidth="1.5" fill="none" /></g>,
  <g key="f"><path d="M-12 1q9-12 19 0q-10 12-19 0z" fill="#ff8a1f" stroke={INK} strokeWidth="1" /><path d="M6 1l9-7v14z" fill="#ff8a1f" stroke={INK} strokeWidth="1" /><circle cx="-6" cy="-1" r="1.600" fill={INK} /></g>,
  <g key="p"><path d="M4 7L-15 5M4 7L-14-3M4 7L-9-10M4 7L-1-12" stroke="#0f8a67" strokeWidth="4.600" strokeLinecap="round" /><g fill={YELLOW} stroke={INK} strokeWidth="0.800"><circle cx="-15" cy="5" r="2.200" /><circle cx="-14" cy="-3" r="2.200" /><circle cx="-9" cy="-10" r="2.200" /><circle cx="-1" cy="-12" r="2.200" /></g><path d="M3 8V13M7 8V13" stroke={INK} strokeWidth="1.300" /><path d="M-3 5q1 5 8 5q7 0 7-7V-5h-4V1q-7-1-11 4z" fill="#2340c7" /><circle cx="10" cy="-7" r="3.500" fill="#2340c7" /><path d="M13-8l5 2-5 1z" fill="#ff8a1f" /><path d="M9-10l-1-3M11-10l1-3" stroke="#2340c7" strokeWidth="1.300" /><circle cx="11" cy="-7.500" r="0.900" fill="#fff" /></g>,
  <g key="l"><path d="M0 0v13M0 9q6-1 7-5" stroke="#0f8a67" strokeWidth="2.6" fill="none" /><g fill="#d6372c"><circle cx="0" cy="-9" r="4.200" /><circle cx="-6" cy="-4" r="4.200" /><circle cx="6" cy="-4" r="4.200" /><circle cx="-3.500" cy="2" r="4.200" /><circle cx="3.500" cy="2" r="4.200" /></g><circle cy="-3" r="3.200" fill={YELLOW} /></g>,
  <g key="b"><path d="M-13 3H13L8 11H-8z" fill="#7a4a21" stroke={INK} strokeWidth="1" /><path d="M-1 2v-14L10 1z" fill="#fff" stroke={INK} strokeWidth="1" /><path d="M-3 1V-8l-7 9z" fill={YELLOW} stroke={INK} strokeWidth="1" /></g>,
]
const FILE = { video: <path d="M-6-9L10 0L-6 9z" fill={RED} stroke="#fff" strokeWidth="1.5" />, ticket: <g><rect x="-10" y="-13" width="20" height="26" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.4" /><rect x="-10" y="-13" width="20" height="7" fill={RED} /><path d="M-6-1H6M-6 4H6M-6 9H2" stroke={GREY} strokeWidth="2" /></g> }

// The same small picture everywhere: with a wooden frame in the shop, with a thin edge in the computer.
// A copy is only paper: no frame, and one corner is folded.
export function Painting({ pic, sun, copy, k = 1, machine, file, faint, dusty }) {
  return (
    <g transform={`scale(${k})`} opacity={faint ? 0.45 : 1}>
      {copy
        ? <path d="M-21-17H15L21-11V17H-21z" fill="#fff" stroke={INK} strokeWidth="1.4" />
        : <rect x="-22" y="-18" width="44" height="36" rx={machine ? 5 : 1.5} fill={machine ? '#fff' : '#c98a4b'} stroke={INK} strokeWidth="1.6" />}
      <rect x="-18" y="-14" width="36" height="28" fill={dusty ? '#d9d3c4' : FILE[file] ? (file === 'video' ? INK : '#fde3e0') : SKY[pic]} />
      {FILE[file] ?? things[pic]}
      {sun && <g><circle cx="-10" cy="-7" r="5" fill="#ff9d00" stroke={INK} strokeWidth="1" /><path d="M-10-14.500v2M-17.500-7h2M-15.300-12.300l1.500 1.500" stroke="#ff9d00" strokeWidth="1.8" /></g>}
      {copy && <path d="M15-17V-11H21z" fill={GREY} stroke={INK} strokeWidth="1" />}
      {dusty && <g><path d="M-18-14h36v28h-36z" fill="#b9ae96" opacity=".45" /><path d="M-22-18l12 0M-22-18l0 12M-22-18l9 9M-12-18q-1 7-10 7" stroke="#7d8296" strokeWidth="1.3" fill="none" /></g>}
    </g>
  )
}

export function Person({ id, look, sad, staff, k = 1 }) {
  const old = ['grandpa', 'grandma'].includes(look)
  const hair = old ? '#e8e8ee' : INK
  const long = look === 'long' || look === 'grandma' || (!look && id % 2 === 0)
  return (
    <g transform={`scale(${k})`}>
      {long && <path d="M-8-13q-4 13 0 18M8-13q4 13 0 18" stroke={hair} strokeWidth="4.500" fill="none" strokeLinecap="round" />}
      <path d="M-11 15v-9a11 11 0 0 1 22 0v9z" fill={staff ?? (old ? '#6d7bb5' : SHIRTS[id % 6])} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cy="-11" r="8.500" fill={SKIN} stroke={INK} strokeWidth="1.4" />
      <path d={staff ? 'M-11-14h22M-9-15q9-11 18 0z' : 'M-8.500-12q8.500-13 17 0q-8-5-17 0z'} fill={staff ? '#c25e00' : hair} stroke={staff || old ? INK : 'none'} strokeWidth={staff ? 1.4 : 0.9} />
      {look === 'grandpa' && <path d="M-5-7q5 2 10 0q-1 6-5 6t-5-6z" fill={hair} />}
      <path d={sad ? 'M-3-12v1M3-12v1M-3-5q3-3 6 0' : look === 'grandpa' ? 'M-3-12v1M3-12v1' : 'M-3-12v1M3-12v1M-3-7q3 3 6 0'} stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  )
}

// A phone with its request on the screen.
export function Phone({ children, bad, good, k = 1 }) {
  return (
    <g transform={`scale(${k})`}>
      <rect x="-13" y="-19" width="26" height="36" rx="5" fill={bad ? RED : good ? GREEN : INK} stroke="#fff" strokeWidth="1.2" />
      <rect x="-10.500" y="-15" width="21" height="27" rx="1.5" fill={bad ? '#fde3e0' : '#fff'} />
      <g transform="translate(0 -1.500)">{children}</g>
    </g>
  )
}

export const Link = ({ k = 1, old }) => (
  <g transform={`scale(${k})`} stroke={old ? GREY : BLUE} strokeWidth="3" fill="none" strokeLinecap="round">
    <path d="M-1-3l3-3a4.200 4.200 0 0 1 6 6l-3 3M1 3l-3 3a4.200 4.200 0 0 1-6-6l3-3M-3 3l6-6" />
  </g>
)

// One name, one time and one stamp.
export const Slip = ({ k = 1, old }) => (
  <g transform={`scale(${k})`}>
    <rect x="-10" y="-13" width="20" height="26" rx="1.5" fill={old ? '#c3c7d6' : '#fff7d6'} stroke={INK} strokeWidth="1.5" />
    <path d="M-6-8H6M-6-3H2" stroke={old ? '#7a8099' : INK} strokeWidth="2.200" />
    <circle cx="3" cy="5" r="4.500" fill="none" stroke={old ? '#7a8099' : RED} strokeWidth="2.200" />
  </g>
)

export const Note = ({ k = 1 }) => <g transform={`scale(${k})`}><rect x="-9" y="-11" width="18" height="22" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.5" /><path d="M-5-5H5M-5 0H5M-5 5H1" stroke={GREEN} strokeWidth="2" /></g>

export const Mouse = ({ k = 1 }) => <g transform={`scale(${k})`}><path d="M-9 4q0-9 9-9q8 0 10 9z" fill="#6b6f80" stroke={INK} strokeWidth="1.200" /><circle cx="1" cy="-6" r="3" fill="#a8acbd" stroke={INK} strokeWidth="1" /><circle cx="6" cy="0" r="1.200" fill={INK} /><path d="M-9 3q-8 1-9-5" stroke={INK} strokeWidth="1.500" fill="none" /></g>

export const COIN = { rent: YELLOW, fee: '#e2711d', paper: '#8fa2e8' }
// Coins in a row. `parts` are [name, coins].
export function Coins({ x, y, w, h, parts, scale }) {
  let left = 0
  const step = h * 0.62
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#fff" stroke={GREY} strokeWidth="1.2" />
      {parts.map(([name, coins]) => {
        const from = left
        left += (coins / scale) * w
        const a = Math.round(from / step)
        const b = Math.round(Math.min(w - h + step, left) / step)
        return Array.from({ length: Math.max(0, b - a) }, (_, i) => <circle key={name + i} cx={x + (a + i) * step + h / 2} cy={y + h / 2} r={h / 2} fill={COIN[name] ?? '#d5d9e6'} stroke={INK} strokeWidth="1.1" />)
      })}
    </g>
  )
}
