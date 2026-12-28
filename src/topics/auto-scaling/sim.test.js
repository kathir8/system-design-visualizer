import { test } from 'node:test'
import assert from 'node:assert/strict'
import { OK, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { claims } from './claims.js'
import { scores } from './scores.js'

const run = (s, seconds, look = () => {}) => {
  for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); look(s) }
  return s
}
const all = (s, what) => s.log.filter((l) => l.what === what)

test('the story uses no chance: the same step looks the same each time', () => {
  for (const { sim } of steps) {
    const a = run(new Sim(sim), 50)
    const b = run(new Sim(sim), 50)
    assert.deepEqual(a.log, b.log)
  }
})
test('nobody disappears: who came was served, left, or is still there', () => {
  for (const { sim } of steps) {
    const s = new Sim({ ...sim, loop: 0 })
    run(s, 45)
    const inside = s.people.filter((p) => !['go', 'lost'].includes(p.phase)).length
    assert.equal(s.made, s.done + s.lost + inside)
  }
})
test('one table serves one person at a time, and only a person at the head of the line sits down', () => {
  for (const { sim } of steps) {
    run(new Sim(sim), 90, (s) => {
      const places = s.people.filter((p) => ['walk', 'sit'].includes(p.phase)).map((p) => p.table)
      assert.equal(new Set(places).size, places.length)
    })
  }
})
test('the picture stays calm: nobody waits in front of a free table', () => {
  for (const { sim } of steps) run(new Sim(sim), 60, (s) => assert.ok(!s.waiting || !s.slots.some((t) => t?.phase === 'open' && !t.guest)))
})
test('4: two in line for each artist and no more calls, and all calls come one after another', () => {
  const s = run(new Sim(steps[3].sim), 20)
  const times = all(s, 'call').map((l) => l.at)
  assert.equal(times.length, 4)
  times.slice(1).forEach((t, i) => assert.ok(t - times[i] > 0.8))
})
test('6: without the timer two artists go and come two times, with it nobody moves', () => {
  const s = run(new Sim(steps[5].sim), 80)
  assert.deepEqual([all(s, 'home').length, all(s, 'call').length], [4, 4])
  assert.equal(s.lost, 0)
  assert.equal(all(s, 'group').length, 6)
})
test('8: five tables are not faster than two', () => {
  const two = run(new Sim({ ...steps[7].sim, rule: null }), 90).done
  const five = run(new Sim(steps[7].sim), 90).done
  assert.ok(Math.abs(five - two) <= 2, `${two} and ${five}`)
})
test('every claim is about a scene that has it', () => assert.equal(claims.steps.length, steps.length))

// ---- "Try it yourself"

const start = (...changes) => { const s = new Sim(tryIt.sim); run(s, 3); changes.forEach((c) => c(s)); return s }
const rule = (s) => s.setRule(true)
const rate = (n) => (s) => { s.rate = n }

test('try it: it starts calm, with the rule off', () => {
  const s = new Sim(tryIt.sim)
  run(s, 90, () => assert.equal(s.mood, 'good'))
  assert.equal(s.rule, null)
  assert.equal(s.lost, 0)
})
test('try it: a bigger crowd breaks it, more artists or the rule repair it', () => {
  for (const fix of [(s) => s.setWant(5), rule]) {
    const s = start(rate(1.5))
    run(s, 25)
    assert.equal(s.mood, 'tooMany')
    assert.ok(s.lost > 0)
    fix(s)
    run(s, 45)
    const lost = s.lost
    run(s, 40)
    assert.ok(s.lost === lost && OK.has(s.mood), `${s.mood}`)
  }
})
test('try it: too many artists have nothing to do, and the rule sends them home', () => {
  const s = start((x) => x.setWant(5), rate(0.2))
  run(s, 30)
  assert.equal(s.mood, 'idle')
  assert.equal(s.tables, 5)
  rule(s)
  run(s, 60)
  assert.equal(s.tables, 1)
  assert.equal(s.mood, 'good')
})
test('try it: the highest number stops the calls, and a higher one helps', () => {
  const s = start(rule, (x) => x.setMax(2), rate(1.4))
  run(s, 30, () => assert.ok(s.tables <= 2))
  assert.equal(s.mood, 'atMax')
  s.setMax(5)
  run(s, 50)
  assert.ok(OK.has(s.mood), s.mood)
})
test('try it: a high lowest number helps with a bus, and costs money in a quiet time', () => {
  const lost = [1, 3].map((n) => { const s = start(rule, (x) => x.setMin(n), rate(0.2)); run(s, 25); if (n > 1) assert.equal(s.mood, 'idleMin'); s.sendBus(); run(s, 30); return s.lost })
  assert.ok(lost[1] < lost[0] || lost[0] === 0, `${lost}`)
})
test('try it: buses without the sand timer call the artists back again and again, with it they stay', () => {
  for (const timer of [false, true]) {
    const s = start(rule, (x) => x.setTimer(timer), rate(0))
    let calls = 0
    let flapping = false
    for (let k = 0; k < 5; k++) {
      s.sendBus()
      run(s, 14, () => { flapping ||= s.mood === 'flapping' })
      if (k === 0) calls = all(s, 'call').length
    }
    const later = all(s, 'call').length - calls
    assert.ok(timer ? later === 0 && !flapping : later >= 8 && flapping, `timer ${timer}: ${later} calls`)
  }
})
test('try it: the lowest number is never higher than the highest one, in any order', () => {
  const s = start(rule)
  s.setMax(1); s.setMin(3)
  assert.deepEqual([s.rule.min, s.rule.max], [3, 3])
  s.setMax(2)
  assert.deepEqual([s.rule.min, s.rule.max], [2, 2])
  s.setRule(false); s.setRule(true)
  assert.equal(s.rule.max, 2)
})
test('try it: a second click on the bus, while people still get off, changes nothing', () => {
  const s = start()
  s.sendBus(); run(s, 0.5); s.sendBus(); run(s, 3)
  assert.ok(s.made <= 14)
})

// Many different learners. Every message must be true, have words, and stay long enough to be read.
const learners = (each) => {
  const does = [
    (s, k) => { s.rate = [0, 0.3, 0.9, 1.5, 1.8][k % 5] }, (s) => s.sendBus(), (s) => s.setRule(!s.rule),
    (s, k) => (s.rule ? s.setMax(1 + (k % 5)) : s.setWant(1 + (k % 5))), (s, k) => (s.rule ? s.setMin(1 + (k % 3)) : s.sendBus()),
    (s) => (s.rule ? s.setTimer(!s.rule.timer) : s.setRule(true)), (s) => { s.rate = 0.6 },
  ]
  for (let k = 0; k < 150; k++) {
    const s = new Sim(tryIt.sim)
    for (let c = 0; c < 6; c++) {
      does[(k + c * (1 + (k % 6))) % 7](s, k * 3 + c * 7)
      each(s, 6 + ((k * 7 + c * 5) % 20))
    }
  }
}
test('try it: every message has words and stays long enough to be read, unless the learner changes something', () => {
  const seen = new Set()
  learners((s, seconds) => {
    let mood = null
    let since = 0
    run(s, 0.05)
    mood = s.mood
    since = s.time
    let changes = 0
    run(s, seconds, () => {
      assert.ok(moods[s.mood], s.mood)
      assert.equal(Boolean(moods[s.mood].ok), OK.has(s.mood))
      seen.add(s.mood)
      if (s.mood === mood) return
      const worse = OK.has(mood) && !OK.has(s.mood)
      assert.ok(s.time - since >= (worse ? 1.95 : 4.4) || since === 0 || changes === 0, `${mood} stayed ${(s.time - since).toFixed(1)} seconds`)
      changes++
      mood = s.mood
      since = s.time
    })
    assert.ok(changes <= 1 + seconds / 3, `${changes} changes in ${seconds} seconds`)
  })
  assert.deepEqual([...seen].sort(), Object.keys(moods).sort())
})
test('try it: a green message never stays while people are angry, and each message is true', () => {
  learners((s, seconds) => {
    let wrong = 0
    run(s, seconds, () => {
      const angry = s.people.some((p) => s.sad(p))
      wrong = OK.has(s.mood) && angry ? wrong + 1 / 60 : 0
      assert.ok(wrong < 2.5, `${s.mood} for ${wrong.toFixed(1)} seconds beside a red face`)
    })
    // At the end of each part the learner has waited, so the message fits what is there.
    if (s.time - s.moodAt < 5) return
    if (['atMax', 'atMaxFive'].includes(s.mood)) assert.ok(s.here >= (s.rule?.max ?? 5))
    if (['idle', 'tooMany'].includes(s.mood)) assert.equal(s.rule, null)
    if (['idleMin', 'goingHome', 'slowly', 'onTheRoad', 'atMax', 'flapping'].includes(s.mood)) assert.ok(s.rule || s.coming || s.mood === 'onTheRoad', s.mood)
    if (s.mood === 'quiet') assert.equal(s.waiting, 0)
  })
})

const SHORTER = ['shorter', 'shorterLate']
test('try it: “it gets shorter” is only said when everybody who waits is served in time, and the line really shrinks', () => {
  let times = 0
  const promise = (s, seconds) => {
    const inLine = new Set()
    let from = null
    run(s, seconds, () => {
      if (!SHORTER.includes(s.mood)) { from = null; return }
      from ??= { at: s.time, waiting: s.waiting }
      s.people.forEach((p) => p.phase === 'wait' && inLine.add(p))
      if (s.time - from.at > 6 && from.waiting > 2) { times++; assert.ok(s.waiting < from.waiting, `${from.waiting} waited, and 6 seconds later ${s.waiting}`) }
      for (const p of inLine) assert.notEqual(p.phase, 'lost', `somebody gave up while the message said ${s.mood}`)
    })
  }
  learners(promise)
  // What the checker did: a bus with the first settings, and with one artist and few people.
  for (const [want, n] of [[2, 0.6], [1, 0.3], [2, 0.2], [3, 0.6], [4, 0.6], [5, 0]]) {
    const s = start((x) => x.setWant(want), rate(n))
    run(s, 8)
    s.sendBus()
    promise(s, 40)
  }
  assert.ok(times > 0)
})
test('try it: a bus that is too much for the open tables is called too much', () => {
  const s = start()
  s.sendBus()
  run(s, 6)
  assert.equal(s.mood, 'tooMany')
  run(s, 20)
  assert.ok(s.lost > 0)
})
test('try it: no red number stands beside a green message, also in the first seconds', () => {
  const look = (s) => { if (OK.has(s.mood)) for (const skin of ['shop', 'computer']) for (const n of scores(s, skin)) assert.ok(!n.bad, `${n.label} ${n.value} beside ${s.mood}`) }
  run(new Sim(tryIt.sim), 60, look)
  learners((s, seconds) => run(s, seconds, look))
  const s = start((x) => x.setWant(5), rate(0.2))
  run(s, 30)
  assert.ok(scores(s, 'shop')[3].bad)
})
