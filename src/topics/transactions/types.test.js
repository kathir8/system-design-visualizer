import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim, TOGETHER, TOTAL } from './sim.js'
import { allTypes } from './types.js'

const day = (id, which) => new Sim(allTypes.find((t) => t.id === id)[which].sim)
const run = (s, seconds, each = () => {}) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); each(s) } return s }

test('no coin is lost on any day, and nobody has to give up', () => {
  for (const t of allTypes) for (const which of ['good', 'bad']) {
    const s = run(day(t.id, which), 120, (x) => { assert.equal(x.total, TOTAL, `${t.id} ${which}`); assert.ok(!x.jobs.some((j) => j.phase === 'left')) })
    assert.ok(s.done > 8, `${t.id} ${which}`)
  }
})

test('the same case: an open slip gives a wrong answer, a stamped one does not', () => {
  assert.ok(run(day('dirty', 'bad'), 60).wrong > 5)
  assert.equal(run(day('committed', 'good'), 60).wrong, 0)
})

test('the same case: counting one by one is wrong, counting from a photo is right', () => {
  assert.ok(run(day('committed', 'bad'), 60).wrong > 5)
  const s = run(day('photo', 'good'), 60)
  assert.ok(s.wrong === 0 && s.done > 10)
})

test('the same case: two photos break the rule together, one by one keeps it', () => {
  let least = 99
  run(day('photo', 'bad'), 60, (s) => { least = Math.min(least, s.book.Ravi.coins + s.book.Meena.coins) })
  assert.equal(least, 8)
  const s = run(day('serial', 'good'), 90, (x) => assert.ok(x.book.Ravi.coins + x.book.Meena.coins >= TOGETHER))
  assert.ok(s.torn >= 4 && s.torn === s.lost, `${s.torn}`)
})

test('as if one by one: the line grows, and with only the needed numbers it does not', () => {
  const most = (sim) => { let n = 0; run(sim, 40, (s) => { n = Math.max(n, s.waiting) }); return n }
  const { sim } = allTypes.find((t) => t.id === 'serial').bad
  assert.ok(most(new Sim(sim)) >= 5)
  assert.ok(most(new Sim({ ...sim, asks: sim.asks.map((a) => ({ ...a, all: false })) })) <= 2)
})

test('the same wedding: holding makes one wait, checking makes one start again', () => {
  const hold = run(day('lock', 'good'), 90)
  const check = run(day('version', 'bad'), 90)
  assert.ok(hold.torn === 0 && check.torn > 6, `${hold.torn} ${check.torn}`)
})

test('with one order of locks there is no deadlock', () => {
  const { sim } = allTypes.find((t) => t.id === 'lock').bad
  assert.ok(run(new Sim(sim), 60).knots > 3)
  assert.equal(run(new Sim({ ...sim, mess: false }), 60).torn, 0)
})
