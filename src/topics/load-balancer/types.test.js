import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { allTypes } from './types.js'

// A good day must really go well, and a bad day must really show the problem in its text.
const run = (id, day, seconds) => {
  const sim = new Sim(allTypes.find((t) => t.id === id)[day].sim)
  const peak = sim.servers.map(() => 0)
  let door = 0
  const visits = sim.servers.map(() => 0)
  const seen = new Set()
  const homes = {}
  for (let t = 0; t < seconds; t += 1 / 60) {
    sim.step(1 / 60)
    door = Math.max(door, sim.reading.length)
    sim.servers.forEach((s, i) => (peak[i] = Math.max(peak[i], s.queue.length)))
    for (const r of sim.requests) {
      if (r.server < 0 || seen.has(r.id)) continue
      seen.add(r.id)
      visits[r.server]++
      ;(homes[r.look] ??= new Set()).add(r.server)
    }
  }
  return { sim, peak, visits, door, homes }
}

for (const t of allTypes) {
  test(`${t.id}: a good day serves everyone`, () => {
    const { sim, peak } = run(t.id, 'good', 60)
    assert.equal(sim.lost, 0)
    assert.ok(Math.max(...peak) <= 4, `peak ${peak}`)
  })
}

test('turn: the slow counter gets a long line', () => {
  const { peak } = run('turn', 'bad', 25)
  assert.ok(peak[1] >= 5 && peak[0] <= 2 && peak[2] <= 2, `${peak}`)
})
test('shortest: the broken counter gets the most people and loses them', () => {
  const { sim, visits } = run('shortest', 'bad', 30)
  assert.ok(visits[1] > visits[0] && visits[1] > visits[2], `${visits}`)
  assert.ok(sim.lost > 10)
})
test('weighted: the strong counter gets twice as many people', () => {
  const { visits } = run('weighted', 'good', 60)
  assert.ok(Math.abs(visits[0] / visits[1] - 2) < 0.1, `${visits}`)
})
test('weighted: the old rule hurts when the strong counter slows down', () => {
  const { peak } = run('weighted', 'bad', 14)
  assert.ok(peak[0] >= 5 && peak[1] <= 2 && peak[2] <= 2, `${peak}`)
})
test('same: each person always reaches one counter, and pink is Counter 1', () => {
  const { homes } = run('same', 'good', 60)
  for (const set of Object.values(homes)) assert.equal(set.size, 1)
  assert.deepEqual([...homes[0]], [0])
})
test('same: one big office fills one counter while others are almost free', () => {
  const { peak } = run('same', 'bad', 25)
  assert.ok(peak[0] >= 5 && peak[1] <= 1 && peak[2] <= 1, `${peak}`)
})
test('l4: people reach the wrong counter', () => {
  assert.ok(run('l4', 'bad', 30).sim.lost > 5)
})
test('l7: the line moves to the helper', () => {
  const { door, peak } = run('l7', 'bad', 25)
  assert.ok(door >= 4 && Math.max(...peak) <= 2, `${door} ${peak}`)
})

test('shop words and computer words never mix, in both languages', () => {
  const computerWords = /\b(servers?|requests?|load balancer|apps?|websites?|IP)\b/i
  const shopWords = /\b(counters?|helper|customers?|owner|bill|kadai)\b/i
  for (const t of allTypes) {
    for (const part of ['good', 'bad', 'gain', 'cost', 'when', 'real']) {
      for (const lang of ['en', 'ta']) {
        const where = `${t.id} ${part} ${lang}`
        assert.ok(t[part].shop[lang] && t[part].computer[lang], where)
        assert.doesNotMatch(t[part].shop[lang], computerWords, `${where} shop`)
        assert.doesNotMatch(t[part].computer[lang], shopWords, `${where} computer`)
      }
    }
  }
})
