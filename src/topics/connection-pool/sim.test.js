import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HOOKS, OPEN, Sim } from './sim.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { claims } from './claims.js'
import { scores } from './scores.js'

const run = (s, seconds, look = () => {}) => {
  for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); look(s) }
  return s
}
const scenes = [...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]])]
const tryWith = (does) => { const s = new Sim(tryIt.sim); does(s); return s }

test('no chance: the same scene looks the same each time', () => {
  for (const [name, sim] of scenes) assert.deepEqual(run(new Sim(sim), 50).log, run(new Sim(sim), 50).log, name)
})
test('nobody disappears: who came was served, left, ran off or is still there', () => {
  for (const [name, sim] of scenes) if (!sim.thinks) {
    const s = run(new Sim({ ...sim, loop: 0 }), 45)
    const ran = s.has('leak').length
    assert.equal(s.count, s.done + s.lost + ran + s.here, name)
  }
})
test('one rope has one user at a time, and nobody has two ropes', () => {
  for (const [name, sim] of [...scenes, ['try it', { ...tryIt.sim, rate: 1.5 }]]) run(new Sim(sim), 90, (s) => {
    const who = s.ropes.flatMap((r) => (r ? [r.user, r.next] : [])).filter(Boolean)
    assert.equal(new Set(who).size, who.length, name)
    assert.ok(s.ropes.length === HOOKS)
  })
})
test('a hand works on one basket at a time, and two hands never on the same', () => {
  for (const [name, sim] of scenes) run(new Sim(sim), 60, (s) => {
    const on = s.hands.map((h) => h.rope).filter(Boolean)
    assert.equal(new Set(on).size, on.length, name)
    assert.ok(s.ropes.filter((r) => r?.stage === 'work').length <= s.hands.length, name)
  })
})
test('nobody waits long while a rope hangs free', () => {
  for (const [name, sim] of scenes) {
    let idle = 0
    run(new Sim(sim), 90, (s) => {
      const free = s.ropes.some((r) => r?.state === 'free' && !r.next && !r.gone && s.lines.some((l, i) => (sim.stand || r.shop === i) && l.some((p) => p.phase === 'wait' && p.pos < 0.1 && !p.two)))
      idle = free ? idle + 1 / 60 : 0
      assert.ok(idle < 0.6, `${name}: ${idle}`)
    })
  }
})
test('a rope that is lent once more needs no new knot: with a pool one basket needs 2 seconds, without it 6', () => {
  const time = (cfg) => { const s = run(new Sim(cfg), 20); const p = s.has('done')[0]; const t = cfg.fresh ? s.has('tie')[0].at : s.has('take')[0].at; return p.at - t }
  assert.ok(Math.abs(time(steps[0].sim) - OPEN - 2) < 0.2)
  assert.ok(Math.abs(time(steps[2].sim) - 2) < 0.2)
})
test('2: with new ropes many are sent away, and with three ropes that stay the same crowd is served', () => {
  const fresh = run(new Sim(steps[1].sim), 60)
  const pool = run(new Sim(steps[2].sim), 60)
  assert.ok(fresh.lost > 8)
  assert.equal(pool.lost, 0)
  assert.ok(pool.done > fresh.done)
})
test('5: with six ropes fewer people are served in the same time than with three', () => {
  const served = (n) => run(new Sim({ ...steps[4].sim, happens: [[0.1, 'size', n]], loop: 0, rate: 2 }), 60).done
  assert.ok(served(3) > served(6) * 1.3, `${served(3)} and ${served(6)}`)
})
test('6: after the rule the bad slips still come, but no rope is lost and nobody leaves', () => {
  const s = run(new Sim(steps[5].sim), 43)
  const rule = s.first('rule')
  assert.equal(s.has('leak').length, 3)
  assert.ok(s.has('bad').filter((b) => b.at > rule).length >= 2)
  assert.ok(s.has('lost').every((l) => l.at < rule + 0.5))
})
test('7: a loose rope looks the same to the helper, and only a pull shows it', () => {
  const s = run(new Sim(steps[6].sim), 37)
  assert.equal(s.has('fall').filter((f) => !f.testing).length, 3)
  assert.equal(s.has('fall').filter((f) => f.testing).length >= 2, true)
})
test('every claim is about a scene that has it', () => {
  assert.equal(claims.steps.length, steps.length)
  assert.deepEqual(Object.keys(claims.types), allTypes.map((t) => t.id))
})
test('the numbers under the picture have the words of their view', () => {
  for (const [name, sim] of [...scenes, ['try it', tryIt.sim]]) for (const skin of ['shop', 'computer']) run(new Sim(sim), 5, (s) => {
    const list = scores(s, skin)
    assert.ok(list.length >= 2 && list.length <= 4 && list.every((x) => x.label && x.value !== undefined), name)
  })
})

test('9: Raju and his brother never stand on each other', () => {
  run(new Sim(steps[8].sim), 90, (s) => {
    const [a, b, c, d] = s.hands.map((h) => h.at)
    assert.ok((c + d) / 2 - (a + b) / 2 > 1, `${s.clock}`)
  })
})

// ---- "Try it yourself"

test('try it: new ropes lose people in a crowd, and three ropes that stay lose nobody', () => {
  const fresh = run(tryWith((s) => s.setRate(1.2)), 60)
  const pool = run(tryWith((s) => { s.setPool(true); s.setRate(1.2) }), 60)
  assert.ok(fresh.lost > 5)
  assert.equal(pool.lost, 0)
})
test('try it: one rope is too few, six are too many, three or four are best', () => {
  const served = (n) => run(tryWith((s) => { s.setPool(true); s.setCount(n); s.setRate(1.4) }), 80).done
  const list = [1, 2, 3, 4, 5, 6].map(served)
  assert.ok(list[0] < list[1] && list[1] < list[2] && list[3] >= list[2] && list[4] < list[2] * 0.8 && list[5] < list[2] * 0.8, list)
})
test('try it: a forgotten rope helps nobody until it is tapped, also when nobody is there', () => {
  for (const rate of [0, 0.4, 1.8]) {
    const s = tryWith((x) => { x.setPool(true); x.setCount(2); x.setRate(rate) })
    run(s, 8)
    s.forgetOne()
    run(s, 12)
    assert.equal(s.lostRopes, 1, `rate ${rate}`)
    s.forgetOne()
    run(s, 12)
    assert.equal(s.lostRopes, 2, `rate ${rate}`)
    assert.equal(s.mood, 'allForgot')
    const done = s.done
    run(s, 5)
    assert.equal(s.done, done)
    for (const r of s.ropes) if (r?.state === 'pole') s.tap(r)
    run(s, 12)
    assert.equal(s.lostRopes, 0)
    if (rate) assert.ok(s.done > done)
  }
})
test('try it: after every change of the size exactly so many ropes hang there', () => {
  const s = tryWith((x) => { x.setPool(true); x.setRate(0.8) })
  for (const n of [6, 1, 4, 2, 6, 3, 5, 1, 6]) {
    s.setCount(n)
    run(s, 0.3)
  }
  for (const n of [6, 1, 4, 2, 3]) {
    s.setCount(n)
    run(s, 14)
    assert.equal(s.up.length, n)
  }
})
test('try it: after the pool is turned on in a big crowd, ropes that are too many go up soon', () => {
  const s = tryWith((x) => x.setRate(2.4))
  run(s, 12)
  s.setPool(true)
  run(s, 8)
  assert.equal(s.up.length, 3)
})
test('try it: without the pool no rope hangs there when nobody comes', () => {
  const s = tryWith((x) => { x.setPool(true); x.setRate(1) })
  run(s, 10)
  s.setPool(false)
  s.setRate(0)
  run(s, 25)
  assert.equal(s.ropes.filter(Boolean).length, 0)
  assert.equal(s.mood, 'nobody')
})
