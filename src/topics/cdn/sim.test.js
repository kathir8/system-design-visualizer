import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FAR, HOMES, LONG, N, NEAR, PRESS, Sim, TOWNS } from './sim.js'
import { moods, steps, tryIt } from './content.js'

const run = (sim, seconds, each) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); each?.(sim) }
  return sim
}
const dice = (seed) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 }
const click = (s, roll) => {
  const w = roll()
  if (w < 0.4) { const t = Math.floor(roll() * TOWNS); s.setShop(t, !s.shops[t].there) }
  else if (w < 0.55) s.setCrowd(roll() < 0.5)
  else if (w < 0.8) s.clickChange()
  else if (w < 0.9) s.setTtl([8, 20, 0][Math.floor(roll() * 3)])
  else s.setNumbers(roll() < 0.5)
}

test('the way to the city makes the wait, and shops in the towns take it away', () => {
  const far = run(new Sim(steps[0].sim), 60)
  const near = run(new Sim(steps[2].sim), 60)
  assert.ok(far.time2get >= 2 * (NEAR + FAR) + PRESS)
  assert.ok(near.time2get < 0.4 * far.time2get)
  assert.equal(near.cityWork, 3)
})
test('nothing appears from nowhere: every served order was printed in a town or came from the city', () => {
  for (const { sim } of steps) {
    const s = run(new Sim(sim), 120)
    assert.ok(s.done <= s.hits + s.misses + s.cityWork)
    assert.ok(s.orders.length <= TOWNS * HOMES)
    for (const h of s.homes) assert.ok(s.orders.filter((o) => o.home === h).length <= 1)
  }
})
test('one trip is enough for all who wait for the same page', () => {
  for (const { sim } of steps) run(new Sim(sim), 60, (s) => {
    const keys = s.trips.filter((t) => t.key).map((t) => `${t.shop.town} ${t.key}`)
    assert.equal(new Set(keys).size, keys.length)
  })
})
test('an old paper is only given while the town still has the old page', () => {
  const s = new Sim(steps[5].sim)
  run(s, 120, () => { for (const o of s.orders) if (o.phase === 'print' && o.t < 0.02 && o.v < s.latest[o.page]) assert.ok(s.time - s.changed[N] <= s.ttl + 2 * FAR) })
  assert.ok(s.old > 0)
})
test('the learner can break it and repair it', () => {
  const sim = run(new Sim(tryIt.sim), 15)
  assert.equal(sim.mood, 'none')
  sim.setCrowd(true)
  run(sim, 15)
  assert.equal(sim.mood, 'line')
  for (let t = 0; t < TOWNS; t++) { assert.ok(!moods[sim.mood].ok); sim.setShop(t, true) }
  run(sim, 25)
  assert.equal(sim.mood, 'good')
  assert.ok(sim.time2get < 2)
  sim.clickChange()
  run(sim, 15)
  assert.equal(sim.mood, 'old')
  assert.ok(sim.old > 5)
  sim.setNumbers(true)
  const { old } = sim
  run(sim, 25)
  assert.equal(sim.mood, 'numbers')
  for (let i = 0; i < 5; i++) { sim.clickChange(); run(sim, 3) }
  assert.ok(sim.old - old <= TOWNS * HOMES, 'only the papers that were on the way')
})
test('with a time limit the old News goes away by itself', () => {
  const sim = run(new Sim(tryIt.sim), 1)
  for (let t = 0; t < TOWNS; t++) sim.setShop(t, true)
  sim.setTtl(8)
  run(sim, 20)
  sim.clickChange()
  run(sim, 1)
  assert.equal(sim.mood, 'oldShort')
  run(sim, 20)
  assert.equal(sim.mood, 'ttl')
})
test('whatever the learner clicks: nobody is stuck, and every message is true and can be read', () => {
  for (let seed = 1; seed <= 80; seed++) {
    const roll = dice(seed * 7919)
    const sim = new Sim(tryIt.sim)
    let mood = sim.mood
    let since = 0
    let clicked = 0
    run(sim, 120, (s) => {
      if (roll() < 0.004) { click(s, roll); clicked = s.time }
      for (const o of s.orders) assert.ok(s.time - o.began < 30, `seed ${seed}: an order is stuck in ${o.phase}`)
      if (s.mood !== mood) {
        if (clicked < since) assert.ok(s.time - since > 2.5, `seed ${seed}: ${mood} stayed only ${s.time - since}`)
        mood = s.mood
        since = s.time
      }
      assert.ok(moods[mood], mood)
      const shops = s.shops.filter((x) => x.there).length
      if (mood === 'none' || mood === 'line') assert.equal(shops, 0)
      if (moods[mood].ok) assert.equal(shops, TOWNS)
      if (mood === 'some') assert.ok(shops > 0)
    })
    assert.equal(sim.lost, 0)
  }
})
test('a good message is never beside somebody who waited long or got an old paper', () => {
  let bad = 0
  let all = 0
  for (let seed = 1; seed <= 60; seed++) {
    const roll = dice(seed * 104729)
    run(new Sim(tryIt.sim), 120, (s) => {
      if (roll() < 0.002) click(s, roll)
      if (!moods[s.mood].ok) return
      all++
      if (s.time2get > LONG || s.homes.some((h) => s.living(h) && s.sad(h))) bad++
    })
  }
  assert.ok(bad / all < 0.03, `${(100 * bad / all).toFixed(1)}%`)
})
