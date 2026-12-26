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

test('named: the rule is for each person, and who does not know the helper goes around it', () => {
  const good = run('named', 'good')
  assert.ok(good.books[2].length >= 2 && good.lost >= 2)
  const bad = run('named', 'bad')
  assert.ok(bad.roomLines >= 5 && bad.books.flat().every((l) => l.room === null || l.room === 4))
})
test('gate: all four are helped without knowing it, but a locked box passes the rule', () => {
  run('gate', 'good', 90, (s) => { for (const o of s.orders) assert.ok(o.helped) })
  const { sim } = type('gate').bad
  const open = new Sim({ ...sim, box: false })
  for (let i = 0; i < 90 * 60; i++) open.step(1 / 60)
  assert.ok(open.lost > 0 && open.books[0].every((l) => l.thing !== 'chips'), 'an open slip would be stopped')
  const bad = run('gate', 'bad')
  assert.ok(bad.lost === 0 && bad.books[0].filter((l) => l.thing === 'chips').length >= 3)
})
test('tunnel: nobody on the way can read, so the same paper is fetched each time', () => {
  const s = run('closed', 'bad')
  assert.ok(s.walks >= 15 && s.walks - s.done <= 1)
})
test('open: the shop knows only Guru, and Guru knows everybody', () => {
  assert.equal(run('open', 'good').roomLines, 0)
  const s = run('open', 'bad')
  assert.equal(new Set(s.notes.map((n) => n.room)).size, 3)
  assert.equal(s.roomLines, 0)
})
test('rooms: a new room needs one new line, and an old line loses every order', () => {
  const good = run('rooms', 'good')
  assert.ok(good.lost === 0 && good.rooms[3].made >= 5)
  const bad = run('rooms', 'bad')
  assert.deepEqual(bad.rooms.map((r) => r.made > 0), [false, false, true])
})
test('share: equal work helps, but not when all wait for the same small cupboard', () => {
  const good = run('share', 'good')
  const bad = run('share', 'bad')
  assert.ok(good.lost === 0 && bad.lost >= 10 && bad.done < 0.75 * good.done)
})
test('copies: one print is enough for the same page, and not for different ones', () => {
  assert.equal(run('copies', 'good').madeAll, 1)
  const bad = run('copies', 'bad')
  assert.ok(bad.madeAll >= bad.done)
})
test('lock: the rooms work while the lock is changed, and the thief reads what is open', () => {
  run('lock', 'good', 90, (s) => { if (s.changing > 0) assert.ok(s.rooms.some((r) => r.busy)) })
  const bad = run('lock', 'bad')
  assert.ok(bad.read >= bad.done && bad.read > 40)
})
