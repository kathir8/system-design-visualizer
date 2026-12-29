import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HEAL, PARTS, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'

// Each step's words make a claim. These tests check the animation really shows it.
const run = (sim, seconds, look = () => {}) => {
  for (let i = 0; i < seconds * 60; i++) {
    sim.step(1 / 60)
    look(sim, i / 60)
  }
  return sim
}
const make = (n) => new Sim(steps[n - 1].sim)

test('1: the owner helps one person while others wait, all the time', () => {
  let line = 0
  const sim = run(make(1), 90, (s, t) => { if (t > 5 && s.waiting >= 2) line++ })
  assert.ok(line / (85 * 60) > 0.8, `a line is seen ${line / (85 * 60)} of the time`)
  assert.ok(sim.averageTime > 4, `${sim.averageTime}`)
  assert.equal(sim.lost, 0)
})
test('2: it is always night, and nobody ever gets an answer', () => {
  const sim = run(make(2), 90, (s) => {
    assert.ok(s.night && !s.on)
    assert.equal(s.done, 0)
    assert.ok(s.visitors.every((v) => !v.page || v.page.error === 'noAnswer'))
    // Everyone who reached the shop is walking back with nothing.
    assert.ok(s.trips.every((r) => r.phase === 'go' || (r.phase === 'back' && r.refused)))
  })
  assert.ok(sim.lost > 20)
})
test('3: the page is handed out quickly, also at night', () => {
  let before, after
  const sim = run(make(3), 90, (s, t) => {
    if (t === 6) { assert.ok(s.night); before = s.done }
    if (t === 12) { assert.ok(s.night); after = s.done }
  })
  assert.ok(after - before >= 4)
  assert.equal(sim.lost, 0)
  assert.ok(sim.averageTime < 2.6, `${sim.averageTime}`)
})
test('4: one helper goes, asks and brings the page back', () => {
  const seen = []
  const sim = run(make(4), 5, (s) => {
    assert.ok(s.trips.length <= 1)
    const now = s.trips[0]?.phase
    if (now && seen.at(-1) !== now) seen.push(now)
  })
  assert.deepEqual(seen, ['go', 'wait', 'make', 'back'].filter((p) => seen.includes(p)))
  assert.ok(seen.includes('go') && seen.includes('back'))
  assert.ok(sim.visitors[0].page.parts.has('page'))
})
test('4 and 5: nothing is ever lost', () => {
  for (const n of [4, 5]) assert.equal(run(make(n), 90).lost, 0)
})
test('5: words come first, and the other parts are asked only after that', () => {
  const order = []
  run(make(5), 9, (s) => {
    const parts = s.visitors[0].page?.parts
    if (!parts) assert.ok(s.trips.every((r) => r.part === 'words'))
    parts?.forEach((p) => { if (!order.includes(p)) order.push(p) })
  })
  assert.equal(order[0], 'words')
  assert.deepEqual([...order].sort(), [...PARTS].sort())
})
test('6: a new page has the new price, and open pages stay old until they are opened again', () => {
  let old = 0
  let changes = 0
  let last = make(6).price
  let everyoneHasIt = true
  run(make(6), 108, (s) => {
    if (s.price !== last) {
      // Before the price changes again, every home has seen the last one.
      assert.ok(everyoneHasIt, `a home missed the price ${last}`)
      changes++
      last = s.price
      everyoneHasIt = false
      assert.ok(s.visitors.every((v) => s.isOld(v)), 'open pages do not change by themselves')
    }
    if (s.visitors.every((v) => v.page?.price === s.price)) everyoneHasIt = true
    if (s.visitors.some((v) => s.isOld(v))) old++
  })
  assert.ok(changes >= 8, `${changes}`)
  assert.ok(old / (108 * 60) > 0.4, `old pages are seen ${old / (108 * 60)} of the time`)
})
test('7: the desk is always closed, and every home gets no answer', () => {
  const sim = run(make(7), 90, (s) => {
    assert.ok(!s.on)
    assert.equal(s.done, 0)
  })
  assert.ok(sim.visitors.every((v) => v.page.error === 'noAnswer'))
})
test('2 and 7: the very first picture is already right', () => {
  assert.ok(make(2).night && !make(2).on)
  assert.ok(!make(7).on)
})
test('8: many homes open the page and nobody is refused', () => {
  const sim = run(make(8), 60)
  assert.equal(sim.lost, 0)
  assert.ok(sim.done > 70, `${sim.done}`)
})

test('try it: starts well', () => {
  const sim = run(new Sim(tryIt.sim), 20)
  assert.equal(sim.lost, 0)
  assert.equal(sim.mood, 'good')
})
test('try it: a new price makes open pages old until a refresh', () => {
  const sim = new Sim({ ...tryIt.sim, every: 1000 })
  sim.visitors.forEach((v, i) => sim.visit(i))
  run(sim, 6)
  assert.equal(sim.mood, 'good')
  sim.price = 30
  assert.equal(sim.mood, 'old')
  sim.visitors.forEach((v, i) => sim.visit(i))
  run(sim, 6)
  assert.equal(sim.mood, 'good')
})
test('try it: each missing part leaves the page as the message says', () => {
  for (const part of PARTS) {
    const sim = new Sim(tryIt.sim)
    sim.missing.add(part)
    run(sim, 12)
    assert.equal(sim.mood, `no-${part}`)
    for (const v of sim.visitors) {
      if (part === 'words') assert.equal(v.page.error, 'notFound')
      else assert.ok(v.page.parts.has('words') && !v.page.parts.has(part))
    }
  }
})
test('try it: turning the server off during a visit never gets stuck', () => {
  const sim = new Sim(tryIt.sim)
  for (let k = 0; k < 60; k++) {
    sim.on ? sim.turnOff() : sim.turnOn()
    sim.setVisitors(1 + (k % 4))
    run(sim, 0.3 + (k % 7) / 10, (s) => assert.ok(moods[s.mood], s.mood))
  }
  sim.turnOn()
  sim.setVisitors(3)
  run(sim, 25)
  assert.ok(sim.visitors.every((v) => !v.page.error && PARTS.every((p) => v.page.parts.has(p) || v.busy)))
})
test('the live message is steady, so there is time to read it', () => {
  for (const homes of [1, 2, 3, 4]) for (let k = 0; k < 40; k++) {
    const sim = new Sim(tryIt.sim)
    sim.setVisitors(homes)
    const heard = [[sim.mood, 0]]
    const watch = (seconds) => run(sim, seconds, (s) => { if (s.mood !== heard.at(-1)[0]) heard.push([s.mood, s.time]) })
    watch(15 + (k % 13) / 2)
    assert.deepEqual(heard.map(([m]) => m), ['good'])
    sim.price += 5
    watch(25)
    assert.deepEqual(heard.map(([m]) => m), ['good', 'old', 'good'])
    assert.ok(heard[2][1] - heard[1][1] > 2, `"old" stayed only ${heard[2][1] - heard[1][1]} seconds`)
  }
})
test('"all good" is true: whoever asks after it gets the full page with the new price', () => {
  for (let k = 0; k < 30; k++) {
    const sim = new Sim(tryIt.sim)
    run(sim, 5 + k / 4)
    sim.missing.add(PARTS[k % 4])
    run(sim, 9)
    sim.missing.clear()
    sim.price += 5
    const asked = sim.visitors.map((v) => v.round)
    run(sim, 30)
    sim.visitors.forEach((v, i) => assert.ok(v.round > asked[i] && v.page && !v.page.error && !sim.isOld(v)))
    assert.equal(sim.mood, 'good')
  }
})

// One phone, and nobody comes by itself.
const one = (cfg = {}) => new Sim({ ...tryIt.sim, visitors: 1, every: 1000, ...cfg })
const visits = (s) => [s.done, s.partly, s.lost]
const untilHtml = (s) => { while (!s.visitors[0].page) s.step(1 / 60) }

test('one visit is counted once: the server stops just after the HTML arrives', () => {
  const s = one()
  untilHtml(s)
  s.turnOff()
  run(s, 8)
  assert.deepEqual(visits(s), [0, 1, 0])
  assert.equal(s.visitors[0].page.price, 20, 'the price stays')
  s.visit(0)
  run(s, 8)
  assert.deepEqual(visits(s), [0, 1, 1], 'a new visit with the server off brings nothing')
  assert.equal(s.visitors[0].page.error, 'noAnswer')
  s.turnOn()
  s.visit(0)
  s.visit(0) // two quick taps are one visit
  run(s, 8)
  assert.deepEqual(visits(s), [1, 1, 1])
  assert.ok(PARTS.every((p) => s.visitors[0].page.parts.has(p)))
})
test('one visit is counted once, whenever the server stops', () => {
  const seen = new Set()
  for (let at = 0; at < 6; at += 0.1) {
    const s = one()
    run(s, at)
    s.turnOff()
    run(s, 10)
    assert.equal(s.done + s.partly + s.lost, 1, `stopped after ${at.toFixed(1)}`)
    assert.equal(s.done === 1, PARTS.every((p) => s.visitors[0].page.parts.has(p)))
    assert.equal(s.lost === 1, Boolean(s.visitors[0].page.error))
    assert.equal(s.partly === 1, s.visitors[0].partly)
    seen.add(visits(s).indexOf(1))
  }
  assert.equal(seen.size, 3)
})
test('a page without one of its files is a visit with only a part, and without the HTML it is no page', () => {
  for (const part of PARTS) {
    const s = one()
    s.missing.add(part)
    run(s, 8)
    assert.deepEqual(visits(s), part === 'words' ? [0, 0, 1] : [0, 1, 0], part)
    if (part === 'words') assert.equal(s.visitors[0].page.error, 'notFound', 'this is not the same as a server that is off')
  }
})
test('the three numbers together are the visits that were started', () => {
  for (let k = 0; k < 20; k++) {
    const s = new Sim(tryIt.sim)
    let started = 0
    const real = s.visit.bind(s)
    s.visit = (i) => { if (!s.visitors[i].busy) started++; real(i) }
    for (let i = 0; i < 40; i++) {
      if (i % 5 === k % 5) s.on ? s.turnOff() : s.turnOn()
      if (i % 7 === k % 7) { const p = PARTS[(i + k) % 4]; if (!s.missing.delete(p)) s.missing.add(p) }
      s.visit(i % 3)
      run(s, 0.4 + ((i * k) % 9) / 10, (x) => assert.equal(x.done + x.partly + x.lost + x.visitors.filter((v) => v.busy).length, started))
    }
    assert.ok(started > 5)
  }
})
test('the button inside the page never starts a visit, and says "Thank you!" only when the actions came', () => {
  for (const part of [null, 'actions']) {
    const s = one()
    if (part) s.missing.add(part)
    untilHtml(s)
    s.buy(0)
    assert.ok(!s.visitors[0].page.bought, 'the actions are still on the way')
    run(s, 8)
    const before = [s.trips.length, s.visitors[0].round, ...visits(s)]
    s.buy(0)
    assert.deepEqual([s.trips.length, s.visitors[0].round, ...visits(s)], before)
    assert.ok(!s.visitors[0].busy)
    assert.equal(Boolean(s.visitors[0].page.bought), !part)
    s.visit(0)
    run(s, 8)
    assert.ok(!s.visitors[0].page.bought, 'a new page has a new button')
  }
})
test('after a repair the message stays, tells the truth and never comes back without a click', () => {
  for (const homes of [1, 2, 3, 4]) for (let k = 0; k < 60; k++) {
    const s = new Sim(tryIt.sim)
    s.setVisitors(homes)
    run(s, 4 + k / 7)
    const files = k % 3 === 1
    files ? s.missing.add(PARTS[k % 4]) : s.turnOff()
    if (k % 3 === 2) s.missing.add(PARTS[k % 4])
    run(s, (k % 11) * 0.9)
    s.missing.clear()
    s.turnOn()
    if (k % 2) s.price += 5
    const heard = [[s.mood, s.time]]
    run(s, 30, (x) => {
      if (x.mood !== heard.at(-1)[0]) heard.push([x.mood, x.time])
      if (x.mood === 'good') assert.ok(x.visitors.every((v) => !x.isHurt(v) && !x.isOld(v)))
    })
    const words = heard.map(([m]) => m).join(' ')
    assert.match(words, /^((repaired|old) )?good$/, words)
    if (heard[0][0] === 'repaired') assert.ok(heard[1][1] - heard[0][1] > HEAL - 0.1, `${heard[1][1] - heard[0][1]}`)
  }
})
test('the message about a new price stays at least 4 seconds and never comes back, whenever the price changes', () => {
  const now = (s) => (s.visitors.some((v) => s.isOld(v)) ? 1 : 0)
  for (const homes of [1, 2, 3, 4]) for (let k = 0; k < 150; k++) {
    const s = new Sim(tryIt.sim)
    s.setVisitors(homes)
    run(s, k / 10) // any moment, also before the first page is there
    s.price += 5
    assert.equal(s.mood, 'old', 'the message comes with the click')
    // Sometimes a second change comes a little later, also back to the first price.
    const again = k % 3 ? null : (k % 7) / 2
    const heard = [['old', s.time]]
    run(s, 35, (x, t) => {
      if (again !== null && Math.abs(t - again) < 1 / 120) x.price += k % 2 ? 5 : -5
      if (x.mood !== heard.at(-1)[0]) heard.push([x.mood, x.time])
      if (now(x)) assert.equal(x.mood, 'old', 'while an old price is in the picture, the message explains it')
    })
    assert.deepEqual(heard.map(([m]) => m), ['old', 'good'], `${homes} homes, changed after ${k / 10}s`)
    assert.ok(heard[1][1] - heard[0][1] > HEAL - 0.1, `${heard[1][1] - heard[0][1]}`)
  }
})
