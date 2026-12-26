import { test } from 'node:test'
import assert from 'node:assert/strict'
import { M, Sim, T } from './sim.js'
import { allTypes } from './types.js'

const run = (id, day, seconds = 90, more = {}) => {
  const sim = new Sim({ ...allTypes.find((t) => t.id === id)[day].sim, ...more })
  for (let i = 0; i < seconds * 60; i++) sim.step(1 / 60)
  return sim
}
const share = (s) => s.hits / (s.hits + s.misses)

test('on a good day nobody gets an old paper, nothing is lost, and nobody waits for long', () => {
  for (const { id } of allTypes) {
    const sim = run(id, 'good')
    assert.equal(sim.old, 0, id)
    assert.equal(sim.lost, 0, id)
    assert.ok(sim.time2get < 5, `${id}: ${sim.time2get}`)
  }
})
test('on a bad day each type has its own trouble', () => {
  assert.ok(run('aside', 'bad').walks > 20)
  assert.ok(run('read', 'bad').time2get > 0 && run('read', 'bad').done < 8)
  assert.ok(run('around', 'bad').old >= 8)
  assert.ok(share(run('through', 'bad')) < 0.65)
  assert.ok(run('behind', 'bad').lost >= 5)
  assert.ok(share(run('lru', 'bad')) < 0.15)
  assert.ok(share(run('lfu', 'bad')) < 0.4)
})
test('one keeper walks far less than three helpers who all miss at once', () => {
  const alone = run('read', 'good').walks
  const three = run('aside', 'bad').walks
  assert.ok(alone < three / 2, `${alone} and ${three}`)
})
test('the same crowd with the other rule: LFU finds more when many rare papers are wanted', () => {
  assert.ok(share(run('lfu', 'good')) > 1.4 * share(run('lfu', 'good', 90, { drop: 'lru' })))
})
test('the same crowd with the other rule: LRU forgets yesterday, LFU does not', () => {
  const lfu = run('lfu', 'bad')
  const lru = run('lfu', 'bad', 90, { drop: 'lru' })
  assert.ok(lfu.onTray(T) && lfu.onTray(M))
  assert.ok(!lru.onTray(T) && !lru.onTray(M))
  assert.ok(share(lru) > share(lfu) + 0.2)
})
test('putting new papers only in the office helps when nobody wants them', () => {
  const { sim } = allTypes.find((t) => t.id === 'through').bad
  assert.ok(share(run('through', 'bad', 90, { write: 'around' })) > share(run('through', 'bad')) + 0.2, sim.write)
})
test('writing later needs fewer walks than writing at once', () => {
  const later = run('behind', 'good')
  const now = run('behind', 'good', 90, { write: 'through' })
  assert.ok(later.walks < now.walks / 2)
})
test('every time the tray is spoiled, a new paper is lost', () => {
  const sim = new Sim(allTypes.find((t) => t.id === 'behind').bad.sim)
  let lost = 0
  let spills = 0
  for (let i = 0; i < 180 * 60; i++) {
    sim.step(1 / 60)
    if (sim.spills > spills) { spills++; assert.ok(sim.lost > lost); lost = sim.lost }
  }
  assert.ok(spills >= 11)
})
test('writing only to the office gives somebody an old paper after every change', () => {
  const sim = new Sim(allTypes.find((t) => t.id === 'around').bad.sim)
  let quiet = 0
  let old = 0
  for (let i = 0; i < 180 * 60; i++) {
    sim.step(1 / 60)
    quiet = sim.old > old || sim.time < 20 ? 0 : quiet + 1 / 60
    old = sim.old
    assert.ok(quiet < 20, `${sim.time.toFixed(0)}`)
  }
})
