import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HELPERS, LINE, LONG, PLACES, Sim, T } from './sim.js'
import { labels, moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { messageProblems } from '../../../scripts/checkMessages.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const scenes = [...steps, tryIt, ...allTypes.flatMap((t) => [t.good, t.bad])]
const trying = (size, ttl = 0, call = false) => {
  const sim = new Sim(tryIt.sim)
  if (size) sim.setSize(size)
  if (ttl) sim.setTtl(ttl)
  if (call) sim.setCall(true)
  return sim
}
// A row of numbers that looks like chance, but is the same in every test run.
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
const click = (sim, roll) => {
  const what = roll()
  if (what < 0.3) sim.setSize(Math.floor(roll() * (PLACES + 1)))
  else if (what < 0.55) sim.clickChange()
  else if (what < 0.7) sim.setTtl(labels.keeps[Math.floor(roll() * 3)][0])
  else if (what < 0.85) sim.setCall(roll() < 0.5)
  else if (sim.size) sim.clickEmpty()
}

function sound(sim) {
  assert.ok(sim.tray.length <= sim.size, 'the tray is never too full')
  assert.equal(new Set(sim.tray.map((e) => e.paper)).size, sim.tray.length, 'each paper is there once')
  assert.equal(new Set(sim.tray.map((e) => e.place)).size, sim.tray.length, 'no two copies in one place')
  for (const e of sim.tray) assert.ok(e.place < sim.places && e.v <= sim.latest[e.paper])
  for (const h of sim.helpers) {
    assert.ok(h.line.length <= LINE)
    assert.equal(h.phase === 'free', !h.p)
    if (h.p) assert.equal(h.line[0], h.p)
  }
  assert.equal(new Set(sim.desk).size, sim.desk.length)
}

test('nobody gets lost, and the tray is always in order', () => {
  for (const s of scenes) run(new Sim(s.sim), 90, sound)
})
test('without a tray everybody waits, with a tray the same shop is fast', () => {
  const slow = run(new Sim(steps[0].sim), 60)
  const fast = run(new Sim(steps[1].sim), 60)
  assert.equal(steps[0].sim.every, steps[1].sim.every)
  assert.ok(slow.time2get > LONG && fast.time2get < 2)
  assert.ok(fast.done > 1.4 * slow.done && fast.walks < slow.walks / 5)
})
test('a copy with no clock and no call stays old for ever', () => {
  const sim = trying(3)
  run(sim, 20)
  sim.clickChange()
  run(sim, 60)
  assert.equal(sim.onTray(T).v, 1)
  assert.ok(sim.old > 15)
  assert.equal(sim.mood, 'old')
})
test('a time limit ends the trouble, and a call never lets it begin', () => {
  const clock = trying(3, 6)
  run(clock, 20)
  clock.clickChange()
  run(clock, 9)
  const old = clock.old
  run(clock, 30)
  assert.equal(clock.old, old)
  const call = trying(3, 0, true)
  for (let i = 0; i < 8; i++) { run(call, 7); call.clickChange() }
  run(call, 20)
  assert.equal(call.old, 0)
  assert.ok(call.onTray(T).v === 9)
})
test('when the office starts to call, an old copy goes at once', () => {
  const sim = trying(3)
  run(sim, 20)
  sim.clickChange()
  run(sim, 5)
  sim.setCall(true)
  assert.ok(!sim.onTray(T))
})
test('more places mean more hits', () => {
  const found = [0, 1, 2, 3, 4].map((n) => { const s = run(trying(n), 90); return s.hits / Math.max(1, s.hits + s.misses) })
  assert.equal(found[0], 0)
  assert.ok(found[1] < found[2] && found[2] < found[4], String(found))
})
test('the learner can break it and repair it', () => {
  const sim = trying(4)
  run(sim, 40)
  assert.ok(moods[sim.mood].ok, sim.mood)
  sim.setSize(0)
  run(sim, 30)
  assert.equal(sim.mood, 'none')
  assert.ok(sim.waiting > 4)
  sim.setSize(4)
  run(sim, 45)
  let calm = 0
  run(sim, 60, (s) => { calm += moods[s.mood].ok ? 1 / 60 : 0 })
  assert.ok(calm > 40, `${calm}`)
})
test('whatever the learner clicks, the shop stays in order and each message can be read', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const roll = dice(seed * 7919)
    const sim = new Sim(tryIt.sim)
    let word = null
    let since = 0
    let clicked = false
    run(sim, 120, (s) => {
      if (word !== null && s.mood !== word) {
        assert.ok(clicked || s.time - since > 2.5, `${seed}: ${word} was there for only ${(s.time - since).toFixed(1)} seconds`)
        since = s.time
        clicked = false
      }
      word = s.mood
      assert.ok(moods[s.mood], s.mood)
      sound(s)
      if (roll() < 0.004) { do click(s, roll); while (roll() < 0.3); if (s.mood !== word) { word = s.mood; since = s.time } else clicked = true }
    })
  }
})
test('there is never a good message beside an old copy or a sad face for long', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const roll = dice(seed * 104729)
    const sim = new Sim(tryIt.sim)
    let bad = 0
    run(sim, 120, (s) => {
      bad = moods[s.mood].ok && (s.tray.some((e) => s.isOld(e)) || s.people.some((p) => s.sad(p))) ? bad + 1 / 60 : 0
      assert.ok(bad < 3.2, `${seed}: ${s.mood} for ${bad.toFixed(1)} seconds`)
      if (roll() < 0.003) click(s, roll)
    })
  }
})
test('a message says only what is true, and asks only for what is possible', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const roll = dice(seed * 15485863)
    const sim = new Sim(tryIt.sim)
    let wrong = 0
    run(sim, 120, (s) => {
      if (s.mood === 'small') assert.ok(s.size < PLACES)
      if (s.mood === 'short') assert.ok(s.ttl > 0)
      wrong = moods[s.mood].ok && (s.asked.length < 6 || s.found < 60) ? wrong + 1 / 60 : 0
      assert.ok(wrong < 3.2, `${seed}: ${s.mood} with ${s.found}%`)
      if (roll() < 0.003) click(s, roll)
    })
  }
})
test('each setting ends in the message that fits', () => {
  const end = (...way) => run(trying(...way), 90).mood
  assert.deepEqual([end(0), end(1), end(4), end(4, 6), end(4, 15), end(4, 0, true)], ['none', 'small', 'good', 'short', 'ttl', 'call'])
})
test('there are always three helpers', () => {
  for (const s of scenes) assert.equal(new Sim(s.sim).helpers.length, HELPERS)
})
test('where the shop hears of a change, nobody takes an old paper home, and no helper copies one', () => {
  for (const s of scenes) {
    run(new Sim(s.sim), 180, (sim) => {
      if (!sim.told) return
      assert.equal(sim.old, 0)
      for (const h of sim.helpers) if (h.phase === 'print') assert.ok(h.v >= sim.latest[h.p.paper])
    })
  }
})
test('with the call on, each change says what happens, and never that nobody told the shop', () => {
  const sim = trying(4, 0, true)
  run(sim, 40)
  for (let i = 0; i < 30; i++) {
    sim.clickChange()
    assert.ok(!sim.onTray(T))
    run(sim, 1 + (i % 7), (s) => assert.ok(!['old', 'oldShort'].includes(s.mood), s.mood))
  }
})
test('when the call is switched on, the old copy in the hands of a helper goes too', () => {
  for (let t = 0.2; t < 9; t += 0.15) {
    const sim = run(trying(4), 20)
    sim.clickChange()
    run(sim, t)
    sim.setCall(true)
    const { old } = sim
    run(sim, 20, (s) => {
      assert.equal(s.old, old)
      assert.ok(!(moods[s.mood].ok && s.people.some((p) => p.old)))
      if (s.truths[0] === 'line') assert.ok(s.time2get > LONG || s.waiting > 4 || s.people.some((p) => s.sad(p)))
    })
  }
})
test('"nobody waits long" is never said beside a long time', () => {
  for (let t = 5; t < 60; t += 2.5) {
    const sim = run(new Sim(tryIt.sim), t)
    sim.setSize(4)
    let wrong = 0
    run(sim, 60, (s) => { wrong = s.mood === 'good' && s.time2get > LONG ? wrong + 1 / 60 : 0; assert.ok(wrong < 0.1, `${t}`) })
  }
})
test('"waited long" is only said when somebody really did', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const roll = dice(seed * 32452843)
    const sim = new Sim(tryIt.sim)
    let calm = 0
    run(sim, 120, (s) => {
      calm = s.mood === 'line' && s.time2get <= LONG && s.waiting <= 4 && !s.people.some((p) => s.sad(p)) ? calm + 1 / 60 : 0
      assert.ok(calm < 3.1, String(seed))
      if (roll() < 0.003) click(s, roll)
    })
  }
})
test('a smaller tray keeps its copies in real places, and no tray finds nothing', () => {
  for (let t = 5; t < 60; t += 1.7) {
    const sim = run(trying(4), t)
    sim.setSize(3)
    sim.setSize(2)
    assert.ok(sim.tray.every((e) => e.place < 2))
    sim.setSize(0)
    assert.equal(sim.found, 0)
  }
})
test('"not many copies" is never said beside a full tray', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const roll = dice(seed * 6700417)
    let wrong = 0
    run(new Sim(tryIt.sim), 120, (s) => {
      wrong = s.mood === 'cold' && s.tray.length === s.size ? wrong + 1 / 60 : 0
      assert.ok(wrong < 3.2, String(seed))
      if (roll() < 0.003) click(s, roll)
    })
  }
})
test('when the time of a copy is over, nobody walks before the next student asks for it', () => {
  const sim = run(new Sim(steps[5].sim), 12)
  sim.next = sim.changes.first = Infinity // nobody comes in any more
  run(sim, 30)
  assert.ok(!sim.tray.length && !sim.people.length)
  const { walks } = sim
  run(sim, 20, () => assert.ok(sim.walks === walks && !sim.tray.length))
  sim.enter(T, false)
  run(sim, 10)
  assert.equal(sim.walks, walks + 1)
  assert.equal(sim.people.length, 0)
  assert.ok(sim.old === 0 || sim.onTray(T))
})

test('each live message is true for its whole time, can be read, and does not switch back and forth', () => {
  const old = (s) => s.tray.some((e) => s.isOld(e)) || s.people.some((p) => p.old)
  // Who waits long has a sad face in the picture.
  const sad = (s) => s.time2get > LONG || s.people.some((p) => s.sad(p))
  let bad = -99
  const each = (s) => {
    if (s.asked.length < 3 || s.found < (s.asked.length < 6 ? 100 : 83) || s.time < miss) miss = s.time
    if (sad(s) || s.waiting > 4) bad = s.time; if (most(s) || s.time < fine) fine = s.time; if (s.time < bad) bad = -99
  }
  const most = (s) => s.size > 0 && s.found >= 60 && s.asked.length >= 6 && !sad(s)
  // "ttl" and "call" say nothing about lines, so one long wait may pass by. "good" says that nobody waits long.
  let fine = -99
  let miss = -99 // the last time when many papers were not found
  const facts = {
    none: (s) => s.size === 0,
    cold: (s) => s.size > 0 && s.tray.length < s.size,
    old: (s) => !s.ttl && !s.call && old(s),
    oldShort: (s) => s.ttl > 0 && !s.call && old(s),
    line: (s) => s.time - bad < 3.2,
    calls: (s) => s.call && s.changes !== 0 && (s.time - s.called < 12.1 || s.people.some((p) => p.old)),
    filled: (s) => s.size === PLACES && s.tray.length === PLACES && s.found < 84,
    soon: (s) => s.found > 50,
    small: (s) => s.size > 0 && s.size < PLACES && s.time - miss < 2.6,
    short: (s) => s.ttl > 0 && s.found < 83 && s.asked.length >= 6,
    good: (s) => most(s) && !old(s) && !s.ttl && !s.call,
    ttl: (s) => s.time - fine < 2.6 && !old(s) && s.ttl > 0 && !s.call,
    call: (s) => s.time - fine < 2.6 && !old(s) && s.call,
  }
  const clicks = [
    (s, r) => s.setSize(r(PLACES + 1)), (s, r) => s.setSize(1 + r(PLACES)), (s) => s.clickChange(), (s) => s.clickChange(),
    (s, r) => s.setTtl(labels.keeps[r(3)][0]), (s) => s.setCall(!s.call), (s) => { if (s.size) s.clickEmpty() },
  ]
  assert.deepEqual(messageProblems({ Sim, settings: tryIt.sim, moods, clicks, facts, each, apart: 12, rounds: 120 }), [])
})
