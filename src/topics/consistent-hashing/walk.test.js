import test from 'node:test'
import assert from 'node:assert/strict'
import { HOMES, Sim } from './sim.js'
import { steps } from './content.js'
import { allTypes } from './types.js'
import { around, layout, whereIs } from './walk.js'

const scenes = [...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ...allTypes.flatMap((t) => ['good', 'bad'].map((d) => [`${t.id} ${d}`, t[d].sim]))]
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

test('the homes stand all around the road, inside the picture, with the same space between them', () => {
  for (const tall of [false, true]) {
    const L = layout(tall, 4)
    const at = Array.from({ length: HOMES }, (_, k) => around(L, k + 1, L.out))
    at.forEach((p, i) => {
      assert.ok(p.x >= 13 && p.x <= L.box[0] - 13 && p.y >= 10 && p.y <= L.box[1] - 10, `${i + 1}`)
      assert.ok(far(p, at[(i + 1) % HOMES]) > (tall ? 40 : 80), `${i + 1}`)
    })
  }
})

test('everybody moves without a jump, in every scene and on every screen', () => {
  for (const [name, cfg] of scenes) for (const tall of [false, true]) {
    const s = new Sim(cfg)
    const L = layout(tall, s.booths.length)
    let last = new Map()
    for (let i = 0; i < 60 * 60; i++) {
      s.step(1 / 60)
      const now = new Map()
      for (const p of s.people) {
        const c = whereIs(p, L)
        assert.ok(Number.isFinite(c.x + c.y), `${name}: ${p.phase}`)
        const before = last.get(p.id)
        if (before) assert.ok(far(c, before) < (tall ? 14 : 22), `${name} ${tall} ${s.time.toFixed(2)}: ${p.phase} jumps ${far(c, before).toFixed(0)}`)
        now.set(p.id, c)
      }
      last = now
    }
  }
})
