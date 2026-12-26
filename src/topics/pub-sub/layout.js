// Where everything stands in the picture. No drawing here, so tests can check it.
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
// A way with corners, so that nothing flies over a word that somebody wants to read. `t` goes from 0 to 1.
export function along(points, t) {
  const legs = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let left = Math.max(0, Math.min(1, t)) * legs.reduce((a, b) => a + b, 0)
  for (let i = 0; i < legs.length; i++) {
    if (left <= legs[i]) return mix(points[i], points[i + 1], legs[i] ? left / legs[i] : 1)
    left -= legs[i]
  }
  return points.at(-1)
}

// One shelf for each topic, or one table for all pages.
export const shelvesOf = (sim) => (sim.how === 'all' ? ['*'] : [...new Set(sim.writers.map((w) => w.topic))])

// On phones the top right corner stays empty, because Pause and Restart are there.
export function layout(tall, sim) {
  const homes = sim.homes.length
  const writers = sim.writers.length
  const shelves = shelvesOf(sim).length
  if (tall) {
    const xs = homes > 4 ? [34, 96, 159, 221, 284, 346] : [48, 143, 237, 332]
    const w = { 1: 200, 2: 172, 3: 114 }[shelves]
    const x0 = { 1: 90, 2: 14, 3: 12 }[shelves]
    return {
      tall, box: [380, 456],
      writers: { 1: [44], 2: [56, 170], 3: [44, 126, 208] }[writers].map((x) => ({ x, y: 52 })),
      shop: { x: 6, y: 100, w: 368, h: 154, title: { x: 14, y: 118 } },
      shelves: Array.from({ length: shelves }, (_, i) => ({ x: x0 + i * (w + (shelves === 3 ? 7 : 8)), y: 126, w, h: 56, slot: { x: x0 + i * (w + (shelves === 3 ? 7 : 8)) + w - 22, y: 154 } })),
      homes: xs.map((x) => ({ x, y: 322, box: { x, y: 226 }, door: { x, y: 276 }, out: { x, y: 268 } })),
      size: homes > 4 ? 0.78 : 0.95,
    }
  }
  const ys = homes > 4 ? [48, 125, 202, 279, 356, 433] : [66, 180, 294, 408]
  const rows = { 1: [240], 2: [156, 324], 3: [110, 240, 370] }
  return {
    tall, box: [860, 480],
    writers: rows[writers].map((y) => ({ x: 84, y })),
    shop: { x: 252, y: 12, w: 292, h: 456, title: { x: 268, y: 38 } },
    shelves: rows[shelves].map((y) => ({ x: 266, y: y - 46, w: 158, h: 92, slot: { x: 392, y: y + 18 } })),
    homes: ys.map((y) => ({ x: 688, y, box: { x: 504, y }, door: { x: 636, y }, out: { x: 566, y } })),
    size: homes > 4 ? 0.9 : 1.1,
  }
}

const shelfAt = (L, sim, topic) => L.shelves[sim.how === 'all' ? 0 : shelvesOf(sim).indexOf(topic)]
const desk = (L, w) => (L.tall ? { x: L.writers[w.i].x + 20, y: 56 } : { x: L.writers[w.i].x + 34, y: L.writers[w.i].y + 6 })

// The new page on its way to the shelf.
export function bringing(sim, L, w) {
  const from = desk(L, w)
  const to = shelfAt(L, sim, w.topic).slot
  return along(L.tall ? [from, { x: from.x, y: 90 }, { x: to.x, y: 90 }, to] : [from, { x: 226, y: from.y }, { x: 226, y: to.y }, to], w.t)
}

// A writer without a shop, in front of a home. Two writers never stand on each other.
const stop = (L, w, home) => (L.tall ? { x: L.homes[home].x, y: 262 - w.i * 58 } : { x: 612 - w.i * 62, y: L.homes[home].y })
export function walker(sim, L, w) {
  const base = L.writers[w.i]
  if (!['walk', 'give', 'knock', 'home'].includes(w.at)) return base
  const here = stop(L, w, w.route[w.stop])
  if (w.at === 'home') return along([here, base], w.t)
  if (w.at !== 'walk') return here
  return along([w.stop ? stop(L, w, w.route[w.stop - 1]) : base, here], w.t)
}

// A copy on its way to a home.
export function tripAt(sim, L, x) {
  const h = L.homes[x.home]
  if (x.at === 'door') return h.door
  if (x.at === 'back') return along([h.door, h.out], x.t)
  if (x.at === 'drop') return along([h.door, L.tall ? { x: h.x - 22, y: h.door.y - 4 } : { x: h.door.x - 34, y: h.y + 34 }], x.t)
  if (x.box) return along([h.out, h.door], x.t)
  const from = shelfAt(L, sim, x.page.topic).slot
  const lane = L.tall ? [{ x: from.x, y: 200 }, { x: h.x, y: 200 }] : [{ x: 452, y: from.y }, { x: 452, y: h.y }]
  return along([from, ...lane, h.door], x.t)
}
