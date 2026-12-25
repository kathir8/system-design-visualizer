// Where everything stands in the picture. No drawing here, so tests can check it.

const mix = (a, b, t) => a + (b - a) * t

// On phones the top right corner stays empty, because Pause and Restart are there.
export function layout(tall, sim) {
  const n = sim.shops.length
  const two = sim.thin || sim.cheat > 0 // more people than the office helper are in the street
  if (tall) {
    const gap = 372 / n
    const lane = two ? [0, 62, 40, 0][n] : 0
    return {
      tall, box: [380, 456], people: 0.82, wide: Math.min(250, gap - 10), high: 96,
      shops: sim.shops.map((_, i) => ({ x: 4 + gap * (i + 0.5), y: 318 })), // the middle of the top of each shop
      gates: sim.shops.map((_, i) => ({ x: 4 + gap * (i + 0.5), y: 118 })),
      from: 234, to: 291, lane,
    }
  }
  const box = n === 1 ? [720, 402] : [860, 480]
  const cell = (box[1] - 40) / n
  const middle = (i) => (n === 1 ? box[1] / 2 : 34 + cell * (i + 0.5))
  return {
    tall, box, people: 1, wide: 240, high: 112, office: n === 1 ? 236 : 262, top: n === 1 ? 72 : 6, // one shop alone needs only a small office
    shops: sim.shops.map((_, i) => ({ x: box[0] - 126, y: middle(i) - 64 })),
    gates: sim.shops.map((_, i) => ({ x: 6, y: middle(i) })),
    from: (n === 1 ? 236 : 262) + 44, to: box[0] - 246 - 42, lane: two && n < 3 ? 48 : 0, cell,
  }
}

// How far someone is from the office: 0 is the office, 1 is the door of the shop.
export function way(who) {
  if (who.at === 'go') return Math.min(1, who.t)
  if (who.at === 'back') return 1 - Math.min(1, who.t)
  return who.at === 'door' ? 1 : 0
}

// The place of someone in the street. `side` is -1 for the office helper, and 1 for everybody else.
export function place(L, i, side, t) {
  const along = mix(L.from, L.to, t)
  const off = side * L.lane
  return L.tall ? { x: L.shops[i].x + off, y: along } : { x: along, y: L.gates[i].y + off + (L.lane ? 2 : 8) }
}
