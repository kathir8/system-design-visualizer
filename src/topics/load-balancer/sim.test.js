import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { steps } from './content.js'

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
  for (let i = 0; i < 15 * 60; i++) {
    sim.step(1 / 60)
    if (i === 6 * 60) at.six = sim.lost
    if (i === 10 * 60) at.ten = sim.lost
  }
  assert.ok(at.six >= 1)
  assert.equal(at.ten, at.six)
  assert.ok(sim.servers[1].up && sim.servers[1].knownUp)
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
