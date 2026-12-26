import { useRef } from 'react'
import { FAR, L as LETTER, PAGES, SIGNS } from './sim.js'

const INK = '#171b3a'
const RED = '#d6372c'
const YELLOW = '#ffc931'
const GREEN = '#0f8a67'
const SKIN = '#8d5a3b'
const PAGE = ['#2340c7', '#0f8a67', '#a3254f', '#8a4bd0', '#147a94', '#c25e00', '#7a4a21'] // one colour for each page
const SHIRTS = ['#e0457b', '#5b7be0', '#3aa583', '#a274d8']

const words = {
  shop: { city: 'City shop', shop: 'Shop', town: 'Town', closed: 'Closed', mid: 'Bigger shop', sign: 'We won the final!', own: 'Letter' },
  computer: { city: 'Origin server', shop: 'Edge', town: 'Area', closed: 'Stopped', mid: 'Origin shield', sign: 'Final today!', own: 'Account' },
}

const nameOf = (page, skin) => (page === LETTER ? words[skin].own : PAGES[page])

const between = (n, low, high) => Math.min(high, Math.max(low, n))
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })

// The city is far away on top, the three towns are below, each with its shop and its homes.
// Every town has its own road: riders go up on the left side and come back on the right side.
// On phones the top right corner stays empty, because Pause and Restart are there.
const layout = (tall) => (tall
  ? {
      W: 380, H: 510, tall, k: 0.86, city: { x: 6, y: 5, w: 266, h: 58 }, bar: 66, line: 98, row: 33, mid: { y: 150, h: 36 },
      shop: [51, 190, 326], w: 90, shopY: 226, shopH: 64, door: 312, guests: { right: [[61, 316], [61, 266], [88, 316]], left: [[61, 266], [61, 316], [88, 316]] }, road: 19,
      town: [65, 190, 315], homeX: [-41, 41, -14, 14], homeY: [396, 396, 450, 450], doorX: [-35, 35, -12, 12], house: 30, name: 498,
    }
  : {
      W: 860, H: 500, tall, k: 1.2, city: { x: 14, y: 6, w: 832, h: 62 }, bar: 72, line: 112, row: 45, mid: { y: 145, h: 36 },
      shop: [150, 430, 710], w: 196, shopY: 232, shopH: 66, door: 326, guests: { right: [[105, 326], [155, 326], [128, 262]], left: [[128, 262], [155, 326], [105, 326]] }, road: 30,
      town: [150, 430, 710], homeX: [-32, 32, -96, 96], homeY: [424, 424, 424, 424], doorX: [-25, 25, -75, 75], house: 48, name: 489,
    })

// Three homes stand evenly around the middle of their town.
function spread(L, homes) {
  if (homes !== 3) return
  if (L.tall) Object.assign(L, { homeX: [-41, 41, 0], doorX: [-30, 30, 0] })
  else Object.assign(L, { homeX: [-80, 0, 80], doorX: [-60, 0, 60] })
}

const size = (fontSize, more) => ({ fontSize, ...more })

// A printed page. The letter says which page it is, the number says how new it is.
function Sheet({ page, v, k = 1, wish, old, skin }) {
  const letter = page === LETTER
  return (
    <g transform={`scale(${k})`}>
      <rect x="-13" y="-15" width="26" height="30" rx="2" fill={old ? '#fde3e0' : '#fff'} stroke={old ? RED : wish ? '#8c95b5' : INK} strokeWidth={old ? 2.8 : 1.6} strokeDasharray={wish ? '3 3' : undefined} />
      {!wish && <rect x="-13" y="-15" width="26" height="16" rx="2" fill={PAGE[page]} />}
      <text y={wish ? 6 : -2.5} className="page-number" style={size(wish && v ? 15 : wish ? 17 : 13.5, { fill: wish ? PAGE[page] : '#fff' })}>{nameOf(page, skin)[0]}{wish && v}</text>
      {!wish && !letter && <text y="12.500" className="page-number" style={size(12.5, { fill: old ? RED : INK })}>{v}</text>}
      {!wish && letter && <path d={skin === 'shop' ? 'M-9 4.500l9 6 9-6' : 'M-6 6h12v6h-12zM-3.500 6v-1.500a3.500 2.500 0 0 1 7 0v1.500'} stroke={INK} strokeWidth="1.500" fill="none" />}
    </g>
  )
}

const Clock = ({ left, r }) => {
  const a = between(left, 0.001, 0.999) * Math.PI * 2
  return (
    <g>
      <circle r={r} fill="#fff" stroke={INK} strokeWidth="1.400" />
      <path d={`M0 0V${-r + 1.4}A${r - 1.4} ${r - 1.4} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * (r - 1.4)} ${-Math.cos(a) * (r - 1.4)}Z`} fill={left < 0.25 ? RED : '#8fb0ff'} />
    </g>
  )
}

function City({ L, sim, skin }) {
  const say = words[skin]
  const { x, y, w, h } = L.city
  const pages = [...new Set(sim.wants)].sort((a, b) => a - b)
  const start = L.tall ? x + 100 : x + 190
  const gap = Math.min(L.tall ? 34 : 110, (x + w - start - 6) / pages.length)
  const busy = sim.city.length > 0
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={skin === 'shop' ? 4 : 14} fill="#e7ebf8" stroke={INK} strokeWidth="2" />
      <text x={x + (L.tall ? 50 : 95)} y={y + (L.tall ? 24 : 28)} className="s-small" style={size(L.tall ? (skin === 'shop' ? 16 : 13.5) : 21)}>{say.city}</text>
      <rect x={x + (L.tall ? 12 : 30)} y={y + (L.tall ? 36 : 42)} width={L.tall ? 76 : 130} height="8" rx="4" fill="#fff" stroke={INK} strokeWidth="1.200" />
      {busy && <rect x={x + (L.tall ? 13 : 31)} y={y + (L.tall ? 37 : 43)} width={(L.tall ? 74 : 128) * between(sim.press, 0, 1)} height="6" rx="3" fill={GREEN} />}
      {pages.map((page, i) => {
        const cx = start + (i + 0.5) * gap
        const fresh = sim.latest[page] > 1 && sim.time - sim.changed[page] < 2
        return (
          <g key={page} transform={`translate(${cx - (L.tall ? 0 : 24)} ${y + h / 2})`}>
            {fresh && <circle r={L.tall ? 25 : 29} fill={YELLOW} opacity=".8" />}
            <Sheet page={page} skin={skin} v={sim.latest[page]} k={L.tall ? Math.min(1.2, gap / 28) : 1.45} />
            {!L.tall && gap >= 100 && <text x="26" y="6" className="s-small" style={size(gap < 110 ? 14.5 : 17, { textAnchor: 'start' })}>{nameOf(page, skin)}</text>}
          </g>
        )
      })}
      <rect x="4" y={L.bar} width={L.W - 8} height="7" rx="3.500" fill={skin === 'shop' ? '#7a4a21' : '#2b3052'} />
    </g>
  )
}

function Roads({ L, sim }) {
  return sim.shops.map(({ town, there }) => {
    const x = L.shop[town]
    const end = there ? L.shopY : L.door + 22
    return (
      <g key={town}>
        <rect x={x - L.road - 16} y={L.bar + 8} width={L.road * 2 + 32} height={end - L.bar - 8} fill="#eceff9" />
        <path d={`M${x} ${L.bar + 14}V${end - 4}`} stroke="#aab2cf" strokeWidth="2" strokeDasharray="8 8" />
      </g>
    )
  })
}

function Mid({ L, sim, skin }) {
  if (!sim.mid) return null
  const { y, h } = L.mid
  const { copies } = sim.mid
  // The copies lie between two roads, so nobody rides over them.
  const cells = Math.min(4, new Set(sim.wants).size)
  const from = L.tall ? 228 : 485
  const cell = (L.tall ? 62 : 170) / (cells === 1 ? (L.tall ? 2 : 1) : cells)
  return (
    <g>
      <rect x={L.tall ? 6 : 40} y={y} width={L.W - (L.tall ? 12 : 80)} height={h} rx={skin === 'shop' ? 5 : 14} fill={skin === 'shop' ? '#ffe9b8' : '#dbe3ff'} stroke={INK} strokeWidth="2" />
      {(L.tall ? words[skin].mid.split(' ') : [words[skin].mid]).map((w, i) => <text key={w} x={L.tall ? 120 : 290} y={y + (L.tall ? 17 + i * 15 : h / 2 + 6)} className="s-small" style={size(L.tall ? 13.5 : 20)}>{w}</text>)}
      {copies.map((c) => (
        <g key={c.page} transform={`translate(${from + (c.place + 0.5) * cell} ${y + h / 2})`}>
          <Sheet page={c.page} skin={skin} v={c.v} old={sim.isOld(c)} k={Math.min(1.1, cell / 28)} />
          {sim.ttl > 0 && cells === 1 && <g transform="translate(27 0)"><Clock left={1 - (sim.time - c.at) / sim.ttl} r={9} /></g>}
        </g>
      ))}
    </g>
  )
}

function Shop({ L, shop, sim, skin }) {
  const say = words[skin]
  const x = L.shop[shop.town]
  const w = L.w
  const y = L.shopY
  const h = L.shopH
  const no = shop.town + 1
  if (!shop.there) return null
  const head = L.tall ? 20 : 23
  const shut = !shop.open
  const cells = Math.min(4, Math.max(1, sim.room === 3 ? 3 : new Set(sim.wants.filter((p) => p !== LETTER)).size, ...shop.copies.map((c) => c.place + 1)))
  const cell = (w - 8) / cells
  const clocks = sim.ttl > 0
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={h} rx={skin === 'shop' ? 5 : 12} fill={shut ? '#f3f4fa' : skin === 'shop' ? '#ffe9b8' : '#dbe3ff'} stroke={shut ? RED : INK} strokeWidth="2.200" strokeDasharray={shut ? '7 5' : undefined} />
      <text x={x} y={y + head - 5} className={`s-small ${shut ? 's-bad' : ''}`} style={size(L.tall ? 13.5 : 17)}>{shut ? `${say.shop} ${no}: ${say.closed}`.replace(L.tall ? `${say.shop} ${no}: ` : '', '') : `${say.shop} ${no}`}</text>
      {shop.copies.map((c) => {
        const cx = x - w / 2 + 4 + (c.place + 0.5) * cell
        const old = sim.isOld(c)
        const by = clocks && cells === 1 ? (L.tall ? 15 : 24) : 0
        return (
          <g key={`${c.page}-${c.place}`} opacity={shut ? 0.4 : 1}>
            <g transform={`translate(${cx - by} ${y + head + (h - head) / 2 - (clocks && !by ? 4 : 2)})`}><Sheet page={c.page} skin={skin} v={c.v} old={old} k={L.tall ? (cells > 3 ? 0.78 : 1.05) : 1.15} /></g>
            {by > 0 && <g transform={`translate(${cx + by} ${y + head + (h - head) / 2 - 2})`}><Clock left={1 - (sim.time - c.at) / sim.ttl} r={L.tall ? 10 : 14} /></g>}
            {clocks && !by && <rect x={cx - 11} y={y + h - 8} width={22 * between(1 - (sim.time - c.at) / sim.ttl, 0, 1)} height="3.500" rx="1.700" fill={RED} />}
          </g>
        )
      })}
    </g>
  )
}

// ---- riders, or requests

const Face = ({ sad }) => <path d={sad ? 'M-3-1v1M3-1v1M-3 5q3-3 6 0' : 'M-3-1v1M3-1v1M-3 3q3 3 6 0'} stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" />

function Rider({ skin, page, v: has, want, old: late, wish, sad, shirt, staff, empty }) {
  const v = wish ? want : has
  const old = late && !wish // what somebody only wishes for is never old
  if (skin === 'computer') {
    return (
      <g>
        <rect x="-16" y="-12" width="32" height="24" rx="5" fill={empty ? '#fde3e0' : wish ? '#fff' : old ? '#fde3e0' : '#d9f3e9'} stroke={sad || empty ? RED : staff ? INK : PAGE[page]} strokeWidth={sad || empty ? 3 : 2.2} />
        {empty ? <path d="M-5-5l10 10M5-5l-10 10" stroke={RED} strokeWidth="3" /> : <text y={wish && v ? 5 : 6} className="page-number" style={size(wish && v ? 13 : 15.5, { fill: old ? RED : PAGE[page] })}>{nameOf(page, skin)[0]}{wish ? `${v ?? ''}?` : page === LETTER ? '' : v}</text>}
      </g>
    )
  }
  return (
    <g>
      <path d="M-9 13a5 5 0 1 0 .1 0M9 13a5 5 0 1 0 .1 0" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M-9 17.500L-2 10h8l3 7.500" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M-9 12v-4a9 9 0 0 1 18 0v4z" fill={staff ? YELLOW : shirt} stroke={INK} strokeWidth="1.500" strokeLinejoin="round" />
      <g transform="translate(0 -8)">
        <circle r="8" fill={SKIN} stroke={INK} strokeWidth="1.400" cy="1" />
        <path d={staff ? 'M-10-2h20M-8-3q8-10 16 0z' : 'M-8 0q8-12 16 0'} fill={staff ? '#c25e00' : INK} stroke={staff ? INK : 'none'} strokeWidth="1.400" />
        <Face sad={sad || empty} />
      </g>
      {!empty && <g transform="translate(12 5)"><Sheet page={page} skin={skin} v={v} old={old} wish={wish} k={wish && v ? 0.72 : 0.62} /></g>}
    </g>
  )
}

function Home({ L, h, sim, skin }) {
  const x = L.town[h.town] + L.homeX[h.i]
  const y = L.homeY[h.i]
  const s = L.house / 2
  const { page } = h
  const here = page && !h.order
  const bad = here && (page.nothing || page.old)
  return (
    <g transform={`translate(${x} ${y})`}>
      {skin === 'shop'
        ? <path d={`M${-s} ${s}V${-s * 0.35}L0 ${-s * 1.05}L${s} ${-s * 0.35}V${s}z`} fill={bad ? '#fde3e0' : '#fff'} stroke={bad ? RED : INK} strokeWidth="2" strokeLinejoin="round" />
        : <rect x={-s * 0.86} y={-s * 1.05} width={s * 1.72} height={s * 2.05} rx="5" fill={bad ? '#fde3e0' : '#fff'} stroke={bad ? RED : INK} strokeWidth="2" />}
      {here && !page.nothing && <g transform={`translate(0 ${s * 0.18})`}><Sheet page={page.page} skin={skin} v={page.v} old={page.old} k={L.tall ? 0.66 : 1} /></g>}
      {here && page.nothing && <path d={`M${-s * 0.35} ${-s * 0.2}l${s * 0.7} ${s * 0.7}M${s * 0.35} ${-s * 0.2}l${-s * 0.7} ${s * 0.7}`} stroke={RED} strokeWidth="3.500" />}
    </g>
  )
}

// How people of this town find their shop: an address that a home remembers, or a sign on the road.
function Guide({ L, town, sim, skin }) {
  const say = words[skin]
  const list = sim.homes.filter((h) => h.town === town && sim.living(h))
  const each = sim.route === 'book' || sim.cfg.detour // every home has its own
  const to = each ? null : signFor(sim, town)
  if (each) {
    return list.map((h) => {
      const x = L.town[town] + L.homeX[h.i]
      const y = L.homeY[h.i] + (L.tall ? 25 : 38)
      const goal = sim.route === 'book' ? h.book : h.i > 0 && sim.cfg.detour.town === town ? sim.cfg.detour.to : town
      const other = goal !== town
      return (
        <g key={h.i} transform={`translate(${x} ${y})`}>
          <rect x={L.tall ? -13 : -30} y={L.tall ? -8 : -10} width={L.tall ? 26 : 60} height={L.tall ? 15 : 20} rx="4" fill={other ? YELLOW : '#fff'} stroke={INK} strokeWidth="1.300" />
          <text y={L.tall ? 4 : 5.5} className="s-small" style={size(L.tall ? 11.5 : 15)}>{L.tall ? `→${goal + 1}` : `${say.shop} ${goal + 1}`}</text>
        </g>
      )
    })
  }
  const other = to !== town
  const x = L.town[town]
  return (
    <g transform={`translate(${x + (L.tall ? 28 : 52)} ${L.name - 5})`}>
      <rect x={L.tall ? -31 : -46} y="-10" width={L.tall ? 62 : 92} height="20" rx="4" fill={other ? YELLOW : '#fff'} stroke={INK} strokeWidth="1.500" />
      <text y="5" className="s-small" style={size(L.tall ? 12.5 : 15.5)}>{to < town ? '← ' : ''}{say.shop} {to + 1}{to > town ? ' →' : ''}</text>
    </g>
  )
}
function signFor(sim, town) {
  const own = sim.shops[town]
  if (own.open || sim.time - own.closedAt < SIGNS) return town
  return [0, 1, 2].filter((k) => sim.shops[k].open).sort((a, b) => Math.abs(a - town) - Math.abs(b - town))[0] ?? town
}

export function Stage({ sim, playing, skin, step, tall }) {
  const L = layout(tall)
  spread(L, sim.each)
  const say = words[skin]
  const seen = useRef({ time: 0, at: new Map() })
  const before = seen.current
  const dt = playing && sim.time >= before.time ? Math.min(0.1, sim.time - before.time) : null
  const now = new Map()
  const long = L.shopY - L.line
  const speed = (long / FAR) * 1.6

  const up = (town) => L.shop[town] - L.road
  const down = (town) => L.shop[town] + L.road
  // The one who is served now moves over to the way back.
  const across = (o, town) => (o === sim.city[0] ? up(town) + (down(town) - up(town)) * between((sim.press - 0.35) / 0.6, 0, 1) : up(town))
  const doorOf = (town, i) => ({ x: L.shop[town] + L.doorX[i], y: L.door })
  const homeOf = (h) => ({ x: L.town[h.town] + L.homeX[h.i], y: L.homeY[h.i] })
  // Between a home and the shop. Guests from another town have their own places beside the shop.
  const street = (o) => {
    const own = o.shop.town === o.home.town
    const side = o.home.town > o.shop.town ? 1 : -1
    const [x, y] = L.guests[side > 0 ? 'right' : 'left'][o.home.i % 3]
    return [homeOf(o.home), own ? doorOf(o.shop.town, o.home.i) : { x: L.shop[o.shop.town] + side * x, y }]
  }

  const asked = (o) => (sim.numbers && o.page !== LETTER ? o.want : null) // with numbers, everybody says which one they want
  const items = []
  for (const o of sim.orders) {
    const { home } = o
    const sad = sim.time - o.began > 6
    const base = { id: o.id, page: o.page, v: o.v, want: asked(o), sad, shirt: SHIRTS[(home.i + home.town) % 4], old: o.v !== null && o.v < o.want }
    if (!o.shop) {
      // To the city and back. Home and town first, then the long road.
      const door = 0.25
      const at = (lane, t, far) => (t < door ? { ...mix(homeOf(home), { x: lane, y: L.shopY + 30 }, t / door) } : { x: lane, y: L.shopY + 30 + (far - L.shopY - 30) * ((t - door) / (1 - door)), road: true })
      if (o.phase === 'go') items.push({ ...base, wish: true, ...at(up(home.town), o.t, L.line), lane: `up${home.town}`, rank: 1 - o.t })
      else if (o.phase === 'line') items.push({ ...base, wish: true, x: across(o, home.town), y: L.line, road: true, lane: `up${home.town}`, rank: -1 })
      else items.push({ ...base, ...at(down(home.town), 1 - o.t, L.line), lane: null })
      continue
    }
    const path = street(o)
    const t = o.phase === 'go' ? o.t : o.phase === 'back' ? 1 - o.t : 1
    items.push({ ...base, wish: o.phase === 'go' || o.phase === 'wait' || (o.phase === 'print' && o.t < 0.5) || o.phase === 'shut', empty: o.phase === 'back' && o.v === null, ...mix(...path, t), lane: null })
  }
  for (const t of sim.trips) {
    const { town } = t.shop
    const leaves = t.pushed && t.phase === 'line' // the city sends this one, and nobody asked for it
    if (leaves && sim.city[0] !== t) continue
    const top = L.shopY - (tall ? 22 : 32)
    const under = L.mid.y + L.mid.h + (tall ? 20 : 22)
    const base = { id: t.id, page: t.page, v: t.v, want: asked(t), staff: true, leg: t.leg, town, old: t.v !== null && t.v < sim.latest[t.page] }
    const goes = t.v === null && !leaves
    if (leaves) base.v = sim.latest[t.page]
    let y
    if (t.phase === 'line') y = L.line
    else if (t.phase === 'look' || t.phase === 'mid') y = under
    else if (t.phase === 'out') y = t.stop === 'mid' ? top + (under - top) * t.t : t.leg === 'city' ? under + (L.line - under) * t.t : top + (L.line - top) * t.t
    else y = t.at !== 'mid' ? L.line + (top - L.line) * t.t : t.leg === 'city' ? L.line + (under - L.line) * t.t : under + (top - under) * t.t
    const place = sim.city.indexOf(t)
    items.push({ ...base, wish: goes, x: goes ? across(t, town) : t.leg === 'town' && !t.far ? up(town) + (down(town) - up(town)) * between(t.t / 0.25, 0, 1) : down(town), y, road: true, lane: goes ? `up${town}${t.phase === 'look' || t.phase === 'mid' || (t.phase === 'out' && t.stop === 'mid') ? 'mid' : ''}` : null, rank: place >= 0 ? -1000 + place : t.phase === 'out' ? 1 - t.t : 0 })
  }
  // On the way up nobody rides over the one in front: the line stands down the road.
  for (const [i, o] of sim.city.entries()) { const it = items.find((x) => x.id === o.id); if (it) it.rank = -1000 + i }
  const lanes = Map.groupBy(items.filter((i) => i.lane), (i) => i.lane)
  for (const list of lanes.values()) {
    list.sort((a, b) => a.rank - b.rank)
    let last = -Infinity
    for (const it of list) {
      if (it.road) {
        // No place on the road: this rider stays inside the shop until there is some.
        const free = Math.max(it.y, last + L.row)
        it.inside = free > it.y + 1 && free > (it.staff ? (it.lane.endsWith('mid') || !sim.mid ? L.shopY - 20 : L.mid.y - 14) : L.H)
        if (it.inside) continue
        it.y = free
        const was = before.at.get(it.id)
        // Nobody jumps: when the line moves, everybody rides up.
        if (was && dt !== null && was.lane === it.lane && it.y < was.y - dt * speed) it.y = was.y - dt * speed
        last = it.y
      }
    }
  }
  // Two pages for the same town leave the bigger shop one after the other.
  for (const list of Map.groupBy(items.filter((i) => i.staff && i.leg === 'town'), (i) => i.town).values()) {
    list.sort((a, b) => b.y - a.y)
    for (const [i, it] of list.entries()) if (i && it.y > list[i - 1].y - L.row) it.inside = true
  }
  // Whatever the learner clicks, a rider rides there and never jumps.
  const fast = (tall ? 330 : 480) * (dt ?? 0)
  for (const it of items) {
    const was = before.at.get(it.id)
    const far = was ? Math.hypot(it.x - was.x, it.y - was.y) : 0
    if (dt !== null && far > fast) Object.assign(it, mix(was, it, fast / far))
    now.set(it.id, { x: it.x, y: it.y, lane: it.lane })
  }
  seen.current = { time: sim.time, at: now }

  const guide = sim.route === 'book' || sim.cfg.close || sim.cfg.detour
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} role="img" aria-label={step?.title}>
      <Roads {...{ L, sim }} />
      {[0, 1, 2].map((town) => <rect key={town} x={L.town[town] - (tall ? 60 : 134)} y={tall ? 370 : 386} width={tall ? 120 : 268} height={tall ? 134 : 110} rx="8" fill={skin === 'shop' ? '#e4f3ea' : '#e9edfb'} />)}
      <City {...{ L, sim, skin }} />
      <Mid {...{ L, sim, skin }} />
      {sim.shops.map((shop) => <Shop key={shop.town} {...{ L, shop, sim, skin }} />)}
      {guide && [0, 1, 2].map((town) => <Guide key={town} {...{ L, town, sim, skin }} />)}
      {sim.homes.filter((h) => sim.living(h)).map((h) => <Home key={`${h.town}-${h.i}`} {...{ L, h, sim, skin }} />)}
      {[0, 1, 2].map((town) => <text key={town} x={L.town[town] - (guide && sim.route !== 'book' && !sim.cfg.detour ? (tall ? 32 : 46) : 0)} y={L.name} className="s-small" style={size(L.tall ? 14 : 18)}>{say.town} {town + 1}</text>)}
      {sim.cfg.sign && <g transform={`translate(${L.W / 2} ${tall ? 146 : 152})`}><rect x={tall ? -80 : -130} y={tall ? -17 : -25} width={tall ? 160 : 260} height={tall ? 34 : 50} rx="6" fill={YELLOW} stroke={INK} strokeWidth="2" /><text y={tall ? 6 : 8} className="s-small" style={size(tall ? 18 : 26)}>{say.sign}</text></g>}
      {items.filter((it) => !it.inside).map((it) => <g key={it.id} transform={`translate(${it.x} ${it.y}) scale(${tall && sim.each > 3 ? 0.72 : L.k})`}><Rider {...it} skin={skin} /></g>)}
    </svg>
  )
}
