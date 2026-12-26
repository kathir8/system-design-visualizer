// Where everything stands in the picture, with no drawing code, so that a test can check it.
import { OFFICES } from './sim.js'

export const TILE = { w: 100, h: 84 }

// Wide picture for laptops, tall picture for phones. Same story, same parts.
// The homes stand between the desk and the doors, so calls and walks never cross.
// On phones the top right corner stays empty, because Pause and Restart are there.
export function layout(tall, sim) {
  const n = sim.homes.length
  const m = sim.doors.length
  const { desk, chain, wall } = sim
  if (tall) {
    const gap = 372 / n
    const size = Math.min(desk ? 0.74 : 1.1, (gap - 8) / 104)
    const homeY = desk ? 254 : wall ? 150 : 140
    const w = Math.min(120, 372 / m - 6)
    const doorY = desk ? 441 : 406
    const deskBox = chain ? { x: 133, y: 139, w: 250, h: 74 } : { x: 133, y: 82, w: 250, h: 132 }
    return {
      box: [380, 486], size,
      homes: Array.from({ length: n }, (_, i) => ({ x: 4 + gap * (i + 0.5), y: homeY })),
      up: (h) => ({ x: h.x, y: h.y - (TILE.h / 2) * size - 6 }),
      down: (h) => ({ x: h.x, y: h.y + (TILE.h / 2) * size + 53 }), // below both lines of words
      doors: Array.from({ length: m }, (_, i) => ({ x: wall ? 3 + (gap * wall - 2) / 2 : 4 + (372 / m) * (i + 0.5), y: doorY, w: wall ? Math.min(w, gap * wall - 16) : w, h: 82 })),
      front: (d) => ({ x: d.x, y: d.y - d.h / 2 - 15 }),
      slot: (d, i) => ({ x: d.x + (d.x > 300 ? -1 : 1) * (i + 1) * 28, y: d.y - d.h / 2 - 15 }),
      desk: deskBox,
      ear: { x: deskBox.x + 20, y: deskBox.y + deskBox.h / 2 + 12 },
      mouth: { x: deskBox.x - 6, y: deskBox.y + deskBox.h / 2 + 12 }, // answers leave beside the line, not through it
      earSlot: (i) => ({ x: deskBox.x + 52 + i * 30, y: deskBox.y + deskBox.h / 2 + 12 }),
      offices: OFFICES.map((_, k) => ({ x: 48 + k * 85, y: 38, w: 81, h: 62 })),
      gate: { x: 290, y: 310 },
      wall: wall && { x: 3, y: 74, w: 4 + gap * wall - 6, h: 384 },
      others: [{ x: 196, y: 400 }, { x: 318, y: 400 }],
      away: { x: 12, y: 0 },
    }
  }
  const homeX = desk ? 432 : 120
  const gap = 470 / n
  const two = sim.cfg.show || sim.cfg.lodge ? 9 : 0 // room for a second line of words
  const size = desk ? [1.2, 1.2, 1.05, 0.84 - two / 100, 0.72][n - 1] : [1.4, 1.4, wall ? 1 : 1.15, 0.88, 0.72][n - 1]
  const dgap = 470 / m
  const wallH = gap * wall - 14
  const dh = wall ? Math.min(118, wallH - 36) : Math.min(118, dgap - 14)
  const deskBox = chain ? { x: 148, y: 342, w: 270, h: 200 } : { x: 148, y: 240, w: 270, h: 270 }
  return {
    box: [860, 480], size,
    homes: Array.from({ length: n }, (_, i) => ({ x: homeX, y: gap * (i + 0.5) - 6 - two })),
    up: (h) => ({ x: h.x - Math.max(90, (TILE.w / 2) * size + 14), y: h.y }), // left of the words
    down: (h) => ({ x: h.x + (TILE.w / 2) * size + 16, y: h.y }),
    doors: Array.from({ length: m }, (_, i) => ({ x: 760, y: wall ? 8 + wallH / 2 + 4 : dgap * (i + 0.5) + 5, w: 170, h: dh })),
    front: (d) => ({ x: d.x - d.w / 2 - 20, y: d.y }),
    slot: (d, i) => ({ x: d.x - d.w / 2 - 20 - (i + 1) * 32, y: d.y }),
    desk: deskBox,
    ear: { x: 300, y: deskBox.y },
    mouth: { x: 300, y: deskBox.y - 14 },
    earSlot: (i) => ({ x: 300, y: deskBox.y + (i + 1) * 32 }),
    offices: OFFICES.map((_, k) => ({ x: 56 + k * 98, y: 66, w: 92, h: 112 })),
    gate: { x: 440, y: 400 },
    wall: wall && { x: 8, y: 8, w: 844, h: wallH },
    others: [{ x: 610, y: 330 }, { x: 750, y: 330 }],
    away: { x: 0, y: 15 },
  }
}

const mix = (a, b, t, s = { x: 0, y: 0 }) => ({ x: a.x + (b.x - a.x) * t + s.x, y: a.y + (b.y - a.y) * t + s.y })
const minus = (p) => ({ x: -p.x, y: -p.y })

function target(r, sim, L) {
  const home = L.homes[r.who]
  if (!home) return null
  const door = (j) => L.front(L.doors[j])
  const side = L.away
  // The place in a line: the first one stands in front, the others behind.
  const at = (j, k) => (k ? L.slot(L.doors[j], k - 1) : door(j))
  const ahead = (test) => sim.trips.filter((x) => x !== r && x.phase === r.phase && test(x) && x.t > r.t).length
  if (r.phase === 'call') {
    const k = sim.desk.queue.length + (sim.desk.busy ? 1 : 0) + ahead(() => true)
    return mix(L.up(home), k ? L.earSlot(k - 1) : L.ear, r.t)
  }
  if (r.phase === 'wait') return L.earSlot(sim.desk.queue.indexOf(r))
  if (r.phase === 'think') return L.ear
  if (r.phase === 'out' || r.phase === 'in') {
    const o = L.offices[r.office]
    const from = { x: o.x, y: L.desk.y - L.desk.h / 2 - 14 }
    return mix(from, { x: o.x, y: o.y + o.h / 2 + 12 }, r.phase === 'out' ? r.t : 1 - r.t)
  }
  if (r.phase === 'tell') return mix(L.mouth, L.up(home), r.t, minus(side))
  if (r.phase === 'go') {
    const from = r.from === null ? L.down(home) : door(r.from)
    if (r.to === null) return mix(from, sim.wall ? { x: L.gate.x, y: Math.max(L.gate.y, L.homes[r.who].y) } : between(from, L), r.t, minus(side))
    const k = sim.doors[r.to].queue.length + (sim.doors[r.to].busy ? 1 : 0) + ahead((x) => x.to === r.to)
    return mix(from, at(r.to, k), r.t, r.from === null ? minus(side) : undefined)
  }
  if (r.phase === 'line') return at(r.to, sim.doors[r.to].queue.indexOf(r) + 1)
  if (r.phase === 'serve') return door(r.to)
  if (r.phase === 'back') return mix(r.to === null ? (sim.wall ? { x: L.gate.x, y: Math.max(L.gate.y, L.homes[r.who].y) } : between(L.down(home), L)) : door(r.to), L.down(home), r.t, side)
  return null
}
// Where people stop when no door has their number: halfway on the street.
const between = (from, L) => (L.box[0] > 400 ? { x: from.x + 240, y: from.y } : { x: from.x, y: from.y + 60 })

// Where each person is now: a little closer to the target than in the picture before, so people walk up the line
// instead of jumping. A new call starts at its own home.
export function positions(sim, L, before, playing) {
  const now = new Map()
  for (const r of sim.trips) {
    const old = before.get(r.id)
    const to = target(r, sim, L) ?? old
    if (!to) continue
    const jump = !old || !playing || (old.phase !== r.phase && r.phase === 'go' && r.from === null)
    now.set(r.id, { phase: r.phase, ...(jump ? { x: to.x, y: to.y } : { x: old.x + (to.x - old.x) * 0.3, y: old.y + (to.y - old.y) * 0.3 }) })
  }
  return now
}

// People may pass each other. The one who is drawn later is in front, and hides the paper of the one behind.
export function covered(trips, now, skin) {
  const papers = trips.filter((r) => r.phase !== 'back' && now.has(r.id)).map((r) => {
    const { x, y } = now.get(r.id)
    const walks = ['go', 'line', 'serve'].includes(r.phase)
    return { id: r.id, x: x + (walks && skin === 'shop' ? 17 : 0), y }
  })
  return new Set(papers.filter((a, i) => papers.slice(i + 1).some((b) => Math.abs(a.x - b.x) < 19 && Math.abs(a.y - b.y) < 16)).map((a) => a.id))
}
