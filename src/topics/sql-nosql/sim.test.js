import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FAMILIES, Sim, THREADS, near } from './sim.js'
import { moods, steps, tryIt } from './content.js'

const run = (s, seconds, each = () => {}) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); each(s) } return s }
const step = (n) => new Sim(steps[n - 1].sim)
const tried = (change = () => {}) => { const s = new Sim(tryIt.sim); change(s); return s }
const total = (list, key) => list.reduce((n, x) => n + (x[key] ?? 0), 0)

test('the same family gets a wrong time from copies, and the right time from linked lists', () => {
  const copies = run(step(1), 30)
  assert.ok(copies.wrong > 3 && copies.corrected === 1)
  const linked = run(step(2), 30)
  assert.ok(linked.done > 8 && linked.wrong === 0 && linked.corrected === 1)
})

test('before the change every time is right, so the picture does not start with a mistake', () => {
  for (const n of [1, 2, 6]) { const s = step(n); run(s, steps[n - 1].sim.change.at - 0.1); assert.equal(s.wrong, 0); assert.equal(s.changed, false) }
})

test('only a new kind of trip needs a new column, and it is drawn once for each kind', () => {
  const s = step(4)
  let drawn = 0
  let before = null
  run(s, 26, () => { if (s.drawing && s.drawing !== before) drawn++; before = s.drawing })
  assert.equal(drawn, 2)
  assert.deepEqual(s.columns.slice(-2), ['boat', 'pass'])
})

test('a story step that starts again starts clean', () => {
  const s = step(4)
  run(s, 28)
  assert.equal(s.columns.length, 2)
  assert.equal(s.trips.length, 3)
})

test('three desks make the line short, and each desk opens only its own envelopes', () => {
  const s = step(7)
  let most = 0
  run(s, 9, () => { most = Math.max(most, s.waiting) })
  assert.ok(most >= 5, `${most}`)
  run(s, 6)
  run(s, 10, () => s.desks.forEach((d, i) => { assert.ok(d.queue.length <= 1); if (d.job) assert.equal(Math.floor(d.job.ask.i / 3), i) }))
})

test('the threads go both ways and every town can be reached', () => {
  for (const [a, b] of THREADS) assert.ok(near(a).includes(b) && near(b).includes(a))
  const seen = new Set([0])
  for (const n of seen) near(n).forEach((x) => seen.add(x))
  assert.equal(seen.size, FAMILIES.length)
})

test('the time of the Ooty bus never goes back to an old one', () => {
  const ends = (n) => { const s = step(n); run(s, 8); return (s.buses[0]?.leaves ?? s.envelopes.find((e) => e.to === 'Ooty').leaves) }
  assert.deepEqual([2, 3, 6, 7].map(ends), ['6:00', '6:00', '5:00', '5:00'])
  assert.equal(tried().buses[0].leaves, '5:00')
})

// ---- Try it yourself

test('nobody leaves while the message says that the work is quick enough', () => {
  for (const fps of [30, 60, 144]) for (const kind of ['tables', 'envelopes']) for (const question of ['MINE', 'LUNCHES']) for (const rate of [0.6, 0.8, 1, 1.2]) {
    const s = tried((x) => { x.setKind(kind); x.setQuestion(question); x.setRate(rate) })
    if (s.tooMany) continue
    for (let i = 0; i < 150 * fps; i++) s.step(1 / fps)
    assert.equal(s.lost, 0, `${fps} ${kind} ${question} ${rate}`)
  }
})

test('it starts calm, and both ways answer everybody', () => {
  for (const kind of ['tables', 'envelopes']) {
    const s = run(tried((x) => x.setKind(kind)), 40)
    assert.equal(s.lost, 0, kind)
    assert.ok(s.done > 10 && s.wrong === 0, kind)
    assert.ok(moods[s.mood].ok, `${kind}: ${s.mood}`)
  }
})

test('one trip is quicker in envelopes, and counting is quicker in the lists', () => {
  const time = (kind, question) => run(tried((x) => { x.setKind(kind); x.setQuestion(question); x.setRate(0.2) }), 60).averageTime
  assert.ok(time('envelopes', 'MINE') < time('tables', 'MINE'))
  assert.ok(time('tables', 'LUNCHES') < time('envelopes', 'LUNCHES'))
})

test('a big crowd breaks one desk, and three desks repair it', () => {
  const s = tried((x) => { x.setKind('envelopes'); x.setRate(3) })
  run(s, 30)
  assert.ok(s.lost > 5)
  assert.ok(!moods[s.mood].ok)
  s.setDesks(3)
  run(s, 25)
  const lost = s.lost
  run(s, 30)
  assert.equal(s.lost, lost)
  assert.ok(moods[s.mood].ok, s.mood)
})

test('something new must wait for a column in the lists, but not in envelopes', () => {
  const lists = tried((x) => x.setKind('tables'))
  run(lists, 3)
  lists.bring()
  let waited = 0
  run(lists, 14, () => { if (lists.drawing) waited++ })
  assert.ok(waited > 60 * 4, `${waited}`)
  assert.ok(lists.columns.includes('boat'))
  const envelopes = tried((x) => x.setKind('envelopes'))
  run(envelopes, 3)
  envelopes.bring()
  run(envelopes, 8, () => assert.equal(envelopes.drawing ?? null, null))
  assert.equal(envelopes.envelopes.filter((e) => e.boat).length, 1)
})

test('all three new things can be brought, one after the other, and then there is no more', () => {
  for (const kind of ['tables', 'envelopes']) {
    const s = tried((x) => { x.setKind(kind); x.setRate(0.2) })
    let brought = 0
    run(s, 80, () => { if (s.nextExtra && !s.bringing) { s.bring(); brought++ } })
    assert.equal(brought, 3, kind)
    assert.equal(s.nextExtra ?? null, null)
  }
})

test('every total is right, in every way of keeping and with every question', () => {
  for (const kind of ['tables', 'envelopes']) for (const question of ['MINE', 'LUNCHES']) for (const rate of [0.2, 1, 3]) {
    const s = tried((x) => { x.setKind(kind); x.setQuestion(question); x.setRate(rate) })
    run(s, 40, () => { for (const j of s.jobs) if (j.reply?.count !== undefined) assert.equal(j.reply.count, total(s.kind === 'tables' ? s.trips : s.envelopes, 'lunch')) })
    assert.equal(s.wrong, 0)
  }
})

test('changing things all the time never breaks the picture', () => {
  const s = tried()
  let seed = 7
  const pick = (n) => { seed = (seed * 16807) % 2147483647; return seed % n }
  for (let i = 0; i < 300; i++) {
    ;[() => s.setKind(['tables', 'envelopes'][pick(2)]), () => s.setQuestion(['MINE', 'LUNCHES'][pick(2)]), () => s.setRate(0.2 + pick(15) * 0.2),
      () => { if (s.kind === 'envelopes') s.setDesks([1, 3][pick(2)]) }, () => { if (s.nextExtra && !s.bringing) s.bring() }][pick(5)]()
    run(s, 0.7)
    assert.ok(moods[s.mood], `${s.mood}`)
    if (s.kind === 'tables') assert.equal(s.desks.length, 1)
    for (const j of s.jobs) assert.ok(s.deskOf(j) < s.desks.length)
    assert.equal(s.trips.length, 9)
    assert.equal(s.envelopes.length, 9)
  }
})

test('the live message stays long enough to be read', () => {
  for (const kind of ['tables', 'envelopes']) for (const question of ['MINE', 'LUNCHES']) for (const rate of [0.2, 0.6, 1, 1.6, 3]) {
    const s = tried((x) => { x.setKind(kind); x.setQuestion(question); x.setRate(rate) })
    run(s, 5)
    let changes = 0
    let old = s.mood
    run(s, 60, () => { if (s.mood !== old) { changes++; old = s.mood } })
    assert.ok(changes <= 4, `${kind} ${question} ${rate}: ${changes} changes`)
  }
})
