import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('every good day is a day without any trouble', () => {
  for (const t of allTypes) {
    const s = run(type(t.id, 'good'), 90)
    assert.ok(s.lost === 0 && s.wrong === 0 && s.done > 30, t.id)
  }
})
test('one room: the whole shop closes, and nobody gets a box before it opens again', () => {
  let at = 0
  const s = run(type('together', 'bad'), 90, (x) => { if (x.front.on) at = x.done; else assert.equal(x.done, at) })
  assert.ok(s.front.look >= 4 && s.lost >= 16)
})
test('two rooms: a new colour in front stops nobody, but a new slip that nobody told about does', () => {
  const good = run(type('separate', 'good'), 60)
  assert.ok(good.front.look >= 6)
  const got = { same: 0, other: 0 }
  let seen = 0
  run(type('separate', 'bad'), 88, (x) => {
    if (x.done > seen) got[x.front.form === x.back.form ? 'same' : 'other']++
    seen = x.done
  })
  assert.ok(got.same > 10 && got.other <= 4 * 3) // only boxes that were already on their way
})
test('a helper: only schools ever see an old price', () => {
  const old = new Set()
  run(type('helper', 'bad'), 88, (x) => x.seats.forEach((s) => s.answer?.old && old.add(s.i)))
  assert.deepEqual([...old].sort(), [2, 3])
})
test('a rented back: only those who want a name on the shoe go with nothing', () => {
  const s = run(type('rented', 'bad'), 90, (x) => x.seats.forEach((k) => {
    if (k.phase === 'no') assert.ok(k.wish.print)
    if (k.phase === 'got') assert.ok(!k.wish.print)
  }))
  assert.ok(s.lost > 10)
})
