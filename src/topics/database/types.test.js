import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HOOKS, Sim } from './sim.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)

test('relational: one correction is right for all orders, copies need every one', () => {
  assert.equal(run(type('relational', 'good'), 90).wrong, 0)
  assert.ok(run(type('document', 'bad'), 90).wrong >= 3)
})
test('relational, bad day: the columns come one after the other, and then a new register', () => {
  const seen = []
  run(type('relational', 'bad'), 90, (s) => { if (seen.at(-1) !== s.columns.length) seen.push(s.columns.length) })
  assert.deepEqual(seen.slice(0, 5), [0, 1, 2, 3, 0])
})
test('the same wishes go in much faster with folders than with columns', () => {
  assert.ok(run(type('relational', 'bad'), 60).averageTime > run(type('document', 'good'), 60).averageTime * 2)
})
test('key-value: with a token one look, without it many', () => {
  const good = run(type('keyvalue', 'good'), 60)
  const bad = run(type('keyvalue', 'bad'), 60)
  assert.equal(good.averageLooks, 1)
  assert.ok(bad.averageLooks > 3)
})
test('key-value: no two bags are alike, and an empty hook is filled again', () => {
  for (const day of ['good', 'bad']) run(type('keyvalue', day), 60, (s) => {
    const bags = s.hooks.filter((b) => !b.gone).map((b) => b.colour + b.dress)
    assert.equal(new Set(bags).size, bags.length)
    assert.ok(bags.length >= HOOKS - 1)
  })
})
test('wide-column: four helpers write at the same time, and a question for all needs every line', () => {
  let most = 0
  run(type('widecolumn', 'good'), 60, (s) => { most = Math.max(most, s.desks.filter((d) => d.who && d.stage === 'write').length) })
  assert.equal(most, 4)
  run(type('widecolumn', 'bad'), 60, (s) => s.desks[0].who?.reply && assert.equal(s.desks[0].who.reply.found, s.notes.flat().filter((o) => o.dress === s.desks[0].who.ask.dress).length))
})
test('graph: the right family, and the right people for a size', () => {
  const found = new Set()
  run(type('graph', 'good'), 60, (s) => s.people.forEach((p) => p.reply && found.add(`${p.ask.name}${p.reply.people}`)))
  assert.deepEqual([...found].sort(), ['Meena5', 'Selvam4'])
  const sizes = new Set()
  run(type('graph', 'bad'), 60, (s) => s.people.forEach((p) => p.reply && sizes.add(`${p.ask.size}:${p.reply.people}`)))
  assert.deepEqual([...sizes].sort(), ['34:2', '40:3'])
})
