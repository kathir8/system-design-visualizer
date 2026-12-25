// Where every person (or request) stands and walks, so that nobody walks through anybody.
// On a laptop the line turns: the first row goes to the left, the second to the right, the third to the left again.
// New ones come along a free row. The helped ones leave by one path, and those who give up by another.
export const walks = {
  tall: {
    front: { x: 92, y: 402 },
    slot: (i) => ({ x: 128 + i * 32, y: 402 }),
    row: () => 402,
    come: (to) => [{ x: Math.max(404, to.x + 270), y: 402 }, to],
    home: [{ x: 92, y: 402 }, { x: 92, y: 435 }, { x: 402, y: 435 }],
    away: [{ x: 128, y: 402 }, { x: 128, y: 467 }, { x: 300, y: 467 }],
  },
  wide: {
    front: { x: 236, y: 280 },
    slot: (i) => {
      const row = Math.floor(i / 5)
      return { x: row % 2 ? 32 + (i % 5) * 40 : 192 - (i % 5) * 40, y: 280 + row * 62 }
    },
    // All walk equally fast, so a short way starts further outside.
    // The second row is filled from the left, so they walk below it and then up.
    row: (i) => (i < 5 ? 280 : 404),
    come: (to, row) => [{ x: Math.min(-26, to.x - 220), y: row }, { x: to.x, y: row }, to],
    home: [{ x: 236, y: 280 }, { x: 236, y: 150 }, { x: -30, y: 150 }],
    away: [{ x: 192, y: 280 }, { x: 192, y: 215 }, { x: -30, y: 215 }],
  },
}

const between = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const long = (a, b) => Math.hypot(b.x - a.x, b.y - a.y)

// The point at the share t of a path with corners.
export function along(path, t) {
  let left = t * path.slice(1).reduce((sum, p, i) => sum + long(path[i], p), 0)
  for (let i = 1; i < path.length; i++) {
    const part = long(path[i - 1], path[i])
    if (left <= part) return between(path[i - 1], path[i], part ? left / part : 1)
    left -= part
  }
  return path.at(-1)
}

const STEP = 12 // nobody moves further than this in one frame
function glide(from, to) {
  const far = long(from, to)
  return far ? between(from, to, Math.min(0.3, STEP / far)) : to
}

// `before` holds the places of the last frame. With `soft` everybody glides from there to the new place.
// `up` moves everybody up in the picture.
export function placesOf(sim, tall, before, soft, up = 0) {
  const W = walks[tall ? 'tall' : 'wide']
  const line = sim.queue.filter((q) => !q.own)
  // The next one waits until the place in front is free.
  const leaving = sim.jobs.some((j) => j.phase === 'back' && j.t < 0.12)
  const away = sim.jobs.some((j) => j.phase === 'left' && j.t < 0.12)
  const later = (leaving && sim.desk && !sim.desk.own) || away ? 1 : 0
  const places = new Map()
  let ahead = 0 // those who are still coming, in front of this one
  for (const j of sim.jobs) {
    if (j.own) continue // Nila's own work
    const from = before.get(j.id)
    let to
    let row
    if (j.phase === 'go') {
      const i = line.length + ahead++
      row = from?.row ?? W.row(i) // everybody keeps the row in which they came in
      to = along(W.come(!i && !sim.desk && !leaving ? W.front : W.slot(row === 280 ? Math.min(i + later, 4) : Math.min(i + later, 14)), row), j.t)
    }
    else if (j.phase === 'wait') to = W.slot(Math.max(0, line.indexOf(j)) + later)
    else if (j.phase === 'desk') to = leaving ? W.slot(0) : W.front
    else to = along(j.phase === 'back' ? W.home : W.away, j.t)
    to = { x: to.x, y: to.y - up }
    places.set(j.id, { ...(from && soft ? glide(from, to) : to), row })
  }
  return places
}
