import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, d) => {
  const s = new Sim(allTypes.find((t) => t.id === id)[d].sim)
  let stood = 0
  let longest = 0
  for (let i = 0; i < 90 * 60; i++) {
    s.step(1 / 60)
    for (const p of s.people) if (p.phase === 'aside' && p.kind === 'write') { stood++; longest = Math.max(longest, p.t) }
  }
  return { s, stood: stood / 60, longest }
}

test('“Done” at once: nobody waits, but a change can get lost', () => {
  const good = day('async', 'good')
  assert.ok(good.stood === 0 && good.s.acks > 10 && good.s.gone === 0)
  assert.ok(day('async', 'bad').s.gone >= 2)
})
test('wait for every copy: nothing is lost in the same crash, but one closed shop stops all changes', () => {
  const good = day('sync', 'good')
  assert.ok(good.s.led >= 2 && good.s.gone === 0 && good.stood > 5)
  const bad = day('sync', 'bad')
  assert.ok(bad.s.gaveUp > 3 && bad.longest > 5)
})
test('wait for one copy: a closed shop does not matter, but the far shop gives old answers', () => {
  const good = day('semi', 'good')
  assert.ok(good.s.gaveUp === 0 && good.longest < 5 && good.s.acks > 12)
  assert.ok(day('semi', 'bad').s.old > 5)
})
test('one main shop: two people never get the same house, but all changes stand in one line', () => {
  const good = day('single', 'good').s
  assert.ok(good.no >= 4 && good.gone === 0)
  assert.ok(day('single', 'bad').s.gaveUp > 20)
})
test('every shop may write: a closed road does not stop anybody, but two people can get the same house', () => {
  const good = day('multi', 'good').s
  assert.ok(good.wrote.every((n) => n >= 5) && good.lost === 0 && good.gone === 0)
  assert.ok(day('multi', 'bad').s.gone >= 3)
})
test('write to all, ask two: an old book does not matter, but one shop alone cannot answer', () => {
  const good = day('leaderless', 'good').s
  assert.ok(good.old === 0 && good.fixed > 0 && good.lost === 0)
  assert.ok(day('leaderless', 'bad').s.lost > 20)
})
test('no main shop: when a shop closes, who waited for its answer asks another shop', () => {
  const s = new Sim(allTypes.find((t) => t.id === 'leaderless').good.sim)
  while (s.time < 900) s.step(1 / 30)
  assert.equal(s.lost + s.gaveUp, 0)
})
