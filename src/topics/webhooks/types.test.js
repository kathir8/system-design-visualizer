import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const cfg = (id, day) => allTypes.find((t) => t.id === id)[day].sim
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}
const both = (id) => ['good', 'bad'].map((d) => run(new Sim(cfg(id, d)), 90))

test('the whole news: one walk is enough, but an old note makes the board wrong', () => {
  const [good, bad] = both('full')
  assert.ok(good.wrong === 0 && good.asks === 0 && good.done >= 19 && good.walks === good.came)
  assert.ok(bad.wrong === bad.done && bad.done >= 13) // one box too many for each note
})
test('only a knock: on the same changing day the board is right', () => {
  const [good, bad] = both('thin')
  assert.ok(good.wrong === 0 && good.asks >= good.done && good.done >= 9)
  assert.ok(run(new Sim({ ...cfg('full', 'bad'), thin: true }), 90).wrong === 0)
  assert.ok(bad.shops[0].nail.length >= 4)
})
test('only a knock: on the same busy day, the whole news keeps up and the knock does not', () => {
  assert.deepEqual({ ...cfg('full', 'good'), thin: true }, cfg('thin', 'bad'))
  const [full, thin] = [cfg('full', 'good'), cfg('thin', 'bad')].map((c) => run(new Sim(c), 90))
  assert.ok(full.shops[0].nail.length <= 1 && thin.done < full.done - 4)
})
test('many in one trip: few walks for a lot of news, and late news when there is little', () => {
  const [good, bad] = both('batch')
  assert.ok(good.done > good.walks * 8 && good.wrong === 0)
  assert.ok(bad.lateBy > 9 && bad.lateBy > run(new Sim({ ...cfg('batch', 'bad'), batch: 0 }), 90).lateBy * 2)
})
test('wait for your answer: a quick shop loses nothing, and a slow one loses half', () => {
  const [good, bad] = both('ask')
  assert.ok(good.lost === 0 && good.said.yes > 5 && good.said.no > 2)
  assert.ok(bad.lost >= 5 && Math.abs(bad.lost - bad.done) <= 2)
})
test('wait for your answer: the lorry never goes before the answer or the end of the waiting', () => {
  for (const day of ['good', 'bad']) {
    const s = new Sim(cfg('ask', day))
    let before = 0
    run(s, 90, () => {
      assert.ok(!(s.shops[0].leaves && s.shops[0].news.length)) // the old lorry is gone before the next one comes
      const now = s.done + s.lost
      if (now > before) assert.ok(['yes', 'no', 'none'].includes(s.shops[0].helper.got))
      before = now
    })
  }
})
