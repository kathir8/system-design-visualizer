import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CROWD, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const step = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)

test('1: no parcel is ever there twice, and the boxes really get mixed up', () => {
  const sim = run(step(1), 60, (s) => {
    const boxes = [...s.shelf.filter((b) => b !== null), ...s.missing.map((m) => m.box)]
    assert.deepEqual(boxes.sort(), [1, 2, 3, 4, 5, 6])
  })
  assert.ok(sim.lost > sim.done * 2)
})
test('2: everybody gets an answer to the question they asked', () => {
  run(step(2), 60, (s) => s.trips.filter((t) => t.reply).forEach(({ ask, reply }) => {
    assert.ok(reply.ok)
    assert.ok({ SEND: reply.no, WHERE: reply.place, PRICE: reply.price }[ask.do])
  }))
})
test('a parcel that somebody looks for is never still on the shelf', () => {
  const scenes = [...steps, ...allTypes.flatMap((t) => [t.good, t.bad])].map((s) => new Sim(s.sim)).filter((s) => s.kind === 'window')
  for (const sim of scenes) run(sim, 60, (s) => s.trips.forEach((t) => assert.ok(!s.shelf.includes(t.ask.no))))
})
test('4: a wrong question changes nothing inside', () => {
  const sim = new Sim({ homes: 2, scripts: [[{ do: 'SEND' }], [{ do: 'CAKE' }]] })
  const before = [...sim.shelf]
  run(sim, 30)
  assert.deepEqual(sim.shelf, before)
  assert.equal(sim.done, 0)
})
test('5: the same person gets the same answer from the worker and from the machine', () => {
  const answers = ['worker', 'machine'].map((inside) => {
    const sim = new Sim({ homes: 1, inside, scripts: [[{ do: 'WHERE', no: 3 }]] })
    let place
    run(sim, 8, (s) => { place ??= s.callers[0].reply?.place })
    assert.ok(place)
    return place
  })
  assert.equal(answers[0], answers[1])
})
test('6: the old way fails only while the old line is away', () => {
  const sim = step(6)
  const seen = new Set()
  run(sim, 90, (s) => {
    if (!s.busy) return
    const { ask, reply } = s.busy
    assert.equal(reply.ok, Boolean(ask.pin) || !s.board.pin || s.board.old)
    seen.add(`${s.board.pin}${s.board.old}${reply.ok}`)
  })
  assert.deepEqual([...seen].sort(), ['falsefalsetrue', 'truefalsefalse', 'truefalsetrue', 'truetruetrue'])
})
test('one crowd makes everybody wait, and without it nobody waits long', () => {
  const crowd = run(type('open', 'bad'), 60)
  const calm = run(type('open', 'good'), 60)
  assert.ok(crowd.queue.length <= CROWD + 2)
  assert.ok(crowd.callers[0].times.at(-1) > calm.averageTime * 1.4)
})
test('partner: each parcel is on exactly one bill', () => {
  for (const day of ['good', 'bad']) {
    const sim = run(type('partner', day), 60)
    const served = sim.done + sim.trips.filter((t) => t.reply?.ok).length
    assert.equal(sim.bills.sweet + sim.bills.book, served)
  }
})
test('composite: one trip from home, and the slow shop decides the time', () => {
  const good = run(type('composite', 'good'), 60)
  const bad = run(type('composite', 'bad'), 60)
  assert.equal(good.trips, 1)
  assert.equal(run(step(7), 60).lost, 0)
  assert.ok(bad.averageTime > good.averageTime + 4)
})

// Try it yourself: every message must be true for every home, whatever the learner has set.
const all = [0, 1, 2, 3]
const settings = ['worker', 'machine'].flatMap((inside) => [[false, false], [true, false], [true, true]].flatMap(([pin, old]) => all.map((know) => ({ inside, pin, old, know }))))
const set = (sim, { inside, pin, old, know }) => { sim.setInside(inside); sim.setPin(pin); sim.setOld(old); sim.setKnow(know) }

test('try it: each message is true, and stays while nothing is clicked', () => {
  const said = new Set()
  for (const now of settings) {
    const sim = run(new Sim(tryIt.sim), 5)
    set(sim, now)
    const { mood } = sim
    said.add(mood)
    run(sim, 30, (s) => {
      assert.equal(s.mood, mood)
      const red = s.callers.filter((c) => c.reply && !c.reply.ok).length + s.trips.filter((t) => t.reply && !t.reply.ok).length
      if (moods[mood].ok) assert.equal(red, 0, `${mood} is green beside a red face`)
    })
    const ok = sim.callers.map((c) => c.reply?.ok ?? c.got > 0)
    if (mood === 'broken') assert.ok(sim.callers.every((c) => !c.reply?.ok))
    else if (mood === 'some') assert.equal(ok.filter(Boolean).length >= now.know, true)
    else assert.ok(sim.callers.every((c) => c.got > 0))
  }
  assert.deepEqual([...said].sort(), Object.keys(moods).sort())
})
test('try it: any clicks in any order never leave a red face under a green message', () => {
  const pick = (n) => Math.floor(Math.random() * n)
  const clicks = [(s) => s.setInside(pick(2) ? 'worker' : 'machine'), (s) => s.setPin(!s.board.pin), (s) => s.setOld(!s.board.old), (s) => s.setKnow(pick(4))]
  for (let k = 0; k < 40; k++) {
    const sim = new Sim(tryIt.sim)
    for (let i = 0; i < 25; i++) {
      clicks[pick(4)](sim)
      run(sim, Math.random() * 6, (s) => {
        if (!moods[s.mood].ok) return
        assert.ok(s.callers.every((c) => !c.reply || c.reply.ok) && s.trips.every((t) => !t.reply || t.reply.ok), s.mood)
      })
    }
  }
})
test('try it: the learner can break it, and fix it in two ways', () => {
  const sim = new Sim(tryIt.sim)
  sim.setPin(true)
  assert.equal(sim.mood, 'broken')
  sim.setOld(true)
  assert.ok(moods[sim.mood].ok)
  sim.setOld(false); sim.setKnow(3)
  assert.ok(moods[sim.mood].ok)
})
