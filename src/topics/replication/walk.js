// Where everything and everybody is. It only uses the simulation, so a test can look at it without a browser.
import { LEAVE, WALK } from './sim.js'

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const clamp = (t) => Math.max(0, Math.min(1, t))

// Wide picture for laptops, tall picture for phones. On phones the top right corner stays empty for Pause and Restart.
export function layout(tall, n) {
  const one = n === 1
  if (tall) {
    const up = one ? 40 : 0 // one shop needs no road above it
    return {
      box: [380, 452 - up], tall, one, s: 0.8, w: one ? 260 : 121, h: 150, top: 158 - up,
      x: one ? [190] : [190, 64, 316], lanes: [126, 144],
      sign: { x: 4, y: 4, w: 268, h: 52 }, card: { x: 4, y: 62, w: 268, h: 42 },
      desk: 323 - up, rows: 351 - up, step: 28, cols: one ? 8 : 3, gap: one ? 34 : 26, left: one ? -120 : -50, exit: one ? 150 : 30, aside: 53, end: 474 - up,
      row: 20, book: 32, counter: 116,
    }
  }
  return {
    box: [860, 480], tall, one, s: 1.15, w: one ? 330 : 256, h: 232, top: 98,
    x: one ? [430] : [430, 146, 714], lanes: [66, 84],
    sign: { x: 246, y: 6, w: 368, h: 46 }, card: { x: 626, y: 6, w: 226, h: 46 },
    desk: 350, rows: 390, step: 34, cols: one ? 10 : 4, gap: one ? 42 : 34, left: one ? -190 : -106, exit: one ? 230 : 40, aside: 66, end: 506,
    row: 29, book: 54, counter: 180,
  }
}

export function spot(L, shop, place) {
  const at = (i) => {
    const x = L.x[shop]
    if (i <= 0) return { x, y: L.desk }
    const row = Math.floor((i - 1) / L.cols)
    const k = (i - 1) % L.cols
    return { x: x + L.left + L.gap * (row % 2 ? L.cols - 1 - k : k), y: L.rows + L.step * row }
  }
  const i = Math.floor(place)
  return mix(at(i), at(i + 1), place - i)
}
const slot = (L, shop, k) => ({ x: L.x[shop] + L.aside + (L.tall ? 0 : (k % 2) * 32), y: L.rows + L.step * (L.tall ? k : Math.floor(k / 2)) })

export function whereIs(p, L) {
  if (p.phase === 'leave') {
    const a = whereIs(p.from, L)
    const b = { x: L.x[p.from.shop] + L.exit - (p.lane ? (L.tall ? 20 : 28) : 0), y: Math.max(a.y + 14, L.rows - 8) }
    const t = p.t / LEAVE
    return t < 0.3 ? mix(a, b, t / 0.3) : mix(b, { x: b.x, y: L.end }, (t - 0.3) / 0.7)
  }
  if (p.phase === 'aside') return mix({ x: L.x[p.shop], y: L.desk }, slot(L, p.shop, p.slot), clamp(p.t / 0.5))
  const to = spot(L, p.shop, p.place)
  return mix(p.from ? whereIs(p.from, L) : { x: Math.min(to.x, L.x[p.shop] + (L.one ? 60 : L.left + L.gap)), y: L.end }, to, clamp(p.t / WALK))
}

// A helper leaves over the roof, rides along the road and goes down to the other shop. Each direction has its own lane.
// Before they leave, helpers stand on the roof, one behind the other: `r.spot`.
export function rideAt(r, L) {
  const b = L.x[r.to]
  if (r.from === 'photo') return mix({ x: L.card.x + 24, y: L.card.y + L.card.h / 2 }, { x: b, y: L.top + 6 }, clamp(r.t))
  const a = L.x[r.from]
  const dir = b > a ? 1 : -1
  const lane = L.lanes[dir > 0 ? 0 : 1]
  const side = L.tall ? 14 : 22
  const from = { x: a + dir * ((L.tall ? 19 : 28) + (1 - Math.min(r.spot ?? 0, 1)) * (L.tall ? 29 : 42)), y: L.top - (L.tall ? 7 : 11) }
  const to = { x: b - dir * side, y: L.top }
  if (r.wait > 0) return { ...from, dir }
  const up = from.y - lane
  const down = L.top - lane
  const far = Math.abs(to.x - from.x)
  const gone = clamp(r.t) * (up + far + down)
  if (gone < up) return { x: from.x, y: from.y - gone, dir }
  if (gone < up + far) return { x: from.x + dir * (gone - up), y: lane, dir }
  return { x: to.x, y: lane + gone - up - far, dir }
}
