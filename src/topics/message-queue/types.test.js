import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, d) => new Sim(allTypes.find((t) => t.id === id)[d].sim)
const watch = (sim, seconds, look) => { for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look(sim) } return sim }

test('plain: three workers share the slips, and no slip is done twice', () => {
  const seen = []
  let last = 0
  const s = watch(day('plain', 'good'), 90, (x) => { if (x.done > last) { last = x.done; seen.push(x.ready[0].id) } })
  assert.equal(new Set(seen).size, seen.length)
  assert.ok(s.staff.every((w) => w.did >= 8))
})
test('plain, bad day: every customer ends with the old number', () => {
  const last = new Map()
  let done = 0
  watch(day('plain', 'bad'), 90, (x) => { if (x.done > done) { done = x.done; last.set(x.ready[0].who, x.ready[0].part) } })
  const all = [...last.values()].slice(0, -1)
  assert.ok(all.length >= 6 && all.every((part) => part === 1), all.join(' '))
})
test('strict: slips are ready in the same order in which they came, on both days', () => {
  for (const d of ['good', 'bad']) {
    let done = 0
    let before = 0
    watch(day('strict', d), 90, (x) => { if (x.done > done) { done = x.done; assert.ok(x.ready[0].id > before); before = x.ready[0].id } })
    assert.ok(done >= 8)
  }
})
test('first: a normal slip never starts while an urgent one waits', () => {
  for (const d of ['good', 'bad']) {
    let n = 0
    watch(day('first', d), 90, (x) => {
      const now = x.started.at(-1)
      if (!now || now.id === n) return
      n = now.id
      if (!now.urgent) assert.equal(x.tray.some((s) => s.urgent && !s.clip && s.fly >= 1), false)
    })
  }
})
test('later: the clock is right, and on the bad day the last slip starts much later than the first', () => {
  const late = new Map()
  watch(day('later', 'bad'), 90, (x) => x.started.forEach((s) => late.set(s.id, s.late)))
  const all = [...late.values()]
  assert.ok(Math.min(...all) < 0.2 && Math.max(...all) > 10)
})
