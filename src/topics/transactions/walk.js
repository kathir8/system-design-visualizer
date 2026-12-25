// Where every person (or request) stands and walks, so that nobody walks through anybody.
// There is one line. The first one goes to whoever is free: desk 0 or desk 1.
// On a laptop the line turns: the first row goes to the left, the second to the right, the third to the left again.
export const walks = {
  tall: {
    y: 0,
    front: (desk, two) => ({ x: 92, y: two && desk ? 62 : 0 }),
    slot: (i) => ({ x: 134 + i * 32, y: 0 }),
    row: () => 0,
    come: (to) => [{ x: Math.max(404, to.x + 270), y: 0 }, to],
    home: (desk, two) => (two && desk ? [{ x: 92, y: 62 }, { x: 404, y: 62 }] : [{ x: 92, y: 0 }, { x: 92, y: 31 }, { x: 404, y: 31 }]),
    away: [{ x: 134, y: 0 }, { x: 134, y: 93 }, { x: 330, y: 93 }],
  },
  wide: {
    y: 0,
    front: (desk, two) => ({ x: 196, y: two ? (desk ? 390 : 160) : 275 }),
    slot: (i) => {
      const row = Math.floor(i / 4)
      return { x: row % 2 ? 22 + (i % 4) * 38 : 136 - (i % 4) * 38, y: 262 + row * 54 }
    },
    row: (i) => (i < 4 ? 262 : 370),
    // All walk equally fast, so a short way starts further outside.
    // The second row is filled from the left, so they walk below it and then up.
    come: (to, row) => [{ x: Math.min(-26, to.x - 190), y: row }, { x: to.x, y: row }, to],
    home: (desk, two) => (two && desk ? [{ x: 196, y: 390 }, { x: 196, y: 446 }, { x: -30, y: 446 }] : two ? [{ x: 196, y: 160 }, { x: 196, y: 100 }, { x: -30, y: 100 }] : [{ x: 196, y: 275 }, { x: 196, y: 165 }, { x: -30, y: 165 }]),
    away: [{ x: 136, y: 262 }, { x: 136, y: 190 }, { x: -30, y: 190 }],
  },
}
const LAST = 11 // places in the line of the wide picture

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
export function placesOf(sim, tall, before, soft, down = 0) {
  const W = walks[tall ? 'tall' : 'wide']
  const two = sim.workers.length > 1
  const line = sim.queue
  // The next one waits until the place in front is free.
  const leaving = (desk) => sim.jobs.some((j) => ['back', 'sad'].includes(j.phase) && j.worker === desk && j.t < 0.14)
  const away = sim.jobs.some((j) => j.phase === 'left' && j.t < 0.12)
  const held = sim.jobs.filter((j) => j.phase === 'desk' && leaving(j.worker)).length
  const later = Math.max(held, away ? 1 : 0)
  const places = new Map()
  let ahead = 0 // those who are still coming, in front of this one
  for (const j of sim.jobs) {
    const from = before.get(j.id)
    let to
    let row
    if (j.phase === 'go') {
      const i = line.length + ahead++
      row = from?.row ?? W.row(i) // everybody keeps the row in which they came in
      const place = tall ? i + later : Math.min(i + later, row === 262 ? 3 : LAST)
      to = along(W.come(W.slot(place), row), j.t)
    } else if (j.phase === 'wait') to = W.slot(tall ? line.indexOf(j) + later : Math.min(line.indexOf(j) + later, LAST))
    else if (j.phase === 'desk') to = leaving(j.worker) ? W.slot(0) : W.front(j.worker, two)
    else to = along(j.phase === 'left' ? W.away : W.home(j.worker, two), j.t)
    to = { x: to.x, y: to.y + down }
    places.set(j.id, { ...(from && soft ? glide(from, to) : to), row })
  }
  return places
}
