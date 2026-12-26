import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const type = (id) => allTypes.find((t) => t.id === id)
const run = (id, day, seconds = 90, each) => {
  const sim = new Sim(type(id)[day].sim)
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); each?.(sim) }
  return sim
}

test('pull: common pages come once to each town, rare ones every time', () => {
  assert.equal(run('pull', 'good').cityWork, 6)
  const bad = run('pull', 'bad')
  assert.ok(bad.cityWork > 60 && bad.time2get > 3 * run('pull', 'good').time2get)
})
test('push: nobody waits for a rider, but a forgotten page is nowhere', () => {
  const good = run('push', 'good')
  assert.ok(good.near === 100 && good.old <= 6 * (good.latest[0] - 1))
  assert.ok(run('push', 'bad').lost > 60)
})
test('shield: the city is asked once for all towns, but a rare page takes longer than without it', () => {
  const { sim } = type('mid').good
  const without = new Sim({ ...sim, mid: false })
  for (let i = 0; i < 90 * 60; i++) without.step(1 / 60)
  assert.ok(run('mid', 'good').cityWork * 2 < without.cityWork)
  const bad = type('mid').bad.sim
  const [direct, more] = [false, true].map((mid) => { const s = new Sim({ ...bad, mid }); for (let i = 0; i < 240 * 60; i++) s.step(1 / 60); return s })
  assert.ok(more.done < direct.done, 'the stop makes everybody slower')
  assert.ok(more.cityWork / more.misses > 0.95 * direct.cityWork / direct.misses, 'and saves the city nothing')
})
test('address book: a planned holiday hurts nobody, a sudden one hurts longer than with signs', () => {
  assert.equal(run('book', 'good').lost, 0)
  const one = (id, day) => { const { sim } = type(id)[day]; const s = new Sim({ ...sim, close: { town: 1, first: 4, every: 99, long: 40 } }); for (let i = 0; i < 40 * 60; i++) s.step(1 / 60); return s.lost }
  assert.ok(one('book', 'bad') >= 2 * one('signs', 'good'))
})
test('signs: some homes are led to a farther shop although their own is open', () => {
  run('signs', 'bad', 60, (s) => { for (const o of s.orders) assert.equal(o.shop.town, o.home.town === 0 && o.home.i > 0 ? 1 : o.home.town) })
})
