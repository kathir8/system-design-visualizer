import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim, WALK } from './sim.js'
import { layout, moverAt, whereIs } from './walk.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const all = [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim]), tryIt.sim]
function watch(look, seconds = 60, every = 1) {
  for (const tall of [false, true]) all.forEach((cfg, n) => {
    const s = new Sim(cfg)
    const L = layout(tall, s.boxes.length, Boolean(s.list), s.rule === 'gate')
    for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); if (i % every === 0) look(s, L, `scene ${n + 1}, ${tall ? 'phone' : 'wide'}, ${s.time.toFixed(2)}`) }
  })
}

test('nobody jumps, and nobody leaves the picture at a side or stands below it', () => {
  let before = new Map()
  watch((s, L, where) => {
    const now = new Map()
    for (const p of s.people) {
      const q = whereIs(p, L)
      now.set(p.id, q)
      assert.ok(q.x > 8 && q.x < L.box[0] - 8, `${where}: ${q.x}`)
      if (p.phase === 'line' && p.t >= WALK) assert.ok(q.y < L.box[1] - 8, `${where}: stands too low, ${q.y}`)
      const b = before.get(p.id)
      if (b && s.time > 0.1) assert.ok(Math.hypot(b.x - q.x, b.y - q.y) < 22, `${where}: jumps ${Math.hypot(b.x - q.x, b.y - q.y).toFixed(0)}`)
    }
    for (const m of s.moves.filter((x) => x.t >= 0)) { const q = moverAt(m, L); assert.ok(q.x > 8 && q.x < L.box[0] - 8 && q.y > L.lanes[0] - 1, where) }
    before = now
  })
})
test('people in a line never stand on each other, also while the line moves', () => {
  watch((s, L, where) => {
    const here = s.people.filter((p) => p.phase === 'line' && p.t >= WALK && !p.runner).map((p) => whereIs(p, L))
    here.forEach((a, k) => here.slice(k + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 17 * L.s, `${where}: ${Math.hypot(a.x - b.x, a.y - b.y).toFixed(0)}`)))
  }, 90, 3)
})
