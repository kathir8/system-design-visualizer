import { test } from 'node:test'
import assert from 'node:assert/strict'
import { KEEPS, Sim } from './sim.js'
import { allTypes } from './types.js'

const run = (id, day, seconds = 90) => {
  const sim = new Sim(allTypes.find((t) => t.id === id)[day].sim)
  for (let i = 0; i < seconds * 60; i++) sim.step(1 / 60)
  return sim
}

test('every way to remember in "Try it yourself" is explained as a type', () => {
  assert.deepEqual(allTypes.map((t) => t.id), KEEPS)
  allTypes.forEach((t) => { assert.equal(t.good.sim.keep, t.id); assert.equal(t.bad.sim.keep, t.id) })
})
test('on a good day nobody loses a count, and nobody waits for long', () => {
  for (const { id } of allTypes) {
    const sim = run(id, 'good')
    assert.equal(sim.lost, 0, id)
    assert.ok(sim.free >= 15, `${id}: ${sim.free}`)
  }
})
test('on a bad day each type has its own trouble', () => {
  assert.ok(run('head', 'bad').lost > 15)
  assert.ok(run('same', 'bad').lost > 10)
  const copy = run('copy', 'bad')
  assert.ok(copy.told > copy.done * 2.5)
  const book = run('book', 'bad', 40)
  assert.equal(book.waiting, book.people.length)
  const card = run('card', 'bad')
  assert.ok(card.copied > 8)
  assert.equal(card.lost, 0)
})
test('more counters mean more talking', () => {
  const talk = (counters) => {
    const sim = new Sim({ counters, people: 6, keep: 'copy' })
    for (let i = 0; i < 90 * 60; i++) sim.step(1 / 60)
    return sim.told / sim.done
  }
  assert.ok(talk(2) < talk(3) && talk(3) < talk(4))
})
