import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim, TIMES } from './sim.js'
import { moods, steps, tryIt } from './content.js'


const make = (n) => new Sim(steps[n - 1].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('1 and 2: with a front and a back, people get their box sooner and nobody leaves', () => {
  const alone = run(make(1), 90)
  const split = run(make(2), 90)
  assert.ok(alone.lost >= 4 && split.lost === 0)
  assert.ok(split.done > alone.done && split.averageTime * 1.5 < alone.averageTime)
})
test('3: a colour never needs the back, and every tap is answered', () => {
  const sim = run(make(3), 90, (s) => assert.equal(s.trips.length + s.asked, 0))
  assert.ok(sim.looks > 60 && sim.averageTime <= TIMES.ask + 0.05)
})
test('4: a box comes only after its slip was in the back', () => {
  const been = new Set()
  run(make(4), 90, (s) => s.trips.forEach((r) => {
    if (r.phase === 'work') been.add(r.id)
    if (r.phase === 'back') assert.ok(been.has(r.id))
  }))
  assert.ok(been.size > 20)
})
test('4: the box that comes back has the colour that was ordered', () => {
  const ordered = new Map()
  let seen = 0
  run(make(4), 90, (s) => {
    for (const r of s.trips) { if (r.phase === 'go' && !ordered.has(r.id)) ordered.set(r.id, r.colour); assert.equal(r.colour, ordered.get(r.id)) }
    for (const x of s.seats) if (x.phase === 'got') { seen++; assert.ok(x.box) }
  })
  assert.ok(seen > 0)
  const s = make(4)
  let last = null
  run(s, 60, (x) => {
    const mine = x.trips.find((r) => r.seat === 0)
    if (mine) last = mine.colour
    if (x.seats[0].phase === 'got') assert.equal(x.seats[0].colour, last)
  })
})
test('5: the front needs one trip for each box, even for the one who forgets', () => {
  const sim = run(make(5), 90)
  assert.ok(sim.caught > 5 && sim.asked - sim.done <= 3)
})
test('6: the false slip is refused every time, and nobody else is', () => {
  const sim = run(make(6), 90, (s) => { for (const i of [0, 1]) assert.notEqual(s.seats[i].answer?.what, 'unpaid') })
  assert.ok(sim.refused > 8 && sim.wrong === 0)
})
test('7: while the back is off nobody new gets a box, and later they do again', () => {
  let before = 0
  const sim = run(make(7), 22 * 4, (s, t) => {
    const at = t % 22
    if (at > 8.5 && at < 16.9) assert.equal(s.done, before)
    before = s.done
  })
  assert.ok(sim.lost >= 12 && sim.done >= 12)
})
test('8: all four fronts are served by the one back', () => {
  const got = new Set()
  run(make(8), 60, (s) => s.seats.forEach((x) => x.phase === 'got' && got.add(x.i)))
  assert.equal(got.size, 4)
})

// ---- Try it yourself ----

const fresh = (...changes) => { const s = run(new Sim(tryIt.sim), 5); changes.forEach((c) => c(s)); return run(s, 40) }

test('try it: with both checks nothing goes wrong and nothing is wasted', () => {
  const s = fresh()
  assert.equal(s.mood, 'good')
  assert.ok(s.wrong === 0 && s.lost === 0 && s.refused > 3 && s.caught > 3)
})
test('try it: without the check in front, seat 2 needs two trips for one box', () => {
  const s = run(new Sim(tryIt.sim), 5)
  s.setFrontCheck(false)
  const count = { told: 0, got: 0 }
  let last = ''
  run(s, 80, (x) => { const { phase } = x.seats[1]; if (phase !== last && phase in count) count[phase]++; last = phase })
  assert.equal(s.mood, 'trips')
  assert.ok(s.wrong === 0 && s.lost === 0)
  assert.ok(count.got > 5 && Math.abs(count.told - count.got) <= 1, JSON.stringify(count)) // one wasted trip for every box
})
test('try it: without the check in the back, seat 3 gets shoes without paying', () => {
  const s = fresh((x) => x.setBackCheck(false))
  assert.equal(s.mood, 'cheated')
  assert.ok(s.wrong > 3 && s.refused === 0 && s.seats[1].answer?.what !== 'wrongSize')
})
test('try it: without any check, both things go wrong', () => {
  const seen = new Set()
  const s = run(new Sim(tryIt.sim), 1)
  s.setFrontCheck(false); s.setBackCheck(false)
  run(s, 40, (x) => x.seats.forEach((k) => k.answer && seen.add(k.answer.what)))
  assert.equal(s.mood, 'nobody')
  assert.deepEqual([...seen].sort(), ['box', 'free', 'wrongSize'])
})
test('try it: a closed back gives nothing, and opening it again works', () => {
  const s = fresh((x) => x.setBack(false))
  assert.ok(s.mood === 'stopped' && s.done === 0 && s.lost > 10)
  s.setBack(true)
  run(s, 20)
  assert.ok(s.mood === 'good' && s.done > 4 && s.lost === 0)
})
test('try it: one person is slow, and going back brings the shop back', () => {
  const s = fresh((x) => x.setSolo(true))
  assert.ok(s.mood === 'alone' && s.lost > 0 && s.trips.length === 0)
  s.setSolo(false)
  run(s, 20)
  assert.ok(s.mood === 'good' && s.lost === 0 && s.done > 4)
})
test('try it: every message can be reached, and a change starts with clean numbers', () => {
  const reached = new Set()
  for (const solo of [false, true]) for (const back of [true, false]) for (const f of [true, false]) for (const b of [true, false]) {
    const s = run(new Sim(tryIt.sim), 7)
    s.setSolo(solo); s.setFrontCheck(f); s.setBackCheck(b); if (!solo) s.setBack(back)
    assert.ok(s.done + s.lost + s.wrong + s.asked + s.trips.length === 0)
    const at = s.mood
    run(s, 30, (x) => assert.equal(x.mood, at)) // the message stays until the learner changes something
    reached.add(at)
  }
  assert.deepEqual([...reached].sort(), Object.keys(moods).sort())
})
