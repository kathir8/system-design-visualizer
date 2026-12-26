import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, d, seconds = 90, each) => {
  const s = new Sim(allTypes.find((t) => t.id === id)[d].sim)
  for (let i = 1; i <= seconds * 60; i++) { s.step(1 / 60); each?.(s) }
  return s
}

test('all and topic: the same homes and writers, and only the shelves take the pile away', () => {
  const [all, topic] = [day('all', 'bad'), day('topic', 'good')]
  assert.deepEqual(all.cfg.wants, topic.cfg.wants)
  assert.equal(all.count, topic.count)
  assert.ok(all.unwanted >= 40 && topic.unwanted === 0)
  assert.equal(all.done - all.unwanted, topic.done)
})
test('topic, bad day: only home 1 has a pile, and two of three pages are for nothing', () => {
  const s = day('topic', 'bad')
  assert.deepEqual(s.homes.map((h) => h.unwanted > 0), [true, false, false, false])
  assert.ok(Math.abs(s.homes[0].unwanted / s.homes[0].count - 2 / 3) < 0.06)
})
test('pattern: homes 1 and 4 get the new shelf without a change, and on the bad day the adverts too', () => {
  const good = day('pattern', 'good')
  assert.ok(good.homes[0].count > good.homes[1].count && good.homes[0].count === good.homes[3].count && good.unwanted === 0)
  const bad = day('pattern', 'bad')
  assert.ok(bad.homes[0].unwanted > bad.homes[0].count / 2 && bad.homes[1].unwanted === 0)
})
test('read: no copy is wrong on both days, but on the bad day the pages wait longer and longer', () => {
  const [good, bad] = [day('read', 'good'), day('read', 'bad')]
  assert.ok(good.unwanted === 0 && bad.unwanted === 0)
  assert.ok(good.late < 5 && good.desk.length <= 1)
  assert.ok(bad.late > 20 && bad.desk.length >= 8, `${bad.late} ${bad.desk.length}`)
})
test('live and keep: the same water page is lost once, and waits once', () => {
  const [live, keep] = [day('live', 'bad'), day('keep', 'good')]
  assert.ok(live.homes[2].missed >= 3 && live.homes.every((h) => h.i === 2 || h.missed === 0))
  assert.ok(keep.lost === 0 && keep.homes[2].count >= keep.homes[0].count - 2)
})
test('keep, bad day: the box is never fuller than four, and the lost copies are the oldest ones', () => {
  let most = 0
  const s = day('keep', 'bad', 90, (x) => { most = Math.max(most, x.homes[1].box.length); assert.ok(x.homes[1].box.every((p, k, all) => !k || p.id > all[k - 1].id)) })
  assert.ok(most === 4 && s.full >= 3 && s.lost === s.full)
})
