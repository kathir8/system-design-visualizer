import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { placesOf } from './walk.js'

// The share of the time in which one person covers a clear part of another one.
function covered(sim, tall, secs = 60) {
  const [w, h] = tall ? [19, 23] : [27, 34] // the size of a person
  let before = new Map()
  let bad = 0
  for (let i = 0; i < secs * 60; i++) {
    sim.step(1 / 60)
    const now = placesOf(sim, tall, before, true)
    for (const [id, p] of now) if (before.has(id)) assert.ok(Math.hypot(p.x - before.get(id).x, p.y - before.get(id).y) < 12.1, 'a jump')
    before = now
    const all = [...before.values()].filter((p) => p.x < 390)
    if (all.some((a, n) => all.slice(n + 1).some((b) => Math.abs(a.x - b.x) < w * 0.7 && Math.abs(a.y - b.y) < h * 0.7))) bad++
  }
  return bad / (secs * 60)
}

const scenes = [
  ...steps.map((s, i) => [`step ${i + 1}`, s.sim]),
  ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]]),
]

test('nobody stands on anybody in the story and in the types', () => {
  for (const [name, cfg] of scenes) for (const tall of [true, false]) {
    const share = covered(new Sim(cfg), tall)
    if (process.env.SHOW) console.log(name, tall, share.toFixed(3))
    assert.ok(process.env.SHOW || share < 0.02, `${name} ${tall ? 'phone' : 'laptop'}: ${share}`)
  }
})

test('nobody stands on anybody in "Try it yourself", also in a long line', () => {
  for (const question of ['TITLE', 'WRITER', 'SWAP']) for (const notebooks of [[], ['titles'], ['writers'], ['titles', 'writers']]) for (const rate of [0.3, 0.6, 1, 1.5]) for (const tall of [true, false]) {
    const sim = new Sim({ ...tryIt.sim, notebooks })
    sim.setQuestion(question)
    sim.setRate(rate)
    const share = covered(sim, tall, 40)
    if (process.env.SHOW) console.log(question, notebooks.join('+'), rate, tall, share.toFixed(3))
    assert.ok(process.env.SHOW || share < 0.02, `${question} ${notebooks} ${rate} ${tall ? 'phone' : 'laptop'}: ${share}`)
  }
})
