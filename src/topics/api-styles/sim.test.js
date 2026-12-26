import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LIMIT, LONG, SET, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { layout, place } from './layout.js'

const make = (n) => new Sim(steps[n - 1].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('1 and 2: one rule for all counters saves every second trip', () => {
  const own = run(make(1), 90)
  const rule = run(make(2), 90)
  assert.ok(own.tripsEach === 2 && own.sentBack > 5 && rule.tripsEach === 1 && rule.sentBack === 0)
  assert.ok(rule.done > own.done * 1.5 && rule.averageTime * 1.5 < own.averageTime)
})
test('3: exactly three things too many come with each order', () => {
  const s = run(make(3), 90)
  assert.ok(s.done > 20 && s.extra >= s.done * 3 && s.extra <= (s.done + 3) * 3)
})
test('4 and 5: the same wish needs three trips with sets, and one trip with a list', () => {
  const sets = run(make(4), 90)
  const list = run(make(5), 90)
  assert.ok(sets.tripsEach === 3 && list.tripsEach === 1 && list.extra === 0)
  assert.ok(list.averageTime * 1.8 < sets.averageTime && list.done > sets.done * 1.5)
})
test('4: each trip goes to another counter, and only after the one before came home', () => {
  const at = {}
  run(make(4), 60, (s) => s.homes.forEach((h) => {
    if (!h.trip) { at[h.i] = []; return }
    const list = (at[h.i] ??= [])
    if (h.order.trips > list.length) list.push(h.trip.counter)
    assert.equal(new Set(list).size, list.length)
  }))
})
test('every home gets just what it asked for, and nobody loses anything on the way', () => {
  for (const n of [2, 3, 4, 5, 6, 8]) {
    run(make(n), 60, (s) => s.homes.forEach((h) => {
      if (h.phase === 'done') assert.ok(h.got.length === h.order.all && h.order.left.length === 0, `step ${n}`)
    }))
  }
})
test('6: people wait much longer when somebody brings a long list', () => {
  const { homes, ...cfg } = steps[5].sim
  const wait = (list) => { let sum = 0; run(new Sim({ ...cfg, homes: list }), 90, (s) => { sum += s.counters[0].queue.length }); return sum / 5400 }
  assert.ok(wait(homes) > wait([homes[0], homes[1], { need: 'each' }]) * 1.6)
})
test('7: codes are quicker only because writing and reading are short; the road is the same', () => {
  const road = [[], []]
  const last = [null, null]
  run(make(7), 60, (s) => s.lanes.forEach((l, i) => {
    const n = l.notes[0]
    if (n?.phase === 'go' && last[i] === null) last[i] = s.time
    if (n?.phase !== 'go' && last[i] !== null) { road[i].push(s.time - last[i]); last[i] = null }
  }))
  assert.ok(Math.abs(road[0][1] - road[1][1]) < 0.05)
})
test('8: the codes ask for just the things that were sold, and only after they were sold', () => {
  const sold = {}
  const asked = {}
  const seen = new Set()
  const last = []
  const s = run(make(8), 90, (x) => {
    x.homes.forEach((h) => {
      if (h.phase === 'back' && last[h.i] !== 'back') for (const k of h.trip.bag) sold[k] = (sold[k] ?? 0) + 1
      last[h.i] = h.phase
    })
    for (const n of x.lanes[0].notes) if (!seen.has(n.id)) { seen.add(n.id); asked[n.what.kind] = (asked[n.what.kind] ?? 0) + n.what.count }
    for (const k in asked) assert.ok(asked[k] <= sold[k], k)
  })
  assert.ok(s.lanes[0].done > 20 && s.lanes[0].waiting.length <= 4) // the store room keeps up
  assert.ok(asked.book > asked.pen * 2 && asked.colour > 0)
})
test('nobody ever leaves the picture', () => {
  const scenes = [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim]), tryIt.sim, { ...tryIt.sim, same: false }, { ...tryIt.sim, style: 'list' }, { ...tryIt.sim, style: 'codes' }]
  for (const tall of [false, true]) for (const cfg of scenes) {
    const L = layout(tall, new Sim(cfg))
    const [w, h] = [18 * L.small, 28 * L.small] // half of a person, and the head with the bag
    run(new Sim(cfg), 60, (s) => s.homes.forEach((x) => {
      if (!x.trip || !['go', 'line', 'served', 'back'].includes(x.phase)) return
      const at = place(x, L)
      assert.ok(at.x > w && at.x < L.box[0] - w && at.y > h && at.y < L.box[1] - h, `${tall} ${x.phase} ${Math.round(at.x)} ${Math.round(at.y)}`)
    }))
  }
})

// ---- Try it yourself ----

const fresh = (...changes) => { const s = run(new Sim(tryIt.sim), 5); changes.forEach((c) => c(s)); return run(s, 60) }

test('try it: ready sets are right only for a full set', () => {
  const [one, each, whole] = ['one', 'each', 'whole'].map((need) => fresh((s) => s.set({ style: 'sets', need })))
  assert.ok(one.tripsEach === 1 && one.extra > 30 && each.tripsEach === 3 && each.extra > 30)
  assert.ok(whole.tripsEach === 1 && whole.extra === 0 && moods[whole.mood].ok && !moods[one.mood].ok && !moods[each.mood].ok)
})
test('try it: a full set is faster ready than packed by hand', () => {
  const sets = fresh((s) => s.set({ style: 'sets', need: 'whole' }))
  const list = fresh((s) => s.set({ style: 'list', need: 'whole' }))
  assert.ok(sets.averageTime + 1 < list.averageTime && sets.done > list.done * 1.3)
})
test('try it: a list brings everything at once, a long one stops the others, and a limit helps', () => {
  const wait = (...changes) => {
    const s = run(new Sim(tryIt.sim), 5)
    changes.forEach((c) => c(s))
    let most = 0
    run(s, 80, (x) => x.homes.slice(0, 2).forEach((h) => { if (h.order && h.phase !== 'done') most = Math.max(most, x.time - h.order.since) }))
    return [s, most]
  }
  const list = (s) => s.set({ style: 'list' })
  const long = (s) => s.setHome(2, { long: true })
  const [good, a] = wait(list)
  const [bad, b] = wait(list, long)
  const [fixed, c] = wait(list, long, (s) => s.set({ limit: true }))
  assert.ok(good.tripsEach === 1 && good.extra === 0 && good.mood === 'list')
  assert.ok(bad.mood === 'long' && b > a + 3)
  assert.ok(fixed.mood === 'limit' && c < b - 2 && fixed.lost === 0)
})
test('try it: with a limit the long list still comes home, in short lists', () => {
  const s = new Sim({ ...tryIt.sim, style: 'list', limit: true, homes: [{}, {}, { long: true }] })
  let full = 0
  run(s, 90, (x) => {
    const h = x.homes[2]
    if (h.trip?.bag) assert.ok(h.trip.bag.length <= LIMIT)
    if (h.phase === 'done') { full++; assert.equal(h.got.length, LONG) }
  })
  assert.ok(full > 0)
})
test('try it: codes need the code book, and with it the sets come', () => {
  const none = fresh((s) => s.set({ style: 'codes' }), (s) => s.setHomes({ book: false }))
  assert.ok(none.mood === 'noBook' && none.done === 0 && none.lost > 10)
  none.setHomes({ book: true })
  run(none, 60)
  assert.ok(none.mood === 'codesEach' && none.lost === 0 && none.done > 5 && none.tripsEach === 3)
  // On this road, codes save very little.
  const [codes, sets] = ['codes', 'sets'].map((style) => fresh((s) => s.set({ style, need: 'whole' })))
  assert.ok(codes.averageTime < sets.averageTime && codes.averageTime > sets.averageTime * 0.8)
})
test('try it: a switch that is not on the page any more does nothing', () => {
  const on = {
    sets: (s) => s.set({ same: false }),
    list: (s) => { s.setHome(2, { long: true }); s.set({ limit: true }) },
    codes: (s) => s.setHomes({ book: false }),
  }
  for (const need of ['one', 'each', 'whole']) for (const from in on) for (const to in on) {
    if (from === to) continue
    const clean = run(new Sim({ ...tryIt.sim, need, style: to }), 60)
    const s = run(new Sim({ ...tryIt.sim, need, style: from }), 5)
    on[from](s)
    run(s, 5)
    s.set({ style: to })
    run(s, 60, (x) => assert.ok(x.extra >= 0))
    assert.deepEqual([s.mood, s.done, s.asked, s.extra, s.lost, s.sentBack], [clean.mood, clean.done, clean.asked, clean.extra, clean.lost, clean.sentBack], `${from} to ${to}, ${need}`)
  }
})
test('try it: a green message has one trip and nothing extra, unless it says so', () => {
  for (const [style, need] of [['sets', 'whole'], ['list', 'one'], ['list', 'each'], ['codes', 'whole']]) {
    const s = fresh((x) => x.set({ style, need }))
    assert.ok(moods[s.mood].ok && s.tripsEach === 1 && s.extra === 0 && s.sentBack === 0, `${style} ${need}`)
  }
})
test('try it: when every counter has its own way, each trip is made twice', () => {
  for (const [need, trips] of [['one', 2], ['each', 6], ['whole', 2]]) assert.equal(fresh((s) => s.set({ style: 'sets', need, same: false })).tripsEach, trips)
})
test('try it: with the limit Home 3 walks three times', () => {
  const s = new Sim({ ...tryIt.sim, style: 'list', limit: true, homes: [{}, {}, { long: true }] })
  const trips = new Set()
  run(s, 90, (x) => { const h = x.homes[2]; if (h.phase === 'done' && h.orders > 0) trips.add(h.order.trips) })
  assert.deepEqual([...trips], [3])
})
test('try it: every message can be reached, stays, and starts with clean numbers', () => {
  const reached = new Set()
  const ways = [
    ...['one', 'each', 'whole'].flatMap((need) => ['sets', 'list', 'codes'].map((style) => [(s) => s.set({ style, need })])),
    [(s) => s.set({ style: 'sets', same: false })],
    [(s) => s.set({ style: 'list' }), (s) => s.setHome(2, { long: true })],
    [(s) => s.set({ style: 'list', limit: true }), (s) => s.setHome(2, { long: true })],
    [(s) => s.set({ style: 'codes' }), (s) => s.setHomes({ book: false })],
  ]
  for (const changes of ways) {
    const s = run(new Sim(tryIt.sim), 7)
    changes.forEach((c) => c(s))
    assert.equal(s.done + s.lost + s.asked + s.extra + s.sentBack, 0)
    const at = s.mood
    run(s, 30, (x) => assert.equal(x.mood, at))
    reached.add(at)
  }
  assert.deepEqual([...reached].sort(), Object.keys(moods).sort())
})
test('a ready set has four things', () => assert.equal(SET, 4))
