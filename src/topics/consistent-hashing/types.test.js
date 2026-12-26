import test from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, which) => new Sim(allTypes.find((t) => t.id === id)[which].sim)
const run = (s, seconds, look) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); look?.() } return s }
const homes = (s) => s.booths.map((b) => s.homesOf(b.i).length)

test('the same wedding: a long line without a limit, short lines with a limit', () => {
  const a = run(day('many', 'bad'), 60)
  let most = 0
  const b = day('limit', 'good')
  run(b, 600, () => { most = Math.max(most, ...b.booths.map((x) => x.line.length)) })
  assert.ok(a.booths[2].line.length >= 7)
  assert.ok(b.sentOn > 20)
  assert.equal(b.lost, 0)
  assert.ok(most <= 4)
})

test('a limit that is too small sends the children to booths without their card', () => {
  const s = run(day('limit', 'bad'), 60)
  assert.ok(s.sentOn > 20)
  assert.ok(s.called > 15)
})

test('points: each home of the closed booth goes to its second choice', () => {
  const s = run(day('score', 'good'), 6)
  assert.deepEqual(homes(s), [8, 0, 8, 8])
})

test('lucky draw: the new booth takes two homes from each other booth, and they go back', () => {
  const s = day('draw', 'good')
  assert.deepEqual(homes(s), [8, 8, 8, 0])
  const before = Array.from({ length: 24 }, (_, k) => s.owner(k + 1))
  run(s, 7)
  assert.deepEqual(homes(s), [6, 6, 6, 6])
  run(s, 22)
  assert.deepEqual(Array.from({ length: 24 }, (_, k) => s.owner(k + 1)), before)
})

test('lucky draw: a closed booth in the middle keeps its homes, and they get nothing', () => {
  const s = run(day('draw', 'bad'), 20)
  assert.equal(homes(s)[1], 8)
  assert.ok(s.lost >= 3)
})

test('the list: a new booth has no home until somebody changes the list', () => {
  const bad = run(day('list', 'bad'), 60)
  assert.ok(bad.booths[3].up)
  assert.equal(bad.booths[3].served, 0)
  const good = run(day('list', 'good'), 25)
  assert.deepEqual(homes(good), [6, 6, 6, 6])
  assert.ok(good.booths[3].served > 0)
})
