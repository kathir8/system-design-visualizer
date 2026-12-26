// Where everything stands in the picture, and which way people walk. No drawing here, so tests can check it.

// On phones the top right corner stays empty, because Pause and Restart are there.
export function layout(tall, sim) {
  const n = sim.homes.length
  const many = sim.counters.length
  const both = many === 2 // ready sets, a list and the store room in one picture
  if (tall) {
    const gap = 372 / Math.max(1, n)
    const homes = Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: 354 }))
    const counters = many === 1 ? [{ x: 4, y: 4, w: 252, h: 202 }] : both ? [0, 1].map((i) => ({ x: 5 + i * 187, y: 132, w: 183, h: 98 })) : [0, 1, 2].map((i) => ({ x: 4 + i * 125, y: 106, w: 122, h: 100 }))
    return {
      tall, box: [380, 440], size: 1, homes, counters,
      door: (i) => ({ x: homes[i].x, y: 296 }),
      slot: (c, k) => { const r = counters[c]; return { x: r.x + r.w / 2, y: r.y + r.h + 21 + k * 30 } },
      small: 0.72,
      store: { x: 4, y: 4, w: 252, h: 88 }, wire: [{ x: 130, y: 128 }, { x: 130, y: 97 }],
    }
  }
  const gap = 480 / Math.max(1, n)
  const homes = Array.from({ length: n }, (_, i) => ({ x: 88, y: gap * (i + 0.5) - 9 }))
  const counters = many === 1 ? [{ x: 596, y: 40, w: 256, h: 400 }] : both ? [0, 1].map((i) => ({ x: 340, y: 44 + i * 240, w: 206, h: 152 })) : homes.map((h) => ({ x: 640, y: h.y - 68, w: 212, h: 138 }))
  return {
    tall, box: [860, 480], size: 1.2, homes, counters,
    door: (i) => ({ x: 182, y: homes[i].y }),
    slot: (c, k) => { const r = counters[c]; return { x: r.x - 46 - k * 58, y: r.y + r.h / 2 } },
    small: 1.2,
    store: { x: 694, y: 96, w: 158, h: 288 }, wire: [{ x: 552, y: 240 }, { x: 688, y: 240 }],
  }
}

export const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const bend = (a, c, b, t) => mix(mix(a, c, t), mix(c, b, t), t)

export function place(h, L) {
  const c = h.trip.counter
  const door = L.door(h.i)
  if (h.phase === 'go') return mix(door, L.slot(c, h.slot), h.t)
  if (h.phase === 'line') return L.slot(c, h.slot)
  const front = L.slot(c, 0)
  if (h.phase === 'served') return front
  // On the way back, people first step aside, and then go around those who stand in the line.
  // Near the top they go down, and near the bottom they go up, so that nobody leaves the picture.
  if (L.tall) return bend(front, { x: front.x + (door.x >= front.x ? 90 : -90), y: front.y + 6 }, door, h.t ** 0.7)
  const down = front.y < 160 || (front.y < 320 && door.y >= front.y)
  return bend(front, { x: front.x - 12, y: front.y + (down ? 105 : -105) }, door, h.t ** 0.7)
}
