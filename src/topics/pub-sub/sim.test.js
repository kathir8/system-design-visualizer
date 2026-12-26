import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { bringing, layout, tripAt, walker } from './layout.js'

const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}
const story = (n, seconds = 90) => run(new Sim(steps[n - 1].sim), seconds)
const scenes = [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim])]

test('1 and 2: the walk takes long, and the shop is much quicker', () => {
  const [walk, shop] = [story(1), story(2)]
  assert.ok(walk.late > 11 && shop.late < 3.6, `${walk.late} ${shop.late}`)
  assert.ok(shop.count > walk.count * 1.8)
  assert.equal(shop.homes.every((h) => h.count === shop.homes[0].count), true)
})
test('3: only the slow home waits', () => {
  const s = new Sim(steps[2].sim)
  const read = [{}, {}, {}, {}]
  run(s, 60, (x, now) => x.homes.forEach((h) => h.got.forEach((p) => { read[h.i][p.id] ??= now - p.born })))
  for (const id of [1, 2, 3, 4, 5]) {
    assert.ok(read[1][id] - read[0][id] > 3.9)
    assert.ok(Math.abs(read[2][id] - read[0][id]) < 0.05 && Math.abs(read[3][id] - read[0][id]) < 0.05)
  }
})
test('4: a home gets pages only while it is on the list, and the writer never changes', () => {
  const [list, plain] = [story(4), story(2)]
  assert.equal(list.count, plain.count)
  assert.ok(list.homes[2].count > 5 && list.homes[2].count < list.homes[0].count)
  assert.ok(list.homes[1].count < list.homes[0].count)
  assert.equal(list.lost, 0)
})
test('6 and 7: the same people are away. Without a box copies are lost, and with a box none is', () => {
  const [lost, kept] = [story(6, 88), story(7, 88)]
  assert.ok(lost.lost >= 6 && lost.homes[1].count < lost.homes[0].count)
  assert.equal(kept.lost, 0)
  assert.ok(kept.homes[0].count - kept.homes[1].count <= 3)
})
test('every copy is counted: it arrives, waits, is on the way, or is lost', () => {
  for (const cfg of scenes) {
    const s = new Sim(cfg)
    let sent = 0
    const toHome = s.sends.bind(s)
    s.sends = (h, page) => { const yes = toHome(h, page); if (yes) sent++; return yes }
    run(s, 60, (x) => { if (x.shop) assert.equal(x.done + x.waiting + x.trips.filter((t) => t.at !== 'drop').length + x.lost, sent) })
  }
})
test('nothing leaves the picture, and a number is never cut at the edge', () => {
  for (const cfg of [...scenes, tryIt.sim]) for (const tall of [false, true]) {
    const s = new Sim(cfg)
    const L = layout(tall, s)
    run(s, 60, (x) => {
      const spots = [...x.trips.map((t) => tripAt(x, L, t)), ...x.writers.filter((w) => w.at === 'bring').map((w) => bringing(x, L, w)), ...x.writers.map((w) => walker(x, L, w))]
      for (const p of spots) assert.ok(p.x >= 15 && p.x <= L.box[0] - 15 && p.y >= 15 && p.y <= L.box[1] - 15, `${tall} ${p.x} ${p.y}`)
    })
  }
})

// Try it yourself
const mine = (seconds = 12) => run(new Sim(tryIt.sim), seconds)
const seen = (s, seconds) => { const all = new Set(); run(s, seconds, (x) => all.add(x.mood)); return all }

test('try it: it begins well, and stays well', () => {
  assert.deepEqual([...seen(new Sim(tryIt.sim), 90)], ['calm'])
  const s = mine(90)
  assert.ok(s.lost === 0 && s.unwanted === 0)
})
test('try it: home 2 is away. Copies are lost without a box, and wait with a box, and then come', () => {
  const s = mine()
  s.leave(1, true)
  run(s, 20)
  assert.ok(s.mood === 'missed' && s.lost >= 1)
  s.set({ keep: true })
  const before = s.lost
  run(s, 14)
  assert.ok(s.mood === 'kept' && s.waiting >= 1, s.mood)
  assert.ok(s.lost <= before + 1)
  s.leave(1, false)
  const all = seen(s, 14)
  assert.ok(all.has('comes') && s.mood === 'calm' && s.waiting === 0)
})
test('try it: the box gets full, and loses the oldest copy', () => {
  const s = mine()
  s.set({ keep: true, rate: 32 })
  s.leave(1, true)
  run(s, 40)
  assert.ok(s.mood === 'full' && s.homes[1].box.length === 5 && s.full >= 1)
  // The message changes at once when the people are back, and never says "full" again.
  s.leave(1, false)
  const all = seen(s, 20)
  assert.ok(all.has('comes') && !all.has('full') && s.mood === 'calm', [...all].join())
})
test('try it: a full box stays full, so the message does not jump. Without the boxes their copies are lost', () => {
  for (const rate of [8, 16, 32]) {
    const s = mine()
    s.set({ keep: true, rate })
    s.leave(1, true)
    run(s, 90)
    assert.deepEqual([...seen(s, 60)], ['full'])
    const { lost } = s
    s.set({ keep: false })
    assert.ok(s.waiting === 0 && s.lost === lost + 5)
    s.leave(1, false)
    run(s, 4)
    assert.equal(s.mood, 'calm')
  }
})
test('try it: every page to every home makes piles at three homes', () => {
  const s = mine()
  s.set({ how: 'all' })
  run(s, 30)
  assert.equal(s.mood, 'all')
  assert.deepEqual(s.homes.map((h) => h.unwanted > 0), [false, true, true, true])
})
test('try it: without the shop the writers walk, and it takes long. With the shop it is quick again', () => {
  const s = mine()
  s.set({ shop: false })
  run(s, 30)
  assert.ok(s.mood === 'walks' && s.late > 6, `${s.mood} ${s.late}`)
  s.leave(1, true)
  run(s, 5)
  assert.equal(s.mood, 'knocks')
  s.leave(1, false)
  s.set({ shop: true })
  run(s, 25)
  assert.ok(s.mood === 'calm' && s.late < 5, `${s.mood} ${s.late}`)
})
test('try it: any order of clicks works, no home gets a page twice, and each message can be read', () => {
  const clicks = [(s, on) => s.set({ keep: on }), (s, on) => s.set({ how: on ? 'topic' : 'all' }), (s, on) => s.set({ shop: on }), (s, on) => s.leave(1, on), (s, on) => s.set({ rate: on ? 8 : 32 })]
  for (let round = 0; round < 80; round++) {
    const s = new Sim(tryIt.sim)
    let mood = s.mood
    let since = 0
    let clicked = 0
    const had = s.homes.map(() => new Set())
    const arrive = s.arrive.bind(s)
    s.arrive = (h, page) => { assert.ok(!had[h.i].has(page.id), `page ${page.id} twice`); had[h.i].add(page.id); arrive(h, page) }
    run(s, 80, (x, now) => {
      if (x.mood !== mood) {
        assert.ok(now - since >= 2.9 || clicked >= since, `${mood} only ${now - since}`)
        mood = x.mood
        since = now
      }
      assert.ok(moods[x.mood])
      // What the message says is true, some moments after a click.
      const h = x.homes[1]
      if (now - Math.max(clicked, since) > 0.1) {
        if (x.mood === 'full') assert.ok(h.shut && h.box.length === 5)
        if (x.mood === 'kept') assert.ok(h.shut && x.keep)
        if (x.mood === 'missed') assert.ok(h.shut && !x.keep && x.shop)
        if (['calm', 'all', 'comes', 'walks'].includes(x.mood)) assert.ok(!h.shut)
        assert.equal(['walks', 'knocks'].includes(x.mood), !x.shop)
        assert.ok(x.keep || x.waiting === 0)
      }
      if (Math.random() < 1 / 120) { clicks[Math.floor(Math.random() * clicks.length)](x, Math.random() < 0.5); clicked = now }
    })
    assert.ok(s.done > 0)
  }
})
