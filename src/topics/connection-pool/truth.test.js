import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HOOKS, Sim } from './sim.js'
import { moods, tryIt } from './content.js'
import { scores } from './scores.js'

// Each live message of "Try it yourself" says something about the picture and the live numbers. Here is what must be true
// for it, read from the people, the ropes and the numbers, and not from the code that chooses the message.
const number = (s, label) => scores(s, 'shop').find((x) => x.label === label)?.value ?? 0
const tied = (s) => s.ropes.filter((r) => r?.state === 'pole').length // on a pole
const usable = (s) => s.ropes.filter((r) => r && !['pole', 'closing'].includes(r.state)).length
const inLine = (s) => s.people.filter((p) => ['wait', 'come'].includes(p.phase)).length
const red = (s) => s.people.some((p) => p.phase === 'lost' || s.sad(p))
const sentAway = (s, seconds) => s.has('lost').some((l) => s.clock - l.at < seconds)
const busyNow = (s) => s.rate > 0 || s.here > 0
const holds = {
  new: (s) => !s.pool && busyNow(s) && !red(s) && tied(s) === 0,
  nobody: (s) => !s.pool && s.rate === 0 && s.here === 0,
  full: (s) => !s.pool && (sentAway(s, 14.5) || red(s)),
  ready: (s) => s.pool && s.rate === 0 && s.here === 0 && usable(s) > 0 && tied(s) === 0,
  good: (s) => s.pool && usable(s) > 0 && tied(s) === 0 && !red(s) && s.people.every((p) => !s.waits(p) || p.waited < 4) && busyNow(s),
  few: (s) => s.pool && tied(s) === 0 && s.size < 4 && s.rate > (s.size === 3 ? 1.4 : 0) && s.waitedLong && s.clock - s.waitedLong < 11.5,
  many: (s) => s.pool && tied(s) === 0 && usable(s) > 4 && s.size > 4,
  crowd: (s) => s.pool && tied(s) === 0 && s.size === 4 && usable(s) >= 4 && s.rate > 1.9 && s.waitedLong && s.clock - s.waitedLong < 11.5,
  clearing: (s) => s.pool && tied(s) === 0 && inLine(s) > 0,
  forgot: (s) => s.pool && tied(s) > 0 && usable(s) > 0 && number(s, 'Forgotten ropes') === tied(s),
  allForgot: (s) => s.pool && tied(s) > 0 && usable(s) === 0 && number(s, 'Forgotten ropes') === tied(s),
}
// A message about trouble stays about 3 seconds, so that everybody can read it. It may be there a moment after the trouble.
const MOMENT = 2.5
const EXACT = ['forgot', 'allForgot'] // they ask for a tap, so there must be something to tap

function play(cfg, does, seconds, found, name) {
  const s = new Sim(tryIt.sim)
  if (cfg.pool) s.setPool(true)
  s.setCount(cfg.size)
  s.setRate(cfg.rate)
  let bad = 0
  const look = () => {
    const key = s.mood
    // Nothing red in the numbers beside a good message.
    if (moods[key].ok && scores(s, 'shop').some((x) => x.bad)) found.set(`${key} red`, `${key}: a red number ${name} at ${s.time.toFixed(1)}`)
    if (holds[key](s)) { bad = 0; return }
    bad += 1 / 60
    if (bad > (moods[key].ok || EXACT.includes(key) ? 0.05 : MOMENT)) found.set(key, `${key} ${name} at ${s.time.toFixed(1)}`)
  }
  for (let i = 0; i < seconds * 60; i++) {
    if (does(s, i)) bad = 0
    s.step(1 / 60)
    if (s.people.some((p) => s.waits(p) && p.waited > 3.4)) s.waitedLong = s.clock
    look()
  }
}

test('every live message has a rule for when it is true', () => assert.deepEqual(Object.keys(moods).sort(), Object.keys(holds).sort()))

const settings = [false, true].flatMap((pool) => [1, 2, 3, 4, 5, 6].flatMap((size) => [0, 0.2, 0.4, 0.8, 1, 1.2, 1.4, 1.8, 2.4].map((rate) => ({ pool, size, rate }))))
const untieAll = (s) => s.ropes.forEach((r) => r?.state === 'pole' && s.tap(r))
const changes = {
  nothing: {}, 'pool on, then off': { 20: (s) => s.setPool(!s.pool), 45: (s) => s.setPool(!s.pool) }, 'one forgotten': { 15: (s) => s.pool && s.forgetOne(), 35: untieAll },
  'all forgotten': Object.fromEntries([15, 18, 21, 24, 27, 30, 60].map((t) => [t, t === 60 ? untieAll : (s) => s.pool && s.forgetOne()])),
  'nobody more': { 25: (s) => s.setRate(0), 60: (s) => s.setRate(0.4) }, 'many, then few': { 5: (s) => s.setRate(2.4), 35: (s) => s.setRate(0.2) }, 'few, then many': { 5: (s) => s.setRate(0.2), 25: (s) => s.setRate(2.4) },
  'more and less ropes': { 20: (s) => s.setCount(6), 45: (s) => s.setCount(3), 60: (s) => s.setCount(1) }, 'forgotten, then fewer ropes': { 15: (s) => s.pool && s.forgetOne(), 25: (s) => s.setCount(1), 40: untieAll },
}
for (const [what, plan] of Object.entries(changes)) test(`try it with all settings, ${what}: each message is true for its whole time`, () => {
  const found = new Map()
  for (const cfg of settings) play(cfg, (s, i) => { const does = i % 60 === 0 && plan[i / 60]; if (does) does(s); return Boolean(does) }, 90, found, JSON.stringify(cfg))
  assert.deepEqual([...found.values()], [])
})
test('try it with wild clicks: each message is true for its whole time', () => {
  const found = new Map()
  let seed = 77
  const random = (n) => { seed = (seed * 48271) % 2147483647; return seed % n }
  for (let round = 0; round < 150; round++) {
    play({ pool: random(3) > 0, size: 1 + random(HOOKS), rate: random(13) / 5 }, (s) => {
      if (random(450)) return false
      const click = random(8)
      if (click < 2) s.setRate(random(13) / 5)
      else if (click < 4) { if (s.pool) s.setCount(1 + random(HOOKS)) } else if (click === 4) s.setPool(!s.pool)
      else if (click < 7) { if (s.pool) s.forgetOne() } else { const poles = s.ropes.filter((r) => r?.state === 'pole'); if (poles.length) s.tap(poles[random(poles.length)]) }
      return true
    }, 120, found, `round ${round}`)
  }
  assert.deepEqual([...found.values()], [])
})
test('a message stays long enough to be read, when nobody touches anything', () => {
  for (const cfg of settings) {
    const s = new Sim(tryIt.sim)
    if (cfg.pool) s.setPool(true)
    s.setCount(cfg.size)
    s.setRate(cfg.rate)
    s.step(1 / 60)
    let [key, since, short, changes_] = [s.mood, 0, 0, 0]
    for (let i = 0; i < 90 * 60; i++) {
      s.step(1 / 60)
      if (s.mood === key) continue
      changes_++
      if (s.time - since < 2 && since > 1) short++
      ;[key, since] = [s.mood, s.time]
    }
    assert.equal(short, 0, JSON.stringify(cfg))
    assert.ok(changes_ <= 14, `${JSON.stringify(cfg)}: ${changes_} changes in 90 seconds`)
  }
})
test('with more than four ropes Raju really runs, and each basket really takes longer', () => {
  const longest = (size, rate) => {
    const s = new Sim(tryIt.sim)
    s.setPool(true)
    s.setCount(size)
    s.setRate(rate)
    let [most, ran] = [0, false]
    for (let i = 0; i < 40 * 60; i++) { s.step(1 / 60); most = Math.max(most, s.trip); ran ||= s.running }
    return [most, ran]
  }
  for (const rate of [0.4, 0.8, 1.2, 1.8]) for (const size of [5, 6]) {
    const [three, calm] = longest(3, rate)
    const [more, ran] = longest(size, rate)
    assert.ok(more > three + 0.8 && ran && !calm, `${size} ropes, ${rate}: ${three} and ${more}`)
  }
})
test('what a message advises really helps', () => {
  const lost = (size, rate) => {
    const s = new Sim(tryIt.sim)
    s.setPool(true)
    s.setCount(size)
    s.setRate(rate)
    for (let i = 0; i < 90 * 60; i++) s.step(1 / 60)
    return s.lost
  }
  for (const rate of [1, 1.4, 1.8, 2.4]) {
    for (const better of [3, 4]) for (const many of [5, 6]) assert.ok(lost(better, rate) < lost(many, rate), `${many} ropes, ${rate}`)
    for (const few of [1, 2, 3]) assert.ok(lost(few + 1, rate) < lost(few, rate) || lost(few, rate) === 0, `${few} ropes, ${rate}`)
  }
  assert.ok(lost(4, 2.4) > 0 && lost(4, 1.8) === 0)
})
