import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PARTS, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'

// Each step's words make a claim. These tests check the animation really shows it.
const run = (sim, seconds, look = () => {}) => {
  for (let i = 0; i < seconds * 60; i++) {
    sim.step(1 / 60)
    look(sim, i / 60)
  }
  return sim
}
const make = (n) => new Sim(steps[n - 1].sim)

test('1: the owner helps one person while others wait', () => {
  let most = 0
  const sim = run(make(1), 30, (s) => { most = Math.max(most, s.waiting) })
  assert.ok(most >= 3, `${most}`)
  assert.ok(sim.averageTime > 4, `${sim.averageTime}`)
})
test('2: nobody gets an answer at night, and answers return in the morning', () => {
  let atNight, morning
  const sim = run(make(2), 17.9, (s, t) => {
    if (t === 6.5) atNight = s.done
    if (t === 13) morning = s.done
  })
  assert.equal(morning, atNight)
  assert.ok(sim.lost >= 3 && sim.done > morning, `lost ${sim.lost}`)
})
test('3: the page is handed out quickly, also at night', () => {
  let before, after
  const sim = run(make(3), 60, (s, t) => {
    if (t === 6) { assert.ok(s.night); before = s.done }
    if (t === 12) { assert.ok(s.night); after = s.done }
  })
  assert.ok(after - before >= 4)
  assert.equal(sim.lost, 0)
  assert.ok(sim.averageTime < 2.6, `${sim.averageTime}`)
})
test('4: one helper goes, asks and brings the page back', () => {
  const seen = []
  const sim = run(make(4), 5, (s) => {
    assert.ok(s.trips.length <= 1)
    const now = s.trips[0]?.phase
    if (now && seen.at(-1) !== now) seen.push(now)
  })
  assert.deepEqual(seen, ['go', 'wait', 'make', 'back'].filter((p) => seen.includes(p)))
  assert.ok(seen.includes('go') && seen.includes('back'))
  assert.ok(sim.visitors[0].page.parts.has('page'))
})
test('5: words come first, and the other parts are asked only after that', () => {
  const order = []
  run(make(5), 9, (s) => {
    const parts = s.visitors[0].page?.parts
    if (!parts) assert.ok(s.trips.every((r) => r.part === 'words'))
    parts?.forEach((p) => { if (!order.includes(p)) order.push(p) })
  })
  assert.equal(order[0], 'words')
  assert.deepEqual([...order].sort(), [...PARTS].sort())
})
test('6: open pages stay old until they are opened again', () => {
  let sawOld = false
  const sim = run(make(6), 18, (s) => {
    const prices = s.visitors.map((v) => v.page?.price)
    if (s.price === 25 && prices.includes(20) && prices.includes(25)) sawOld = true
  })
  assert.ok(sawOld)
  assert.deepEqual(sim.visitors.map((v) => v.page.price), [25, 25, 25])
})
test('7: with the desk closed every new visit fails, and then it works again', () => {
  let stayed = false
  const sim = run(make(7), 12, (s) => { if (!s.on && s.visitors.some((v) => v.page?.parts.has('page'))) stayed = true })
  assert.ok(stayed)
  assert.ok(sim.visitors.every((v) => v.page.error === 'noAnswer'))
  run(sim, 6.5)
  assert.ok(sim.visitors.every((v) => !v.page.error))
})
test('8: many homes open the page and nobody is refused', () => {
  const sim = run(make(8), 60)
  assert.equal(sim.lost, 0)
  assert.ok(sim.done > 70, `${sim.done}`)
})

test('try it: starts well', () => {
  const sim = run(new Sim(tryIt.sim), 20)
  assert.equal(sim.lost, 0)
  assert.ok(['good', 'opening'].includes(sim.mood))
})
test('try it: a new price makes open pages old until a refresh', () => {
  const sim = new Sim({ ...tryIt.sim, every: 1000 })
  sim.visitors.forEach((v, i) => sim.visit(i))
  run(sim, 6)
  assert.equal(sim.mood, 'good')
  sim.price = 30
  assert.equal(sim.mood, 'old')
  sim.visitors.forEach((v, i) => sim.visit(i))
  run(sim, 6)
  assert.equal(sim.mood, 'good')
})
test('try it: each missing part leaves the page as the message says', () => {
  for (const part of PARTS) {
    const sim = new Sim(tryIt.sim)
    sim.missing.add(part)
    run(sim, 12)
    assert.equal(sim.mood, `no-${part}`)
    for (const v of sim.visitors) {
      if (part === 'words') assert.equal(v.page.error, 'notFound')
      else assert.ok(v.page.parts.has('words') && !v.page.parts.has(part))
    }
  }
})
test('try it: turning the server off during a visit never gets stuck', () => {
  const sim = new Sim(tryIt.sim)
  for (let k = 0; k < 60; k++) {
    sim.on ? sim.turnOff() : sim.turnOn()
    sim.setVisitors(1 + (k % 4))
    run(sim, 0.3 + (k % 7) / 10, (s) => assert.ok(moods[s.mood], s.mood))
  }
  sim.turnOn()
  sim.setVisitors(3)
  run(sim, 25)
  assert.ok(sim.visitors.every((v) => !v.page.error && PARTS.every((p) => v.page.parts.has(p) || v.busy)))
})
