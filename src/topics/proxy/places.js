// Where everything stands in the picture, wide for laptops and tall for phones. No drawing here, so tests can use it.
import { LINE } from './sim.js'

const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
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
  const machine = skin === 'computer'
  const { cfg } = sim
  const students = cfg.students ?? 0
  const print = cfg.scene === 'print'
  const kinds = sim.rooms.length
  const many = Math.max(kinds, cfg.places ?? 3) // room for one that opens later
  const wideRooms = print && !sim.desk
  const P = (x, y) => ({ x, y })
  const town = (cfg.town ?? []).length > 0

  if (tall) {
    const cell = 266 / Math.max(3, students)
    const L = {
      W: 380, H: 520, tall, k: 1, print,
      hostel: { x: 6, y: 5, w: 266, h: print ? 58 : 64, cells: Array.from({ length: students }, (_, r) => ({ x: 6 + cell * r, y: 5, w: cell, h: print ? 58 : 64 })) },
      room: (r) => (machine ? P(6 + cell * (r + 0.5), print ? 47 : 51) : P(6 + cell * (r + 0.5) + (students > 3 ? 18 : 26), print ? 38 : 42)),
    }
    if (!print) {
      const guru = cfg.helper === 'guru'
      const shopY = 338
      return Object.assign(L, {
        road: { x: 0, y: 176, w: 380, h: 100 }, wall: { x: 0, y: 152, w: 380, gap: 58 },
        base: guru ? P(208, 236) : P(190, 152), baseName: guru ? { ...P(machine ? 186 : 200, 172), anchor: 'start' } : { ...P(162, 177), anchor: 'end' },
        leave: guru ? null : P(190, 198), arc: (hand) => [P(164, 224), P(148, 168), P(hand.x + 8, 168)],
        yard: (r) => (guru ? P(34 + r * 48, 206) : P(190 + (r - (Math.max(3, students) - 1) / 2) * (students > 3 ? 46 : 52), 98)),
        card: { x: 284, y: 76, w: 90, h: 60 },
        notes: { x: 246, y: 178, w: 128, h: 94 },
        shops: [64, 190, 316].map((x) => ({ x: x - 60, y: shopY, w: 120, h: 176, book: { x: x - 56, y: shopY + 70, w: 112, h: 100 } })),
        shopSpot: (s, off) => P(64 + 126 * s + off, 314),
        around: [P(262, 150), P(334, 250)],
      })
    }
    const cx = 190
    const front = 332
    const roomW = many === 4 ? 90 : 118
    const placeX = (p) => (many === 4 ? 50 + 93.3 * p : 64 + 126 * p)
    const roomY = cfg.cupboard ? 414 : 442
    const roomH = cfg.cupboard ? 50 : 72
    const hostel = students > 0
    return Object.assign(L, {
      road: { x: 0, y: hostel ? 170 : 124, w: 380, h: hostel ? 64 : 96 },
      // The name stands beside the helper. When people of the town live there too, it has two lines.
      base: P(160, 134), baseName: cfg.single ? { ...P(133, 152), anchor: 'end' } : { ...P(187, 153), anchor: 'start', split: town }, yard: (r) => P(6 + cell * (r + 0.5), 90),
      // All homes stand in one row on the other side of the road, in the same order as the people at the door.
      house: (i) => (hostel ? P(i < 4 ? 112 - i * 32 : 262 + (i - 4) * 34, 148) : P(cx + (i < 4 ? -1 : 1) * (25 + (i % 4) * 46), 96)),
      door: P(cx, front),
      spot: (who) => {
        if (who === 'helper') return P(cx, 232)
        if (typeof who === 'number') return P(cx + [-46, 0, 46][who], [240, 232, 240][who])
        const n = (who.i % 4) + 1 // the lowest home stands at the outer end
        return P(cx + (who.i < 4 ? -1 : 1) * [0, 46, 90, 132, 168][n], [0, 238, 250, 268, 296][n])
      },
      doorSpot: (p, who) => P(placeX(p) + (who === 'helper' ? -21 : typeof who === 'number' ? (who - 1) * 39 : 21), 308),
      front, building: { x: 4, y: front, w: 372, h: 184 },
      desk: P(cx, 362), trayIn: P(cx - 29, 354), trayOut: P(cx + 29, 354), deskName: many === 4 ? P(304, 372) : cfg.share || cfg.second ? P(80, 366) : P(machine ? 82 : 98, 417), second: P(326, 362), secondName: P(326, 408),
      list: { x: 8, y: 338, w: 118, h: many === 4 ? 88 : 62 }, book: { x: 256, y: 338, w: 116, h: 62 }, pile: P(62, 368), keyAt: P(236, 366),
      thief: P(cx, 424), knows: { x: 264, y: 68, w: 112, h: 62 },
      places: Array.from({ length: many }, (_, p) => (wideRooms
        ? { x: placeX(p) - roomW / 2, y: front, w: roomW, h: 184, name: P(placeX(p), 372), work: P(placeX(p), 412), entry: P(placeX(p), front + 10), key: P(placeX(p) + 38, 412), book: { x: placeX(p) - 54, y: 438, w: 108, h: 72 } }
        : { x: placeX(p) - roomW / 2, y: roomY, w: roomW, h: roomH, name: P(placeX(p) + (cfg.cupboard ? 0 : 7), roomY + (cfg.cupboard ? 17 : 60)), work: P(placeX(p) + (cfg.cupboard ? -42 : many === 4 ? 12 : 16), roomY + (cfg.cupboard ? 32 : 26)), entry: P(placeX(p) - (cfg.cupboard ? 42 : many === 4 ? 24 : 32), roomY + (cfg.cupboard ? 32 : 27)) })),
      via: P(cx, cfg.thief ? 412 : cfg.cupboard ? 402 : 418),
      cupboard: { x: 130, y: 478, w: 120, h: 34 },
      line: (i) => P(cx, 292 - i * 42),
      side: (n) => P(cx + (n % 2 ? 1 : -1) * [54, 104, 154][Math.floor(n / 2)], 300),
      sideWay: (n) => P(cx + (n % 2 ? 1 : -1) * [54, 104, 154][Math.floor(n / 2)], 254),
      gone: (n) => P(n % 2 ? 420 : -40, 210),
      from: P(cx, -40),
    })
  }

  const hostelH = print ? 192 : 456
  const cell = hostelH / Math.max(3, students)
  const top = cfg.single ? 100 : 8 // above the hostel there is room for the names of the one box
  const L = {
    W: 860, H: 480, tall, k: print ? 1.1 : 1.45, print,
    hostel: { x: 8, y: top, w: 164, h: hostelH, cells: Array.from({ length: students }, (_, r) => ({ x: 8, y: top + cell * r, w: 164, h: cell })) },
    room: (r) => P(132, top + cell * (r + 0.5) + (print ? 6 : 8)),
  }
  if (!print) {
    const guru = cfg.helper === 'guru'
    return Object.assign(L, {
      road: { x: 352, y: 0, w: 168, h: 480 }, wall: { x: 300, y: 0, h: 480, gap: 78 },
      base: guru ? P(462, 176) : P(300, 240), baseName: guru ? (machine ? { ...P(446, 233), anchor: 'start' } : P(462, 233)) : machine ? { ...P(270, 301), anchor: 'start', split: true } : P(300, 300),
      leave: guru ? P(562, 176) : P(386, 240), arc: (hand) => [P((462 + hand.x) / 2, hand.y - 48)], give: (hand) => (!guru && hand.y > 270 ? [P(246, 256)] : []),
      yard: (r) => (guru ? P(394, 92 + r * 68) : P(224, 240 + (r - (Math.max(3, students) - 1) / 2) * 72)),
      card: { x: 196, y: 14, w: 146, h: 74 },
      notes: { x: 360, y: 314, w: 152, h: 142 },
      shops: [84, 240, 396].map((y) => ({ x: 614, y: y - 72, w: 238, h: 144, book: { x: 716, y: y - 64, w: 128, h: 128 } })),
      shopSpot: (s, off) => P(586, 84 + 156 * s + off * 1.15),
      around: [P(330, 440)],
    })
  }
  const cy = 240
  const front = 520
  const placeY = (p) => (many === 4 ? 69 + 114 * p : 90 + 150 * p)
  const roomH = many === 4 ? 100 : 128
  const roomX = cfg.cupboard ? 654 : 696
  const roomW = cfg.cupboard ? 116 : 150
  const hostel = students > 0
  const arc = (n) => P(front - 8 - 146 * Math.sqrt(1 - ((n - 4) * 0.23) ** 2), cy + 46 * (n - 4)) // around the one door
  return Object.assign(L, {
    road: { x: hostel ? 288 : 130, y: 0, w: hostel ? 70 : 190, h: 480 },
    base: P(262, top + 96), baseName: machine && cfg.forward ? { ...P(240, top + 142), anchor: 'start', split: true } : P(262, top + 142), give: (hand) => (hand.y > top + 130 ? [P(222, top + 98)] : []), yard: (r) => P(202, top + 32 + 64 * r),
    house: (i) => P(30, hostel ? 226 + i * 32 : 36 + i * 58),
    door: P(front, cy),
    spot: (who) => (who === 'helper' ? (cfg.single ? P(466, 204) : arc(0)) : typeof who === 'number' ? arc(who * 2) : arc(who.i + 1)),
    doorSpot: (p, who) => P(492, placeY(p) + (who === 'helper' ? -26 : typeof who === 'number' ? (who - 1) * 48 : 26)),
    front, building: { x: front, y: 10, w: 332, h: 460 },
    desk: P(576, cy), trayIn: P(550, cy - 20), trayOut: P(550, cy + 20), enter: (desk) => (desk.y > cy + 50 ? P(498, 356) : P(498, cy)), // through the door, and not over a name
    bend: (from, to) => (sim.desk ? [P(hostel ? 304 : 110, from.y), P(hostel ? 352 : 300, to.y)] : [P(286, from.y)]), deskName: P(572, 298), second: P(572, 392), secondName: P(572, 450),
    list: { x: 530, y: 20, w: 146, h: many === 4 ? 116 : 96 }, book: { x: 530, y: 366, w: 146, h: 98 }, pile: P(600, 92), keyAt: P(572, 178),
    thief: P(648, cy), knows: { x: 46, y: 212, w: 170, h: 84 },
    places: Array.from({ length: many }, (_, p) => (wideRooms
      ? { x: front, y: placeY(p) - 74, w: 332, h: 148, name: P(666, placeY(p) - 44), work: P(622, placeY(p) + 14), entry: P(front + 14, placeY(p)), key: P(556, placeY(p) - 44), book: { x: 714, y: placeY(p) - 62, w: 130, h: 124 } }
      : { x: roomX, y: placeY(p) - roomH / 2, w: roomW, h: roomH, name: P(roomX + roomW / 2, placeY(p) - roomH / 2 + 22), work: P(cfg.cupboard ? roomX + 26 : roomX + roomW / 2 + 14, placeY(p) + 16), entry: P(roomX + 18, placeY(p) + 12) })),
    via: cfg.thief ? P(640, cy) : P(646, cy),
    cupboard: { x: 788, y: 160, w: 60, h: 160 },
    line: (i) => P(484 - i * 58, cy),
    side: (n) => P(490, cy + (n % 2 ? 1 : -1) * [68, 128, 188][Math.floor(n / 2)]),
    sideWay: (n) => P(440, cy + (n % 2 ? 1 : -1) * [68, 128, 188][Math.floor(n / 2)]),
    gone: (n) => P(-40, cy + (n % 2 ? 1 : -1) * [68, 128, 188][Math.floor(n / 2)]),
    from: P(-60, cy),
  })
}

// The paper with the two names, for the one box of step 7. It never lies on another name, on the box or on the helper.
export function tagOf(L, s) {
  if (L.tall) {
    const down = s.y - L.base.y
    const beside = s.order.who.i === 2 ? 244 + (s.x + 27 - 244) * clamp((down - 22) / 40) : 0 // the third student stands there
    return { x: Math.min(L.W - 107, Math.max(beside, s.x + 27)), y: 74 + Math.max(0, down) * 1.45, w: 104, h: 34 }
  }
  const [w, h] = [132, 42]
  const bottom = L.yard(0).y - 24 + 46 * clamp((s.x - L.base.x - 24) / 80) // above everybody, and lower on the road
  const x = Math.min(L.front - 8 - w, Math.max(178, s.x - w / 2))
  return { x, y: bottom - h, w, h, string: [{ x: Math.min(x + w - 8, Math.max(x + 8, s.x)), y: bottom }, { x: s.x, y: s.y - 10 }] }
}

// The place of every person and of every slip at this moment.
export function placesOf(sim, tall, skin) {
  const L = layout(tall, sim, skin)
  const machine = skin === 'computer'
  const { cfg } = sim
  const homeOf = (a) => (a.kind === 'student' ? L.room(a.i) : a.kind === 'town' ? L.house(a.i) : L.from)
  // In the computer view the second proxy stands beside the first one. In the shop, Latha sits down at the same desk.
  const desk = L.print && machine && sim.keeper === 'latha' ? L.second : L.desk
  const trayIn = machine ? desk : L.trayIn
  const trayOut = machine ? desk : L.trayOut
  const spotOf = (o) => {
    const who = o.helped ? 'helper' : o.who.kind === 'student' ? o.who.i : o.who
    if (!L.print) return L.shopSpot(o.need, o.helped ? -19 : cfg.helper ? 19 : 0)
    if (cfg.file) return L.line(Math.max(0, o.pos))
    return sim.desk ? L.spot(who) : L.doorSpot(o.place, who)
  }
  const sidePath = (o) => (o.side < 2 ? [L.line(0), L.side(o.side)] : [L.line(0), L.sideWay(o.side), L.side(o.side)])
  // The way between somebody's home and the shop. Some walk around the others.
  const way = (o, from, to) => {
    if (o.who.kind === 'town' && L.bend) return [from, ...L.bend(from, to), to]
    if (!L.print && !o.helped && cfg.helper) return [from, ...L.around, to]
    if (tall && L.print && o.helped) return [from, { x: from.x, y: 192 }, to] // first past his own name
    if (o.helped && L.leave) return [from, L.leave, to]
    return [from, to]
  }

  // The one who has to walk with this slip: its owner, or the helper.
  const walker = (o, from) => {
    const spot = spotOf(o)
    if (cfg.file) {
      if (o.phase === 'out') return mix(L.from, L.line(o.pos), o.t)
      if (o.phase === 'back' && o.turned) return along([L.line(LINE), tall ? { x: 430, y: L.line(LINE).y + 6 } : { x: L.line(LINE).x - 20, y: 560 }], o.t)
      if (o.phase === 'back') return along([L.side(o.side), L.sideWay(o.side), L.gone(o.side)], o.t)
      return o.side === undefined ? spot : along(sidePath(o), o.aside)
    }
    if (o.phase === 'out') return along(way(o, from, spot), o.t)
    if (o.phase === 'back') return along(way(o, from, spot), 1 - o.t)
    return spot
  }
  const person = (o) => {
    const home = homeOf(o.who)
    if (!o.helped) return walker(o, home)
    const yard = L.yard(o.who.i)
    if (o.phase === 'hand') return mix(home, yard, o.t)
    if (o.phase === 'home') return mix(yard, home, o.t)
    return yard
  }
  const helper = (o) => (!o || ['give', 'look', 'take'].includes(o.phase) ? L.base : walker(o, L.base))

  const inside = (o) => {
    const p = L.places[o.place]
    const queue = sim.orders.filter((x) => x.phase === 'queue' && x.place === o.place).indexOf(o)
    // Slips go to the rooms on one side, and the work comes back on the other side.
    const past = !tall && desk === L.second
    const aside = past ? [{ x: 662, y: 384 }] : [] // the second proxy sends them past the name of the first one
    const lane = (side) => { const v = L.via; const d = tall ? { x: side * 11, y: 0 } : { x: 0, y: side * 14 }; return { x: v.x + d.x + (past ? 16 : 0), y: v.y + d.y } }
    if (o.phase === 'in') return along([trayIn, ...aside, lane(-1), p.entry], o.t)
    if (o.phase === 'queue') return { x: p.entry.x, y: p.entry.y + (tall ? -1 : -12) * queue }
    if (o.phase === 'work') return sim.desk ? mix(p.entry, p.work, clamp(o.done / 0.25)) : (o.done < 0.35 ? along([o.helped ? helper(o) : person(o), p.entry, p.work], o.done / 0.35) : mix(p.entry, p.work, clamp((o.need4 - o.done) / 0.25)))
    return along([p.work, lane(1), ...aside, trayOut], o.t)
  }
  const slip = (o) => {
    const hand = person(o)
    const give = L.give?.(hand) ?? []
    const enter = sim.desk && L.enter ? [L.enter(desk)] : []
    switch (o.phase) {
      case 'give': return along([hand, ...give, L.base], o.t)
      case 'look': return L.base
      case 'take': return along([L.base, ...(cfg.helper === 'guru' ? L.arc(hand) : give), hand], o.t)
      case 'hand': case 'yard': case 'home': return hand
      case 'out': case 'line': case 'back': return o.helped ? helper(o) : hand
      case 'buy': return spotOf(o)
      case 'desk': return along([spotOf(o), ...enter, trayIn], o.t / 0.45)
      case 'pack': {
        const to = o.helped ? helper(o) : hand
        if (o.copied && o.t < 0.45) return mix(L.pile, trayOut, o.t / 0.45) // a copy from the pile
        return along([sim.desk ? trayOut : L.places[o.place].entry, ...enter, to], (o.t - 0.45) / 0.55)
      }
      case 'drop': return slip({ ...o, ...o.lostIn }) // where it was when the desk became empty
      default: return inside(o)
    }
  }

  const people = []
  for (const a of sim.askers) {
    const o = a.order
    if (a.kind === 'town' && !o) continue // at home, behind the door
    people.push({ key: `${a.kind}${a.i}`, who: a, order: o, home: !o, ...(o ? person(o) : homeOf(a)) })
  }
  if (cfg.file) for (const o of sim.orders) people.push({ key: `guest${o.id}`, who: o.who, order: o, ...person(o) })
  if (sim.helper && sim.helperUp) people.push({ key: 'helper', helper: true, order: sim.carrying, ...helper(sim.carrying) })
  const slips = sim.orders.map((o) => ({ key: o.id, order: o, ...slip(o) }))
  return { L, people, slips, desk, homeOf }
}
