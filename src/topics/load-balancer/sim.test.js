import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'

// Each step's words make a claim. These tests check the animation really shows it.
const run = (cfg, seconds) => {
  const sim = new Sim(cfg)
  let peak = sim.servers.map(() => 0)
  for (let t = 0; t < seconds; t += 1 / 60) {
    sim.step(1 / 60)
    sim.servers.forEach((s, i) => (peak[i] = Math.max(peak[i] ?? 0, s.queue.length)))
  }
  return { sim, peak }
}

test('1: a few customers, nobody lost', () => {
  const { sim, peak } = run(steps[0].sim, 60)
  assert.equal(sim.lost, 0)
  assert.ok(peak[0] <= 1)
})
test('2: a crowd at one counter loses people', () => {
  assert.ok(run(steps[1].sim, 20).sim.lost > 3)
})
test('3: extra counters stay empty without a helper', () => {
  const { sim, peak } = run(steps[2].sim, 20)
  assert.ok(sim.lost > 3)
  assert.deepEqual(peak.slice(1), [0, 0])
})
test('4: the helper fixes the same crowd', () => {
  const { sim, peak } = run(steps[3].sim, 60)
  assert.equal(sim.lost, 0)
  assert.ok(Math.max(...peak) <= 2, `peak ${peak}`)
})
test('5: only the slow counter grows with turns', () => {
  const { peak } = run(steps[4].sim, 25)
  assert.ok(peak[1] >= 5, `peak ${peak}`)
  assert.ok(peak[0] <= 2 && peak[2] <= 2, `peak ${peak}`)
})
test('6: shortest line keeps the slow counter calm', () => {
  const { sim, peak } = run(steps[5].sim, 60)
  assert.equal(sim.lost, 0)
  assert.ok(peak[1] <= 2, `peak ${peak}`)
})
test('7: a crash loses a few, then the health check stops it', () => {
  const sim = new Sim(steps[6].sim)
  const at = {}
  let helpedAgain = false
  for (let i = 0; i < 19 * 60; i++) {
    sim.step(1 / 60)
    if (i === 6 * 60) at.six = sim.lost
    if (i === 13 * 60) at.ten = sim.lost
    if (i > 14 * 60 && i < 18.9 * 60 && sim.servers[1].busy) helpedAgain = true
  }
  assert.ok(at.six >= 1)
  assert.equal(at.ten, at.six)
  assert.ok(helpedAgain, 'people go to the counter again after it opens')
})
test('8: the backup helper takes over', () => {
  const sim = new Sim(steps[7].sim)
  let six
  for (let i = 0; i < 10 * 60; i++) {
    sim.step(1 / 60)
    if (i === 6 * 60) six = sim.lost
  }
  assert.ok(six >= 1)
  assert.equal(sim.activeLb, 1)
  assert.equal(sim.lost, six)
})
test('9: the ready shop serves the sudden crowd', () => {
  const { sim, peak } = run(steps[8].sim, 60)
  assert.equal(sim.lost, 0)
  assert.ok(sim.done > 100 && Math.max(...peak) <= 3, `done ${sim.done} peak ${peak}`)
})

// "Try it yourself": run for some seconds and return the longest line at counter 2 and the last message.
const tryFor = (sim, seconds) => {
  let line = 0
  for (let t = 0; t < seconds; t += 1 / 60) {
    sim.step(1 / 60)
    line = Math.max(line, sim.servers[1].queue.length)
  }
  return { line, mood: sim.mood }
}

test('try it: starts calm with either rule', () => {
  for (const algo of ['turn', 'shortest']) {
    const sim = new Sim({ ...tryIt.sim, algo })
    const { line, mood } = tryFor(sim, 60)
    assert.ok(line <= 2, `${algo} ${line}`)
    assert.equal(mood, 'good')
    assert.equal(sim.lost, 0)
  }
})
test('try it: a slow counter shows why the shortest line is better', () => {
  const sim = new Sim(tryIt.sim)
  sim.setSlow(1, true)
  const turn = tryFor(sim, 40)
  assert.ok(turn.line >= 5 && sim.lost > 0, `line ${turn.line}, lost ${sim.lost}`)
  assert.equal(turn.mood, 'slowLine')

  sim.algo = 'shortest'
  tryFor(sim, 20) // the long line gets shorter
  const lost = sim.lost
  const shortest = tryFor(sim, 60)
  assert.ok(shortest.line <= 2, `line ${shortest.line}`)
  assert.equal(shortest.mood, 'slowShared')
  assert.equal(sim.lost, lost)

  sim.setSlow(1, false)
  assert.equal(tryFor(sim, 20).mood, 'good')
})
test('every live message has words', () => {
  for (const algo of ['turn', 'shortest', 'weighted', 'same']) for (const lb of [true, false]) for (const rate of [0.4, 2.2, 6]) {
    for (const change of [() => {}, (s) => s.setSlow(0, true), (s) => s.crash(0), (s) => [0, 1, 2].forEach((i) => s.crash(i))]) {
      const sim = new Sim({ ...tryIt.sim, algo, lb, rate })
      change(sim)
      assert.ok(moods[sim.mood], sim.mood)
      tryFor(sim, 10)
      assert.ok(moods[sim.mood], sim.mood)
    }
  }
})
test('try it: a counter can be slow and strong, in any order', () => {
  const sim = new Sim(tryIt.sim)
  sim.setSlow(0, true)
  sim.makeStrong(0, true)
  assert.ok(sim.servers[0].speed < 1 && sim.servers[0].weight === 2)
  sim.setSlow(0, false)
  assert.equal(sim.servers[0].speed, 2)
  sim.makeStrong(0, false)
  assert.equal(sim.servers[0].speed, 1)
})
test('try it: a slow strong counter never gets the "shared well" message', () => {
  const sim = new Sim({ ...tryIt.sim, algo: 'weighted' })
  sim.makeStrong(0, true)
  sim.setSlow(0, true)
  let overload = 0
  for (let i = 0; i < 40 * 60; i++) {
    sim.step(1 / 60)
    assert.notEqual(sim.mood, 'slowShared')
    if (sim.mood === 'overload') overload++
  }
  assert.ok(overload > 600, `${overload}`)
})
test('try it: "the counters can manage it" is never said while one line only grows', () => {
  for (const algo of ['turn', 'shortest', 'weighted', 'same']) for (const rate of [2.2, 2.6, 3, 3.2]) for (const slow of [false, true]) {
    const sim = new Sim({ ...tryIt.sim, algo, rate })
    if (algo === 'weighted') sim.makeStrong(0, true)
    if (slow) sim.setSlow(1, true)
    sim.step(1 / 60)
    const lost = sim.lost
    let calm = 0
    for (let i = 0; i < 90 * 60; i++) { sim.step(1 / 60); if (['good', 'catchingUp', 'slowShared'].includes(sim.mood)) calm++ }
    if (calm > 90 * 30) assert.ok(sim.lost - lost <= sim.done * 0.03, `${algo} ${rate} slow ${slow}: lost ${sim.lost}`)
  }
})
test('try it: the live message is steady, so there is time to read it', () => {
  let overload = 0
  for (const algo of ['turn', 'shortest', 'weighted', 'same']) for (const slow of [-1, 1]) for (let tenth = 4; tenth <= 60; tenth += 4) {
    const sim = new Sim({ ...tryIt.sim, algo, rate: tenth / 10 })
    if (algo === 'weighted') sim.makeStrong(0, true)
    if (slow >= 0) sim.setSlow(slow, true)
    let changes = 0
    let last = sim.mood
    for (let i = 0; i < 60 * 60; i++) {
      sim.step(1 / 60)
      if (sim.mood === 'overload') overload++
      if (sim.mood !== last) changes++
      last = sim.mood
    }
    assert.ok(changes <= 10, `${algo}, slow ${slow}, crowd ${tenth / 10}: ${changes} changes in a minute`)
  }
  assert.ok(overload > 600, `${overload}`)
})
test('try it: the message stays steady after the learner changes something', () => {
  for (let k = 0; k < 120; k++) {
    const sim = new Sim(tryIt.sim)
    const changes = [
      (s) => { s.rate = [1, 2.2, 3, 4.2][k % 4] },
      (s) => { s.algo = ['turn', 'shortest', 'weighted', 'same'][(k >> 2) % 4]; s.makeStrong(0, s.algo === 'weighted') },
      (s) => s.setSlow(k % 2, true),
      (s) => s.setServerCount(2 + (k % 4)),
      (s) => (s.servers[1].up ? s.crash(1) : s.recover(1)),
    ]
    for (let c = 0; c < 5; c++) {
      changes[(k + c * 2) % 5](sim)
      let count = 0
      let last = sim.mood
      for (let i = 0; i < 20 * 60; i++) { sim.step(1 / 60); if (sim.mood !== last) { count++; last = sim.mood } }
      assert.ok(count <= 3, `${count} changes in 20 seconds`)
    }
  }
})
test('try it: when a counter closes, the message stays long enough to read', () => {
  for (let k = 0; k < 40; k++) {
    const sim = new Sim(tryIt.sim)
    const wait = 5 + Math.random() * 3
    for (let i = 0; i < wait * 60; i++) sim.step(1 / 60)
    sim.crash(1)
    for (let i = 0; i < 7 * 60; i++) { sim.step(1 / 60); assert.equal(sim.mood, 'justCrashed') }
    for (let i = 0; i < 3 * 60; i++) sim.step(1 / 60)
    assert.notEqual(sim.mood, 'justCrashed')
    sim.crash(0)
    sim.recover(0)
    assert.notEqual(sim.mood, 'justCrashed')
  }
})
