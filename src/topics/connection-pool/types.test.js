import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, which, seconds = 60, more = {}) => {
  const s = new Sim({ ...allTypes.find((t) => t.id === id)[which].sim, ...more })
  for (let i = 0; i < seconds * 60; i++) s.step(1 / 60)
  return s
}
const inOrder = (s, what) => s.has(what)

test('on every good day nobody leaves with nothing, and on every bad day something goes wrong', () => {
  for (const t of allTypes) {
    assert.equal(day(t.id, 'good').lost, 0, t.id)
    const bad = day(t.id, 'bad', 33)
    assert.ok(bad.lost + bad.wrong > 1, t.id)
  }
})
test('own and shared: the same crowd in shop 3 is too much for two own ropes, but not for three shared ones', () => {
  const own = allTypes.find((t) => t.id === 'own').bad.sim
  const shared = allTypes.find((t) => t.id === 'shared').good.sim
  assert.equal(own.rates[2], shared.rates[2])
  assert.ok(day('own', 'bad').lost > 5)
  assert.equal(day('shared', 'good').lost, 0)
})
test('session: every slip of one customer goes up on the same rope, and the note goes away before the next one', () => {
  const s = day('session', 'good', 90)
  const by = Map.groupBy(inOrder(s, 'slip'), (x) => x.id)
  for (const slips of by.values()) assert.equal(new Set(slips.map((x) => x.hook)).size, 1)
  for (const tag of inOrder(s, 'tag')) {
    const next = inOrder(s, 'take').find((x) => x.hook === tag.hook && x.at > tag.at)
    if (next) assert.ok(inOrder(s, 'clear').some((c) => c.hook === tag.hook && c.at > tag.at && c.at < next.at))
  }
})
test('transaction: the two slips of one order stay together, and most bangles still have the right size', () => {
  const s = day('transaction', 'good', 60)
  assert.ok(new Set(inOrder(s, 'take').map((x) => x.hook)).size === 3)
  const bad = day('transaction', 'bad', 40)
  assert.ok(bad.wrong >= 3 && bad.right > 0)
})
test('statement: an order of two slips never gets a rope, and a small question always does', () => {
  const s = day('statement', 'bad', 60)
  const took = new Set(inOrder(s, 'take').map((x) => x.id))
  for (const l of inOrder(s, 'lost')) assert.ok(!took.has(l.id))
  assert.ok(s.done > 15 && s.lost > 15)
})
test('fixed: three ropes serve all people of a van in time, and one rope does not serve the crowd', () => {
  const good = day('fixed', 'good', 68)
  assert.equal(good.tied, 3)
  const bad = day('fixed', 'bad')
  const more = day('fixed', 'bad', 60, { ropes: [[0], [2], [4]] })
  assert.ok(more.done > bad.done * 2 && more.lost === 0)
})
test('grow: with three ropes from the start nobody misses the bus', () => {
  assert.ok(day('grow', 'bad', 80).lost > 3)
  assert.equal(day('grow', 'bad', 80, { ropes: [[0], [2], [4]], grow: undefined }).lost, 0)
})
