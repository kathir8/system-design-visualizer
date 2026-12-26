import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { layout, rideAt, whereIs } from './walk.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const all = [...steps.map((s) => s.sim), tryIt.sim, ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim])]

test('nobody jumps, nobody leaves the picture at the side, and the corner for Pause stays free', () => {
  for (const tall of [false, true]) all.forEach((cfg, n) => {
    const s = new Sim(cfg)
    const L = layout(tall, s.shops.length)
    let before = new Map()
    for (let i = 0; i < 60 * 60; i++) {
      s.step(1 / 60)
      const now = new Map()
      for (const p of s.people) now.set(`p${p.id}`, whereIs(p, L))
      for (const r of s.rides) if (!(r.wait > 0 && r.spot > 1.01)) now.set(`r${r.id}`, rideAt(r, L))
      for (const [id, a] of now) {
        assert.ok(a.x > 6 && a.x < L.box[0] - 6, `scene ${n}: ${id} at ${a.x}`)
        assert.ok(!(tall && a.x > 280 && a.y < 113), `scene ${n}: ${id} is in the corner`)
        const b = before.get(id)
        if (b) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < (tall ? 17 : 26), `scene ${n}, ${tall ? 'phone' : 'laptop'}, ${s.time.toFixed(2)}: ${id} jumps ${Math.hypot(a.x - b.x, a.y - b.y).toFixed(0)}`)
      }
      before = now
    }
  })
})
test('helpers who wait on the roof do not stand on each other', () => {
  for (const tall of [false, true]) all.forEach((cfg, n) => {
    const s = new Sim(cfg)
    const L = layout(tall, s.shops.length)
    for (let i = 0; i < 60 * 60; i++) {
      s.step(1 / 60)
      if (i % 10) continue
      const still = s.rides.filter((r) => r.wait > 0 && Number.isInteger(r.spot) && r.spot < 2).map((r) => rideAt(r, L).x)
      still.forEach((a, k) => still.slice(k + 1).forEach((b) => assert.ok(Math.abs(a - b) >= (tall ? 29 : 40), `scene ${n}, ${s.time.toFixed(1)}: ${a} and ${b}`)))
    }
  })
})
test('helpers from the same shop never ride on top of each other', () => {
  for (const tall of [false, true]) all.forEach((cfg, n) => {
    const s = new Sim(cfg)
    const L = layout(tall, s.shops.length)
    for (let i = 0; i < 60 * 60; i++) {
      s.step(1 / 60)
      if (i % 10) continue
      const list = s.rides.filter((r) => r.from !== 'photo' && r.wait <= 0).map((r) => ({ r, ...rideAt(r, L) }))
      list.forEach((a, k) => list.slice(k + 1).forEach((b) => assert.ok(a.r.from !== b.r.from || a.dir !== b.dir || Math.hypot(a.x - b.x, a.y - b.y) > (tall ? 14 : 24), `scene ${n}, ${s.time.toFixed(1)}: ${Math.hypot(a.x - b.x, a.y - b.y).toFixed(0)}`)))
    }
  })
})
test('two people who leave at the same moment walk side by side', () => {
  for (const tall of [false, true]) all.forEach((cfg, n) => {
    const s = new Sim(cfg)
    const L = layout(tall, s.shops.length)
    for (let i = 0; i < 60 * 60; i++) {
      s.step(1 / 60)
      if (i % 6) continue
      const go = s.people.filter((p) => p.phase === 'leave' && p.t > 0.5).map((p) => whereIs(p, L))
      go.forEach((a, k) => go.slice(k + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > (tall ? 11 : 16), `scene ${n}, ${tall}, ${s.time.toFixed(1)}: ${Math.hypot(a.x - b.x, a.y - b.y).toFixed(0)}`)))
    }
  })
})
test('people who stand in a line or wait never stand on each other', () => {
  for (const tall of [false, true]) all.forEach((cfg, n) => {
    const s = new Sim(cfg)
    const L = layout(tall, s.shops.length)
    for (let i = 0; i < 60 * 60; i++) {
      s.step(1 / 60)
      if (i % 10) continue
      const still = s.people.filter((p) => (p.phase === 'aside' && p.t > 0.6) || (p.phase === 'line' && p.t > 1 && Number.isInteger(p.place))).map((p) => whereIs(p, L))
      still.forEach((a, k) => still.slice(k + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > (tall ? 15 : 20), `scene ${n}, ${s.time.toFixed(1)}`)))
    }
  })
})
