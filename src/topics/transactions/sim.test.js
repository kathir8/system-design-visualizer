import { test } from 'node:test'
import assert from 'node:assert/strict'
import { NAMES, START, Sim, TOTAL } from './sim.js'
import { moods, steps, tryIt } from './content.js'

const run = (s, seconds, each = () => {}) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); each(s) } return s }
const step = (n) => new Sim(steps[n - 1].sim)
const tried = (change = () => {}) => { const s = new Sim(tryIt.sim); change(s); return s }
const right = (s) => assert.equal(s.total, TOTAL)

test('six families have 60 coins at the start', () => {
  for (const s of steps) assert.equal(new Sim(s.sim).total, 60)
  assert.equal(START * NAMES.length, 60)
})

test('without a slip the lights take coins away, with a slip they do not', () => {
  let least = TOTAL
  run(step(2), 90, (s) => { if (!s.half) least = Math.min(least, s.total) })
  assert.ok(least < 52, `${least}`)
  for (const n of [3, 7, 8]) { const s = run(step(n), 90, right); assert.ok(s.cuts > 2 && s.lost === 0) }
})

test('a torn slip can be seen when the light is back, and then a new one is written', () => {
  const s = step(3)
  run(s, 60, () => { if (s.dark && s.dark < 0.03) s.seen = true })
  let pieces = 0
  let again = 0
  const t = step(3)
  run(t, 60, () => {
    const { task } = t.workers[0]
    if (!t.dark && task?.torn) { pieces++; t.job = task.job }
    if (task?.stamped && task.job === t.job) again++
  })
  assert.ok(pieces > 100 && again > 0, `${pieces} ${again}`)
})

test('two people without waiting lose changes, with waiting they do not', () => {
  assert.ok(run(step(5), 40).total > TOTAL)
  for (const n of [6, 8]) run(step(n), 120, right)
})

test('no family ever goes below zero', () => {
  for (let n = 1; n <= steps.length; n++) run(step(n), 120, (s) => { for (const x of NAMES) assert.ok(s.book[x].coins >= 0, `step ${n}`) })
})

test('people give up only in "Try it yourself"', () => {
  for (let n = 1; n <= steps.length; n++) run(step(n), 90, (s) => assert.ok(!s.jobs.some((j) => j.phase === 'left')))
})

// ---- "Try it yourself"

test('the learner loses coins by turning the lights off, and a new book makes it right', () => {
  let bad = 0
  for (let k = 0; k < 20; k++) {
    const s = tried()
    s.setRate(0.4)
    run(s, 4 + k * 0.37)
    s.lightsOut()
    assert.equal(s.mood, 'dark')
    if (s.off > 0) {
      bad++
      run(s, 2)
      s.newBook()
      right(s)
      run(s, 1.5)
    }
  }
  assert.ok(bad >= 9, `${bad} of 20`)
})

test('without waiting the learner sees too many coins soon, also with slips', () => {
  for (const slips of [false, true]) {
    const s = tried((x) => { x.setSlips(slips); x.setRate(0.6) })
    let when = null
    run(s, 60, () => { if (when === null && s.mixed) { when = s.time; assert.equal(s.mood, slips ? 'clash' : 'clashNoSlip') } })
    assert.ok(when !== null && when < 40, `${slips} ${when}`)
  }
})

test('with slips and waiting nothing can go wrong, whatever the learner does', () => {
  const s = tried((x) => { x.setSlips(true); x.setLocks(true) })
  for (let k = 0; k < 60; k++) {
    run(s, 1 + (k * 7 % 10) / 3, right)
    if (k % 3) s.lightsOut()
    s.setRate(0.1 + (k % 8) / 10)
    right(s)
  }
  assert.ok(s.cuts > 15 && s.done > 10)
})

test('any order of buttons keeps the simulation going, and safe settings make no new mistake', () => {
  let x = 7
  const chance = (n) => Math.floor(((x = (x * 48271) % 2147483647) / 2147483647) * n)
  for (let round = 0; round < 12; round++) {
    const s = tried()
    for (let k = 0; k < 40; k++) {
      run(s, chance(30) / 10, () => { assert.ok(moods[s.mood], s.mood); assert.ok(NAMES.every((n) => Number.isInteger(s.book[n].coins) && s.book[n].coins >= 0)) })
      ;[() => s.lightsOut(), () => s.setSlips(!s.slips), () => s.setLocks(!s.locks), () => s.setRate((1 + chance(8)) / 10), () => s.newBook()][chance(5)]()
    }
    if (s.dark) run(s, 3)
    s.setSlips(true); s.setLocks(true); s.setRate(0.4); run(s, 12); s.newBook()
    const done = s.done
    run(s, 40, right)
    assert.ok(s.done > done + 5, 'people are still helped')
  }
})

test('every live message can be reached, and stays long enough to be read', () => {
  const seen = new Set()
  const watch = (s, secs) => run(s, secs, () => seen.add(s.mood))
  for (let k = 0; k < 40; k++) for (const [slips, locks] of [[false, false], [true, false], [true, true]]) {
    const s = tried((t) => { t.setSlips(slips); t.setLocks(locks) })
    watch(s, 3 + k * 0.23); s.lightsOut(); watch(s, 9)
    if (s.off) { s.setSlips(true); watch(s, 2); s.setLocks(true); watch(s, 4) }
  }
  watch(tried((s) => { s.setSlips(true); s.setLocks(true); s.setRate(0.8) }), 60)
  assert.deepEqual([...seen].sort(), Object.keys(moods).sort())
  for (const rate of [0.1, 0.4, 0.6, 0.8]) for (const safe of [false, true]) {
    const s = tried((t) => { t.setSlips(safe); t.setLocks(safe); t.setRate(rate) })
    let changes = 0
    let last = s.mood
    run(s, 60, () => { if (s.mood !== last) { changes++; last = s.mood } })
    assert.ok(changes <= 6, `rate ${rate} ${safe}: ${changes} changes in a minute`)
  }
})

test('live messages name the true cause, also after any order of clicks', () => {
  let x = 11
  const chance = (n) => Math.floor(((x = (x * 48271) % 2147483647) / 2147483647) * n)
  for (let round = 0; round < 60; round++) {
    const s = tried()
    let hurt = 0 // coins that the lights took since the last new book
    let last = null // what the last blackout really did
    const look = () => {
      const { mood } = s
      if (['missing', 'halfSafe'].includes(mood)) assert.ok(hurt > 0 && s.off === hurt && !s.mixed && s.slips === (mood === 'halfSafe') && !s.locks, mood)
      if (mood === 'clashNoSlip') assert.ok(!s.slips && s.mixed)
      if (mood === 'clash') assert.ok(s.slips && !s.locks && s.mixed)
      if (mood === 'oldMistake') assert.ok(s.locks && s.bad)
      if (moods[mood].ok) assert.ok(!s.bad, `${mood}, but a number is wrong`)
      if (mood === 'lucky') assert.ok(last === 'none' && s.off === 0)
      if (mood === 'nobody') assert.equal(last, 'none')
      if (mood === 'torn') assert.equal(last, 'torn')
      if (mood === 'crowd') assert.ok(s.time - s.leftAt < 9 && !(s.time - s.litAt < 20))
      if (mood === 'dark') assert.ok(s.dark > 0)
    }
    for (let k = 0; k < 30; k++) {
      run(s, chance(50) / 10, look)
      const what = chance(6)
      if (what < 2 && !s.dark) {
        const half = s.workers.filter((w) => w.task?.half).map((w) => w.task.ask.n)
        const torn = s.workers.some((w) => w.task?.lines.length && !w.task.stamped && !w.task.torn)
        const kept = s.workers.some((w) => w.task?.stamped)
        s.lightsOut()
        hurt += half.reduce((a, b) => a + b, 0)
        last = torn ? 'torn' : half.length ? 'half' : kept ? 'kept' : 'none'
      }
      if (what === 2) s.setSlips(!s.slips)
      if (what === 3 && s.slips) s.setLocks(!s.locks)
      if (what === 4) s.setRate((1 + chance(8)) / 10)
      if (what === 5 && s.bad && !s.dark) { s.newBook(); hurt = 0; last = 'new' }
      look()
    }
  }
})

test('turning the lights off at "Not finished yet" always takes coins, and an impatient learner gets there too', () => {
  for (let k = 0; k < 10; k++) {
    const s = tried()
    run(s, 3 + k)
    while (!s.half) s.step(1 / 60)
    s.lightsOut()
    run(s, 3)
    assert.equal(s.mood, 'missing')
  }
  for (const pause of [2.2, 2.6, 3, 3.3, 4, 5]) {
    const s = tried()
    run(s, 4)
    let k = 0
    for (; k < 6 && !s.off; k++) { s.lightsOut(); run(s, pause, () => assert.notEqual(s.mood, 'crowd')) }
    if (pause >= 4) assert.ok(s.off > 0, `${pause}`)
  }
})

test('the book is wrong exactly when a change was written over or taken by the lights', () => {
  assert.ok(!/All|Ella|ellam/.test(['shop', 'computer'].flatMap((v) => Object.values(moods.noSlip[v])).join(' ')), 'between the two numbers the total is not full')
  for (const n of [1, 3, 4, 6, 7, 8]) run(step(n), 60, (s) => assert.ok(!s.bad, `step ${n}`))
  assert.ok(run(step(5), 20).mixed && !run(step(2), 20).mixed)
})

test('every family has exactly what the finished gifts say, unless the page says that a number is wrong', () => {
  let x = 5
  const chance = (n) => Math.floor(((x = (x * 48271) % 2147483647) / 2147483647) * n)
  let compared = 0
  for (let round = 0; round < 150; round++) {
    const s = tried()
    let right
    const fresh = () => { right = Object.fromEntries(NAMES.map((n) => [n, START])) }
    fresh()
    const { leave } = s
    s.leave = function (j, phase) { if (phase === 'back') { right[j.ask.from] -= j.ask.n; right[j.ask.to] += j.ask.n } leave.call(this, j, phase) }
    const look = () => {
      if (s.bad || s.half || s.box.length || s.workers.some((w) => w.task?.stamped)) return
      compared++
      for (const n of NAMES) assert.equal(s.book[n].coins, right[n], `${n}, message ${s.mood}`)
    }
    for (let k = 0; k < 25; k++) {
      run(s, chance(200) / 60, look)
      const what = chance(8)
      if (what < 4) s.lightsOut()
      if (what === 4) s.setSlips(!s.slips)
      if (what === 5 && s.slips) s.setLocks(!s.locks)
      if (what === 6) s.setRate((1 + chance(8)) / 10)
      if (what === 7 && s.bad && !s.dark) { s.newBook(); fresh() }
    }
  }
  assert.ok(compared > 10000, `${compared}`)
  // Also at every single moment of the first seconds.
  for (let i = 60; i < 900; i++) for (const change of [(s) => s.lightsOut(), (s) => { s.setSlips(true); s.setLocks(true) }]) {
    const s = tried()
    const right = Object.fromEntries(NAMES.map((n) => [n, START]))
    const { leave } = s
    s.leave = function (j, phase) { if (phase === 'back') { right[j.ask.from] -= j.ask.n; right[j.ask.to] += j.ask.n } leave.call(this, j, phase) }
    for (let k = 0; k < i; k++) s.step(1 / 60)
    change(s)
    run(s, 7, () => { if (!s.bad && !s.half && !s.box.length && !s.workers.some((w) => w.task?.stamped)) for (const n of NAMES) assert.equal(s.book[n].coins, right[n], `${n}, changed after ${i} frames`) })
  }
})
