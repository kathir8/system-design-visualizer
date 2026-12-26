// Where everything stands in the picture. No drawing here, so tests can check it.
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
const inside = (t) => Math.max(0, Math.min(1, t))
// A way with corners, so that nothing flies over a number that somebody wants to read. `t` goes from 0 to 1.
function along(points, t) {
  const legs = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let left = inside(t) * legs.reduce((a, b) => a + b, 0)
  for (let i = 0; i < legs.length; i++) {
    if (left <= legs[i]) return mix(points[i], points[i + 1], legs[i] ? left / legs[i] : 1)
    left -= legs[i]
  }
  return points.at(-1)
}

// On phones the top right corner stays empty, because Pause and Restart are there.
export function layout(tall, sim) {
  const n = sim.staff.length
  const second = Boolean(sim.cfg.bad || sim.rate) // the box for slips that nobody can read
  if (tall) {
    const at = { 1: [190], 2: [100, 280], 3: [66, 190, 314] }[n]
    return {
      tall, box: [380, 456], people: 0.82, spots: 5, step: 32,
      line: { x: 150, y: 58 }, counter: { x: 216, y: 58 },
      tray: { x: 8, y: 142, w: 364, h: 94, cols: 6, rows: 2, dx: 44, dy: 36, first: { x: 34, y: 171 } },
      staff: at.map((x) => ({ x, y: 298 })), size: n === 3 ? 0.8 : 0.95,
      ready: { x: 8, y: 390, w: second ? 236 : 364, h: 58 }, odd: second ? { x: 252, y: 390, w: 120, h: 58 } : null,
    }
  }
  const rows = { 1: [240], 2: [150, 330], 3: [92, 236, 380] }[n]
  return {
    tall, box: [860, 480], people: 1, spots: 6, step: 38,
    line: { x: 212, y: 196 }, counter: { x: 282, y: 196 },
    tray: { x: 350, y: 62, w: 172, h: 356, cols: 3, rows: 7, dx: 54, dy: 40, first: { x: 382, y: 133 } },
    staff: rows.map((y) => ({ x: 636, y })), size: 1,
    ready: { x: 742, y: second ? 40 : 110, w: 110, h: 236 }, odd: second ? { x: 742, y: 312, w: 110, h: 128 } : null,
  }
}

export const mostSlips = (L) => L.tray.cols * L.tray.rows
export const cell = (L, k) => ({ x: L.tray.first.x + (k % L.tray.cols) * L.tray.dx, y: L.tray.first.y + Math.floor(k / L.tray.cols) * L.tray.dy })
export const hand = (L, i) => ({ x: L.staff[i].x, y: L.staff[i].y - 46 * L.size })
export const spot = (L, k) => ({ x: L.line.x - k * L.step, y: L.line.y })

// The way home. People with a number or a photo use the lower path, and people who give up use another one.
export function home(L, c) {
  const from = spot(L, c.spot)
  const none = c.got === 'none'
  if (L.tall && none) return along([from, { x: from.x - 36, y: 114 }, { x: -30, y: 114 }], c.t)
  if (L.tall) return along([from, { x: from.x, y: 114 }, { x: 410, y: 114 }], c.t)
  const y = none ? 78 : 330
  return along([from, { x: from.x - 36, y }, { x: -30, y }], c.t)
}

const desk = (L) => ({ x: L.counter.x, y: L.counter.y + 10 })
const place = (L, k) => cell(L, Math.max(0, Math.min(mostSlips(L) - 1, k)))

// From the counter into the tray: the new slip goes around the slips that are there.
function wayIn(L, k) {
  const to = place(L, k)
  if (!L.tall) return [desk(L), { x: 334, y: desk(L).y }, { x: 334, y: to.y + 38 }, { x: to.x, y: to.y + 38 }, to]
  return k < L.tray.cols ? [desk(L), to] : [desk(L), { x: 282, y: 150 }, { x: 282, y: to.y }, to]
}

// The slips that are drawn: `k` is the place in the tray.
export function slipsIn(sim, L) {
  return sim.tray.slice(0, mostSlips(L)).map((s, k) => ({ s, ...(s.tries || s.fly >= 1 ? cell(L, k) : along(wayIn(L, k), s.fly)) }))
}

// The slip that a worker holds, or the photo that is ready.
export function held(sim, L, w) {
  if (!w.slip) return null
  const h = hand(L, w.i)
  const at = desk(L)
  const side = L.tall ? h.x + (w.i && w.i === sim.staff.length - 1 ? -62 : 62) : 746
  if (w.at === 'take') {
    if (!sim.queue) return along([at, h], w.t)
    const from = place(L, sim.keep ? sim.tray.indexOf(w.slip) : 0)
    // Between the rows of the tray, and then beside the names of the workers.
    return along(L.tall ? [{ x: from.x, y: from.y + 18 }, { x: from.x + 22, y: from.y + 18 }, { x: from.x + 22, y: 226 }, { x: h.x, y: 226 }, h] : [{ x: from.x, y: from.y - 20 }, { x: 542, y: from.y - 20 }, { x: 542, y: h.y }, h], w.t)
  }
  if (w.at === 'put') {
    if (!sim.queue) return along([h, at], w.t)
    if (L.tall) return along([h, { x: side, y: h.y }, { x: side, y: 378 }, { x: L.ready.x + 40, y: 378 }], w.t)
    return along([h, { x: side, y: h.y }, { x: side, y: L.ready.y + 60 }, { x: L.ready.x + L.ready.w / 2, y: L.ready.y + 60 }], w.t)
  }
  if (w.at === 'throw') {
    if (L.tall) return along([h, { x: side, y: h.y }, { x: side, y: 378 }, { x: L.odd.x + 60, y: 378 }], w.t)
    return along([h, { x: side, y: h.y }, { x: side, y: L.odd.y + 58 }, { x: L.odd.x + L.odd.w / 2, y: L.odd.y + 58 }], w.t)
  }
  if (w.at === 'back') {
    const to = place(L, sim.tray.length - (sim.tray.includes(w.slip) ? 1 : 0))
    return along(L.tall ? [h, { x: to.x, y: 244 }, to] : [h, { x: 542, y: h.y }, { x: 542, y: to.y }, to], w.t)
  }
  return h
}
