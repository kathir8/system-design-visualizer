import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

// A good day must really go well, and a bad day must really show the problem in its text.
const run = (id, day, seconds) => {
  const sim = new Sim(allTypes.find((t) => t.id === id)[day].sim)
  const times = []
  let most = 0
  let empty = 0
  let seen = 0
  for (let i = 0; i < seconds * 60; i++) {
    sim.step(1 / 60)
    most = Math.max(most, sim.waiting)
    empty += sim.visitors.filter((v) => !v.page).length / sim.visitors.length / 60
    if (sim.done > seen) { seen = sim.done; times.push(sim.recent.at(-1)) }
  }
  return { sim, most, times, emptyShare: empty / seconds }
}

for (const t of allTypes) {
  test(`${t.id}: a good day helps everyone`, () => {
    const { sim } = run(t.id, 'good', 60)
    assert.equal(sim.lost + sim.wrong, 0)
    // The app's slow first opening is part of its good day, so its average is a little higher.
    assert.ok(sim.averageTime < (t.id === 'app' ? 3.6 : 3), `${sim.averageTime}`)
  })
}
test('ready: quick pages, but none of them answers the visitor', () => {
  const { sim } = run('ready', 'bad', 30)
  assert.ok(sim.averageTime < 2.6)
  assert.equal(sim.wrong, sim.done)
})
test('fresh: a crowd makes a line and long waits', () => {
  const good = run('fresh', 'good', 40)
  const bad = run('fresh', 'bad', 40)
  assert.ok(bad.most >= 3)
  assert.ok(bad.sim.averageTime > good.sim.averageTime * 2, `${bad.sim.averageTime} ${good.sim.averageTime}`)
})
test('app: a new home moves in again and again, and only that home starts from the beginning', () => {
  const { sim } = run('app', 'good', 80)
  assert.ok(sim.firstTimes.length >= 11, `${sim.firstTimes.length}`)
  assert.ok(Math.min(...sim.firstTimes) > Math.max(...sim.nextTimes) * 1.8)
  assert.ok(sim.nextTimes.length > sim.firstTimes.length * 2)
})
test('fresh: on a bad day there is a line almost all the time', () => {
  const sim = new Sim(allTypes.find((t) => t.id === 'fresh').bad.sim)
  let line = 0
  for (let i = 0; i < 90 * 60; i++) { sim.step(1 / 60); if (i > 300 && sim.waiting >= 2) line++ }
  assert.ok(line / (85 * 60) > 0.8, `${line / (85 * 60)}`)
})
test('app: on a bad day the screen is empty most of the time', () => {
  const { emptyShare } = run('app', 'bad', 40)
  assert.ok(emptyShare > 0.55, `${emptyShare}`)
})
