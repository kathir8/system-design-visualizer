import { along, buildingCell, cabinetCell, cabinetParts, cupboardCell, grid, inBuilding, layout, levelCell, levelRows, page, placeHelpers, placePeople, rowsOf, shelfCell, wayIn } from './places.js'
import { CLASS, FILES, KIDS, NAMES, SHOW, words } from './words.js'
import { BLUE, Coins, Cross, GREEN, GREY, INK, Link, Mouse, Note, Painting, Person, Phone, RED, Say, Slip, Txt, YELLOW, COIN } from './art.jsx'

const HELPER = [YELLOW, '#55c4b0']

export function Stage({ sim, skin, step, tall, change }) {
  const L = layout(sim, tall)
  const see = { L, sim, skin, machine: skin === 'computer', say: words[skin] }
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role={change ? 'group' : 'img'} aria-label={step?.title}>
      {L.hall ? <Hall {...see} /> : <Shop {...see} />}
      {sim.curtain > 0 && (
        <g opacity={sim.curtain}>
          <rect width={L.W} height={L.H} fill="#eef1fa" />
          <Txt x={L.W / 2} y={L.H / 2} s={tall ? 17 : 24}>{see.say.again}</Txt>
        </g>
      )}
    </svg>
  )
}

const keyOf = (sim, machine, item) => `${(machine && sim.cfg.files ? FILES : NAMES)[item.pic]}-${item.id}`
const fileOf = (sim, machine, pic) => (machine && sim.cfg.files ? FILES[pic] : undefined)
const Box = ({ x, y, w, h, machine, r = 4, ...more }) => <rect x={x} y={y} width={w} height={h} rx={machine ? r + 8 : r} stroke={INK} strokeWidth="2.200" {...more} />

// ---- the shop with its rooms

function Shop(see) {
  const { L, sim, machine, say } = see
  const { cfg, place } = sim
  const people = placePeople(L, sim)
  const helpers = placeHelpers(L, sim)
  const inside = machine ? '#edf0fb' : '#fff6e3'
  return (
    <g>
      {place === 'store' && <Road {...see} />}
      {L.rooms.map((r, i) => <Box key={i} {...r} machine={machine} fill={inside} />)}
      {L.rooms.map((r, i) => (
        <g key={i}>
          <Txt x={L.name[i].x} y={L.name[i].y} s={L.tall ? (place === 'store' ? 12 : 14) : 17}>{`${say.room} ${i + 1}`}</Txt>
          {/* The desk where people are served. */}
          {L.tall
            ? <path d={`M${L.head[i].x - 20} ${r.y}h40`} stroke={machine ? BLUE : '#c98a4b'} strokeWidth="7" />
            : <path d={`M${r.x} ${L.home[i].y - 26}v52`} stroke={machine ? BLUE : '#c98a4b'} strokeWidth="8" />}
        </g>
      ))}
      {place === 'book' && <Glued {...see} />}
      {place === 'cupboard' && <Cupboards {...see} />}
      {place === 'cabinet' && (cfg.show ? <ShowList {...see} /> : <Cabinet {...see} />)}
      {place === 'store' && <Storehouse {...see} />}
      {place === 'block' && <Boxes {...see} />}
      {!['book', 'block'].includes(place) && !cfg.show && <Register {...see} />}
      {helpers.map((h) => <Helper key={h.r} {...see} h={h} />)}
      {[...people].sort((a, b) => a.y - b.y).map((v) => <Visitor key={v.p.id} {...see} v={v} />)}
      {helpers.map((h) => <HelperSays key={h.r} {...see} h={h} />)}
      {place === 'store' && <Flights {...see} />}
      {people.filter((v) => v.p.phase === 'line').map((v) => <Wish key={v.p.id} {...see} v={v} />)}
    </g>
  )
}

// The helper of a room. In the computer view the server itself stands still, and the thing it sends moves.
function Helper({ L, sim, machine, say, h }) {
  const s = h.s?.n
  const k = L.tall ? 0.78 : 1.28
  const hand = h.hand && (h.hand.note ? <Note k={0.9} /> : <Painting {...h.hand} machine={machine} file={fileOf(sim, machine, h.hand.pic)} k={L.tall ? 0.7 : 0.62} />)
  if (machine) {
    const home = L.spot(h.r, sim.place === 'block' && h.r === 0 ? 'box' : 'home')
    const carries = sim.busyMoving && !h.s
    const away = !carries && Math.hypot(h.x - home.x, h.y - home.y) > 6
    return (
      <g>
        <g transform={`translate(${home.x} ${home.y}) scale(${k})`}>
          <rect x="-17" y="-18" width="34" height="36" rx="5" fill={h.s ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="2.200" />
          <path d="M-10-8h13M-10 0h13M-10 8h13" stroke={INK} strokeWidth="2.600" strokeLinecap="round" /><path d="M10-8h.1M10 0h.1M10 8h.1" stroke={GREEN} strokeWidth="4.500" strokeLinecap="round" />
        </g>
        {(away || (hand && !carries)) && (
          <g transform={`translate(${h.x} ${h.y + (hand && !away ? 4 : 0)}) scale(${k})`}>
            {hand ?? <g><circle r="11" fill={YELLOW} stroke={INK} strokeWidth="1.800" /><path d={h.s.none ? 'M-4-4l8 8M4-4l-8 8' : 'M-5 0H5M1-4l4 4-4 4'} stroke={h.s.none ? RED : INK} strokeWidth="2.600" fill="none" strokeLinecap="round" /></g>}
          </g>
        )}
      </g>
    )
  }
  return (
    <g transform={`translate(${h.x} ${h.y})`}>
      <g transform={`scale(${k})`}><Person staff={HELPER[h.r]} look={h.r ? 'boy' : 'long'} /></g>
      {hand && <g transform={`translate(${12 * k} ${7 * k}) scale(${k})`}>{hand}</g>}
      {sim.place === 'book' && !L.tall && ['copy', 'glue'].includes(s) === false && !h.s && <Txt y="42" s={15} c="s-line">{say.leela}</Txt>}
    </g>
  )
}

function HelperSays({ L, sim, machine, say, h }) {
  const s = h.s?.n
  const home = L.home[h.r]
  const last = sim.rooms[h.r].line[0]
  const none = h.s?.none || (s === 'give' && sim.rooms[h.r].job.steps.some((x) => x.none)) || (last?.failed && last.go)
  const text = s === 'full' ? say.full : s === 'yes' ? say.yes : none ? (last?.why === 'full' ? say.full : say.none) : null
  if (text && (L.tall || h.x < 450)) {
    const at = L.tall ? sim.place === 'cabinet' ? { x: h.r ? 143 : 71, y: home.y + 34 } : { x: home.x + (h.r ? -1 : 1) * 54, y: home.y - 2 } : { x: (s === 'back' ? h.x : home.x) + 70, y: h.y + (machine ? 0 : -8) }
    return <Say {...at} lines={[text]} s={L.tall ? 13 : 16} c={s === 'yes' ? 's-good' : 's-bad'} edge={s === 'yes' ? GREEN : RED} />
  }
  if (s === 'slip') {
    const at = L.tall ? { x: home.x + (h.r ? -8 : 8), y: home.y + 36 } : { x: home.x + 46, y: home.y + 6 }
    return <g transform={`translate(${at.x} ${at.y}) scale(${L.tall ? 0.95 : 1.250})`}>{machine ? <g><rect x="-13" y="-13" width="26" height="26" rx="7" fill="#fff" stroke={INK} strokeWidth="1.600" /><Link k={0.9} /></g> : <Slip />}</g>
  }
  if (s === 'paint') {
    // Mala paints on her own copy. Nobody paints in the storehouse.
    const t = sim.rooms[h.r].job.t / h.s.d
    const at = L.tall ? { x: 58, y: 172 } : { x: 400, y: 98 }
    return (
      <g transform={`translate(${at.x} ${at.y})`}>
        <Painting pic={last.pic} copy machine={machine} k={L.tall ? 1.5 : 2} />
        <g transform={`scale(${L.tall ? 1.5 : 2})`}><circle cx="-10" cy="-7" r={5 * Math.min(1, t * 1.3)} fill="#ff9d00" stroke={INK} strokeWidth="1" />{t < 0.95 && <path d={`M${-8 + Math.sin(t * 40) * 3} -5l14 14`} stroke="#7a4a21" strokeWidth="3" strokeLinecap="round" />}</g>
      </g>
    )
  }
  return null
}

// ---- people who come

function Visitor({ L, sim, machine, v }) {
  const { p, x, y } = v
  const k = L.k
  const slip = p.slip && !p.got && !p.failed
  const thing = p.hand && !p.hand.note
  const inside = x > 14 && x < L.W - 14 && y > 14
  const file = p.hand && fileOf(sim, machine, p.hand.pic)
  const right = !(p.room === 1 && L.tall && !L.hall) // the hand that has free space
  const front = !L.tall || L.hall // people stand beside each other, so a painting is held in front
  return (
    <g transform={`translate(${x} ${y})`} data-who={p.id}>
      <g transform={`scale(${k})`}>
        {machine ? (
          <Phone bad={p.failed} good={p.got && !p.failed}>
            {p.failed ? <Cross r={5} />
              : p.hand?.note ? <Note k={0.75} />
                : thing ? <g><Painting {...p.hand} machine file={file} k={0.44} />{slip && <g transform="translate(0 8)"><Link k={0.6} /></g>}</g>
                  : slip ? <Link k={0.85} old={p.old} />
                    : p.got ? <path d="M-6 0l4 5 8-9" stroke={GREEN} strokeWidth="3.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      : !inside ? null // no word is cut at the edge
                      : p.kind === 'ask' ? <Txt y="6" s={17}>?</Txt>
                        : sim.place === 'block' ? <Txt y="5" s={14}>{p.pic + 1}</Txt>
                          : <Painting pic={p.pic ?? p.item % 6} machine file={fileOf(sim, machine, p.pic)} k={0.44} faint />}
          </Phone>
        ) : (
          <>
            <Person id={p.id} look={p.look} sad={p.failed} />
            {(thing || slip || p.hand) && (
              <g transform={`translate(${front ? (thing ? 3 : 12) : right ? 12 : -12} ${thing && front ? 8 : 6})`}>
                {thing && <Painting {...p.hand} k={0.56} />}
                {p.hand?.note && <Note k={0.8} />}
                {slip && <g transform={thing ? `translate(${front ? -17 : -20} 2)` : undefined}><Slip k={0.85} old={p.old} /></g>}
              </g>
            )}
            {p.failed && !thing && <g transform={`translate(${right ? 12 : -12} 7)`}><circle r="8.500" fill="#fff" stroke={RED} strokeWidth="2" /><Cross r={3.5} w={2.600} /></g>}
          </>
        )}
      </g>
      {!passing(sim, p) && <Name {...{ L, p, right }} />}
    </g>
  )
}

// Somebody on the way out walks beside this one. A word would be covered.
const passing = (sim, p) => p.phase === 'line' && sim.people.some((x) => x.phase === 'out' && x.room === p.room && Math.abs(x.q - p.q) < 2)

// Only a few people have a name in the story. It is shown while they stand in front of the room, or at the window.
function Name({ L, p, right }) {
  if (!p.name || (p.phase === 'line' ? p.q > 1.2 || p.q < 0 : p.phase === 'out' ? p.q > 1.4 : !p.old && !(p.phase === 'window' && p.refused))) return null
  if (L.tall) {
    const side = right ? 1 : -1
    const asks = p.phase === 'line' && !['ask', 'save'].includes(p.kind) && !p.got && !p.failed && !p.hand && !p.slip && p.q <= 0.6 // the bubble with the wish stands there
    if (p.phase !== 'line' && p.phase !== 'out') return p.p < -1.5 || (p.p > 0.3 && p.p < 1.9) ? null : <Txt x={-14} y={4} s={13} c="s-line" textAnchor="end">{p.name}</Txt>
    if (p.phase === 'line') return <Txt x={side * (p.hand || p.failed ? 25 : 14)} y={asks ? -19 : 4} s={13} c="s-line" textAnchor={right ? 'start' : 'end'}>{p.name}</Txt>
    return null
  }
  if (p.room && p.phase === 'out') return null // there is no free space below it
  if (['lane', 'backlane'].includes(p.phase) && (p.p < -1.8 || p.p > 0.5) && !(p.side > 0)) return null
  return <Txt x={p.phase === 'line' && p.q < 0.5 ? 0 : -10} y={37} s={15} c="s-line">{p.name}</Txt>
}

// What the first one in the line asks for.
function Wish({ L, sim, machine, say, v }) {
  const { p, x, y } = v
  const { line } = sim.rooms[p.room]
  if (p.q > 0.6 || line[0] !== p) {
    // Grandpa has only a small question. He asks it from the first moment on.
    if (p.kind !== 'ask' || !p.name || line[1] !== p || p.q > 1.5) return null
  }
  if (p.got || p.failed || p.hand || p.slip || p.kind === 'save') return null
  if (p.kind !== 'ask' && passing(sim, p)) return null
  const mind = p.kind === 'ask' || (sim.place === 'block' && !machine)
  if (p.kind === 'ask') {
    const lines = p.name ? say.ask : say.askShort
    return <Say x={L.tall ? 192 : 116} y={L.tall ? 78 : y - 66} lines={lines} s={L.tall ? 13 : 15.500} fill="#fff7d6" />
  }
  if (sim.place === 'block') return <Say x={x + (L.tall ? (p.room ? -42 : 42) : 0)} y={L.tall ? y - 4 : y - 48} lines={[`${say.page} ${p.pic + 1}`]} s={L.tall ? 12 : 14} />
  if (machine || mind) return null
  const at = L.tall ? { x: x + (p.room ? -27 : 27), y: y - 2 } : { x, y: y - 50 }
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <rect x={L.tall ? -15 : -23} y={L.tall ? -13 : -19} width={L.tall ? 30 : 46} height={L.tall ? 26 : 38} rx="8" fill="#fff" stroke={INK} strokeWidth="1.500" strokeDasharray="4 3" />
      <Painting pic={p.pic ?? p.item % 6} k={L.tall ? 0.52 : 0.8} faint copy />
    </g>
  )
}

// ---- the register

function Register({ L, sim, machine, say }) {
  const R = L.register
  const { cols, rows } = R
  const s = L.tall ? 11.500 : 13
  const store = sim.place === 'store'
  const text = (id) => {
    const item = { id, pic: sim.pics[id] }
    if (store) return keyOf(sim, machine, item)
    const name = KIDS[item.pic]
    return machine ? `${name.toLowerCase()}: ${NAMES[item.pic]}` : `${name}: ${NAMES[item.pic]}`
  }
  const jobs = sim.rooms.map((r) => r.job).filter(Boolean)
  const hot = (id) => jobs.some((j) => {
    const n = j.steps[j.i]?.n
    return n === 'read' && j.who && (sim.find(j.who)?.id === id || j.who.item === id)
  }) || (id === sim.lines.at(-1) && jobs.some((j) => j.i < 3 && ['walk', 'cross'].includes(j.steps[j.i]?.n) && j.steps[j.i].hand))
  const { shown, more } = page(sim.lines, hot, rows * cols)
  const cells = more ? [null, ...shown] : shown
  const top = L.tall ? 19 : 4
  const h = (R.h - top - 3) / rows
  return (
    <g>
      <Box {...R} machine={machine} r={3} fill={machine ? '#fff' : '#fffdf4'} />
      {L.tall
        ? <Txt x={R.x + R.w / 2} y={R.y + 14} s={13.500}>{say.register}</Txt>
        : <Txt x={R.x - 38} y={R.y + R.h / 2 + 5} s={16}>{say.register}</Txt>}
      {Array.from({ length: cols - 1 }, (_, i) => <path key={i} d={`M${R.x + (i + 1) * R.w / cols} ${R.y + (L.tall ? 19 : 0)}v${R.h - (L.tall ? 19 : 0)}`} stroke={machine ? GREY : INK} strokeWidth="1.600" />)}
      {cells.map((id, i) => {
        const x = R.x + Math.floor(i / rows) * (R.w / cols)
        const y = R.y + top + (i % rows) * h
        if (id === null) return <Txt key="more" x={x + (L.tall ? 5 : 8)} y={y + h * 0.76} s={s} textAnchor="start" c="s-soft">{`+ ${more} more`}</Txt>
        return (
          <g key={id}>
            {hot(id) && <rect x={x + 2} y={y} width={R.w / cols - 4} height={h} fill={YELLOW} />}
            <Txt x={x + (L.tall ? 5 : 8)} y={y + h * 0.76} s={s} textAnchor="start">{text(id)}</Txt>
          </g>
        )
      })}
    </g>
  )
}

// Step 1: the paintings are glued into the register, and it gets thicker with each one.
function Glued({ L, sim, machine, say }) {
  const n = sim.items.length
  const each = L.tall ? 15 : 28
  const w = L.tall ? 128 : 230
  const { x, y } = L.book
  const h = 14 + n * each
  const job = sim.rooms[0].job
  const works = ['glue', 'copy'].includes(job?.steps[job.i]?.n)
  const name = <Txt x={x} y={y + (machine ? (L.tall ? 25 : 32) : L.tall ? 15 : 27)} s={L.tall ? 14 : 18}>{say.register}</Txt>
  if (machine) {
    const e = 10
    const h = 18 + (n ? n + 0.5 : 0) * each
    return (
      <g>
        <path d={`M${x - w / 2} ${y - h - 12}v${h + 12}a${w / 2} ${e} 0 0 0 ${w} 0v${-h - 12}`} fill={works ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="2.400" />
        <ellipse cx={x} cy={y - h - 12} rx={w / 2} ry={e} fill="#fff" stroke={INK} strokeWidth="2.400" />
        {sim.items.map((item, i) => <g key={item.id} transform={`translate(${x + (i % 2 ? 1 : -1) * w * 0.22} ${y - (L.tall ? 16 : 24) - i * each})`}><Painting pic={item.pic} machine k={L.tall ? 0.74 : 1.100} /></g>)}
        {name}
      </g>
    )
  }
  return (
    <g>
      <path d={`M${x - w / 2 - 8} ${y + 3}h${w + 16}M${x - w / 2 + 8} ${y + 3}v${L.tall ? 14 : 30}M${x + w / 2 - 8} ${y + 3}v${L.tall ? 14 : 30}`} stroke="#7a4a21" strokeWidth={L.tall ? 5 : 8} strokeLinecap="round" />
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx="3" fill="#fffdf4" stroke={INK} strokeWidth="2" />
      {sim.items.map((item, i) => {
        const at = y - 7 - (i + 1) * each
        return (
          <g key={item.id}>
            <path d={`M${x - w / 2 + 3} ${at + each}h${w - 6}`} stroke={GREY} strokeWidth="1.300" />
            <g transform={`translate(${x + (i % 2 ? 1 : -1) * w * 0.2} ${at + each / 2}) scale(1 .8)`}><Painting pic={item.pic} k={L.tall ? 0.46 : 0.8} /></g>
          </g>
        )
      })}
      <rect x={x - w / 2 - 5} y={y - h - 6} width={w + 10} height="8" rx="3" fill={works ? YELLOW : '#b5452f'} stroke={INK} strokeWidth="1.800" />
      <rect x={x - w / 2 - 5} y={y - 6} width={w + 10} height="8" rx="3" fill="#b5452f" stroke={INK} strokeWidth="1.800" />
      {name}
    </g>
  )
}

// ---- cupboards, cabinet, boxes

const wants = (sim, r) => {
  const job = sim.rooms[r]?.job
  return job ? { n: job.steps[job.i]?.n, pic: job.pic, who: job.who } : {}
}

function Cupboards({ L, sim, machine, say }) {
  const age = sim.clock - sim.miceAt
  return L.cupboards.map((c, r) => {
    const now = wants(sim, r)
    const open = ['open', 'see', 'put'].includes(now.n)
    const broken = r === 0 && age < 7
    const n = sim.items.filter((x) => x.room === r).length
    const g = grid(c, c.cols, Math.ceil(sim.cap / c.cols))
    return (
      <g key={r}>
        <Box {...c} machine={machine} fill={broken ? '#fde3e0' : open ? '#fff0c2' : machine ? '#fff' : '#e8c9a0'} stroke={broken ? RED : INK} strokeWidth={open || broken ? 3.200 : 2} />
        {Array.from({ length: Math.ceil(sim.cap / c.cols) - 1 }, (_, i) => <path key={i} d={`M${c.x + 3} ${c.y + (i + 1) * g.h}h${c.w - 6}`} stroke={machine ? GREY : '#7a4a21'} strokeWidth="2" />)}
        {sim.items.filter((x) => x.room === r).map((item) => {
          const at = cupboardCell(L, sim, item)
          return <g key={item.id} transform={`translate(${at.x} ${at.y})`}><Painting pic={item.pic} machine={machine} k={at.k} /></g>
        })}
        {n >= sim.cap && <Say x={c.x + c.w / 2} y={c.y + c.h - (L.tall ? 12 : 14)} lines={[say.full]} s={L.tall ? 13 : 16} c="s-bad" edge={RED} />}
        {broken && <Trouble {...{ L, machine, age }} box={c} />}
      </g>
    )
  })
}

// Mice in the shop, broken disks in the computer.
function Trouble({ L, machine, age, box }) {
  const n = 3
  const k = L.tall ? 0.9 : 1.300
  return Array.from({ length: n }, (_, i) => {
    const x = box.x + (0.22 + 0.28 * i) * box.w + (machine ? 0 : Math.sin(age * 3 + i * 2) * box.w * 0.06)
    const y = box.y + box.h * (0.4 + 0.2 * (i % 2)) + 6
    return <g key={i} transform={`translate(${x} ${y})`}>{machine ? <Cross r={9 * k} w={4.500} /> : <Mouse k={k} />}</g>
  })
}

function Cabinet({ L, sim, machine, say }) {
  const { cfg, moving, cap } = sim
  const busy = sim.user === null ? {} : wants(sim, sim.user)
  const deep = cfg.deep
  const order = ['drawer', 'folder', 'small', 'put', 'see']
  const stage = busy.n ? order.indexOf(busy.n) : -1
  const age = sim.clock - sim.miceAt
  const broken = sim.place === 'cabinet' && age < 7
  const one = (box, each, items, full, title) => (
    <g>
      <Box {...box} machine={machine} fill={broken ? '#fde3e0' : machine ? '#fff' : '#e8c9a0'} stroke={broken ? RED : INK} strokeWidth={broken ? 3.200 : 2.200} />
      {[5, 0, 3, 2, 4, 1].map((pic) => {
        const { D, F } = cabinetParts(box, pic, L.tall)
        const mine = busy.pic === pic
        const c = CLASS[pic]
        const inDrawer = stage >= 0 && CLASS[busy.pic] === c
        return (
          <g key={pic}>
            <rect x={F.x} y={F.y} width={F.w} height={F.h} rx={machine ? 8 : 3} fill={mine && stage >= 1 ? YELLOW : inDrawer ? '#fff0c2' : machine ? '#edf0fb' : '#fff6e3'} stroke={INK} strokeWidth={mine && stage >= 1 ? 2.600 : 1.300} />
            {F.x < D.x + 8 && <Txt x={D.x + 8} y={D.y + (L.tall ? 13 : 18)} s={L.tall ? 12.500 : 15} textAnchor="start" c={inDrawer ? 's-good' : ''}>{machine ? `${say.cls}${c}/` : `${say.cls} ${c}`}</Txt>}
            {F.x < D.x + 8 && D.y > box.y + 5 && <path d={`M${D.x} ${D.y}h${D.w}`} stroke={INK} strokeWidth="1.800" />}
            <Txt x={F.x + 5} y={F.y + (L.tall ? 11.500 : 15)} s={L.tall ? 11.500 : 13} textAnchor="start">{machine ? `${KIDS[pic].toLowerCase()}/${deep && !L.tall ? 'may/' : ''}` : `${KIDS[pic]}${deep && !L.tall ? ', May' : ''}`}</Txt>
            {deep && mine && stage >= 2 && <rect x={F.x + F.w * 0.1} y={F.y + (L.tall ? 14 : 20)} width={F.w * 0.8} height={F.h - (L.tall ? 16 : 24)} rx="3" fill="#fff" stroke={GREEN} strokeWidth="2.600" />}
          </g>
        )
      })}
      {items.map((item) => {
        const at = cabinetCell(box, item, each, L.tall)
        return <g key={item.id} transform={`translate(${at.x} ${at.y})`}><Painting pic={item.pic} machine={machine} k={deep ? at.k * 0.75 : at.k} /></g>
      })}
      {full && <Say {...(title ? { x: box.x + box.w / 2, y: title } : { x: box.x + box.w - (L.tall ? 27 : 34), y: box.y + (L.tall ? 13 : 15) })} lines={[say.full]} s={L.tall ? 13 : 17} c="s-bad" edge={RED} />}
      {broken && <Trouble {...{ L, machine, age }} box={box} />}
    </g>
  )
  const path = () => {
    if (stage < 0 || cfg.bigger) return null
    const parts = machine ? [`class${CLASS[busy.pic]}`, `/${KIDS[busy.pic].toLowerCase()}`, ...(deep ? ['/may'] : []), `/${NAMES[busy.pic]}.jpg`] : [`Class ${CLASS[busy.pic]}`, ` › ${KIDS[busy.pic]}`, ...(deep ? [' › May'] : []), ` › ${NAMES[busy.pic]}`]
    const shown = stage < 2 ? stage + 1 : stage === 2 ? 3 : parts.length
    return <Txt x={L.path.x} y={L.path.y} s={L.tall ? 14 : 17} c="s-line">{parts.slice(0, shown).join('')}</Txt>
  }
  if (!cfg.bigger) return <g>{one(L.single, cap / 6, sim.items, sim.items.length >= cap)}{path()}</g>
  const early = moving && !moving.done
  const each = cfg.cap / 6
  const [from, to] = [sim.items.slice(early ? moving.n : 0), sim.items.slice(0, early ? moving.n : 0)]
  const fly = early && moving.lead >= 1 && sim.items[moving.n]
  return (
    <g>
      {!moving?.done && one(L.small, each, fly ? from.slice(1) : from, sim.items.length >= cap && !(moving?.n > 0), L.small.y - (L.tall ? 10 : 17))}
      {moving && one(L.big, cfg.bigCap / 6, moving.done ? sim.items : to, moving.done && sim.items.length >= cap, L.big.y - (L.tall ? 10 : 15))}
      {early && <Txt x={L.big.x + L.big.w / 2} y={L.big.y - 7} s={L.tall ? 13 : 16} c="s-line">{say.bigger}</Txt>}
      {fly && machine && (() => {
        const a = cabinetCell(L.small, fly, each, L.tall)
        const at = along([a, cabinetCell(L.big, fly, cfg.bigCap / 6, L.tall)], moving.t)
        return <g transform={`translate(${at.x} ${at.y})`}><Painting pic={fly.pic} machine k={a.k} /></g>
      })()}
      {path()}
    </g>
  )
}

// The one list that both helpers write.
function ShowList({ L, sim, machine, say }) {
  const c = L.single
  const user = sim.user
  const now = user === null ? {} : wants(sim, user)
  const open = ['drawer', 'folder', 'reads', 'adds'].indexOf(now.n)
  const top = L.tall ? 42 : 66
  const row = (c.h - top - (L.tall ? 8 : 16)) / 8
  const s = L.tall ? 13.500 : 18
  const adding = now.n === 'adds'
  const t = adding ? sim.rooms[user].job.t / 1.1 : 0
  const mark = L.tall ? 12 : 16
  return (
    <g>
      <Box {...c} machine={machine} fill={machine ? '#fff' : '#e8c9a0'} />
      <Box x={c.x + 7} y={c.y + 6} w={c.w - 14} h={c.h - 12} machine={machine} r={2} fill={open >= 0 ? '#fff0c2' : machine ? '#edf0fb' : '#f3e0c4'} strokeWidth={open >= 0 ? 2.800 : 1.400} />
      <Txt x={c.x + c.w / 2} y={c.y + (L.tall ? 21 : 30)} s={L.tall ? 14 : 18} c={open >= 1 ? 's-good' : ''}>{say.show}</Txt>
      <rect x={c.x + 16} y={c.y + (L.tall ? 27 : 38)} width={c.w - 32} height={c.h - (L.tall ? 38 : 54)} rx="2" fill="#fff" stroke={INK} strokeWidth="1.600" opacity={open >= 1 ? 1 : 0.8} />
      <Txt x={c.x + c.w / 2} y={c.y + (L.tall ? 40 : 58)} s={s - 1} c="s-soft">{say.school}</Txt>
      {[...sim.show, ...(adding ? [user] : [])].map((who, i) => {
        const y = c.y + top + (i + 0.76) * row
        const fresh = now.n === 'reads' && i === sim.show.length - 1 && who !== user
        const text = SHOW[i % SHOW.length]
        const mine = adding && i === sim.show.length
        return (
          <g key={i}>
            {(fresh || mine) && <rect x={c.x + 18} y={y - row * 0.72} width={c.w - 36} height={row * 0.94} fill={fresh ? '#a8ecd3' : YELLOW} />}
            <circle cx={c.x + 28} cy={y - s * 0.34} r={mark / 2.300} fill={HELPER[who]} stroke={INK} strokeWidth="1.200" />
            <Txt x={c.x + 40} y={y} s={s} textAnchor="start">{mine ? text.slice(0, Math.ceil(t * text.length)) : text}</Txt>
          </g>
        )
      })}
    </g>
  )
}

function Boxes({ L, sim, machine, say }) {
  const b = L.boxes
  const g = grid(b, b.cols, 16 / b.cols)
  const job = sim.rooms[0].job
  const s = job?.steps[job.i]
  const open = s?.box
  const from = L.spot(0, 'box')
  const h2 = sim.rooms[1].job
  const ask = h2?.steps[h2.i]
  const back = s?.n === 'pass'
  const [p2, p1] = [L.spot(1, 'hatch'), L.spot(0, 'hatch')]
  const gate = L.tall ? { x: 139, y: 160 } : { x: 330, y: 240 }
  const moving = ask?.n === 'ask' ? along([p2, gate, p1], h2.t / 0.5) : ask?.n === 'waits' ? (back ? null : p1) : null
  const note = back ? along([p1, gate, p2], job.t / 0.5) : null
  const floor = machine ? '#edf0fb' : '#fff6e3'
  // The way to the open box goes between the other boxes, so that no number is covered.
  const box = g.at(open ?? 0)
  const side = box.x + ((open ?? 0) % b.cols === b.cols - 1 ? -1 : 1) * (g.w / 2)
  const middle = b.y + g.h
  const reach = L.tall ? `M${from.x} ${from.y + 14}L${side} ${b.y}V${box.y}` : `M${from.x + 16} ${from.y}L${b.x} ${middle}H${box.x}`
  return (
    <g>
      {L.tall && <g><Box x={4} y={218} w={372} h={238} machine={machine} fill={floor} /><path d={`M5 188h128v32h-128z M5 219h16v14h-16z`} fill={floor} /><path d="M4 186v52M134 186v32" stroke={INK} strokeWidth="2.200" /></g>}
      {sim.cfg.patience && (
        <g>
          <path d={L.tall ? 'M142 212H374' : 'M402 206H848'} stroke={machine ? GREY : '#7a4a21'} strokeWidth="9" strokeDasharray={machine ? '14 8' : undefined} />
          <Txt x={L.tall ? 330 : 625} y={L.tall ? 199 : 232} s={L.tall ? 13 : 16} c="s-line">{L.tall && machine ? 'Not connected' : say.wall}</Txt>
        </g>
      )}
      {Array.from({ length: 16 }, (_, i) => {
        const at = g.at(i)
        const on = open === i
        const changed = on && ['boxchange', 'boxclose'].includes(s.n)
        const w = g.w - 8
        const hh = g.h - 8
        return (
          <g key={i} transform={`translate(${at.x} ${at.y})`}>
            <rect x={-w / 2} y={-hh / 2} width={w} height={hh} rx={machine ? 9 : 3} fill={on ? YELLOW : machine ? '#fff' : '#e8c9a0'} stroke={INK} strokeWidth={on ? 3 : 1.600} />
            <Txt y={-hh / 2 + (L.tall ? 14 : 19)} s={L.tall ? 13 : 16}>{i + 1}</Txt>
            {on ? <g transform={`translate(0 ${hh * 0.16})`}><rect x={-w * 0.32} y={-hh * 0.24} width={w * 0.64} height={hh * 0.5} fill="#fff" stroke={INK} strokeWidth="1.400" /><path d={`M${-w * 0.24} ${-hh * 0.1}h${w * 0.48}`} stroke={GREY} strokeWidth="2.400" /><path d={`M${-w * 0.24} ${hh * 0.08}h${w * 0.48}`} stroke={changed ? GREEN : GREY} strokeWidth={changed ? 4 : 2.400} /></g>
              : <path d={machine ? `M${-w * 0.2} ${hh * 0.12}h${w * 0.4}M${-w * 0.2} ${hh * 0.28}h${w * 0.4}` : `M-7 ${hh * 0.16}h14`} stroke={machine ? '#c9d1e8' : '#7a4a21'} strokeWidth="3.200" strokeLinecap="round" />}
          </g>
        )
      })}
      {open !== undefined && <path d={reach} stroke={INK} strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" fill="none" />}
      {moving && <g transform={`translate(${moving.x + (ask.n === 'waits' ? (L.tall ? 14 : 34) : 0)} ${moving.y})`}><circle r={L.tall ? 10 : 13} fill="#fff" stroke={INK} strokeWidth="1.800" /><Txt y={L.tall ? 5 : 6} s={L.tall ? 14 : 18}>?</Txt></g>}
      {note && <g transform={`translate(${note.x} ${note.y})`}><Note k={L.tall ? 0.9 : 1.200} /></g>}
    </g>
  )
}

// ---- the storehouse

function Road({ L, machine }) {
  const r = L.road
  return (
    <g>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={machine ? '#e4e9f8' : '#dfe2ec'} />
      <path d={L.tall ? `M0 ${r.y + 22}H380` : `M${r.x + 46} 0V480`} stroke="#fff" strokeWidth="3" strokeDasharray="14 12" />
    </g>
  )
}

function Worker({ L, machine, at, busy }) {
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      {machine
        ? <g><rect x="-12" y="-9" width="24" height="18" rx="6" fill={busy ? YELLOW : '#dbe3ff'} stroke={INK} strokeWidth="1.800" /><path d="M-6 0H6M2-4l4 4-4 4" stroke={INK} strokeWidth="2" fill="none" /></g>
        : <Person k={L.tall ? 0.56 : 0.86} staff="#8fa2e8" look="boy" />}
    </g>
  )
}

function Windows({ L, sim, machine }) {
  return L.stand.map((s, w) => (
    <g key={w}>
      {L.tall || L.hall
        ? <path d={`M${s.x - 15} ${L.hall ? L.wall : L.house.y}h30`} stroke={machine ? BLUE : '#c98a4b'} strokeWidth="7" />
        : <path d={`M${L.house.x} ${s.y - 22}v44`} stroke={machine ? BLUE : '#c98a4b'} strokeWidth="8" />}
      {!(w === 0 && sim.trip && !machine) && <Worker {...{ L, machine }} at={L.worker[w]} busy={sim.windows[w]} />}
    </g>
  ))
}

function Storehouse(see) {
  const { L, sim, machine, say } = see
  const night = sim.cfg.mice && sim.clock > sim.cfg.mice - 1.500 && sim.clock < sim.cfg.mice + 2.500
  return (
    <g>
      <Box {...L.house} machine={machine} fill={night ? '#aab2d6' : machine ? '#edf0fb' : '#fff6e3'} strokeWidth="2.600" />
      <Txt x={L.tall ? 323 : L.shelves.x + 102} y={L.tall ? (sim.cfg.copies ? 283 : 276) : 27} s={L.tall ? 13.500 : 16}>{night && L.tall ? say.night : say.house}</Txt>
      {night && !L.tall && <Txt x={619} y={245} s={13}>{say.night}</Txt>}
      {sim.cfg.copies ? <Buildings {...see} /> : <><Shelves {...see} /><List {...see} /></>}
      <Windows {...see} />
    </g>
  )
}

const opOf = (sim, item) => sim.windows.find((op) => op?.item?.id === item.id)
const stageOf = (op) => op?.stages[op.i]?.[0]

// The numbers of the shelves and the names of the versions. They stay in front of a painting that passes.
function ShelfWords({ L, sim, machine, say }) {
  if (!sim.cfg.shelf) return null
  const label = L.tall ? 15 : 24
  const g = grid(L.shelves, 1, rowsOf(sim))
  const fresh = sim.clock - sim.shelfAt < 1.600
  return (
    <g>
      {Array.from({ length: sim.shelves }, (_, i) => <Txt key={i} x={L.shelves.x + label / 2 - 2} y={L.shelves.y + (i + 1 - 0.36) * g.h - 2} s={L.tall ? 14 : 18} c={fresh && i === sim.shelves - 1 ? 's-good s-line' : 's-soft s-line'}>{i + 1}</Txt>)}
      {sim.cfg.versions && sim.items.filter((x) => x.id === 17).map((item) => {
        const at = shelfCell(L, sim, item)
        return (
          <g key={item.id} transform={`translate(${at.x} ${at.y})`}>
            <Txt x={0} y={at.k * 18 + (L.tall ? 11 : 20)} s={L.tall ? 12.500 : 14} c="s-line">{keyOf(sim, machine, item)}</Txt>
            {item.before && <Txt x={0} y={-at.k * 20 - (L.tall ? 1 : 4)} s={L.tall ? 12.500 : 14} c="s-line">{say.v[0]}</Txt>}
          </g>
        )
      })}
    </g>
  )
}

function Shelves({ L, sim, machine }) {
  const n = sim.cfg.shelf
  const rows = rowsOf(sim)
  const label = L.tall ? 15 : 24
  const g = grid({ ...L.shelves, x: L.shelves.x + label, w: L.shelves.w - label }, n, rows)
  const fresh = sim.clock - sim.shelfAt < 1.600
  return (
    <g>
      {Array.from({ length: sim.shelves }, (_, i) => {
        const y = L.shelves.y + (i + 1) * g.h - 2
        const last = fresh && i === sim.shelves - 1
        return (
          <g key={i}>
            {machine
              ? <rect x={L.shelves.x + label - 2} y={y - g.h + 4} width={L.shelves.w - label + 2} height={g.h - 5} rx="8" fill={last ? '#c8f0df' : '#fff'} stroke={last ? GREEN : INK} strokeWidth={last ? 3 : 1.600} />
              : <path d={`M${L.shelves.x + label - 3} ${y}h${L.shelves.w - label + 3}`} stroke={last ? GREEN : '#7a4a21'} strokeWidth={last ? 7 : 4.500} strokeLinecap="round" />}
          </g>
        )
      })}
      {sim.items.map((item) => {
        const at = shelfCell(L, sim, item)
        const on = sim.windows.some((op) => op?.item?.id === item.id && stageOf(op) === 'fetch')
        return (
          <g key={item.id} transform={`translate(${at.x} ${at.y})`}>
            {on && <rect x={-at.g.w / 2 + 1} y={-at.g.h / 2 + 2} width={at.g.w - 2} height={at.g.h - 5} rx="5" fill={YELLOW} />}
            {item.before && <g transform={`translate(${8 * at.k} ${-6 * at.k})`}><Painting pic={item.pic} machine={machine} k={at.k * (L.tall ? 0.62 : 0.74)} /></g>}
            <g transform={item.before ? `translate(${-6 * at.k} ${6 * at.k})` : undefined}><Painting pic={item.pic} sun={item.sun} machine={machine} file={fileOf(sim, machine, item.pic)} k={at.k * (item.before ? (L.tall ? 0.62 : 0.74) : 1)} /></g>
          </g>
        )
      })}
    </g>
  )
}

// The storehouse has its own list: which painting lies on which shelf.
function List({ L, sim, machine, say }) {
  const b = L.list
  const oneCol = L.tall
  const s = L.tall ? 12 : 13
  const top = L.tall ? 38 : L.hall ? 26 : 22
  const row = L.tall ? (L.hall ? 13.700 : 14) : 16
  const rows = Math.floor((b.h - top - 3) / row)
  const cols = oneCol ? 1 : 2
  const all = sim.items.filter((x) => x.listed).sort((x, y) => x.id - y.id)
  const isOn = (item) => sim.windows.some((op) => op?.item?.id === item.id && (stageOf(op) === 'list' || op.kind === 'put')) // two may ask for the same one
  const { shown, more } = page(all, isOn, rows * cols)
  const cells = more ? [null, ...shown] : shown
  return (
    <g>
      <rect x={b.x} y={b.y + (L.tall ? 20 : 0)} width={b.w} height={b.h - (L.tall ? 20 : 0)} rx="4" fill="#fff" stroke={INK} strokeWidth="1.600" />
      <Txt x={b.x + b.w / 2} y={b.y + (L.tall ? 34 : L.hall ? 18 : 16)} s={L.tall ? 12.500 : 14}>{L.tall ? say.listShort : say.list}</Txt>
      {cells.map((item, i) => {
        const x = b.x + Math.floor(i / rows) * (b.w / cols)
        const y = b.y + top + (i % rows) * row
        if (!item) return <Txt key="more" x={x + 6} y={y + row * 0.8} s={s} textAnchor="start" c="s-soft">{`+ ${more} more`}</Txt>
        return (
          <g key={item.id}>
            {isOn(item) && <rect x={x + 2} y={y + 1} width={b.w / cols - 4} height={row} fill={YELLOW} />}
            <Txt x={x + 6} y={y + row * 0.8} s={s} textAnchor="start">{keyOf(sim, machine, item)}</Txt>
            <Txt x={x + b.w / cols - 7} y={y + row * 0.8} s={s} textAnchor="end">{item.shelf + 1}</Txt>
          </g>
        )
      })}
    </g>
  )
}

function Buildings({ L, sim, machine }) {
  const age = sim.clock - sim.miceAt
  const shown = inBuilding(L, sim)
  return L.buildings.map((b, i) => {
    const bad = i === 1 && sim.empty
    const coming = sim.windows.filter((op) => op?.kind === 'put' && op.item.copies[i] && !sim.items.includes(op.item)).map((op) => op.item)
    return (
      <g key={i}>
        <Box {...b} machine={machine} fill={bad ? '#fde3e0' : '#fff'} stroke={bad ? RED : INK} strokeWidth={bad ? 3 : 1.800} />
        {[...shown, ...coming].filter((x) => x.copies[i]).map((item) => {
          const at = buildingCell(L, sim, item, i)
          const on = opOf(sim, item)?.from === i
          return <g key={item.id} transform={`translate(${at.x} ${at.y})`}>{on && <circle r={at.k * 30} fill={YELLOW} />}<Painting pic={item.pic} machine={machine} k={at.k} /></g>
        })}
        {bad && age < (sim.cfg.mend ?? 9) && <Trouble {...{ L, machine, age }} box={{ ...b, y: b.y + (L.tall ? 0 : 16), h: b.h - 16 }} />}
      </g>
    )
  })
}

// Paintings that are on the way inside the storehouse, and what the workers say.
function Flights({ L, sim, machine, say }) {
  const cell = (item, b) => (sim.cfg.copies ? buildingCell(L, sim, item, b) : sim.cfg.shelf ? shelfCell(L, sim, item) : levelCell(L, sim, item, levelsOf(sim)))
  const mend = sim.repair > 0 && sim.mending && inBuilding(L, sim).includes(sim.mending)
  const hidden = Math.max(0, sim.items.length - (L.tall ? 9 : 8)) // more paintings than places in the picture
  const names = sim.cfg.copies && sim.place === 'store' && L.buildings.map((b, i) => {
    const y = b.y + (L.tall ? b.h - 6 : 19)
    const empty = i === 1 && sim.empty
    return (
      <g key={`n${i}`}>
        <Txt x={hidden && L.tall ? b.x + 4 : b.x + b.w / 2} y={y} s={L.tall ? 13 : 15.500} textAnchor={hidden && L.tall ? 'start' : undefined} c={empty ? 's-bad s-line' : 's-line'}>{`${say.building} ${i + 1}`}</Txt>
        {hidden > 0 && !empty && <Txt x={b.x + b.w - 5} y={y} s={L.tall ? 12 : 14} textAnchor="end" c="s-soft s-line">{`+ ${hidden}`}</Txt>}
      </g>
    )
  })
  return (
    <g>
      {mend && (() => {
        const from = sim.items.indexOf(sim.mending) % 2 ? 0 : 2
        const at = along(L.tall ? [cell(sim.mending, from), cell(sim.mending, 1)] : [cell(sim.mending, from), ...wayIn(L, sim, cell(sim.mending, from), cell(sim.mending, 1)).slice(1)], sim.repair)
        return <g transform={`translate(${at.x} ${at.y})`}><Painting pic={sim.mending.pic} machine={machine} k={cell(sim.mending, 1).k} /></g>
      })()}
      {sim.windows.map((op, w) => {
        if (!op) return null
        const name = stageOf(op)
        const t = op.t / op.stages[op.i][1]
        const home = L.worker[w]
        const s = L.tall ? 12.500 : 15
        const say2 = { no: [say.old], later: say.later, done: [say.done] }[name]
        if (say2 && !(op.kind === 'again' && name !== 'done')) {
          const at = L.tall || L.hall ? { x: Math.max(30, home.x), y: home.y + (L.hall ? (L.tall ? 4 : 2) : 1) } : { x: home.x - 8, y: home.y - 32 }
          return <Say key={w} {...at} lines={say2} s={s} c={name === 'done' ? 's-good' : 's-bad'} edge={name === 'done' ? GREEN : RED} />
        }
        if (name === 'fetch') {
          const at = along(wayIn(L, sim, home, cell(op.item, op.from)).reverse(), t)
          return <g key={w} transform={`translate(${at.x} ${at.y})`}><Painting pic={op.item.pic} sun={op.item.sun} copy machine={machine} file={fileOf(sim, machine, op.item.pic)} k={Math.min(0.9, cell(op.item, op.from).k)} /></g>
        }
        if (name === 'place') {
          const target = cell(op.kind === 'again' ? op.old : op.item)
          const at = along(wayIn(L, sim, home, target), t)
          return <g key={w} transform={`translate(${at.x} ${at.y})`}><Painting pic={op.item.pic} sun={op.kind === 'again'} machine={machine} file={fileOf(sim, machine, op.item.pic)} k={Math.min(0.9, target.k)} /></g>
        }
        if (name.startsWith('copy')) {
          const b = +name[4]
          const target = cell(op.item, b)
          const at = along(wayIn(L, sim, home, target), t)
          return <g key={w} transform={`translate(${at.x} ${at.y})`}><Painting pic={op.item.pic} machine={machine} k={target.k} /></g>
        }
        return null
      })}
      {names}
      <ShelfWords {...{ L, sim, machine, say }} />
    </g>
  )
}

// ---- only the storehouse, with people in front of it

const levelsOf = (sim) => (sim.cfg.rule ? [0, 1, 2] : [sim.items[0]?.level ?? 0])

function Hall(see) {
  const { L, sim, machine, say } = see
  const { cfg } = sim
  const people = placePeople(L, sim)
  if (cfg.long) return <LongPicture {...see} />
  return (
    <g>
      <rect x="0" y={L.back - (L.tall ? 8 : 12)} width={L.W} height={L.wall - L.back + (L.tall ? 8 : 12)} fill={machine ? '#e4e9f8' : '#dfe2ec'} />
      <Box {...L.house} machine={machine} fill={machine ? '#edf0fb' : '#fff6e3'} strokeWidth="2.600" />
      {cfg.shelf ? <><Town {...see} /><Shelves {...see} /><List {...see} /></> : <Levels {...see} />}
      <Windows {...see} />
      {cfg.month && <Bill {...see} />}
      {cfg.cellar && <Sign {...see} lines={[say.sign]} />}
      {cfg.rule && cfg.still && <Sign {...see} lines={[say.day, ...say.rule]} />}
      {cfg.rule && !cfg.still && <Rest {...see} />}
      {[...people].sort((a, b) => a.y - b.y).map((v) => <Visitor key={v.p.id} {...see} v={v} />)}
      <Flights {...see} />
      {cfg.cellar && <Trip {...see} />}
      {!cfg.shelf && <LevelNames {...see} />}
    </g>
  )
}

// The town, or the phones of a whole country.
function Town({ L, machine }) {
  const n = L.tall ? 6 : 14
  return Array.from({ length: n }, (_, i) => {
    const x = L.tall ? 28 + i * 45 : 44 + i * 59
    const y = (L.tall ? 78 : 66) + (i % 2) * (L.tall ? -30 : -18)
    return (
      <g key={i} transform={`translate(${x} ${y}) scale(${L.tall ? 1 : 1.200})`} opacity=".75">
        {machine ? <g><rect x="-9" y="-16" width="18" height="30" rx="4" fill="#fff" stroke={GREY} strokeWidth="2" /><path d="M-4-6H4M-4 0H4" stroke={GREY} strokeWidth="2" /></g>
          : <g><path d="M-16 15V-3L0-17L16-3V15z" fill={['#fde8c8', '#dbe9d5', '#e6def5'][i % 3]} stroke={GREY} strokeWidth="2" /><rect x="-4" y="3" width="8" height="12" fill={GREY} /></g>}
      </g>
    )
  })
}

// The names of the shelves are always on top, also while something moves in front of them.
const LevelNames = ({ L, sim, say }) => levelRows(L, levelsOf(sim)).map((r) => <Txt key={r.level} x={r.x + r.w - 8} y={r.y + (L.tall ? 14 : 20)} s={L.tall ? 13 : 16} textAnchor="end" c="s-line">{say.levels[r.level]}</Txt>)

function Levels({ L, sim, machine }) {
  const levels = levelsOf(sim)
  const tint = machine ? ['#fff', '#e2ecfb', '#cfd6ea'] : ['#fff', '#f0dfc4', '#cbbfb0']
  return (
    <g>
      {levelRows(L, levels).map((r) => (
        <g key={r.level}>
          <Box {...r} machine={machine} r={2} fill={tint[r.level]} strokeWidth="1.600" />
        </g>
      ))}
      {sim.items.map((item) => {
        const at = levelCell(L, sim, item, levels)
        const op = opOf(sim, item)
        if (sim.trip?.item === item && ['up', 'late', 'back'].includes(sim.trip.phase)) return null // the worker has it
        return (
          <g key={item.id} transform={`translate(${at.x} ${at.y})`}>
            {op && <circle r={at.k * 28} fill={op.kind === 'later' ? '#f3b0a9' : YELLOW} />}
            {item.level === 2 && <Crate {...{ item, machine, k: at.k }} />}
            {item.level !== 2 && <Painting pic={item.pic} machine={machine} dusty={sim.cfg.dusty} k={at.k} />}
            {sim.cfg.prize === item.id && sim.clock > 4 && <g transform={`translate(${20 * at.k} ${16 * at.k}) scale(${at.k * 0.8})`}><path d="M-5 4l-4 14 6-3 3 5 3-5 6 3-4-14z" fill={RED} stroke={INK} strokeWidth="1.200" /><circle r="9" fill={YELLOW} stroke={INK} strokeWidth="1.600" /><Txt y="5" s={14}>1</Txt></g>}
          </g>
        )
      })}
    </g>
  )
}

// A closed box in the cellar. A small sign on it says what is inside.
const Crate = ({ item, machine, k }) => (
  <g transform={`scale(${k})`}>
    <rect x="-22" y="-17" width="44" height="34" rx={machine ? 7 : 2} fill={machine ? '#8e99bd' : '#a87c4f'} stroke={INK} strokeWidth="2" />
    <path d="M-22-7H22" stroke={INK} strokeWidth="1.800" />
    <g transform="translate(0 4)"><Painting pic={item.pic} machine={machine} k={0.45} /></g>
  </g>
)

// The worker goes down, finds the box and brings it up. That takes longer than the child can wait.
function Trip({ L, sim, machine, say }) {
  const { trip } = sim
  if (!trip) return null
  const up = L.worker[0]
  const place = levelCell(L, sim, trip.item, [2])
  const { t } = trip
  const way = [up, { x: up.x, y: place.y - 6 }, { x: place.x, y: place.y - 6 }]
  const at = trip.phase === 'late' ? up : ['down', 'back'].includes(trip.phase) ? along(way, t) : trip.phase === 'find' ? way[2] : along([...way].reverse(), t)
  const box = ['up', 'late', 'back'].includes(trip.phase)
  return (
    <g>
      <g transform={`translate(${at.x} ${at.y})`}>
        {machine ? <circle r={L.tall ? 10 : 14} fill={YELLOW} stroke={INK} strokeWidth="2" /> : <Person k={L.tall ? 0.56 : 0.86} staff="#8fa2e8" look="boy" />}
        {box && <g transform={`translate(${L.tall ? 12 : 18} 8)`}><Crate item={trip.item} machine={machine} k={L.tall ? 0.6 : 0.9} /></g>}
      </g>
      {trip.phase === 'late' && <Say x={up.x} y={up.y - (L.tall ? 32 : 48)} lines={[say.late]} s={L.tall ? 13 : 16} c="s-bad" edge={RED} />}
    </g>
  )
}

function Sign({ L, lines }) {
  const s = L.tall ? 15 : 21
  const w = L.tall ? 236 : 420
  const h = lines.length > 1 ? (L.tall ? 78 : 88) : L.tall ? 44 : 54
  const x = L.tall ? 20 : 220
  const y = L.tall ? 18 : lines.length > 1 ? 10 : 28
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={YELLOW} stroke={INK} strokeWidth="2.200" />
      {lines.map((l, i) => <Txt key={l} x={x + w / 2} y={y + h / 2 + (i - (lines.length - 1) / 2) * (s + (L.tall ? 7 : 5)) + s * 0.35} s={i ? s - 2 : s}>{l}</Txt>)}
    </g>
  )
}

// The calendar and the coins.
function Bill({ L, sim, machine, say }) {
  const { cfg } = sim
  const p = L.panel
  const c = L.tall ? { x: 8, y: 8, w: 58, h: 62 } : { x: 20, y: 10, w: 82, h: 84 }
  const now = cfg.years ? sim.month / 12 : sim.month
  const turning = sim.turnedAt !== undefined && sim.clock - sim.turnedAt < 0.5
  const x = c.x + c.w + (L.tall ? 10 : 24)
  const w = p.x + p.w - x - (L.tall ? 4 : 16)
  const s = L.tall ? 13 : 16
  const h = L.tall ? 13 : 17
  const steady = cfg.rule // here each month is shown by itself
  const mine = steady ? [['rent', sim.thisMonth ?? 0]] : [['rent', sim.rent], ['fee', sim.fee], ['paper', sim.paper]]
  const sum = Math.round(mine.reduce((n, [, v]) => n + v, 0))
  const mark = Math.round(steady ? sim.markMonth ?? 0 : sim.mark)
  const over = !steady && sum > mark
  const hot = sim.items[0]?.level === 0 && !steady
  const names = mine.filter(([n, v]) => (n === 'rent' || v > 0) && !steady)
  const y2 = L.tall ? 64 : 60
  return (
    <g>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="5" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d={`M${c.x} ${c.y + (L.tall ? 20 : 26)}h${c.w}`} stroke={INK} strokeWidth="1.600" />
      <Txt x={c.x + c.w / 2} y={c.y + (L.tall ? 15 : 19)} s={L.tall ? 13 : 16}>{cfg.years ? say.year : say.month}</Txt>
      <Txt x={c.x + c.w / 2} y={c.y + (L.tall ? 49 : 67)} s={L.tall ? 25 : 36} c={turning ? 's-good' : ''}>{now + 1}</Txt>
      <Txt x={x} y={L.tall ? 18 : 22} s={s} textAnchor="start" c={over ? 's-bad' : ''}>{`${steady ? say.this : say.paid}: ${sum}`}</Txt>
      <Coins x={x} y={L.tall ? 24 : 28} w={w} h={h} parts={mine} scale={cfg.scale} />
      {!hot && <Txt x={x} y={y2 - 6 + (L.tall ? 0 : 5)} s={s} textAnchor="start" c="s-soft">{`${steady ? say.allFront : say.front}: ${mark}`}</Txt>}
      {!hot && <Coins x={x} y={y2 + (L.tall ? 0 : 5)} w={w} h={h} parts={[['mark', mark]]} scale={cfg.scale} />}
      {names.map(([n], i) => {
        const at = L.tall ? { x: 14 + i * 88, y: 100 } : { x: x + 110 + i * 130, y: 22 }
        return <g key={n}><circle cx={at.x + 4} cy={at.y - 5} r="5.500" fill={COIN[n]} stroke={INK} strokeWidth="1.100" /><Txt x={at.x + 14} y={at.y} s={s} textAnchor="start">{say[n]}</Txt></g>
      })}
    </g>
  )
}

// Somebody made the rule once, and has nothing to do since then.
function Rest({ L, machine, say }) {
  const at = L.tall ? { x: 58, y: 158 } : { x: 130, y: 160 }
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g transform={`scale(${L.tall ? 0.85 : 1.150})`}>
        {machine ? <g><rect x="-20" y="-17" width="40" height="27" rx="4" fill="#fff" stroke={INK} strokeWidth="2.200" /><path d="M-8 15h16M0 10v5" stroke={INK} strokeWidth="2.600" /><path d="M-6-4l4 5 8-9" stroke={GREEN} strokeWidth="3" fill="none" strokeLinecap="round" /></g> : <Person look="long" staff={YELLOW} />}
        <g transform="translate(30 4)"><path d="M-7-5H7V2q0 6-7 6t-7-6z" fill="#fff" stroke={INK} strokeWidth="1.800" /><path d="M7-3q6 0 5 4t-6 3M-3-10q3-2 0-5M3-10q3-2 0-5" fill="none" stroke={INK} strokeWidth="1.500" /></g>
      </g>
      <Txt x={L.tall ? 48 : 64} y={L.tall ? 8 : 10} s={L.tall ? 14 : 17} textAnchor="start">{say.leela}</Txt>
    </g>
  )
}

// ---- one very long picture

const DOTS = [RED, BLUE, YELLOW, GREEN, '#e0457b', '#e2711d']
function Long({ w, h, dots, machine, copy }) {
  const cols = 14
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={machine ? 6 : 2} fill={copy ? '#fff' : machine ? '#fff' : '#c98a4b'} stroke={INK} strokeWidth="2" strokeDasharray={undefined} />
      <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} fill={machine ? '#edf0fb' : '#fffdf4'} />
      {Array.from({ length: dots }, (_, i) => {
        const x = -w / 2 + 12 + ((Math.floor(i / 2) + 0.5) / cols) * (w - 24)
        const y = (i % 2 ? 1 : -1) * h * 0.18
        return machine ? <path key={i} d={`M${x - w / 40} ${y}h${w / 22}`} stroke={INK} strokeWidth={h / 13} /> : <circle key={i} cx={x} cy={y} r={h * 0.13} fill={DOTS[i % 6]} />
      })}
    </g>
  )
}

function LongPicture({ L, sim, machine, say }) {
  const { long } = sim
  const w = L.tall ? 352 : 800
  const h = L.tall ? 46 : 76
  const inside = { x: L.W / 2, y: L.tall ? 330 : 360 }
  const outside = { x: L.W / 2, y: L.tall ? 146 : 150 }
  const at = { out: along([inside, outside], long.t), dot: outside, in: along([outside, inside], long.t), swap: inside }[long.phase]
  const extra = (long.phase === 'dot' && long.t > 0.6) || ['in', 'swap'].includes(long.phase) ? 1 : 0
  const spot = (i) => (L.tall ? { x: 22 + (i % 7) * 38, y: 40 + Math.floor(i / 7) * 42 } : { x: 60 + i * 56, y: 66 })
  const wall = L.tall ? 198 : 216
  const shown = Math.min(14, long.waiting)
  const now = long.phase === 'out' || (long.phase === 'dot' && long.t <= 0.6)
  const target = { x: outside.x - w / 2 + 12 + ((Math.floor(long.dots / 2) + 0.5) / 14) * (w - 24), y: outside.y + (long.dots % 2 ? 1 : -1) * h * 0.18 }
  const fly = now && (long.phase === 'out' ? spot(0) : along([spot(0), target], Math.min(1, long.t / 0.6)))
  const token = (n) => (machine ? <g><rect x="-12" y="-8" width="24" height="16" rx="4" fill="#fff" stroke={INK} strokeWidth="1.600" /><path d="M-7 0H7" stroke={INK} strokeWidth="3" /></g> : <circle r="8" fill={DOTS[n % 6]} stroke={INK} strokeWidth="1.500" />)
  return (
    <g>
      <Box x={L.tall ? 4 : 10} y={wall} w={L.W - (L.tall ? 8 : 20)} h={L.H - wall - 4} machine={machine} fill={machine ? '#edf0fb' : '#fff6e3'} strokeWidth="2.600" />
      <path d={`M${L.W / 2 - w / 2} ${wall}h${w}`} stroke={machine ? BLUE : '#c98a4b'} strokeWidth="8" />
      <Txt x={L.W / 2} y={L.tall ? 446 : 464} s={L.tall ? 15 : 19}>{say.house}</Txt>
      <g transform={`translate(${inside.x} ${inside.y})`}><Long {...{ w, h, machine }} dots={long.dots} /></g>
      <Txt x={inside.x} y={inside.y + h / 2 + (L.tall ? 24 : 28)} s={L.tall ? 14 : 18}>{machine ? 'diary.txt' : 'The long picture'}</Txt>
      {at && <g transform={`translate(${at.x} ${at.y})`}><Long {...{ w, h, machine }} copy={long.phase === 'out' || long.phase === 'dot'} dots={long.dots + extra} /></g>}
      {Array.from({ length: shown }, (_, i) => {
        const p = spot(i + 1)
        return <g key={i} transform={`translate(${p.x} ${p.y}) scale(${L.tall ? 0.78 : 1.050})`}>{!machine && <Person id={long.came - long.waiting + i} />}<g transform={machine ? undefined : 'translate(12 8)'}>{token(long.came - long.waiting + i)}</g></g>
      })}
      {now && !machine && <g transform={`translate(${spot(0).x} ${spot(0).y}) scale(${L.tall ? 0.78 : 1.050})`}><Person id={long.came - long.waiting - 1} /></g>}
      {fly && <g transform={`translate(${fly.x + (machine || long.phase === 'dot' ? 0 : 12)} ${fly.y + (machine || long.phase === 'dot' ? 0 : 8)})`}>{token(long.dots)}</g>}
      <Txt x={L.tall ? 10 : 24} y={L.tall ? 16 : 26} s={L.tall ? 14 : 18} textAnchor="start" c={sim.dotsWaiting > 3 ? 's-bad' : ''}>{`${sim.dotsWaiting} ${sim.dotsWaiting === 1 ? say.dot.slice(0, -1) : say.dot} ${say.count}`}</Txt>
    </g>
  )
}
