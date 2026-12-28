// Where everything stands in the picture, wide for laptops and tall for phones. No drawing here, so tests can use it.
import { CLOSE, DOWN, DROP, FALL, FLY, OPEN, UP } from './sim.js'

const P = (x, y) => ({ x, y })
const clamp = (n) => Math.min(1, Math.max(0, n))
const mix = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)
const long = (points) => points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - points[i].x, p.y - points[i].y), 0)
// Walks along a path of several points.
export function along(points, t) {
  let left = clamp(t) * long(points)
  for (let i = 1; i < points.length; i++) {
    const d = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y)
    if (left <= d || i === points.length - 1) return mix(points[i - 1], points[i], d ? clamp(left / d) : 1)
    left -= d
  }
}

// The ways never cross: people come from the line on the left, walk above those who hold a rope, and leave below them.
export function layout(tall, sim) {
  const { cfg } = sim
  const many = (cfg.shops ?? 1) > 1
  const L = tall
    ? {
        W: 380, H: 440, tall, k: many ? 0.68 : 0.8, beam: { x: many ? 8 : 34, y: 3, w: many ? 270 : 248, h: 19 }, hook: 27, window: 96, sill: 110, rail: 186, way: 222, spot: 266, lanes: [324, 312, 300],
        line: 366, row: 40, gap: many ? 20 : 26, most: many ? 8 : 12, rowOf: many ? 4 : 99, hookX: many ? 32 : 52, pitch: many ? 44 : 42,
        shop: 127, first: 63, foot: 1, slots: 26, head: many ? -50 : 24, strip: [36, 45, 54], up: 28, boss: P(many ? 334 : 328, 192), panel: { x: 288, y: 124, w: 90, h: 38 }, bars: { x: 118, y: 386, w: 256, h: 50 }, clock: { x: 17, y: 150, r: 14 },
        van: { x: 288, y: 390, w: 86, h: 44 }, door: P(280, 416), slow: 330, aside: [272, 306, 340],
        seat: { rows: [298, 376], mid: 338, top: 261, cols: -32, pitch: 24, in: -56, out: 55 }, bench: { x: 54, pitch: 68, rows: [274, 380], move: 34 },
      }
    : {
        W: 860, H: 478, tall, k: many ? 1.02 : 1.12, beam: { x: many ? 186 : 108, y: 3, w: many ? 488 : 504, h: 27 }, hook: 37, window: 118, sill: 136, rail: 212, way: 252, spot: 308, lanes: [384, 366, 348],
        line: 432, row: 40, gap: many ? 32 : 36, most: many ? 10 : 17, rowOf: many ? 5 : 99, hookX: many ? 220 : 150, pitch: 84,
        shop: 287, first: 143, foot: -20, slots: 62, head: many ? -118 : 92, strip: [92, 108, 124], up: 34, boss: P(many ? 775 : cfg.seats ? 802 : 690, 212), panel: { x: 640, y: 40, w: 200, h: 84 }, bars: { x: 640, y: 16, w: 208, h: 120 }, clock: { x: 66, y: 172, r: 30 },
        van: { x: 726, y: 398, w: 126, h: 74 }, door: P(716, 448), slow: 640, aside: [620, 672, 724],
        seat: { rows: [328, 422], mid: 376, top: 283, cols: -78, pitch: 50, in: -124, out: 122 }, bench: { x: 110, pitch: 150, rows: [304, 420], move: 75 },
      }
  if (many && !cfg.seats && !tall) { L.line = 414; L.row = 42; L.lanes = [372, 357, 342] }
  if (many) L.spot += tall ? -4 : -4
  L.many = many
  L.sign = tall ? { x: 0, y: 234 } : { x: -92, y: 246 }
  L.hooks = Array.from({ length: 6 }, (_, i) => P(L.hookX + i * L.pitch, L.hook))
  L.centre = (shop) => L.first + shop * L.shop
  return L
}

export const footX = (L, r, sim) => (L.many && !sim.cfg.seats ? L.centre(r.shop) + L.foot + r.slotAt * L.slots : L.hooks[r.hook].x)
const headX = (L, shop) => (L.many ? L.centre(shop) : 0) + L.head
const slotAt = (L, shop, pos) => {
  // A second row stands below the first one and runs back to the left, so nobody walks past the others.
  const end = L.rowOf - 1
  const down = clamp(pos - end)
  return P(headX(L, shop) + (pos <= end ? pos : end - Math.max(0, pos - end - 1)) * L.gap, L.line + down * L.row)
}
export const seatAt = (L, p) => {
  if (!L.many) return P(L.bench.x + (p.seat % 5) * L.bench.pitch + (p.seat > 4 ? L.bench.move : 0), L.bench.rows[p.seat > 4 ? 1 : 0])
  return P(L.centre(p.shop) + L.seat.cols + (p.seat % 4) * L.seat.pitch, L.seat.rows[p.seat > 3 ? 1 : 0])
}

export function placesOf(sim, tall) {
  const L = layout(tall, sim)
  const under = L.H + 26
  const ropeOf = (p) => p.way ?? sim.ropes[p.rope] ?? { hook: p.rope, shop: p.shop, slotAt: 0 }
  const spot = (p) => P(footX(L, ropeOf(p), sim), L.spot)
  const free = sim.cfg.ropes?.some((r) => r[2] === 2) ? 0 : 1 // the first way out is for those who give up
  const lane = (p) => (L.many ? Math.round(ropeOf(p).slotAt) + free : p.rope >> 1)
  const walkOff = (path, t, fast = 1) => (t * L.slow * fast > long(path) ? null : along(path, (t * L.slow * fast) / long(path)))
  // Out of the shop: below those who still hold a rope.
  const out = (from, n, shop) => (L.many
    ? [from, P(from.x, L.lanes[n]), P(L.centre(shop) + L.strip[n], L.lanes[n]), P(L.centre(shop) + L.strip[n], under)]
    : [from, P(from.x, L.lanes[n]), P(L.W + 30, L.lanes[n])])
  const people = []
  const hidden = sim.lines.map(() => 0)
  for (const p of sim.people) {
    let at
    if (p.seat !== undefined) {
      const seat = seatAt(L, p)
      if (p.phase === 'come') at = along([P(L.centre(p.shop) + L.seat.in, under), P(L.centre(p.shop) + L.seat.in, L.seat.mid), P(seat.x, L.seat.mid), seat], p.t)
      else if (p.phase === 'sit') at = seat
      else at = walkOff(p.seat > 3 ? [seat, P(seat.x, under)] : [seat, P(seat.x, L.seat.top), P(L.centre(p.shop) + L.seat.out, L.seat.top), P(L.centre(p.shop) + L.seat.out, under)], p.t)
    } else if (p.phase === 'come' || p.phase === 'wait') {
      if (p.pos > L.most - 0.6) { hidden[p.shop]++; continue }
      const slot = slotAt(L, p.shop, p.pos)
      at = p.phase === 'wait' ? slot : along(p.group && sim.cfg.van ? [L.door, P(slot.x + L.gap, L.door.y), slot] : [P(slot.x + L.gap * (L.many ? 0.4 : 1), under), slot], p.t)
    } else if (p.phase === 'walk') {
      const r = ropeOf(p)
      const from = p.aside ? P(L.aside[p.place], L.spot) : slotAt(L, p.shop, 0)
      const back = tall ? [P(from.x, 241), P(244, 241), P(236, L.way)] : [P(from.x, 283), P(580, 283), P(560, L.way)] // below Kavitha's name
      at = along([from, ...(p.aside ? back : [P(from.x, L.way)]), P(footX(L, r, sim), L.way), spot(p)], p.t / sim.walkTime({ slot: 0, ...r }, p))
    } else if (p.phase === 'use') at = spot(p)
    else if (p.phase === 'aside') {
      const from = spot(p)
      at = walkOff([from, P(from.x, L.lanes[2]), P(L.aside[p.place], L.lanes[2]), P(L.aside[p.place], L.spot)], p.t) ?? P(L.aside[p.place], L.spot)
    } else if (p.phase === 'lost' && p.from !== undefined) {
      const slot = slotAt(L, p.shop, Math.min(p.from, L.most - 1))
      // Who came by bus goes back to the bus.
      if (p.group && sim.cfg.happens?.some((e) => e[1] === 'horn')) at = walkOff([slot, P(slot.x, L.door.y), L.door], p.t, 0.75)
      else at = walkOff(L.many && p.from < L.rowOf ? [slot, P(slot.x, L.line - L.up), P(L.centre(p.shop) + L.strip[0] - (tall ? 3 : 4), L.line - L.up), P(L.centre(p.shop) + L.strip[0] - (tall ? 3 : 4), under)] : [slot, P(slot.x - L.gap * 1.4, under)], p.t, 0.6)
    } else at = walkOff(out(spot(p), lane(p), p.shop), p.t)
    if (at) people.push({ p, ...at, k: L.k, sad: sim.sad(p) })
  }
  return { L, people, hidden, ropes: sim.ropes.map((r) => r && ropeAt(L, r, sim)).filter(Boolean) }
}

// The line of a rope from its foot up to the window, and where its basket is.
function ropeAt(L, r, sim) {
  const top = L.hooks[r.hook]
  const x = footX(L, r, sim)
  const low = L.rail + 4 + (L.spot - (L.tall ? 12 : 16) - L.rail - 4) * (sim.cfg.seats ? 0 : r.low)
  let part = 1 // how much of it hangs out of the window
  if (r.state === 'opening') part = clamp((r.t - (OPEN - DROP)) / DROP)
  if (r.state === 'closing') part = 1 - clamp(r.t / CLOSE)
  const foot = P(x, low)
  const sill = P(top.x, L.sill)
  // To another shop it goes slanting only as far as the rail, so that it never crosses a name.
  const down = L.many && !sim.cfg.seats ? [sill, P(x, L.rail - 4), foot] : [sill, foot]
  const end = part < 1 ? along(down, part) : foot
  const shown = part < 1 ? [...down.filter((q) => q.y < end.y), end] : down
  const path = [...[...down].reverse(), P(top.x, L.window)]
  const u = r.stage === 'up' ? 1 - r.left / UP : r.stage === 'down' ? r.left / DOWN : r.stage === 'window' || r.stage === 'work' ? 1 : null
  const fall = r.stage === 'fall' ? 1 - r.left / FALL : 0
  return { r, x, top, sill, shown, end, part, fall, basket: u === null ? null : along(path, clamp(u)) }
}

// The cord from a rope at the stand to the seat of who has borrowed it. It comes straight down, so it never crosses a name.
export function cordAt(L, p) {
  const seat = seatAt(L, p)
  const foot = P(L.hooks[p.rope].x, L.rail + 6)
  const end = P(seat.x, seat.y - 12 * L.k)
  if (!L.many) return [foot, P(seat.x, L.tall ? 238 : 262), end]
  // Down between the signs of the shops, across below them, and to a back seat between two front seats.
  const x = L.tall && foot.x > 159 && foot.x < 223 ? 223 : foot.x
  const y = (L.tall ? 250 : 266) + p.rope * (L.tall ? 5 : 7)
  const down = p.seat > 3 ? seat.x + L.seat.pitch / 2 : seat.x
  return [foot, ...(x === foot.x ? [] : [P(x, L.sign.y - 11)]), P(x, y), P(down, y), ...(p.seat > 3 ? [P(down, end.y - (L.tall ? 14 : 20))] : []), end]
}

// A slip that flies between a seat and the stand.
export function slipAt(L, p, sim) {
  if (p.phase !== 'sit') return null
  const seat = seatAt(L, p)
  const stack = (i) => P(L.boss.x - (L.tall ? 30 : 60) - Math.min(i, 3) * (L.tall ? 12 : 20), L.rail + (L.tall ? 9 : 12))
  if (p.state === 'fly') return mix(P(seat.x, seat.y - 12), stack(sim.asks.length), clamp(p.t / FLY))
  if (p.state === 'queue') return stack(sim.asks.indexOf(p))
  if (p.state === 'back') return mix(P(L.hooks[p.rope].x, L.rail + 8), seat, clamp(p.t / FLY))
  return null
}

// The van or the bus: it comes before its people, and drives off after them.
export function vanAt(L, sim) {
  const { cfg } = sim
  if (!cfg.van) return null
  const [g] = cfg.groups
  const t = (sim.clock % cfg.every) - g.at
  const stay = cfg.happens ? 9 : 6.6
  if (t < -1.3 || t > stay + 1.2) return null
  const off = t < 0 ? -t / 1.3 : t > stay ? (t - stay) / 1.2 : 0
  return { ...L.van, dx: off * off * (L.W + 20 - L.van.x), t }
}
