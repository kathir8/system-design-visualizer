import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, which) => { const s = new Sim(allTypes.find((t) => t.id === id)[which].sim); for (let i = 0; i < 90 * 60; i++) s.step(1 / 60); return s }

test('every good day is good: nobody leaves with nothing, and nobody waits long', () => {
  for (const t of allTypes) {
    const s = day(t.id, 'good')
    assert.ok(s.lost === 0 && s.done > 60, `${t.id}: ${s.lost} lost, ${s.done} done`)
    assert.ok(s.people.every((p) => p.age < 9), t.id)
  }
})
test('range, gate and kind: on a bad day one counter has all the work', () => {
  for (const id of ['range', 'gate', 'kind']) {
    const s = day(id, 'bad')
    assert.ok(s.lost > 10 && s.came[2] > (id === 'range' ? 0 : 3 * (s.came[0] + s.came[1])) && s.took[2] > s.took[0] + s.took[1], id)
  }
})
test('hash: numbers in a row are asked for at three counters, with number groups at one', () => {
  const bad = day('hash', 'bad')
  const good = day('range', 'good')
  assert.ok(bad.asks > 1.2 && bad.lost === 0 && good.asks === 1)
})
test('list: on a bad day people leave at the list, while the counters have places', () => {
  const s = day('list', 'bad')
  assert.ok(s.lost > 10 && s.full === 0 && s.shops.every((x) => x.line.length < 4))
})
