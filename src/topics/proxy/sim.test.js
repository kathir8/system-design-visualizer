import { test } from 'node:test'
import assert from 'node:assert/strict'
import { INSIDE, Sim } from './sim.js'
import { placesOf } from './places.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, each) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); each?.(sim) }
  return sim
}
const dice = (seed) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 }
const all = [...steps, tryIt, ...allTypes.flatMap((t) => [t.good, t.bad])].map((s) => s.sim)
const click = (s, roll) => {
  const w = roll()
  if (w < 0.2) s.setHelper(!s.helper)
  else if (w < 0.4) s.setDesk(!s.desk)
  else if (w < 0.6) s.swap()
  else if (w < 0.8) { if (s.helper) s.tapHelper() } else if (s.desk) s.setKeeper(s.keeper ? null : 'selvi')
}

test('the shops know the rooms only while nobody goes for the students', () => {
  assert.ok(run(new Sim(steps[0].sim), 60).roomLines >= 25)
  assert.equal(run(new Sim(steps[1].sim), 60).roomLines, 0)
})
test('two rooms may change places as often as they like: with a desk nobody loses anything', () => {
  const s = new Sim(steps[4].sim)
  let changes = 0
  run(s, 120, () => { if (s.movedAt === s.time) changes++ })
  assert.ok(changes >= 10, `${changes}`)
  assert.equal(s.lost, 0)
  assert.ok(run(new Sim({ ...steps[4].sim, desk: false }), 120).lost > 10, 'without the desk many orders are lost')
})
test('step 9 has at least twice as many people as step 5', () => {
  assert.ok(steps[8].sim.town.length >= 2 * steps[4].sim.town.length)
})
test('the first picture is quiet: nothing is done, lost or on the way', () => {
  for (const cfg of all) {
    const s = new Sim(cfg)
    assert.deepEqual([s.done, s.lost, s.orders.length, s.book.length], [0, 0, 0, 0])
  }
})
test('nobody and nothing jumps or stands outside the picture', () => {
  for (const cfg of all) for (const tall of [false, true]) for (const skin of ['shop', 'computer']) {
    const s = new Sim(cfg)
    const last = new Map()
    run(s, 40, () => {
      const { people, slips } = placesOf(s, tall, skin)
      for (const p of [...people, ...slips]) {
        assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y))
        const key = `${p.key}`
        const was = last.get(key)
        const lostInside = was?.phase === 'drop' // it fades away inside, and its owner stands outside
        const fromPile = p.order?.copied && was?.phase === 'desk' && p.order.phase === 'pack' // the slip stays, and a copy is taken
        if (was && was.order === p.order && was.keeper === s.keeper && !lostInside && !fromPile) assert.ok(Math.hypot(p.x - was.x, p.y - was.y) < 30, `${cfg.scene} ${key} jumps in ${p.order?.phase}`)
        last.set(key, { x: p.x, y: p.y, order: p.order, phase: p.order?.phase, keeper: s.keeper })
      }
    })
  }
})
test('people do not stand on each other', () => {
  for (const cfg of all) for (const tall of [false, true]) {
    let near = 0
    let looks = 0
    run(new Sim(cfg), 90, (s) => {
      if (looks++ % 6) return
      const { people } = placesOf(s, tall, 'shop')
      if (people.some((a, i) => people.some((b, k) => k > i && Math.hypot(a.x - b.x, a.y - b.y) < 20))) near++
    })
    assert.ok(near * 6 < 0.01 * looks, `${JSON.stringify(cfg).slice(0, 90)} tall ${tall}: ${(600 * near / looks).toFixed(1)}%`)
  }
})
test('the learner can break it and repair it', () => {
  const s = run(new Sim(tryIt.sim), 30)
  assert.equal(s.mood, 'good')
  assert.deepEqual([s.roomLines, s.lost], [0, 0])

  s.setHelper(false)
  run(s, 20)
  assert.equal(s.mood, 'knows')
  assert.ok(s.roomLines > 3)
  s.setHelper(true)
  const { roomLines } = s
  run(s, 20)
  assert.equal(s.roomLines, roomLines, 'new lines say only “Mani”')

  s.swap()
  run(s, 5)
  assert.equal(s.mood, 'moved')
  run(s, 20)
  assert.equal(s.lost, 0)
  s.setDesk(false)
  run(s, 20)
  assert.equal(s.mood, 'wrongDoors')
  assert.ok(s.lost > 0)
  s.swap()
  run(s, 30)
  assert.equal(s.mood, 'allDoors')
  const { lost } = s
  run(s, 30)
  assert.equal(s.lost, lost)
  s.setDesk(true)

  for (const [name, stop, go] of [['helperAway', () => s.tapHelper(), () => s.tapHelper()], ['deskEmpty', () => s.setKeeper(null), () => s.setKeeper('selvi')]]) {
    run(s, 12)
    stop()
    const { done } = s
    run(s, 15)
    assert.equal(s.mood, name)
    assert.ok(s.done <= done + 1 && s.lost > lost, 'nobody gets anything')
    go()
    assert.equal(s.mood, 'backAgain')
    run(s, 25)
    assert.equal(s.mood, 'good')
  }
})
test('without the desk each room opens its own locks and is slower', () => {
  const time = (desk) => { let n = 0; const s = new Sim(tryIt.sim); s.setDesk(desk); run(s, 90, () => { if (s.rooms.some((r) => r.busy)) n++ }); return n / s.madeAll }
  assert.ok(time(false) > 1.4 * time(true))
})
test('whatever the learner clicks: nobody is stuck, and every message is true and can be read', () => {
  let bad = 0
  let good = 0
  for (let seed = 1; seed <= 80; seed++) {
    const roll = dice(seed * 7919)
    const s = new Sim(tryIt.sim)
    let { mood } = s
    let since = 0
    let clicked = -9
    run(s, 120, () => {
      if (roll() < 0.004) { click(s, roll); clicked = s.time }
      for (const o of s.orders) assert.ok(s.time - o.born < 45, `seed ${seed}: an order is stuck in ${o.phase}`)
      if (s.mood !== mood) {
        if (Math.max(clicked, s.movedAt) < since) // the rooms move only when their work is done
          assert.ok(s.time - since > 2.5, `seed ${seed}: ${mood} stayed only ${(s.time - since).toFixed(2)}`)
        mood = s.mood
        since = s.time
      }
      assert.ok(moods[mood], mood)
      if (!s.keeper) assert.ok(!s.desk || s.orders.every((o) => !INSIDE.includes(o.phase) || o.phase === 'drop'))
      if (mood === 'good') assert.ok(s.desk && s.helper)
      if (moods[mood].ok) {
        good++
        if (mood !== 'backAgain' && (s.orders.some((o) => o.failed) || s.askers.some((a) => a.has && !a.has.got))) bad++
      }
    })
  }
  assert.equal(bad, 0, `${bad} of ${good} looks: a good message beside a sad face`)
})
