import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim, HOTELS } from './sim.js'
import { allTypes } from './types.js'

const day = (id, which) => new Sim(allTypes.find((t) => t.id === id)[which].sim)
const run = (s, seconds, each = () => {}) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); each(s) } return s }

test('linked lists: no seat is sold twice, and Bala is refused', () => {
  const s = day('relational', 'good')
  run(s, 90, () => s.buses.forEach((b) => assert.ok(b.left >= 0)))
  assert.ok(s.refused >= 5)
  assert.ok(!s.trips.some((t) => t.name === 'Bala'))
})

test('linked lists: with a crowd, people wait and some leave', () => {
  const s = run(day('relational', 'bad'), 60)
  assert.ok(s.lost > 10 && s.done > 20)
})

test('envelopes: one look for one trip, nine looks for a total', () => {
  const good = run(day('document', 'good'), 40)
  const bad = day('document', 'bad')
  const looks = new Set()
  run(bad, 60, () => bad.desks[0].job?.ask.do === 'LUNCHES' && looks.add(bad.desks[0].job.plan.length))
  assert.ok(good.averageTime * 2 < bad.averageTime, `${good.averageTime} ${bad.averageTime}`)
  assert.deepEqual([...looks], [9])
})

test('lockers: the right thing comes out, with and without a token', () => {
  for (const which of ['good', 'bad']) {
    const s = day('keyvalue', which)
    let seen = 0
    run(s, 60, () => s.jobs.filter((j) => j.reply?.thing).forEach((j) => { seen++; assert.equal(j.reply.thing, j.ask.token ? s.lockers[j.ask.token - 1] : j.ask.thing) }))
    assert.ok(seen > 0)
  }
})

test('strips: on the good day all four buses keep writing, and in the evening the strips stay still', () => {
  const s = day('wide', 'good')
  const before = s.strips.map((x) => x.total)
  run(s, 24)
  s.strips.forEach((x, i) => assert.ok(x.total - before[i] >= 9))
  const evening = day('wide', 'bad')
  const all = JSON.stringify(evening.strips)
  run(evening, 24)
  assert.equal(JSON.stringify(evening.strips), all)
})

test('towns: two steps are quick, and a count looks at every town', () => {
  const looks = (which, what) => { const s = day('graph', which); let n = 0; run(s, 40, () => { const { job } = s.desks[0]; if (job?.ask.do === what) n = Math.max(n, job.plan.length) }); return n }
  assert.equal(looks('good', 'NEAR'), 5)
  assert.equal(looks('bad', 'HOTELS'), 9)
  assert.equal(HOTELS.length, 5)
})
