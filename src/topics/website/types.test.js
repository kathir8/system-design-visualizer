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
test('app: the first opening is slow and the next ones are quick', () => {
  const { times } = run('app', 'good', 15)
  assert.ok(Math.min(...times.slice(0, 3)) > Math.max(...times.slice(3)) * 1.8, `${times}`)
})
test('app: the slow first opening is shown again in every round', () => {
  const { times } = run('app', 'good', 80)
  assert.ok(times.filter((t) => t > 4).length >= 12, `${times.map((t) => t.toFixed(1))}`)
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

test('shop words and computer words never mix, in both languages', () => {
  const computerWords = /\b(servers?|requests?|browser|apps?|websites?|internet|users?|screens?|program)\b/i
  const shopWords = /\b(shop|owner|helpers?|papers?|homes?|kadai|veetu?ku|veetla)\b/i
  for (const t of allTypes) {
    for (const part of ['good', 'bad', 'gain', 'cost', 'when', 'real']) {
      for (const lang of ['en', 'ta']) {
        const where = `${t.id} ${part} ${lang}`
        assert.ok(t[part].shop[lang] && t[part].computer[lang], where)
        assert.doesNotMatch(t[part].shop[lang], computerWords, `${where} shop`)
        assert.doesNotMatch(t[part].computer[lang], shopWords, `${where} computer`)
      }
    }
  }
})
