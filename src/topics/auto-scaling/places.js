// Where everything stands in the picture, wide for laptops and tall for phones. No drawing here, so tests can use it.
const P = (x, y) => ({ x, y })
const mix = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)
const clamp = (n) => Math.min(1, Math.max(0, n))
// Walks along a path of several points.
export function along(points, t) {
  const parts = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let left = clamp(t) * parts.reduce((a, b) => a + b, 0)
  for (const [i, d] of parts.entries()) {
    if (left <= d || i === parts.length - 1) return mix(points[i], points[i + 1], d ? clamp(left / d) : 1)
    left -= d
  }
  return points[0]
}

export function layout(tall, sim, skin) {
  const { cfg } = sim
  const n = sim.slots.length
  const L = tall
    ? {
        W: 380, H: 362, tall, k: 0.8, gap: 19, most: 12, end: 16, below: 100, head: P(168, 76),
        sign: P(196, 76), rani: P(245, 66), say: P(245, 13), panel: { x: 212, y: 117, w: 162, h: 42 },
        out: 176, in: 200, table: 252, road: { y: 306, h: 50 }, place: { x: 6, y: 108, w: 72, h: 50 },
        grandma: { x: 296, y: 107, w: 82, h: 50 },
      }
    : {
        W: 860, H: 472, tall, k: 1.25, gap: 31, most: 16, end: 36, below: 126, head: P(388, 106),
        sign: P(432, 104), rani: P(530, 92), say: P(530, 20), panel: { x: 606, y: 16, w: 240, h: 132 },
        out: 190, in: 216, table: 300, road: { y: 390, h: 74 }, place: { x: 6, y: 140, w: 112, h: 68 },
        grandma: { x: 744, y: 16, w: 102, h: 132 },
      }
  if (cfg.groups?.some((g) => g.kind === 'bride')) L.gap = tall ? 25 : 40
  if (cfg.grandma) L.panel.w = tall ? 80 : 126
  // One or two tables are drawn bigger, because then there is room.
  const pitch = Math.min(tall ? 188 : 280, (L.W - 6) / n)
  L.s = Math.min(pitch / 75, tall ? 1.32 : cfg.rooms ? 1.68 : n < 3 ? 1.95 : 1.75)
  if (n < 5 && tall) L.table = 241
  if (skin === 'computer') {
    L.table += tall ? 16 : 24 // no road there
    if (!tall) L.in += 22 // below the name "Users"
  }
  const from = L.W / 2 - (pitch * (n - 1)) / 2
  L.tables = Array.from({ length: n }, (_, i) => P(from + pitch * i, L.table))
  L.pitch = pitch
  L.gap = Math.min(L.gap, (L.head.x - L.end) / Math.max(1, Math.min(L.most, sim.span) - 1))
  return L
}

// Everybody stands in one row. When it gets long, people stand closer, but no face covers another.
// Who does not fit is counted beside it. A second row would send every new person through the others.
const slotAt = (L, pos) => P(L.head.x - pos * L.gap, L.head.y)

// Where people come from: the street on the left, or a house or a bus that stands there.
const door = (L, sim, skin) => (skin === 'computer' || sim.cfg.from ? P(L.place.x + L.place.w + (L.tall ? 13 : 20), L.place.y + L.place.h * 0.55) : null)

export function placesOf(sim, tall, skin) {
  const L = layout(tall, sim, skin)
  const wide = L.most // more people than this do not fit, and are shown as a number
  const start = door(L, sim, skin)
  const machine = skin === 'computer'
  const seat = (i) => (machine ? P(L.tables[i].x, L.tables[i].y - (sim.cfg.grow ? 5 : 2) * L.s) : P(L.tables[i].x - 23 * L.s, L.tables[i].y + 2 * L.s))
  const away = machine ? P(start.x, L.out) : P(-24, L.out)
  // Around the house or the bus, so that nobody covers its name.
  const come = (to) => (!start ? [P(-24, L.head.y), to] : to.x < start.x ? [start, P(start.x, L.below), P(to.x, L.below), to] : [start, to])
  const side = (tall ? 13 : 22) * (machine ? -1 : 1) // who comes to a table does not walk through who leaves it
  // Those who give up walk side by side, above those who were served, and around a name that stands in the way.
  const named = machine || sim.cfg.from === 'film'
  const lanes = named && !machine && !tall ? 1 : tall ? 3 : 2
  const leave = ({ x, y }, id) => {
    const from = P(x, y + (machine ? (tall ? 9 : 14) : 0))
    if (named && x - 20 < start.x) return machine ? [from, P(x, L.below), P(start.x, L.below), P(start.x, L.place.y + L.place.h / 2)] : [from, P(x, L.below), P(start.x, L.below), P(start.x, L.out), away]
    const lane = L.out - (start ? 0 : tall ? 30 : 38) - (id % lanes) * (tall ? 14 : 18)
    return [from, P(x - 20, lane), P(away.x, lane)]
  }
  // Everybody walks away at the same speed, so nobody runs into the one in front. At the end of the way they are gone.
  const slow = tall ? 380 : 800
  const quick = tall ? 460 : 966 // at this speed people from two tables do not meet; stage.test.js counts it
  const walkAway = (path, t, far) => {
    const way = path.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - path[i].x, p.y - path[i].y), 0)
    return t * far > way ? null : along(path, (t * far) / way)
  }
  const lane = L.sign.x - (tall ? 8 : 6)
  const line = sim.line
  let hidden = 0
  const people = []
  for (const p of sim.people) {
    let at
    if (p.phase === 'come') at = along(come(slotAt(L, p.pos ?? line.indexOf(p))), p.t)
    else if (p.phase === 'wait') at = slotAt(L, p.pos ?? 0)
    else if (p.phase === 'walk') at = along([slotAt(L, p.pos ?? 0), L.head, P(lane, L.head.y + 26), P(lane, L.in), P(seat(p.table).x + side, L.in), seat(p.table)], p.t)
    else if (p.phase === 'sit') at = seat(p.table)
    else if (p.phase === 'go') at = walkAway([seat(p.table), P(machine ? Math.max(seat(p.table).x, away.x) : seat(p.table).x, L.out), P(away.x, L.out)], p.t, quick)
    else at = walkAway(leave(slotAt(L, p.pos ?? 0), p.id), p.t, slow)
    if ((p.phase === 'come' || p.phase === 'wait') && (p.pos ?? 0) > wide - 0.6) { hidden++; continue }
    if (!at) continue
    people.push({ p, ...at, k: p.phase === 'sit' ? L.s * 0.78 : L.k, sad: sim.sad(p) })
  }
  // Scooters come from the right, stop below the table, and go home to the left. So they never meet.
  const roadAt = (i) => L.road.y + L.road.h - (tall ? 5 : 9) - (i % 2 ? 0 : tall ? 7 : 11)
  const scooters = []
  sim.slots.forEach((s, i) => { if (s?.phase === 'ride') scooters.push({ i, x: L.W + 30 + (L.tables[i].x - L.W - 30) * s.t, y: roadAt(i), t: s.t }) })
  for (const r of sim.riders) scooters.push({ i: r.i, x: L.tables[r.i].x + (-40 - L.tables[r.i].x) * r.t, y: roadAt(r.i), home: true })
  // Two more artists come while the table gets bigger.
  const grown = sim.cfg.grow && sim.slots[0]?.phase === 'changing' ? sim.slots[0].t : null
  if (grown !== null) [0, 1].forEach((k) => scooters.push({ i: k, x: L.W + 30 + k * (tall ? 40 : 62) + (L.tables[0].x + k * (tall ? 40 : 62) - L.W - 30 - k * (tall ? 40 : 62)) * grown, y: roadAt(1) }))
  return { L, people, scooters, more: hidden, moreAt: P(L.end + (tall ? 4 : 8), L.head.y - (tall ? 24 : 36)), seat, slotAt: (pos) => slotAt(L, pos) }
}
