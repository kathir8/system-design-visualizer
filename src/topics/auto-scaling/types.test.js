import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'
import { scores } from './scores.js'

// A good day must really go well, and a bad day must really show the problem in its text.
const run = (id, day, seconds, look = () => {}) => {
  const s = new Sim(allTypes.find((t) => t.id === id)[day].sim)
  for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); look(s) }
  return s
}
const all = (s, what) => s.log.filter((l) => l.what === what)

for (const { id } of allTypes) {
  test(`${id}: on a good day nobody leaves and nobody gets angry`, () => {
    const s = run(id, 'good', 90, (x) => assert.ok(!x.people.some((p) => x.sad(p)), `at ${x.time.toFixed(1)}`))
    assert.equal(s.lost, 0)
    assert.ok(s.done >= 5)
  })
}
for (const id of ['target', 'clock', 'zero', 'up', 'room']) test(`${id}: on a bad day some people leave`, () => assert.ok(run(id, 'bad', 60).lost >= 1))
for (const id of ['steps', 'predict', 'out']) {
  test(`${id}: on a bad day nobody leaves, but artists are paid for nothing`, () => {
    const s = run(id, 'bad', 60)
    assert.equal(s.lost, 0)
    assert.ok(s.idleCoins > s.coins * 0.4, `${s.idleCoins} of ${s.coins}`)
  })
}
test('steps: one for the small group, three for the big one', () => {
  const s = run('steps', 'good', 30)
  assert.deepEqual(all(s, 'call').map((c) => (c.line > 8 ? 'big' : 'small')).slice(0, 2), ['small', 'big'])
  assert.equal(all(s, 'call').length, 4)
})
test('clock and predict: the artists come at the same time on both days, whatever the street does', () => {
  for (const id of ['predict', 'clock']) {
    const minutes = ['good', 'bad'].map((day) => {
      const s = run(id, day, 30)
      const { hours } = s.cfg
      const at = all(s, 'call')[0].at
      const k = hours.findLastIndex(([t]) => at >= t - 0.01)
      return hours[k][1]
    })
    assert.equal(minutes[0], minutes[1], `${id}: ${minutes}`)
  }
})
test('zero: the shop is empty most of the time, and an empty shop costs nothing', () => {
  let empty = 0
  run('zero', 'good', 88, (s) => { if (!s.tables) { empty++; assert.ok(s.clock - s.lastCoin >= 0) } })
  assert.ok(empty > 88 * 60 * 0.5)
})
test('out and up: one very big job gets faster only at a bigger table', () => {
  const took = (id, day, seconds) => all(run(id, day, seconds), 'done').map((d) => d.took)
  assert.ok(Math.abs(took('out', 'bad', 30)[0] - 24) < 0.1)
  const [first, second] = took('up', 'good', 30)
  assert.ok(second < first / 2.5, `${first} ${second}`)
})
test('room: never more than three tables in a room, and the next room is closed when nobody needs it', () => {
  for (const day of ['good', 'bad']) run('room', day, 90, (s) => {
    assert.ok(s.slots.slice(0, 3).filter(Boolean).length <= 3)
    assert.ok(s.slots.slice(3).every((t) => !t || ['ride', 'door'].includes(t.phase) || s.room.state === 'open'))
  })
})
test('up: three artists or three cores are paid three times, before that one', () => {
  for (const day of ['good', 'bad']) run('up', day, 34, (s) => {
    const three = s.arms === 3
    assert.equal(scores(s, 'shop')[3].value, three ? '₹300' : '₹100')
    const last = all(s, 'coin').at(-1)
    if (last && last.at > s.first('bigger')) assert.equal(last.n, 3)
  })
})
test('every artist who sits there is paid, in every type', () => {
  for (const { id } of allTypes) for (const day of ['good', 'bad']) run(id, day, 60, (s) => assert.ok(s.paid >= s.tables && (s.paid === s.tables || s.arms > 1), `${id} ${day}`))
})
