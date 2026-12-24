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

// The picture must match the words all the time, not only at some moments. Each check runs for 90 seconds.
const share = (n, from, test) => {
  const sim = new Sim(steps[n - 1].sim)
  let yes = 0
  let all = 0
  for (let i = 0; i < 90 * 60; i++) {
    sim.step(1 / 60)
    if (i / 60 < from) continue
    all++
    if (test(sim)) yes++
  }
  return yes / all
}
const line = (s, i) => s.servers[i].queue.length
test('always: the pictures never stop showing what the words say', () => {
  const must = (name, got, least) => assert.ok(got >= least, `${name}: ${got}`)
  must('1 calm', share(1, 0, (s) => s.lost === 0 && line(s, 0) <= 1), 1)
  must('2 long line', share(2, 8, (s) => line(s, 0) >= 4), 0.98)
  must('3 long line beside empty counters', share(3, 8, (s) => line(s, 0) >= 4 && !line(s, 1) && !line(s, 2)), 0.98)
  must('4 short lines', share(4, 0, (s) => s.lost === 0 && s.waiting <= 4), 1)
  must('5 only the slow line is long', share(5, 20, (s) => line(s, 1) >= 4 && line(s, 0) <= 2 && line(s, 2) <= 2), 0.98)
  must('6 short lines', share(6, 0, (s) => s.lost === 0 && line(s, 1) <= 2), 1)
  must('7 one counter closed', share(7, 0, (s) => !s.servers[1].up), 0.65)
  must('8 first helper away', share(8, 0, (s) => !s.lbUp), 0.65)
  must('9 a crowd, and nobody sent away', share(9, 2, (s) => s.rate > 4 && s.lost === 0), 1)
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
  let uneven = 0
  for (let i = 0; i < 40 * 60; i++) {
    sim.step(1 / 60)
    assert.notEqual(sim.mood, 'slowShared')
    if (sim.mood === 'uneven') uneven++
  }
  assert.ok(uneven > 600, `${uneven}`)
})
