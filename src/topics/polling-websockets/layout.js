// Where everything stands in the picture. No drawing here, so tests can check it.

const mix = (a, b, t) => a + (b - a) * t

// On phones the top right corner stays empty, because Pause and Restart are there.
export function layout(tall, sim) {
  const n = sim.homes.length
  if (tall) {
    const gap = 372 / n
    const size = Math.min(1, gap / 124)
    return {
      tall, box: [380, 440], size,
      homes: sim.homes.map((_, i) => ({ x: 4 + gap * (i + 0.5), y: 366 })),
      from: 328, to: 204, // the wires go up, from the homes to the shop
      side: Math.min(31, gap / 4), // how far words on the same wire stay from its middle
    }
  }
  const gap = 472 / n
  return {
    tall, box: [860, 480], size: 1.2,
    homes: sim.homes.map((_, i) => ({ x: 90, y: gap * (i + 0.5) - 4 })),
    from: 172, to: 470,
    side: 20,
  }
}

// Which side of the wire a word takes, so that two words never lie on each other.
export function lane(w, h) {
  if (!h.wish) return 0
  if (h.how === 'open') return w.way === 'in' ? -1 : 1
  return w.second ? -1 : 1
}

// The place of a word. `half` is half of its length along the wire.
export function place(w, h, L, half) {
  const t = Math.min(1, w.way === 'in' ? w.t : 1 - w.t)
  const dir = Math.sign(L.to - L.from)
  const along = mix(L.from + dir * (half + 3), L.to - dir * (half + 3), t)
  const off = lane(w, h) * L.side
  return L.tall ? { x: L.homes[h.i].x + off, y: along } : { x: along, y: L.homes[h.i].y + off }
}
