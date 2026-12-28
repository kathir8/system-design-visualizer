import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { scores } from './scores.js'
import { allTypes } from './types.js'

// A good day must really go well, and a bad day must really show the problem in its text.
const run = (id, day, seconds, look = () => {}) => {
  const s = new Sim(allTypes.find((t) => t.id === id)[day].sim)
  for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); look(s) }
  return s
}
const all = (s, what) => s.log.filter((l) => l.what === what)
const value = (s, label) => scores(s, 'shop').find((n) => n.label === label)

for (const { id } of allTypes) test(`${id}: on a good day nobody goes home with nothing, and no number is red`, () => {
  run(id, 'good', 90, (s) => {
    assert.ok(!s.people.some((p) => p.failed) && s.lost === 0)
    assert.ok(!scores(s, 'shop').some((n) => n.bad), `at ${s.clock.toFixed(1)}`)
  })
})
for (const id of ['block', 'file', 'cold', 'rule']) test(`${id}: on a bad day some people go home with nothing`, () => assert.ok(run(id, 'bad', 31).lost >= 2))
for (const id of ['object', 'hot', 'cool']) test(`${id}: on a bad day nobody is sent away, the trouble is the cost`, () => assert.equal(run(id, 'bad', 28).lost, 0))

test('block: on the bad day a person of Room 2 is never served without the helper of Room 1', () => {
  const s = run('block', 'bad', 38)
  const two = all(s, 'serve').filter((l) => l.room === 1)
  assert.ok(two.length >= 5 && all(s, 'serve').filter((l) => l.room === 0).length >= 5)
  assert.ok(all(s, 'for2').length >= two.length)
})
test('file: on the good day the list grows line by line, first one helper and then the other', () => {
  const s = run('file', 'good', 40)
  assert.deepEqual(s.show.slice(1), s.show.slice(1).map((_, i) => i % 2))
  assert.ok(s.show.length >= 7)
})
test('object: on the bad day the dots come faster than the whole picture can be carried', () => {
  const s = run('object', 'bad', 32)
  assert.ok(s.dotsWaiting >= 9 && s.long.moved >= 6)
})
test('coins: the front shelf is the mark, cool costs less on the good day and more on the bad day', () => {
  const good = run('cool', 'good', 33)
  const bad = run('cool', 'bad', 33)
  assert.ok(good.coins < good.mark * 0.6, `${good.coins} ${good.mark}`)
  assert.ok(bad.coins > bad.mark * 1.1, `${bad.coins} ${bad.mark}`)
  assert.ok(value(bad, 'Coins paid').bad)
  const cold = run('cold', 'good', 31)
  assert.ok(cold.coins * 20 < cold.mark)
})
test('hot: on both days the same rent, and on the bad day not one copy', () => {
  assert.equal(run('hot', 'good', 3.6).rent, run('hot', 'bad', 2.6).rent)
  assert.equal(run('hot', 'bad', 28).done, 0)
})
test('rule: paintings only move down, and each one stands where the rule says', () => {
  run('rule', 'good', 39, (s) => assert.ok(s.items.every((x) => x.level === (x.age >= 12 ? 2 : x.age >= 1 ? 1 : 0))))
  const s = run('rule', 'bad', 35)
  assert.ok(all(s, 'serve').every((l) => l.level < 2))
})
