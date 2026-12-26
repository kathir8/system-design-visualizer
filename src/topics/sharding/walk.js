// Where everything and everybody is. It only uses the simulation, so a test can look at it without a browser.
import { LEAVE, Sim, WALK } from './sim.js'

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const clamp = (t) => Math.max(0, Math.min(1, t))

// Wide picture for laptops, tall picture for phones. On phones the top right corner stays empty for Pause and Restart.
// `m` is the number of columns: the counters, and the list at the door if there is one.
export function layout(tall, m, list = false, gate = false) {
  const one = m === 1
  const four = m === 4
  const L = tall ? {
    box: [380, 466], s: 0.8, w: one ? 250 : four ? 89 : 121, h: 172, top: 126,
    xs: one ? [190] : four ? [49, 143, 237, 331] : [64, 190, 316],
    sign: { x: 4, y: 4, w: 268, h: 46 }, card: { x: 4, y: 54, w: 150, h: 26 }, lanes: [94, 108],
    shelf: 51, cw: one ? 40 : 28, ch: four ? 20.5 : 27, cols: one ? 6 : four ? 3 : 4, rows: four ? 4 : 3, desk: 136, bag: one ? 1 : 0.78,
    at: 314, line: 343, step: 27, per: one ? 8 : four ? 2 : 3, gap: one ? 30 : 27, left: one ? -105 : four ? -34 : -43, exit: one ? 114 : four ? 28 : 36, end: 488, help: { x: 127, y: 444 },
  } : {
    box: [860, 484], s: 1.15, w: one ? 340 : four ? 204 : 256, h: 236, top: 98,
    xs: one ? [430] : four ? [112, 324, 536, 748] : [146, 430, 714],
    sign: { x: 246, y: 6, w: 368, h: 46 }, card: { x: 632, y: 12, w: 220, h: 34 }, lanes: [66, 82],
    shelf: 54, cw: one ? 53 : four ? 47 : 58, ch: 43, cols: one ? 6 : 4, rows: 3, desk: 188, bag: 1.25,
    at: 354, line: 393, step: 34, per: one ? 8 : 5, gap: one ? 40 : four ? 30 : 34, left: one ? -145 : four ? -88 : -108, exit: one ? 178 : four ? 66 : 84, end: 510, help: { x: 288, y: 440 },
  }
  const x = (shop) => L.xs[shop === 'list' ? 0 : shop + (list ? 1 : 0)]
  if (tall && list) Object.assign(L, { per: 3, gap: 24, left: -34, exit: 37 })
  // With gates, people come in at the gate line and go out there.
  if (gate) Object.assign(L, { gate: L.box[1] - (tall ? 24 : 30), end: L.box[1] - (tall ? 38 : 50) })
  return { ...L, tall, one, m, x }
}

export function spot(L, shop, place) {
  const at = (i) => {
    // The first one stands at the desk, the second one right behind, and then the line turns.
    const x = L.x(shop)
    if (i <= 0) return { x: x + L.left, y: L.at }
    const row = Math.floor((i - 1) / L.per)
    const k = (i - 1) % L.per
    return { x: x + L.left + L.gap * (row % 2 ? L.per - 1 - k : k), y: L.line + L.step * row }
  }
  const i = Math.floor(place)
  return mix(at(i), at(i + 1), place - i)
}

export function whereIs(p, L) {
  if (p.phase === 'help') return L.help
  if (p.phase === 'back') return mix(whereIs(p.from, L), { x: L.help.x + (L.tall ? 14 : 22), y: L.help.y }, clamp(p.t / WALK))
  if (p.phase === 'leave') {
    const a = whereIs(p.from, L)
    if (p.from.phase === 'help') return mix(a, { x: a.x, y: L.end }, p.t / LEAVE)
    const b = { x: L.x(p.from.shop) + L.exit, y: p.from.place < 0.5 ? a.y + 2 : a.y + L.step / 2 }
    const t = p.t / LEAVE
    return t < 0.4 ? mix(a, b, t / 0.4) : mix(b, { x: b.x, y: L.end }, (t - 0.4) / 0.6)
  }
  const to = spot(L, p.shop, p.place)
  return mix(p.from ? whereIs(p.from, L) : { x: to.x, y: L.end }, to, clamp(p.t / WALK))
}

// The middle of a place on the shelf.
export const cellAt = (L, k) => ({ x: (L.w - L.cw * L.cols) / 2 + L.cw * ((k % L.cols) + 0.5), y: L.shelf + L.ch * (Math.floor(k / L.cols) + 0.5) })

// A helper carries a bag up to the road, along it and down to the other counter. Each direction has its own lane.
export function moverAt(m, L) {
  const a = L.x(m.from)
  const b = L.x(m.to)
  const lane = L.lanes[b > a ? 0 : 1]
  const w = Sim.way(m)
  return { x: a + (b - a) * w.along, y: L.top + 4 + (lane - L.top - 4) * w.up }
}
