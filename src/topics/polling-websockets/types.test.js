import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('again and again: calm calls leave time for the work, and hurried calls stop it', () => {
  const [good, bad] = ['good', 'bad'].map((d) => run(type('poll', d), 90))
  assert.ok(good.done >= 10 && good.phoneTime < 30)
  assert.ok(bad.done <= 2 && bad.phoneTime > 75 && bad.calls > good.calls * 3)
})
test('stay until news: few calls when news is rare, and one call for each news when it is not', () => {
  const [good, bad] = ['good', 'bad'].map((d) => run(type('long', d), 90))
  assert.ok(good.calls < 20 && good.phoneTime < 25)
  assert.ok(bad.calls >= bad.done && bad.calls <= bad.done + 4 && bad.calls > good.calls * 2 && bad.phoneTime > good.phoneTime * 2 && good.empty + bad.empty === 0)
})
test('only listen: three calls carry all the news, but each wish is one more call', () => {
  const [good, bad] = ['good', 'bad'].map((d) => run(type('sse', d), 90))
  assert.ok(good.calls === 3 && good.done > 45)
  assert.ok(bad.calls === bad.wishes + 2 + bad.homes.filter((h) => ['in', 'ring'].includes(h.second)).length && bad.phoneTime > good.phoneTime * 2)
})
test('only listen or call again: for the same many news, the open line needs far less phone time', () => {
  const cfg = allTypes.find((t) => t.id === 'long').bad.sim
  assert.ok(run(new Sim({ ...cfg, how: 'stream' }), 90).phoneTime < run(new Sim(cfg), 90).phoneTime * 0.75)
})
test('open line: both talk on two calls, and a broken line loses news until the home calls again', () => {
  const [good, bad] = ['good', 'bad'].map((d) => run(type('ws', d), 90))
  assert.ok(good.calls === 2 && good.wishes > 40 && good.done > 15 && good.lost === 0)
  assert.ok(bad.lost >= 6 && bad.calls > 8 && bad.done > bad.lost)
})
test('open line: a home on a dead line hears nothing at all', () => {
  run(type('ws', 'bad'), 90, (s) => s.homes.forEach((h) => { if (h.line === 'cut') assert.equal(h.heard, null) }))
})
