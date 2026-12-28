// Gives every person, helper and painting its place in the picture, wide and tall. No drawing here.
import { CLASS } from './words.js'

const mix = (a, b, t) => a + (b - a) * t
const between = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) })
const soft = (t) => t * t * (3 - 2 * t)
const smooth = (t) => (t + soft(t)) / 2 // not so fast in the middle: the way around the register is long

// A point on a way with corners. t goes from 0 to 1.
export function along(points, t) {
  const long = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let left = t * long.reduce((a, b) => a + b, 0)
  for (let i = 0; i < long.length; i++) {
    if (left <= long[i] || i === long.length - 1) return long[i] ? between(points[i], points[i + 1], Math.min(1, left / long[i])) : points[i + 1]
    left -= long[i]
  }
  return points[0]
}

export function layout(sim, tall) {
  const { cfg, place } = sim
  if (cfg.scene === 'hall') return hall(cfg, tall)
  const L = tall ? { W: 380, H: 460, k: 0.72, tall } : { W: 860, H: 480, k: 1.28, tall }
  const one = cfg.rooms === 1
  const wideRooms = ['cupboard', 'block'].includes(place)
  if (tall) {
    // Room 2 stands more to the left where the register needs two columns.
    const w = place === 'store' ? 92 : place === 'cabinet' ? 100 : 130
    const x2 = place === 'store' ? 148 : place === 'cabinet' ? 110 : 144
    const h2 = x2 + w - 30
    L.rooms = one ? [{ x: 4, y: 126, w: 372, h: 330 }] : [{ x: 4, y: 104, w, h: place === 'cupboard' ? 352 : 102 }, { x: x2, y: 104, w, h: place === 'cupboard' ? 352 : 102 }]
    L.register = place === 'store' ? { x: 244, y: 126, w: 132, h: 82, cols: 2, rows: 5 } : place === 'cabinet' ? { x: 216, y: 126, w: 160, h: 82, cols: 2, rows: 5 } : { x: 284, y: 126, w: 92, h: 202, cols: 1, rows: 12 }
    L.head = one ? [{ x: 34, y: 112 }] : [{ x: 34, y: 91 }, { x: h2, y: 91 }]
    L.slot = (r, q) => ({ x: L.head[r].x, y: L.head[r].y - 19.5 * q })
    L.outX = one ? [84] : place === 'block' ? [112, 166] : place === 'store' ? [78, 166] : place === 'cabinet' ? [92, 122] : [92, 186]
    L.out = (r, q, side) => ({ x: mix(L.head[r].x, L.outX[r], side), y: L.head[r].y - 19.5 * q })
    L.home = one ? [{ x: 34, y: 148 }] : [{ x: 34, y: 124 }, { x: h2, y: 124 }]
    L.laneX = [106, 138]
    L.stand = [106, 48, 138, 210].map((x) => ({ x, y: 242 }))
    L.road = { x: 0, y: 212, w: 380, h: 44 }
    L.back = 221
    L.house = { x: 4, y: 256, w: 372, h: 200 }
    L.worker = L.stand.map((s) => ({ x: s.x, y: 274 }))
    L.shelves = { x: 10, y: 292, w: 226, h: 160 }
    L.list = { x: 242, y: 262, w: 130, h: 190 }
    L.buildings = [0, 1, 2].map((i) => ({ x: 8 + i * 122.500, y: 291, w: 119, h: 161 }))
    L.book = { x: 216, y: 426 }
    L.atBook = { x: 116, y: 410 }
    L.cupboards = L.rooms.map((r) => ({ x: r.x + 6, y: 256, w: r.w - 12, h: 194, cols: 3 }))
    L.boxes = { x: 10, y: 226, w: 360, h: 226, cols: 4 }
    L.small = { x: 50, y: 238, w: 124, h: 197 }
    L.big = { x: 200, y: 238, w: 132, h: 197 }
    L.single = { x: 60, y: 238, w: 262, h: 197 }
    L.path = { x: 191, y: 449 }
    L.name = one ? [{ x: 176, y: 146 }] : place === 'store' ? [{ x: 71, y: 121 }, { x: 173, y: 121 }] : place === 'cabinet' ? [{ x: 75, y: 199 }, { x: 139, y: 199 }] : place === 'block' ? [{ x: 98, y: 121 }, { x: 182, y: 121 }] : [{ x: 100, y: 199 }, { x: 178, y: 199 }]
  } else {
    const w = place === 'block' ? 625 : wideRooms ? 625 : 265
    const pages = Math.max(2, Math.min(4, Math.ceil(sim.lines.length / 4)))
    const h = wideRooms ? 186 : place === 'store' ? 136 : 150
    L.rooms = one ? [{ x: 225, y: 10, w: 625, h: 460 }] : [{ x: 225, y: 10, w, h }, { x: 225, y: 470 - h, w: place === 'block' ? 265 : w, h }]
    L.register = place === 'store' ? { x: 302, y: 197, w: 190, h: 88, cols: 2, rows: 5 } : place === 'cabinet' ? { x: 302, y: 172, w: 190, h: 136, cols: 2, rows: 7 } : { x: 302, y: 202, w: 100 * pages, h: 78, cols: pages, rows: 4 }
    const cy = one ? [240] : place === 'store' ? [78, 402] : [88, 392]
    L.slot = (r, q) => ({ x: 196 - 37 * q, y: cy[r] })
    L.out = (r, q, side) => ({ x: 196 - 37 * q, y: cy[r] + 53 * side })
    L.home = cy.map((y) => ({ x: 268, y }))
    L.laneY = [176, 308]
    L.stand = [176, cy[0], 308, cy[1] ?? 0].map((y) => ({ x: 566, y }))
    L.road = { x: 500, y: 0, w: 92, h: 480 }
    L.back = 524
    L.house = { x: 592, y: 8, w: 262, h: 464 }
    L.worker = L.stand.map((s) => ({ x: 617, y: s.y }))
    L.shelves = { x: 642, y: 32, w: 204, h: 272 }
    L.list = { x: 642, y: 312, w: 204, h: 154 }
    L.buildings = [0, 1, 2].map((i) => ({ x: 642, y: 32 + i * 145.5, w: 204, h: 141 }))
    L.book = { x: 650, y: 428 }
    L.atBook = { x: 470, y: 392 }
    L.cupboards = L.rooms.map((r) => ({ x: 590, y: r.y + 10, w: 250, h: r.h - 20, cols: 4 }))
    L.boxes = { x: 400, y: 20, w: 440, h: 166, cols: 8 }
    L.small = { x: 562, y: 50, w: 126, h: 380 }
    L.big = { x: 706, y: 30, w: 146, h: 432 }
    L.single = { x: 580, y: 30, w: 266, h: 410 }
    L.path = { x: 710, y: 463 }
    L.name = one ? [{ x: 270, y: 34 }] : L.rooms.map((r) => ({ x: r.x + 40, y: r.y + 24 }))
  }
  // Where a helper can stand.
  const moved = sim.moving?.done
  L.spot = (r, name) => {
    if (name === 'home') return L.home[r]
    if (name === 'book') return L.atBook
    if (name === 'window') return L.stand[r * 2 + 1]
    if (name === 'box') return tall ? { x: 62, y: 176 } : { x: 356, y: 100 }
    if (name === 'hatch') return tall ? (r ? { x: 184, y: 160 } : { x: 92, y: 160 }) : r ? { x: 330, y: 372 } : { x: 330, y: 150 }
    if (place === 'cupboard') return tall ? { x: L.home[r].x + (r ? -20 : 20), y: 226 } : { x: 556, y: L.home[r].y }
    const c = cfg.bigger ? (moved ? L.big : L.small) : L.single
    if (tall) return r ? { x: c.x + c.w + 24, y: 330 } : { x: c.x - 24, y: 330 }
    return { x: c.x - 30, y: r ? 316 : 164 }
  }
  L.way = (r, from, to) => {
    const a = L.spot(r, from)
    const b = L.spot(r, to)
    if ([from, to].includes('store') && place === 'cabinet') {
      const mid = tall ? [0, 1].map((i) => ({ x: i ? L.spot(r, 'store').x : L.home[r].x, y: 222 })) : [{ x: 470, y: L.home[r].y }]
      return from === 'home' ? [a, ...mid, b] : [a, ...[...mid].reverse(), b]
    }
    return [a, b]
  }
  return L
}

function hall(cfg, tall) {
  const L = tall ? { W: 380, H: 460, k: 0.72, tall } : { W: 860, H: 480, k: 1.1, tall }
  L.hall = true
  L.stand = (tall ? [58, 142, 226, 310] : [130, 320, 520, 710]).map((x) => ({ x, y: tall ? 164 : 170 }))
  L.back = tall ? 137 : 126
  L.start = tall ? -16 : -22
  L.end = tall ? 398 : 882
  L.wall = tall ? 181 : 192
  L.house = { x: tall ? 4 : 10, y: L.wall, w: tall ? 372 : 840, h: L.H - L.wall - 4 }
  L.worker = L.stand.map((s) => ({ x: s.x, y: L.wall + (tall ? 18 : 22) }))
  const top = L.wall + (tall ? 36 : 46)
  L.shelves = tall ? { x: 10, y: top, w: 226, h: 452 - top } : { x: 20, y: top, w: 610, h: 468 - top }
  L.list = tall ? { x: 242, y: top, w: 128, h: 452 - top } : { x: 646, y: top, w: 196, h: 468 - top }
  L.inside = { x: tall ? 10 : 20, y: top, w: tall ? 360 : 820, h: (tall ? 452 : 468) - top }
  L.panel = tall ? { x: 4, y: 4, w: 274, h: 114 } : { x: 10, y: 6, w: 840, h: 98 }
  return L
}

// How big the paintings on a shelf are, and where the place `n` is.
export function grid(box, cols, rows) {
  const w = box.w / cols
  const h = box.h / rows
  return { w, h, k: Math.min(w / 50, h / 44), at: (n) => ({ x: box.x + (n % cols + 0.5) * w, y: box.y + (Math.floor(n / cols) + 0.5) * h }) }
}

export const rowsOf = (sim) => sim.cfg.most ?? Math.max(4, sim.shelves)
export function shelfCell(L, sim, item) {
  const n = sim.cfg.shelf
  const label = L.tall ? 15 : 24
  const g = grid({ ...L.shelves, x: L.shelves.x + label, w: L.shelves.w - label }, n, rowsOf(sim))
  const at = g.at(item.shelf * n + item.cell)
  // With versions there is a name above and below each painting, so it is a little smaller.
  return sim.cfg.versions ? { x: at.x, y: at.y - (L.tall ? 0 : 3), k: g.k * 0.72, g } : { ...at, k: g.k * 0.86, g }
}

// A list with not enough room: the newest lines, the ones that somebody looks for now, and how many more there are.
export function page(list, wanted, room) {
  if (list.length <= room) return { shown: list, more: 0 }
  const newest = list.slice(-(room - 1))
  const old = list.slice(0, -(room - 1)).filter(wanted)
  return { shown: [...old, ...newest.filter((x, i) => i >= old.length || wanted(x))].slice(0, room - 1), more: list.length - room + 1 }
}

// The last paintings in one of the three buildings.
export function buildingCell(L, sim, item, b) {
  const box = L.buildings[b]
  const [cols, rows] = L.tall ? [3, 3] : [4, 2]
  const n = item.count ?? sim.items.indexOf(item)
  const g = grid({ x: box.x + 4, y: box.y + (L.tall ? 4 : 26), w: box.w - 8, h: box.h - (L.tall ? 24 : 30) }, cols, rows)
  return { ...g.at((n < 0 ? sim.items.length : n) % (cols * rows)), k: g.k * 0.9 }
}
// The way of a painting inside the storehouse. It never crosses the name of a building, or the list.
export const wayIn = (L, sim, home, cell) => {
  if (sim.cfg.level === undefined && sim.cfg.shelf && L.hall && L.tall) return [home, { x: home.x, y: 224 }, { x: cell.x, y: 224 }, cell]
  if (L.tall || L.hall) return [home, cell]
  const x = sim.cfg.copies ? L.buildings[0].x + 25 : L.shelves.x - 20
  return [home, { x, y: home.y }, { x, y: cell.y }, cell]
}
export const inBuilding = (L, sim) => sim.items.slice(-(L.tall ? 9 : 8))

// Drawer, folder and place in the cabinet.
export function cabinetParts(box, pic, tall) {
  const drawer = CLASS[pic] - 1
  const side = [0, 1, 1, 0, 1, 0][pic]
  const h = box.h / 3
  const D = { x: box.x, y: box.y + drawer * h, w: box.w, h }
  const top = tall ? 17 : 24
  const F = { x: D.x + 4 + side * (D.w / 2 - 2), y: D.y + top, w: D.w / 2 - 6, h: h - top - 4 }
  return { D, F }
}
export function cabinetCell(box, item, each, tall) {
  const { F } = cabinetParts(box, item.pic, tall)
  const name = tall ? 14 : 19
  const cols = F.w > 100 ? each : each > 2 ? 2 : F.w > 60 ? 2 : 1
  const g = grid({ x: F.x, y: F.y + name, w: F.w, h: F.h - name }, cols, Math.ceil(each / cols))
  return { ...g.at(item.slot), k: g.k * 0.9 }
}

export function cupboardCell(L, sim, item) {
  const c = L.cupboards[item.room]
  const g = grid(c, c.cols, Math.ceil(sim.cap / c.cols))
  return { ...g.at(sim.items.filter((x) => x.room === item.room).indexOf(item)), k: g.k * 0.86 }
}

// The shelves with front, low rent and cellar. A painting moves on with its age.
export function levelRows(L, levels) {
  const parts = levels.length > 1 ? [1, 1, 1.4] : [1] // the cellar has two rows of boxes
  const h = L.inside.h / parts.reduce((a, b) => a + b, 0)
  return levels.map((level, i) => ({ level, x: L.inside.x, y: L.inside.y + i * h, w: L.inside.w, h: parts[i] * h - 6 }))
}
export function levelCell(L, sim, item, levels) {
  const rows = levelRows(L, levels)
  const at = (age, level, order) => {
    const row = rows[Math.max(0, levels.indexOf(level))]
    const one = levels.length === 1
    const top = one ? (L.tall ? 24 : 30) : L.tall ? 18 : 24
    const [cols, lines] = one ? (sim.items.length > 3 ? (L.tall ? [3, 2] : [6, 1]) : [Math.max(2, sim.items.length), 1]) : level === 2 ? [12, 2] : [12, 1]
    const g = grid({ x: row.x + 4, y: row.y + top, w: row.w - 8, h: row.h - top - 2 }, cols, lines)
    const n = one ? order : level === 2 ? age - 12 : level === 1 ? age - 1 : order
    return { ...g.at(Math.min(cols * lines - 1, Math.max(0, n))), k: Math.min(1.9, g.k * 0.86) }
  }
  const order = sim.items.filter((x) => x.level === item.level).indexOf(item)
  const now = at(item.age, item.level, order)
  const t = sim.turnedAt === undefined || !sim.cfg.rule || item.age === 0 ? 1 : Math.min(1, (sim.clock - sim.turnedAt) / 0.8)
  if (t >= 1) return now
  const age = item.age - 1
  const from = at(age, age >= 12 ? 2 : age >= 1 ? 1 : 0, 0)
  return { x: mix(from.x, now.x, soft(t)), y: mix(from.y, now.y, soft(t)), k: mix(from.k, now.k, t) }
}

export function placePeople(L, sim) {
  return sim.people.map((p) => {
    if (p.phase === 'line') return { p, ...L.slot(p.room, p.q) }
    if (p.phase === 'out') return { p, ...L.out(p.room, p.q, p.side) }
    if (L.hall) {
      const xs = [L.start, ...L.stand.map((s) => s.x), L.end + 6]
      const i = Math.min(4, Math.floor(p.p))
      const x = mix(xs[i], xs[i + 1], p.p - i)
      return { p, x, y: mix(L.back, L.stand[0].y, p.side ?? 0) }
    }
    const r = p.room
    const from = L.slot(r, 0)
    const [near, far] = [L.stand[r * 2], L.stand[r * 2 + 1]]
    // Counter, corner of the lane, the road, the first window, the second window, out of the picture.
    const lane = L.tall
      ? [from, { x: L.laneX[r], y: from.y }, { x: near.x, y: L.back }, { x: far.x, y: L.back }, { x: r ? 400 : -20, y: L.back }]
      : [from, { x: from.x, y: L.laneY[r] }, { x: L.back, y: near.y }, { x: L.back, y: far.y }, { x: L.back, y: r ? 510 : -30 }]
    const marks = [0, 0.45, 2, 3, 4.3]
    let at
    if (p.p < 0.45 && p.old && p.phase === 'lane') {
      const edge = L.tall ? { x: lane[1].x, y: -20 } : { x: -20, y: lane[1].y }
      at = between(edge, lane[1], (p.p + 2.4) / 2.85)
    } else {
      let i = 0
      while (i < 3 && p.p > marks[i + 1]) i++
      at = between(lane[i], lane[i + 1], Math.max(0, Math.min(1, (p.p - marks[i]) / (marks[i + 1] - marks[i]))))
    }
    const goal = L.stand[p.window]
    const side = p.phase === 'window' || p.phase === 'exit' || p.phase === 'backlane' ? p.side : 0
    return { p, ...(goal ? { x: L.tall ? at.x : mix(at.x, goal.x, side), y: L.tall ? mix(at.y, goal.y, side) : at.y } : at) }
  })
}

// Where the helpers are while they carry everything into the bigger cabinet, one painting after another.
function carriers(L, sim) {
  const { moving, items, cfg } = sim
  const small = (i) => low(cabinetCell(L.small, items[Math.min(items.length - 1, i)], cfg.cap / 6, L.tall))
  const big = (i) => low(cabinetCell(L.big, items[Math.max(0, i)], cfg.bigCap / 6, L.tall))
  const n = moving.n
  const low = (p) => ({ x: p.x, y: p.y + (L.tall ? 11 : 22) }) // below the names of the folders
  const by = (r) => (L.tall ? { x: L.home[r].x, y: 215 } : { x: 520, y: L.home[r].y }) // around the register
  return [0, 1].map((r) => {
    const mine = n % 2 === r
    if (moving.lead < 1) return { r, ...along([L.home[r], by(r), small(r)], (L.tall ? smooth : soft)(moving.lead)) }
    if (n >= items.length) return { r, ...along([(items.length - 1) % 2 === r ? big(items.length - 1) : small(items.length), by(r), L.home[r]], (L.tall ? smooth : soft)(moving.tail)) }
    if (mine) return { r, ...between(small(n), big(n), moving.t), hand: { pic: items[n].pic } }
    return { r, ...between(n ? big(n - 1) : small(1), small(n + 1), n ? moving.t : 0) }
  })
}

export function placeHelpers(L, sim) {
  if (sim.busyMoving && !sim.rooms.some((r) => r.job)) return carriers(L, sim)
  return sim.rooms.map((room, r) => {
    const s = room.job?.steps[room.job.i]
    if (!s) return { r, ...L.spot(r, sim.place === 'block' && r === 0 ? 'box' : 'home') }
    if (s.from) return { r, s, hand: s.hand, ...along(L.way(r, s.from, s.to), (L.tall ? smooth : soft)(Math.min(1, room.job.t / s.d))) }
    if (s.at === 'hatch') {
      // To the hatch, and back again. The first step of the job walks there, the last one walks back.
      const rest = L.spot(r, r === 0 ? 'box' : 'home')
      const left = s.d - room.job.t
      const there = Math.min(['ask', 'pass'].includes(s.n) ? soft(Math.min(1, room.job.t / 0.18)) : 1, ['tell', 'pass'].includes(s.n) ? soft(Math.min(1, Math.max(0, left / 0.18))) : 1)
      return { r, s, hand: s.hand, ...between(rest, L.spot(r, 'hatch'), there) }
    }
    return { r, s, hand: s.hand, ...L.spot(r, s.at) }
  })
}
