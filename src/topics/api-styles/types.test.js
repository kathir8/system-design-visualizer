import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('ready sets: the good day is quick, the bad day needs three trips and brings nine things too many', () => {
  const [good, bad] = ['good', 'bad'].map((d) => run(type('rest', d), 90))
  assert.ok(good.extra === 0 && good.tripsEach === 1 && bad.tripsEach === 3)
  assert.ok(good.averageTime * 2.5 < bad.averageTime && bad.extra >= bad.done * 9 && bad.extra < (bad.done + 3) * 9)
})
test('own list: three homes get one, three and two things', () => {
  const got = [new Set(), new Set(), new Set()]
  run(type('graphql', 'good'), 60, (s) => s.homes.forEach((h) => h.phase === 'done' && got[h.i].add(h.got.length)))
  assert.deepEqual(got.map((g) => [...g]), [[1], [3], [2]])
})
test('own list: the same wish of everyone is slower than with ready sets', () => {
  const list = run(type('graphql', 'bad'), 90)
  const sets = run(type('rest', 'good'), 90)
  assert.ok(list.averageTime > sets.averageTime * 1.8 && list.extra === 0 && list.lost === 0)
})
test('short codes: several notes are on their way, and never more than one is read at a time', () => {
  const s = run(type('grpc', 'good'), 60, (x) => x.lanes.forEach((l) => assert.ok(l.notes.filter((n) => ['read', 'pack'].includes(n.phase)).length <= 1)))
  const slow = run(new Sim({ homes: [], lanes: [{ codes: true }, { codes: true }] }), 60)
  assert.ok(s.done > slow.done * 1.5)
})
test('short codes: both homes always go with nothing, and the shop never does', () => {
  const s = run(type('grpc', 'bad'), 90, (x) => {
    assert.ok(x.homes[0].got.length + x.homes[1].got.length === 0)
    assert.notEqual(x.homes[2].phase, 'sad')
  })
  assert.ok(s.lost > 15 && s.done > 8)
})
test('the form: without a stamp nothing comes, and with it nobody is lost', () => {
  const good = run(type('soap', 'good'), 90, (x) => { assert.equal(x.homes[2].got.length, 0); assert.notEqual(x.homes[0].phase, 'sad') })
  assert.ok(good.lost > 5 && good.done > 10)
  const bad = run(type('soap', 'bad'), 90)
  assert.ok(bad.lost === 0 && bad.averageTime > good.averageTime * 1.8) // a small wish, but a long wait
})
