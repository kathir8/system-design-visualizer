import { layout, place, way } from './layout.js'

const INK = '#171b3a'
const RED = '#d6372c'
const BLUE = '#2340c7'
const GREEN = '#0f8a67'
const YELLOW = '#ffc931'
const GREY = '#8d91a8'
const SKIN = '#8d5a3b'
const GOODS = ['#d6372c', '#8a4bd0', '#e39a00']
const FESTIVAL = { cane: '#6b8e23', flower: '#e0457b', pot: '#b8600a' }
const goodsOf = (s) => FESTIVAL[s.named] ?? GOODS[s.i]
const WEAR = ['#2340c7', '#0f8a67', '#e0457b']

const words = {
  shop: {
    one: 'Shop', office: 'Market office', board: 'Board', cheat: 'Cheat', noAddress: 'No address',
    names: { cane: 'Sugar cane', flower: 'Flowers', pot: 'Pots' },
    address: (i) => `${i + 1}, Main Street`,
    amount: (n) => (n === 1 ? '1 box' : `${n} boxes`), extra: (n) => `${n} too many`,
    thrown: '1 bad box is out', forgotten: (n) => `${n} forgotten`, stands: 'The lorry waits', leaves: { yes: 'The box stays here', no: 'The lorry goes on', none: 'It drives away' }, again: (id, s) => `No. ${id} again in ${s}s`, lorry: 'For',
    look: { open: 'Open', closed: 'Closed', ok: 'Says OK', known: 'Had it already', caught: 'No mark, go!', tooLate: 'Too late', none: 'Not yet', news: 'It came!', yes: 'Says yes', no: 'Says no', first: 'Works first', think: 'Thinks...', asks: 'Goes to ask', work: 'Writes it' },
    say: { ask: 'Came?', what: 'What came?', none: 'Not yet', ok: 'OK', noOk: 'No OK', closed: 'Closed', caught: 'Go away!', yes: 'Yes', no: 'No', knock: 'News!', many: (n) => `${n} notes` },
    chip: { numbers: ['Ignores the number', 'Checks the number'], marks: ['Checks no mark', 'Checks the mark'] },
  },
  computer: {
    one: 'App', office: 'Payment server', board: 'List', cheat: 'Stranger', noAddress: 'No address',
    names: { cane: 'Train app', flower: 'Food app', pot: 'Exam app' }, hosts: { cane: 'train', flower: 'food', pot: 'exam' },
    address: (i, named) => `${named ? words.computer.hosts[named] : `app${i + 1}`}.example/hooks`,
    amount: (n) => `₹${n * 100}`, extra: (n) => `₹${n * 100} extra`,
    thrown: '₹100 goes back', forgotten: (n) => `₹${n * 100} forgotten`, stands: 'Payment waits', leaves: { yes: 'Payment done', no: 'Payment refused', none: 'Payment failed' }, again: (id, s) => `No. ${id} again in ${s}s`, lorry: 'For',
    look: { open: 'Online', closed: 'Down', ok: 'Answers OK', known: 'Had it already', caught: 'Wrong signature', tooLate: 'Too late', none: 'Nothing new', news: 'Got news!', yes: 'Says yes', no: 'Says no', first: 'Works first', think: 'Thinks...', asks: 'Asks', work: 'Works' },
    say: { ask: 'Paid?', what: 'What is it?', none: 'Not yet', ok: 'OK', noOk: 'No answer', closed: 'No answer', caught: 'Refused', yes: 'Yes', no: 'No', knock: 'News!', many: (n) => `${n} events` },
    chip: { numbers: ['Ignores the event ID', 'Checks the event ID'], marks: ['Checks no signature', 'Checks the signature'] },
  },
}

const nameOf = (s, skin) => (s.named ? words[skin].names[s.named] : `${words[skin].one} ${s.i + 1}`)

// What lies in a box: vegetables, or the things people buy before Pongal.
const Goods = ({ colour, named }) => {
  if (named === 'cane') return <path d="M-8-8l-3-16M-3-8l-1-18M3-8l1-18M8-8l3-16" stroke={colour} strokeWidth="3.6" strokeLinecap="round" fill="none" />
  if (named === 'pot') return <g fill={colour}><path d="M-11-21h9l-1.500 3q3 3 1 8h-8q-2-5 1-8zM2-21h9l-1.500 3q3 3 1 8h-8q-2-5 1-8z" /></g>
  return <g fill={colour}>{[[-7, -11], [1, -13], [8, -11]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="5" />{named === 'flower' && <circle cx={x} cy={y} r="1.800" fill={YELLOW} stroke="none" />}</g>)}</g>
}
const Box = (goods) => <g stroke={INK} strokeWidth="1.6" strokeLinejoin="round"><Goods {...goods} /><rect x="-14" y="-10" width="28" height="22" rx="2" fill="#e2b987" /><path d="M-14-2h28M-5-10v22M5-10v22" /></g>
const Coin = () => <g><circle r="13" fill={YELLOW} stroke={INK} strokeWidth="1.8" /><path d="M-5-6h10M-5-2h10M-4-6q8 0 6 4-1 3-6 3l7 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></g>
const Lorry = ({ colour, full }) => (
  <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
    {full && <g transform="translate(-12 -20)"><Box colour={colour} /></g>}
    <path d="M-40-10h56v24h-56z" fill={colour} />
    <path d="M16-6h14l10 11v9H16z" fill="#fff" /><path d="M21-2h7l6 7H21z" fill="#bcd3ff" />
    <circle cx="-24" cy="16" r="7" fill={INK} /><circle cx="26" cy="16" r="7" fill={INK} /><circle cx="-24" cy="16" r="2.4" fill="#fff" /><circle cx="26" cy="16" r="2.4" fill="#fff" />
  </g>
)
// Somebody who pays: a phone with a coin on it.
const Buyer = () => <g><rect x="-16" y="-30" width="32" height="54" rx="5" fill={INK} /><rect x="-12" y="-25" width="24" height="42" rx="2" fill="#fff" /><g transform="translate(0 -4) scale(.75)"><Coin /></g></g>

// A person. `wear` is the colour of the clothes. The office helper has a yellow cap, and a cheat has a mask.
const Person = ({ wear, cap, mask, walks, time, flip }) => {
  const leg = walks ? Math.sin(time * 11) * 6 : 0
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      <path d={`M-4 12L${-5 - leg} 25M4 12L${5 + leg} 25`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M-10 14v-9a10 10 0 0 1 20 0v9z" fill={wear} stroke={INK} strokeWidth="1.4" />
      <circle cy="-11" r="9" fill={SKIN} stroke="#fff" strokeWidth="1" />
      {cap && <path d="M-9-12a9 9 0 0 1 18 0h5v2.5H-9z" fill={YELLOW} stroke={INK} strokeWidth="1.4" />}
      {mask && <g fill={INK}><path d="M-9-12a9 9 0 0 1 18 0z" /><path d="M-9-11.500h18v4.500h-18z" /></g>}
      <circle cx="1.500" cy="-8.600" r="1.300" fill="#fff" /><circle cx="6" cy="-8.600" r="1.300" fill="#fff" />
    </g>
  )
}

const PAPER = { news: '#fff', good: '#d9f3e9', none: '#e6e9f5', bad: '#fbe3e1', ask: '#dbe3ff' }

// A paper with one or two lines. `stamp` is the secret mark.
const Paper = ({ lines, tone = 'news', stamp }) => {
  const wide = Math.max(...lines.map((l) => l.length)) * 6.9 + 14
  const high = lines.length * 15 + 7
  return (
    <g>
      <rect x={-wide / 2} y={-high / 2} width={wide} height={high} rx="5" fill={PAPER[tone]} stroke={tone === 'bad' ? RED : INK} strokeWidth="1.8" />
      {lines.map((l, k) => <text key={k} y={(k - (lines.length - 1) / 2) * 15 + 4.5} className={`s-small ${tone === 'bad' ? 's-bad' : ''}`}>{l}</text>)}
      {stamp && <g transform={`translate(${wide / 2} ${-high / 2 + 3})`}><circle r="8" fill={GREEN} stroke="#fff" strokeWidth="1.5" /><path d="M-3.500 0l2.500 3 5-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  )
}

// What the note in the hand of the helper says.
function noteLines(sim, news, say) {
  if (sim.batch) return [say.say.many(news.length)]
  const n = news[0]
  const text = sim.thin ? say.say.knock : `${say.amount(n.sent)}${sim.ask ? '?' : ''}`
  return [text, `No. ${n.id}`]
}

// Everybody who walks between the office and one shop.
function Street({ sim, s, L, skin }) {
  const say = words[skin]
  const shop = skin === 'shop'
  const h = s.helper
  const c = s.cheat
  const w = s.walker
  const put = (at, k = L.people) => `translate(${at.x} ${at.y}) scale(${k})`
  const back = { ok: ['ok', 'good'], yes: ['yes', 'good'], no: ['no', 'none'], deaf: ['noOk', 'bad'], none: ['noOk', 'bad'], closed: ['closed', 'bad'], caught: ['caught', 'bad'] }
  const list = []
  const line = (side) => {
    const [a, b] = [place(L, s.i, side, 0), place(L, s.i, side, 1)]
    return <path key={`line${side}`} d={L.tall ? `M${a.x} 188V312` : `M${L.office + 12} ${a.y + 30}H${b.x + 36}`} stroke="#c3c7d6" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" />
  }
  if (sim.how === 'poll' || sim.thin) list.push(line(1))
  if (sim.how === 'hook') list.push(line(-1))

  if (sim.how === 'hook') {
    const at = place(L, s.i, -1, way(h))
    const out = h.at === 'go' || h.at === 'door'
    const paper = out ? <Paper lines={noteLines(sim, h.news, say)} stamp={sim.cheat > 0} />
      : h.at === 'back' ? <Paper lines={[sim.ask && h.got === 'none' ? 'No answer' : say.say[back[h.got][0]]]} tone={back[h.got][1]} /> : null
    if (shop) {
      list.push(
        <g key="helper" transform={put(at)}>
          <Person wear="#b8600a" cap walks={h.at === 'go' || h.at === 'back'} time={sim.time} flip={h.at === 'back'} />
          {paper && <g transform={`translate(0 ${out && !sim.batch ? -41 : -34})`}>{paper}</g>}
        </g>,
      )
      // The street is loud, and the OK does not reach the helper.
      if (h.got === 'deaf' && h.at === 'back' && h.t < 0.6 && c.at === 'away') {
        const door = place(L, s.i, -1, 1)
        list.push(
          <g key="loud" transform={put(L.tall ? { x: door.x + 50, y: door.y - 14 } : { x: door.x, y: door.y + 50 })}>
            <Paper lines={['OK']} tone="good" /><path d="M-13-13l26 26M13-13l-26 26" stroke={RED} strokeWidth="4.500" strokeLinecap="round" /><text y="28" className="s-small s-line s-bad">Honk!</text>
          </g>,
        )
      }
    } else if (out) list.push(<g key="helper" transform={put(at)}>{paper}</g>)
    else if (h.at === 'back') list.push(<Reply key="helper" {...{ L, s, side: -1, who: h, paper, put }} />)
  }

  if (sim.how === 'hook' && c.at !== 'away') {
    const t = 0.35 + way(c) * 0.65 // out of a side street, not out of the office
    const at = place(L, s.i, 1, t)
    const out = c.at !== 'back'
    const paper = out ? <Paper lines={[say.amount(1), `No. ${c.news[0].id}`]} /> : <Paper lines={[say.say[back[c.got][0]]]} tone={back[c.got][1]} />
    const seen = Math.min(1, way(c) / 0.15)
    if (shop) {
      list.push(
        <g key="cheat" transform={put(at)} opacity={seen}>
          <Person wear="#4a4e69" mask walks={c.at !== 'door'} time={sim.time} flip={!out} />
          <g transform={`translate(0 ${out ? -41 : -34})`}>{paper}</g>
          {!L.tall && <text y="42" className="s-small s-line s-bad">{say.cheat}</text>}
        </g>,
      )
    } else list.push(<g key="cheat" transform={put(at)} opacity={seen}>{paper}<text y={L.tall ? (out ? -24 : -17) : out ? 34 : 26} className="s-small s-line s-bad">{say.cheat}</text></g>)
  }

  if ((sim.how === 'poll' || sim.thin) && w.at !== 'shop') {
    const at = place(L, s.i, 1, w.at === 'desk' ? 0 : 1 - way(w))
    const goes = w.at !== 'back'
    const count = w.news.reduce((n, x) => n + x.boxes, 0)
    const paper = goes ? <Paper lines={[sim.thin ? say.say.what : say.say.ask]} tone="ask" />
      : w.got === 'none' ? <Paper lines={[say.say.none]} tone="none" /> : <Paper lines={[say.amount(count)]} tone="good" />
    list.push(
      <g key="walker" transform={put(at)}>
        {shop ? <><Person wear={WEAR[s.i]} walks={w.at !== 'desk'} time={sim.time} flip={goes} /><g transform="translate(0 -34)">{paper}</g></> : paper}
      </g>,
    )
  }
  return <g>{list}</g>
}

// The answer in the Computer view. It travels back alone. If there is none, the sender only sees that nothing comes.
function Reply({ L, s, side, who, paper, put }) {
  if (who.got === 'none' || who.got === 'closed') return <g transform={put(place(L, s.i, side, L.tall ? 0 : 0.06))}>{paper}</g>
  if (who.got !== 'deaf') return <g transform={put(place(L, s.i, side, way(who)))}>{paper}</g>
  const gone = who.t > 0.5
  return (
    <g>
      <g transform={put(place(L, s.i, side, Math.max(0.5, way(who))))}>
        <Paper lines={['OK']} tone="good" />
        {gone && <path d="M-14-14l28 28M14-14l-28 28" stroke={RED} strokeWidth="5" strokeLinecap="round" />}
      </g>
      {gone && !L.tall && <g transform={put(place(L, s.i, side, 0.06))}>{paper}</g>}
    </g>
  )
}

// What the learner reads under one shop.
function look(sim, s, text) {
  if (!s.open) return { text: text.closed }
  if (s.show > 0 && s.look) return { text: text[s.look], tone: ['ok', 'known', 'caught', 'news', 'yes'].includes(s.look) ? 's-good' : s.look === 'tooLate' ? 's-bad' : '' }
  if (s.desk && sim.ask) return { text: text.think }
  if (s.desk?.looked) return { text: text.first, tone: 's-bad' }
  if (s.walker.at !== 'shop') return { text: text.asks }
  if (s.job) return { text: text.work }
  return { text: text.open }
}

// Notes on a nail, or messages in a waiting line.
function Nail({ s, skin, high }) {
  const list = s.nail
  const show = Math.min(list.length, 4)
  return (
    <g>
      {skin === 'shop' ? <path d={`M0 ${high}V${high - 56}M-14 ${high}h28`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        : <path d={`M-16 ${high - 54}V${high}H16V${high - 54}`} fill="#eef1fb" stroke={INK} strokeWidth="1.8" />}
      {Array.from({ length: show }, (_, k) => <rect key={k} x="-13" y={high - 13 - k * 11} width="26" height="9" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.4" />)}
      {list.length > 4 && <text y={high - 60} className="s-small s-bad">{list.length}</text>}
    </g>
  )
}

function Shop({ sim, s, L, skin }) {
  const say = words[skin]
  const shop = skin === 'shop'
  const { wide, high, tall } = L
  const at = L.shops[s.i]
  const v = look(sim, s, say.look)
  const small = wide < 150
  const boardWide = small ? 66 : wide < 200 ? 82 : 94
  const boardX = wide - boardWide - 7
  const wrong = s.board - s.truth
  const chip = sim.cfg.shops?.some((x) => 'numbers' in x) ? say.chip.numbers[s.numbers ? 1 : 0] : sim.cfg.shops?.some((x) => 'marks' in x) ? say.chip.marks[s.marks ? 1 : 0] : null
  const work = s.job && s.walker.at === 'shop' ? 1 - s.job.left / s.work : s.desk?.looked && !s.okFirst ? 1 - s.desk.left / s.work : 0
  const top = tall ? 41 : 46
  const gap = tall ? 16 : 19
  const stripes = Math.round(wide / 24)
  const name = nameOf(s, skin)
  return (
    <g transform={`translate(${at.x - wide / 2} ${at.y})`}>
      <rect width={wide} height={high} rx={shop ? 3 : 8} fill={shop ? '#fbe7d3' : '#fff'} stroke={INK} strokeWidth="2" />
      {shop ? (
        <g stroke={INK} strokeWidth="1.4">
          {Array.from({ length: stripes }, (_, k) => <path key={k} d={`M${(k * wide) / stripes} 0h${wide / stripes}v18a${wide / stripes / 2} 6 0 0 1-${wide / stripes} 0z`} fill={k % 2 ? '#fff' : goodsOf(s)} />)}
        </g>
      ) : <path d={`M0 22V8q0-8 8-8h${wide - 16}q8 0 8 8v14z`} fill={WEAR[s.i]} stroke={INK} strokeWidth="1.8" />}
      {chip && <g transform={`translate(${wide / 2} 11)`}><rect x={-chip.length * 3.4 - 8} y="-10" width={chip.length * 6.8 + 16} height="20" rx="10" fill="#fff" stroke={INK} strokeWidth="1.6" /><text y="4.5" className={`s-small ${v.closed ? '' : chip === say.chip.numbers[0] || chip === say.chip.marks[0] ? 's-bad' : 's-good'}`}>{chip}</text></g>}

      {s.open ? (
        <g>
          {shop ? (
            <g transform={`translate(${small ? 24 : 32} ${high - 34}) scale(${small ? 0.95 : 1.15})`}>
              <path d="M-16 30v-12a16 15 0 0 1 32 0v12z" fill={WEAR[s.i]} stroke={INK} strokeWidth="1.5" />
              <circle cy="-6" r="11" fill={SKIN} stroke="#fff" strokeWidth="1" />
              <path d={`M-4-7v2M4-7v2${wrong > 0 ? 'M-4 2q4-4 8 0' : 'M-4-1q4 4 8 0'}`} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g transform={`translate(${small ? 21 : wide < 200 ? 24 : 32} ${high - 38}) scale(${wide < 200 ? 0.85 : 1})`}>
              {[-20, -4, 12].map((y) => <g key={y}><rect x="-18" y={y} width="36" height="14" rx="3" fill={s.job || s.desk?.looked ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.6" /><circle cx="-11" cy={y + 7} r="2.600" fill={GREEN} /><path d={`M-4 ${y + 7}h16`} stroke={INK} strokeWidth="2" /></g>)}
            </g>
          )}
          {!small && sim.shops.length < 3 && !sim.ask && s.okFirst && <g transform={`translate(${wide < 200 ? (shop ? 66 : 64) : (boardX + 58) / 2 + 4} -8)`}><Nail s={s} skin={skin} high={high} /></g>}
        </g>
      ) : (
        <g>
          <rect x="4" y="25" width={boardX - 10} height={high - 28} fill="#c9cddb" stroke={INK} strokeWidth="1.6" />
          {shop && Array.from({ length: Math.floor((high - 30) / 9) }, (_, k) => <path key={k} d={`M5 ${32 + k * 9}h${boardX - 12}`} stroke="#a4a9bd" strokeWidth="1.6" />)}
          <g transform={`translate(${boardX / 2 - 1} ${high / 2 + 12})`}><rect x="-32" y="-12" width="64" height="24" rx="4" fill="#fff" stroke={INK} strokeWidth="1.8" /><text y="4.5" className="s-small">{say.look.closed}</text></g>
        </g>
      )}

      <g>
        <rect x={boardX} y={tall ? 25 : 29} width={boardWide} height={high - (tall ? 40 : 44)} rx="4" fill="#fff" stroke={shop ? '#7a4a1f' : INK} strokeWidth={shop ? 3 : 1.8} />
        <text x={boardX + boardWide / 2} y={top} className="s-small s-soft">{say.board}</text>
        <text x={boardX + boardWide / 2} y={top + gap} className="s-small">{say.amount(s.board)}</text>
        {wrong > 0 && <text x={boardX + boardWide / 2} y={top + gap * 2 - 1} className="s-small s-bad">{say.extra(wrong)}</text>}
        <rect x={boardX} y={high - 11} width={boardWide} height="7" rx="3.5" fill="#fff" stroke={INK} strokeWidth="1.2" />
        {work > 0.03 && <rect x={boardX + 1.5} y={high - 9.5} width={(boardWide - 3) * Math.min(1, work)} height="4" rx="2" fill={GREEN} />}
      </g>
      {tall ? <><text x={wide / 2} y={high + 16} className="s-small s-line">{name}</text><text x={wide / 2} y={high + 32} className={`s-small s-line ${v.tone ?? ''}`}>{v.text}</text></>
        : <text x={wide / 2} y={high + 19} className="s-label">{name}: <tspan className={v.tone}>{v.text}</tspan></text>}
    </g>
  )
}

// How far away the lorry is: 0 stands at the gate, 1 is out of the picture, and null means that there is none.
function lorry(sim, s) {
  if (sim.ask && s.news.length) return 0
  if (s.leaves) return Math.max(0, (s.leaves.t - 0.35) / 0.65)
  if (s.every < 1.6) return s.since < 90 ? 0 : null
  if (s.next < 0.5) return s.next / 0.5
  if (s.since < 0.9) return 0
  return s.since < 1.4 ? (s.since - 0.9) / 0.5 : null
}

// Boxes that stand in the sun, because the shop does not know about them.
function Waiting({ s, skin, step, scale, most }) {
  const count = s.news.filter((n) => !n.known && !n.taken).reduce((n, x) => n + x.boxes, 0) + s.forgotten
  const show = Math.min(count, most)
  return (
    <g>
      {Array.from({ length: show }, (_, k) => <g key={k} transform={`translate(${(k - (show - 1) / 2) * step} 0) scale(${scale})`}>{skin === 'shop' ? <Box colour={goodsOf(s)} named={s.named} /> : <Coin />}</g>)}
      {count > most && <text x={(show * step) / 2 + 9} y="6" className="s-small">+{count - most}</text>}
    </g>
  )
}

function gateLine(sim, s, say) {
  if (s.thrown > 0) return { text: say.thrown, tone: 's-bad' }
  if (s.forgotten) return { text: say.forgotten(s.forgotten), tone: 's-bad' }
  if (sim.ask && s.news.length) return { text: say.stands }
  if (sim.ask) return s.leaves && { text: say.leaves[s.leaves.got], tone: { none: 's-bad', yes: 's-good' }[s.leaves.got] }
  const n = s.helper.at === 'office' && s.news.filter((x) => x.tries).sort((a, b) => a.due - b.due)[0]
  return n && n.due > sim.time ? { text: say.again(n.id, Math.ceil(n.due - sim.time)) } : null
}

function Office({ sim, L, skin }) {
  const say = words[skin]
  const shop = skin === 'shop'
  const fill = shop ? '#fffdf6' : '#fff'
  const head = shop ? YELLOW : '#dbe3ff'
  const Comes = shop ? Lorry : Buyer
  const address = (s) => (sim.how === 'poll' ? say.noAddress : say.address(s.i, s.named))
  if (L.tall) {
    const here = sim.shops.find((s) => lorry(sim, s) !== null)
    return (
      <g>
        <path d="M12 4h236q8 0 8 8v78h112q8 0 8 8v82q0 8-8 8H12q-8 0-8-8V12q0-8 8-8z" fill={fill} stroke={INK} strokeWidth="2.4" />
        <path d="M4 24V12q0-8 8-8h236q8 0 8 8v12z" fill={head} stroke={INK} strokeWidth="1.8" />
        <text x="130" y="19" className="s-small">{say.office}</text>
        <path d="M10 94H370" stroke={shop ? '#e2b987' : '#dbe3ff'} strokeWidth="3" />
        {here && <g><g transform={`translate(${64 - lorry(sim, here) * 120} 66) scale(${shop ? 1 : 0.95})`}><g transform={shop && here.leaves ? 'scale(-1 1)' : undefined}><Comes colour={goodsOf(here)} full={sim.ask && here.leaves?.got !== 'yes'} /></g></g>{lorry(sim, here) < 0.6 && <text x="176" y="66" className="s-small">{`${say.lorry} ${nameOf(here, skin)}`}</text>}</g>}
        {sim.shops.map((s) => {
          const at = L.gates[s.i]
          const v = gateLine(sim, s, say)
          return (
            <g key={s.i} transform={`translate(${at.x} ${at.y})`}>
              {!sim.ask && <Waiting s={s} skin={skin} step={sim.shops.length === 3 ? 27 : 31} scale={0.85} most={sim.shops.length === 3 ? 3 : 4} />}
              <text y="32" className="s-small">{address(s)}</text>
              {v && <text y="48" className={`s-small ${v.tone ?? ''}`}>{v.text}</text>}
            </g>
          )
        })}
      </g>
    )
  }
  const T = L.top
  const H = L.box[1] - 2 * T
  return (
    <g>
      <rect x="6" y={T} width={L.office} height={H} rx="9" fill={fill} stroke={INK} strokeWidth="2.4" />
      <path d={`M6 ${T + 28}v-19q0-9 9-9h${L.office - 18}q9 0 9 9v19z`} fill={head} stroke={INK} strokeWidth="1.8" />
      <text x={6 + L.office / 2} y={T + 19.5} className="s-label" style={{ stroke: 'none' }}>{say.office}</text>
      {sim.shops.map((s) => {
        const at = L.gates[s.i]
        const v = gateLine(sim, s, say)
        const off = lorry(sim, s)
        const right = L.office - 72
        return (
          <g key={s.i} transform={`translate(${at.x} ${at.y})`}>
            {s.i > 0 && <path d={`M6 ${-L.cell / 2}H${L.office - 6}`} stroke={shop ? '#e2b987' : '#dbe3ff'} strokeWidth="3" />}
            {off !== null && <g transform={`translate(${58 - off * 120} -14)`}><g transform={shop && s.leaves ? 'scale(-1 1)' : undefined}><Comes colour={goodsOf(s)} full={sim.ask && s.leaves?.got !== 'yes'} /></g></g>}
            {!sim.ask && <g transform={`translate(${right} -12)`}><Waiting s={s} skin={skin} step={30} scale={0.95} most={3} /></g>}
            <text x={L.office / 2} y="34" className="s-small">{address(s)}</text>
            {v && <text x={L.office / 2} y="52" className={`s-small ${v.tone ?? ''}`}>{v.text}</text>}
          </g>
        )
      })}
    </g>
  )
}

export function Stage({ sim, skin, step, tall }) {
  const L = layout(tall, sim)
  return (
    <svg viewBox={`0 0 ${L.box[0]} ${L.box[1]}`} role="img" aria-label={step.title}>
      <Office {...{ sim, L, skin }} />
      {sim.shops.map((s) => <Shop key={s.i} {...{ sim, s, L, skin }} />)}
      {sim.shops.map((s) => <Street key={s.i} {...{ sim, s, L, skin }} />)}
    </svg>
  )
}
