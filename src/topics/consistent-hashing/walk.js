// Where everything and everybody is. It only uses the simulation, so a test can look at it without a browser.
import { CROSS, HOMES, LEAVE, TURN } from './sim.js'

const clamp = (t) => Math.max(0, Math.min(1, t))
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })

// Wide picture for laptops, tall picture for phones. On phones the top right corner stays empty for Pause and Restart.
// `n` is the number of booths. `road` is the middle line of the round road, and `out` is how far outside of it a home stands.
export function layout(tall, n) {
  const four = n === 4
  if (tall) {
    const xs = four ? [119, 261, 119, 261] : [119, 261, 190]
    return {
      tall, n, box: [380, 494], s: 0.72, road: { x: 40, y: 128, w: 300, h: 328, r: 40 }, out: 26, lane: 17, step: 14,
      sign: { x: 4, y: 4, w: 268, h: 46 }, office: { x: 4, y: 54, w: 268, h: 34 }, mid: 190,
      w: 136, h: 91, xs, ys: four ? [152, 152, 304, 304] : [152, 152, 304], head: 19, cards: { x: 6, y: 20, w: 17.7, h: 14.5, cols: 7, rows: 3 }, desk: 65,
      line: { x: 31, y: 13, gap: -21.5, per: 5, row: 24, rows: 2 }, exit: 56,
    }
  }
  return {
    tall, n, box: [860, 492], s: 1, road: { x: 48, y: 48, w: 764, h: 396, r: 64 }, out: 31, lane: 24, step: 21,
    sign: { x: 78, y: 72, w: 340, h: 50 }, office: { x: 434, y: 72, w: 348, h: 50 }, mid: 608,
    w: 172, h: 148, xs: four ? [160, 340, 520, 700] : [186, 430, 674], ys: [148, 148, 148, 148], head: 28, cards: { x: 8, y: 32, w: 22.3, h: 22, cols: 7, rows: 3 }, desk: 104,
    line: { x: 54, y: 20, gap: -25, per: 6, row: 31, rows: 3 }, exit: 80,
  }
}

// A place on the round road. Home 1 is at 1, home 24 at 24, and after 24 comes 1 again. `out` goes away from the park.
export function around(L, at, out = 0) {
  const { x, y, w, h, r } = L.road
  const a = w - 2 * r
  const b = h - 2 * r
  const q = (Math.PI * r) / 2
  const all = 2 * (a + b) + 4 * q
  let d = ((((at - 0.75) / HOMES) % 1) + 1) % 1 * all
  const side = (px, py, dx, dy) => ({ x: px + dx * d + dy * out, y: py + dy * d - dx * out })
  const corner = (cx, cy, from) => { const t = from + d / r; return { x: cx + Math.cos(t) * (r + out), y: cy + Math.sin(t) * (r + out) } }
  const parts = [
    [a, () => side(x + r, y, 1, 0)], [q, () => corner(x + w - r, y + r, -Math.PI / 2)],
    [b, () => side(x + w, y + r, 0, 1)], [q, () => corner(x + w - r, y + h - r, 0)],
    [a, () => side(x + w - r, y + h, -1, 0)], [q, () => corner(x + r, y + h - r, Math.PI / 2)],
    [b, () => side(x, y + h - r, 0, -1)], [q, () => corner(x + r, y + r, Math.PI)],
  ]
  for (const [length, point] of parts) {
    if (d <= length) return point()
    d -= length
  }
  return parts[0][1]()
}

// A place in the line of a booth. The first one stands on the right, so it can leave without crossing the line.
// The line turns at the end of each row.
export function spot(L, booth, place) {
  const { x, y, gap, per, row, rows } = L.line
  const at = (i) => {
    const k = Math.min(i, per * rows - 1)
    const r = Math.floor(k / per)
    const c = k % per
    return { x: L.xs[booth] + x + gap * (r % 2 ? per - 1 - c : c), y: L.ys[booth] + L.h + y + row * r }
  }
  const i = Math.floor(place)
  return mix(at(i), at(i + 1), place - i)
}

// Just outside the home, where a child starts.
const door = (L, home) => around(L, home, L.tall ? 1 : 2)

// Whoever comes to a line walks to the free place below its end first, and then up. So nobody walks through the line.
function arrive(L, from, p, t) {
  const to = spot(L, p.booth, p.spot)
  const below = { x: to.x, y: to.y + L.line.row }
  return t < 0.8 ? mix(from, below, t / 0.8) : mix(below, to, (t - 0.8) / 0.2)
}

// Is this place behind a booth, the office or the sign?
export function hidden(L, { x, y }, more = 0) {
  const inside = (a, b, w, h) => x > a - more && x < a + w + more && y > b - more && y < b + h + more
  return L.xs.some((c, i) => inside(c - L.w / 2, L.ys[i], L.w, L.h)) || [L.office, ...(L.tall ? [] : [L.sign])].some((r) => inside(r.x, r.y, r.w, r.h))
}

export function whereIs(p, L) {
  if (p.phase === 'door') return door(L, p.home)
  if (p.phase === 'road') return around(L, p.at)
  if (p.phase === 'turn') return arrive(L, around(L, p.from.at), p, clamp(p.t / TURN))
  if (p.phase === 'straight') return arrive(L, whereIs(p.from, L), p, clamp(p.t / CROSS))
  if (p.phase === 'back') return mix(whereIs(p.from, L), around(L, p.at), clamp(p.t / TURN))
  if (p.phase === 'leave') {
    if (p.from.phase === 'door') return door(L, p.home)
    const a = spot(L, p.from.booth, p.from.spot)
    const b = { x: L.xs[p.from.booth] + L.exit, y: a.y + 2 }
    const t = p.t / LEAVE
    return t < 0.2 ? mix(a, b, t / 0.2) : mix(b, { x: b.x, y: b.y + L.line.row * 2 }, (t - 0.2) / 0.8)
  }
  return spot(L, p.booth, p.spot)
}
