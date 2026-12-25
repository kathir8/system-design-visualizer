import { useRef } from 'react'
import { placesOf } from './walk.js'
import { NAMES, TOGETHER, TOTAL } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const PALE = '#fff0bf'
const PAPER = '#fff6dc'
const COIN = '#f0a91b'
const CLOTHES = ['#e0457b', '#2340c7', '#0f8a67', '#8a4bd0', '#e2711d']
const WORKER = ['#0f8a67', '#8a4bd0'] // each person at the book has a colour: clothes, pen and padlock

// Money looks like coins in Shop view and like rupees in Computer view.
const money = (skin, n) => (skin === 'shop' ? `${n}`.replace('-', '−') : `${n < 0 ? '−' : ''}₹${Math.abs(n) * 10}`)

const words = {
  shop: {
    people: ['Selvi', 'Arun'], book: 'The book', box: 'Iron box', empty: 'empty', waits: 'Waits for a number',
    rule: { zero: 'Rule: no family below 0', pair: `Rule: Ravi + Meena keep ${TOGETHER}` },
    total: 'Coins in the book', dark: 'The lights are out', fixing: 'Copying from the iron box', same: 'As many as at the start',
    ready: 'Ready', torn: 'TORN UP', stamp: 'STAMP', photo: 'Photo', taken: 'Photo taken', fromPhoto: 'Counting a photo', half: 'Not finished yet', fresh: 'A new book, from the start',
    gift: (a, s) => `${a.from} gives ${a.to} ${money(s, a.n)}`, ask: (a) => `How many has ${a.who}?`, count: (a) => (a.rough ? 'About how many?' : 'Count all the coins'),
  },
  computer: {
    people: ['Worker 1', 'Worker 2'], book: 'Table: accounts', box: 'Log on the disk', empty: 'all finished', waits: 'Waits for a row',
    rule: { zero: 'Rule: balance not below ₹0', pair: `Rule: Ravi + Meena keep ₹${TOGETHER * 10}` },
    total: 'Money in total', dark: 'The server has stopped', fixing: 'Reading the log', same: 'As much as at the start',
    ready: 'Ready', torn: 'ROLLBACK', stamp: 'COMMIT', photo: 'Snapshot', taken: 'Snapshot taken', fromPhoto: 'Adding a snapshot', half: 'Not finished yet', fresh: 'Loaded again, from the start',
    gift: (a, s) => `${a.from} sends ${a.to} ${money(s, a.n)}`, ask: (a) => `How much has ${a.who}?`, count: (a) => (a.rough ? 'About how much?' : 'Add up all the money'),
  },
}

// Why a slip was torn up.
const reason = (why, skin) => {
  const shop = skin === 'shop'
  if (why.kind === 'rule') return 'Breaks the rule'
  if (why.kind === 'changed') return shop ? `${why.was} is now ${why.now}` : `Version ${why.version} is now ${why.next}`
  if (why.kind === 'knot') return 'Both were stuck'
  return shop ? 'It had no stamp' : 'No commit yet'
}

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const Text = ({ x, y, size = 13, start, end, tone = '', fill, bold, line, children }) => <text x={x} y={y} className={`s-small ${tone} ${line ? 's-line' : ''}`} style={{ fontSize: size, textAnchor: start ? 'start' : end ? 'end' : undefined, fill, fontWeight: bold ? 700 : undefined }}>{children}</text>

// The place of everything, wide for laptops and tall for phones.
// On phones the top right corner stays empty, down to the book, because Pause and Restart are there.
function layout(tall, two, extras, away) {
  if (tall) {
    const people = extras ? 340 : 306
    return {
      box: [380, people + (two ? 100 : 62) + (away ? 32 : 0)], tall, s: 0.95,
      sign: { x: 4, y: 4, w: 268, h: 36 },
      cards: two ? [{ x: 4, y: 44, w: 132, h: 62 }, { x: 140, y: 44, w: 132, h: 62 }] : [{ x: 4, y: 44, w: 268, h: 62 }],
      book: { x: 4, y: 125, w: 372, h: 148, cols: 3 },
      extras: { x: 4, y: 281, w: 372, h: 30 },
      desks: two ? [{ x: 40, y: people - 4 }, { x: 40, y: people + 58 }] : [{ x: 40, y: people + 4 }], down: people,
    }
  }
  return {
    left: two ? 0 : 90, box: [two ? 860 : 770, 480], tall, s: 1.3, // one person needs less space, so the picture comes closer
    sign: { x: 492, y: 8, w: 360, h: 46 },
    cards: two ? [{ x: 288, y: 98, w: 194, h: 116 }, { x: 288, y: 328, w: 194, h: 116 }] : [{ x: 288, y: 213, w: 194, h: 116 }],
    book: { x: 492, y: 82, w: 360, h: 300, cols: 2 },
    extras: { x: 492, y: 398, w: 360, h: 66 },
    desks: two ? [{ x: 250, y: 158 }, { x: 250, y: 388 }] : [{ x: 250, y: 273 }], down: 0,
  }
}

function cells({ book, tall }) {
  const rows = NAMES.length / book.cols
  const w = book.w / book.cols
  const h = book.h / rows
  return Object.fromEntries(NAMES.map((n, i) => [n, { x: book.x + (tall ? i % book.cols : Math.floor(i / rows)) * w, y: book.y + (tall ? Math.floor(i / book.cols) : i % rows) * h, w, h }]))
}

const Face = ({ sad }) => (
  <g>
    <circle r="10" fill="#8d5a34" />
    <path d="M-10-1a10 10 0 0 1 20 0q-10-7-20 0" fill={INK} />
    <circle cx="-3.500" cy="0" r="1.4" fill="#fff" /><circle cx="3.500" cy="0" r="1.4" fill="#fff" />
    <path d={sad ? 'M-4 6.500q4-4 8 0' : 'M-4 4q4 4 8 0'} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </g>
)

function Traveller({ j, x, y, L, skin }) {
  const sad = j.phase === 'left' || j.phase === 'sad'
  const back = j.phase === 'back'
  const color = CLOTHES[j.look % 5]
  return (
    <g transform={`translate(${x} ${y}) scale(${L.s})`} opacity={sad ? 1 - Math.max(0, j.t - 0.6) * 2 : 1}>
      {skin === 'shop' ? <>
        <path d="M-10 14a10 12 0 0 1 20 0z" fill={sad ? RED : color} /><g transform="translate(0 -4) scale(.85)"><Face sad={sad} /></g>
      </> : <>
        <rect x="-13" y="-9" width="26" height="19" rx="3" fill={sad ? RED : back ? GREEN : color} stroke="#fff" strokeWidth="1.2" />
        {sad ? <path d="M-5-4l10 10M5-4l-10 10" stroke="#fff" strokeWidth="2.4" /> : back ? <path d="M-6 0l4 4 8-8" stroke="#fff" strokeWidth="2.4" fill="none" /> : <path d="M-12-8l12 10 12-10" stroke="#fff" strokeWidth="1.8" fill="none" />}
      </>}
    </g>
  )
}

function Keeper({ w, at, L, skin, dark }) {
  const { tall } = L
  const s = tall ? 0.72 : 1.05
  return (
    <g>
      <g transform={`translate(${at.x} ${at.y}) scale(${s})`}>
        {skin === 'shop' ? <>
          <path d="M-20 26a20 24 0 0 1 40 0z" fill={WORKER[w.i]} />
          <g transform="translate(0 -8) scale(1.35)"><Face /></g>
          {w.i === 0 && <circle cx="0" cy="-24" r="6" fill={INK} />}
          <rect x="-26" y="22" width="52" height="9" rx="2" fill="#c98a45" stroke={INK} strokeWidth="1.6" />
        </> : [0, 1].map((k) => (
          <g key={k}>
            <rect x="-22" y={-22 + k * 24} width="44" height="20" rx="4" fill={dark ? '#c9d1e8' : '#e9edfb'} stroke={INK} strokeWidth="2" />
            <circle cx="-13" cy={-12 + k * 24} r="3.500" fill={dark ? RED : w.task ? YELLOW : GREEN} /><path d={`M-4 ${-12 + k * 24}h18`} stroke={WORKER[w.i]} strokeWidth="3" />
          </g>
        ))}
      </g>
      <Text x={at.x} y={at.y + (tall ? 34 : 50)} size={tall ? 11.5 : 14} line>{words[skin].people[w.i]}</Text>
    </g>
  )
}

const Lock = ({ x, y, s, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-4.500-3v-3a4.500 4.500 0 0 1 9 0v3" fill="none" stroke={INK} strokeWidth="2.2" /><rect x="-7" y="-3" width="14" height="11" rx="2" fill={color} stroke={INK} strokeWidth="1.4" /><circle cy="2" r="1.7" fill="#fff" />
  </g>
)

// What one of them is doing: a speech bubble without a slip, and a paper slip with a stamp.
function Card({ sim, w, at, L, skin }) {
  const { tall } = L
  const say = words[skin]
  const { task } = w
  const small = tall && L.cards.length > 1
  const size = tall ? (small ? 11.5 : 13.5) : 16
  const gap = tall ? 14 : 23
  const left = at.x + (tall ? 7 : 12)
  const top = at.y + (tall ? 14 : 23)
  const box = (paper, inner) => (
    <g>
      <path d={paper === 'torn' ? `M${at.x} ${at.y}h${at.w}v${at.h * 0.5}l${-at.w / 6} ${-6}l${-at.w / 6} 6l${-at.w / 6} -6l${-at.w / 6} 6l${-at.w / 6} -6l${-at.w / 6} 6z M${at.x} ${at.y + at.h}h${at.w}v${-at.h * 0.4}l${-at.w / 6} ${-6}l${-at.w / 6} 6l${-at.w / 6} -6l${-at.w / 6} 6l${-at.w / 6} -6l${-at.w / 6} 6z` : `M${at.x + 5} ${at.y}h${at.w - 10}q5 0 5 5v${at.h - 10}q0 5-5 5h${10 - at.w}q-5 0-5-5v${10 - at.h}q0-5 5-5z`}
        fill={paper === 'say' ? INK : paper === 'torn' ? '#fbe1dd' : skin === 'shop' ? PAPER : '#fff'} stroke={paper === 'torn' ? RED : paper === 'say' ? INK : WORKER[w.i]} strokeWidth="2" />
      {inner}
    </g>
  )
  const light = sim.slips ? undefined : '#fff'
  if (!task && w.last && !sim.dark) {
    const { ask, value, right, wrong } = w.last
    return box('slip', <>
      <Text x={left} y={top} size={size} start bold>{ask.do === 'ASK' ? say.ask(ask) : say.count(ask)}</Text>
      <Text x={left} y={top + gap} size={size} start>{ask.rough ? 'About' : 'Answer:'} {money(skin, value)}</Text>
      <Text x={left} y={top + gap * 2} size={size} start fill={wrong ? RED : GREEN} bold>{wrong ? `Wrong! It is ${money(skin, right)}` : ask.rough ? 'Good enough' : 'Right'}</Text>
    </>)
  }
  if (!task || sim.dark) return box(sim.slips ? 'slip' : 'say', <Text x={left} y={top} size={size} start fill={sim.slips ? '#6b7290' : '#c9d2f5'}>{sim.dark ? '…' : say.ready}</Text>)
  const { ask } = task
  if (task.torn) return box('torn', <>
    <Text x={at.x + at.w / 2} y={at.y + at.h * 0.25 + size * 0.36} size={size + 1} fill={RED} bold>{say.torn}</Text>
    <Text x={at.x + at.w / 2} y={at.y + at.h * 0.8 + size * 0.36} size={size} fill={RED}>{reason(task.why, skin)}</Text>
  </>)
  const reading = ask.do !== 'GIVE'
  const now = task.plan[task.at]
  const head = ask.do === 'GIVE' ? (small ? `${ask.from} → ${ask.to} ${money(skin, ask.n)}` : say.gift(ask, skin)) : ask.do === 'ASK' ? say.ask(ask) : task.photo ? say.fromPhoto : say.count(ask)
  const lines = []
  let tone
  if (reading) {
    if (sim.cfg.photo) {
      const p = task.photo && NAMES.map((n) => money(skin, task.photo[n]))
      lines.push(...(p ? [p.slice(0, 3).join(' '), p.slice(3).join(' ')] : [`${say.photo} …`]))
    }
    if (sim.cfg.photo && !task.photo) { /* the photo comes first */ } else if (ask.do === 'COUNT') lines.push(task.count ? `So far: ${money(skin, task.sum)}` : 'Looking …')
    else lines.push(task.at > 0 ? `${ask.who} has ${money(skin, task.seen[ask.who])}` : 'Looking …')
  } else if (sim.slips) {
    if (sim.cfg.photo && !task.lines.length) lines.push(task.photo && !sim.cfg.together ? say.taken : task.photo ? `${say.photo}: ${['Ravi', 'Meena'].map((n) => money(skin, task.photo[n])).join(' + ')}` : `${say.photo} …`)
    lines.push(...task.lines.map((l) => `${l.name} ${money(skin, l.old)} → ${money(skin, l.now)}`))
    if (task.waits) { lines.push(say.waits); tone = lines.length - 1 }
  } else {
    lines.push(`${ask.from} ${money(skin, task.seen[ask.from] ?? 0)} − ${money(skin, ask.n)}`, `${ask.to} ${money(skin, task.seen[ask.to] ?? 0)} + ${money(skin, ask.n)}`)
    lines.length = now?.kind === 'look' || !now ? 0 : now.place === ask.from ? 1 : 2
    if (!lines.length) lines.push('Looking …')
  }
  const stamped = task.stamped
  return box(sim.slips ? 'slip' : 'say', <>
    <Text x={left} y={top} size={size} start bold fill={light}>{head}</Text>
    {lines.map((l, i) => <Text key={i} x={left} y={top + gap * (i + 1)} size={size} start fill={tone === i ? RED : light}>{l}</Text>)}
    {sim.slips && !reading && (stamped || now?.kind === 'stamp') && (
      <g opacity={stamped ? 1 : 0.35}>
        <rect x={at.x + at.w - (tall ? (small ? 62 : 72) : 86)} y={at.y + at.h - (tall ? 17 : 29)} width={tall ? (small ? 58 : 66) : 78} height={tall ? 14 : 22} rx="4" fill={stamped ? GREEN : 'none'} stroke={GREEN} strokeWidth="1.8" />
        <Text x={at.x + at.w - (tall ? (small ? 33 : 39) : 47)} y={at.y + at.h - (tall ? 6.5 : 13)} size={tall ? 10.5 : 14} fill={stamped ? '#fff' : GREEN} bold>{say.stamp}</Text>
      </g>
    )}
  </>)
}

// All coins together, with a word on whether that is right.
function Sign({ sim, L, skin }) {
  const { x, y, w, h } = L.sign
  const { tall } = L
  const say = words[skin]
  const { missing } = sim
  const off = sim.off !== 0
  const fixing = !sim.dark && sim.box.length > 0
  const below = sim.dark ? say.dark : fixing ? say.fixing : sim.half ? say.half : missing > 0 ? `${money(skin, missing)} missing` : missing < 0 ? `${money(skin, -missing)} too many` : sim.freshAt && sim.time - sim.freshAt < 2.5 ? say.fresh : say.same
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={off || sim.dark ? RED : INK} />
      <text x={x + 12} y={y + (tall ? 15 : 20)} style={{ textAnchor: 'start', fontSize: tall ? 13.5 : 17, fontWeight: 600, fill: '#fff' }}>{say.total}: {money(skin, sim.total)}</text>
      <text x={x + 12} y={y + (tall ? 30 : 39)} style={{ textAnchor: 'start', fontSize: tall ? 12.5 : 15, fontWeight: 600, fill: off || sim.dark ? '#fff' : sim.half || sim.mixed ? '#c9d2f5' : '#7fe3c0' }}>{below}</text>
    </g>
  )
}

function Book({ sim, L, skin, boxes }) {
  const { book, tall } = L
  const shopView = skin === 'shop'
  const looks = new Map()
  if (!sim.dark) for (const w of sim.workers) {
    const { task } = w
    if (!task || task.torn) continue
    const now = task.plan[task.at]
    if (now?.kind === 'look' && !task.waits && !task.photo && !sim.onSlip(task, now.name)) looks.set(now.name, [...(looks.get(now.name) ?? []), w.i])
    const twice = sim.second(task)
    if (twice) looks.set(twice, [...(looks.get(twice) ?? []), w.i])
    if (now?.kind === 'book') looks.set(now.place, [...(looks.get(now.place) ?? []), w.i])
  }
  const broken = sim.cfg.rule === 'pair' && sim.book.Ravi.coins + sim.book.Meena.coins < TOGETHER
  return (
    <g>
      <Text x={book.x + 2} y={book.y - (tall ? 5 : 8)} size={tall ? 12.5 : 15} start line>{words[skin].book}</Text>
      <rect x={book.x} y={book.y} width={book.w} height={book.h} fill={shopView ? PAPER : '#fff'} />
      {NAMES.map((n) => {
        const b = boxes[n]
        const { coins, at } = sim.book[n]
        const holder = sim.holder(n)
        const fresh = at !== undefined && sim.time - at < 0.7
        const bad = coins < 0 || (broken && ['Ravi', 'Meena'].includes(n))
        const size = tall ? 13.5 : 18
        const shown = Math.max(0, Math.min(24, coins))
        const per = tall ? 10 : 12
        const r = tall ? 4.2 : 5.4
        return (
          <g key={n}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={bad ? '#fbe1dd' : fresh ? '#d9f3e9' : looks.has(n) ? PALE : 'none'} stroke={shopView ? '#c9ae7c' : '#cfd5e8'} strokeWidth="1.4" />
            {holder && <rect x={b.x + 2.500} y={b.y + 2.500} width={b.w - 5} height={b.h - 5} rx="4" fill="none" stroke={WORKER[holder.i]} strokeWidth="3" />}
            <Text x={b.x + 9} y={b.y + (tall ? 20 : 32)} size={size} start>{n}</Text>
            <Text x={b.x + b.w - (holder ? (tall ? 27 : 38) : 9)} y={b.y + (tall ? 20 : 32)} size={size + (tall ? 1 : 4)} end bold fill={bad ? RED : undefined}>{money(skin, coins)}</Text>
            {holder && <Lock x={b.x + b.w - (tall ? 15 : 21)} y={b.y + (tall ? 15 : 26)} s={tall ? 0.95 : 1.35} color={WORKER[holder.i]} />}
            {sim.cfg.check && !shopView && <Text x={b.x + 9} y={b.y + b.h - (tall ? 10 : 12)} size={tall ? 11.5 : 14} start line>version {sim.book[n].version}</Text>}
            {shopView
              ? Array.from({ length: shown }, (_, i) => <circle key={i} cx={b.x + (tall ? 14 : 18) + (i % per) * (tall ? 10.4 : 13)} cy={b.y + (tall ? 34 : 54) + Math.floor(i / per) * (tall ? 10.4 : 13.5)} r={r} fill={COIN} stroke="#a86a12" strokeWidth="1" />)
              : <rect x={b.x + 9} y={b.y + (tall ? 34 : 54)} width={Math.max(0, (b.w - 18) * shown / 24)} height={tall ? 12 : 16} rx="3" fill="#2340c7" opacity=".75" />}
          </g>
        )
      })}
      <rect x={book.x} y={book.y} width={book.w} height={book.h} rx="3" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
  )
}

function Extras({ sim, L, skin }) {
  const { x, y, w, h } = L.extras
  const { tall } = L
  const say = words[skin]
  const { rule } = sim.cfg
  const broken = rule === 'pair' && sim.book.Ravi.coins + sim.book.Meena.coins < TOGETHER
  // The slips that lie in the box: the ones that still wait are yellow.
  const open = sim.box.length + sim.workers.filter((k) => k.task?.stamped).length
  const shown = Math.min(5, sim.kept)
  return (
    <g>
      {rule && (
        <g>
          <rect x={x} y={y} width={w} height={tall ? h : 40} rx="4" fill={broken ? '#fbe1dd' : '#fff'} stroke={broken ? RED : INK} strokeWidth="2" />
          <Text x={x + 12} y={y + (tall ? 20 : 26)} size={tall ? 13.5 : 17} start fill={broken ? RED : undefined}>{say.rule[rule]}{rule === 'pair' ? ` (now ${money(skin, sim.book.Ravi.coins + sim.book.Meena.coins)})` : ''}</Text>
        </g>
      )}
      {sim.cfg.box && (
        <g opacity={sim.slips ? 1 : 0.4}>
          <rect x={x} y={y} width={w} height={tall ? h : 50} rx="5" fill="#8a93b8" stroke={INK} strokeWidth="2.4" />
          <Text x={x + 12} y={y + (tall ? 20 : 31)} size={tall ? 13.5 : 17} start fill="#fff" bold>{say.box}</Text>
          {Array.from({ length: shown }, (_, i) => {
            const todo = i >= shown - open
            const px = x + w - (tall ? 32 : 44) - (shown - 1 - i) * (tall ? 27 : 38)
            return <g key={i} transform={`translate(${px} ${y + (tall ? 5 : 9)}) scale(${tall ? 1 : 1.5})`}>
              <rect width="20" height="20" rx="2" fill={todo ? YELLOW : PAPER} stroke={INK} strokeWidth="1.2" /><path d="M5 10l4 4 7-8" fill="none" stroke={GREEN} strokeWidth="2.4" />
            </g>
          })}
        </g>
      )}
    </g>
  )
}

export function Stage({ sim, playing, skin, step, tall }) {
  const seen = useRef(new Map())
  const eyes = useRef([])
  const two = sim.workers.length > 1
  const extras = Boolean(sim.cfg.rule || sim.cfg.box)
  const L = layout(tall, two, extras, sim.patience < Infinity)
  const boxes = cells(L)
  const places = placesOf(sim, tall, seen.current, playing, L.down)
  seen.current = places

  // A pen or a magnifier for each of them, at the place where they work now.
  const hands = sim.workers.map((w) => {
    const now = !sim.dark && w.task && !w.task.torn && w.task.plan[w.task.at]
    let to = null
    let pen = false
    const card = L.cards[w.i]
    const slip = now?.kind === 'look' && sim.onSlip(w.task, now.name)
    const look = now && (now.kind === 'look' && !w.task.photo ? now.name : sim.second(w.task))
    if (slip) { const c = L.cards[slip.w.i]; to = { x: c.x + c.w - (tall ? 5 : 18), y: c.y + (tall ? 24 : 40) + slip.row * (tall ? 14 : 23) } } // the newest number stands on somebody's slip
    else if (look) { const b = boxes[look]; to = { x: b.x + b.w * ((w.i ? 0.72 : 0.46) + (sim.cfg.check ? 0.15 : 0)), y: b.y + b.h - (tall ? 15 : 24) } }
    else if (now?.kind === 'stamp' && sim.cfg.rule) to = { x: L.extras.x + L.extras.w - (tall ? 14 : 17), y: L.extras.y + (tall ? 8 + w.i * 14 : 9 + w.i * 20) }
    if (now && (now.kind === 'book' || now.kind === 'copy')) { const b = boxes[now.place ?? w.task.ask.to]; to = { x: b.x + b.w * (w.i ? 0.76 : 0.5), y: b.y + b.h - (tall ? 15 : 24) }; pen = true }
    if (now && now.kind === 'slip') { to = { x: card.x + card.w - (tall ? 12 : 20), y: card.y + (tall ? 30 : 50) + w.task.lines.length * (tall ? 14 : 22) }; pen = true }
    const from = eyes.current[w.i]
    const at = to && (from && playing ? mix(from, to, 0.3) : to)
    return at && { ...at, pen, i: w.i }
  })
  eyes.current = hands

  return (
    <svg viewBox={`${L.left ?? 0} 0 ${L.box.join(' ')}`} role="img" aria-label={step.title}>
      <Book {...{ sim, L, skin, boxes }} />
      {extras && <Extras {...{ sim, L, skin }} />}
      {sim.workers.map((w) => <Keeper key={w.i} {...{ w, L, skin }} at={L.desks[w.i]} dark={sim.dark > 0} />)}
      {sim.workers.map((w) => <Card key={w.i} {...{ sim, w, L, skin }} at={L.cards[w.i]} />)}
      <g pointerEvents="none">
        {sim.jobs.filter((j) => places.has(j.id)).map((j) => <Traveller key={j.id} j={j} {...places.get(j.id)} {...{ L, skin }} />)}
        {hands.filter(Boolean).map((h) => (
          <g key={h.i} transform={`translate(${h.x} ${h.y}) scale(${tall ? 0.75 : 1.05})`}>
            {h.pen ? <path d="M0 0l3-9 12-12 5 5-12 12z" fill={WORKER[h.i]} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
              : <><circle r="7.500" fill="#fff" fillOpacity=".6" stroke={WORKER[h.i]} strokeWidth="3" /><path d="M5.500 5.500l8 8" stroke={WORKER[h.i]} strokeWidth="4" strokeLinecap="round" /></>}
          </g>
        ))}
      </g>
      {sim.dark > 0 && <rect x={L.left ?? 0} width={L.box[0]} height={L.box[1]} fill="#0b0f2a" opacity=".62" />}
      <Sign {...{ sim, L, skin }} />
    </svg>
  )
}
