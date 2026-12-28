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
const red = (s) => s.people.some((p) => p.phase === 'lost' || s.sad(p))
const families = (s) => (s.rate ? 8 / s.rate : 0) + 3.5 // so long until two more families of four were there
// The ropes that serve such a crowd with time to spare. "What a message advises really helps" below proves it.
const ENOUGH = { 1: 0, 2: 0.8, 3: 1.2, 4: 1.8 }
const LOSES = 0.6 // without a pool, such a crowd has people who are sent away again and again. Also proven below.
const JUST = { ...ENOUGH, 3: 1.4 } // nobody waits long with these, as long as there is no line from before
const busyNow = (s) => s.rate > 0 || s.here > 0 || s.clock - s.lastHere < 3.1 // the message may still be read
// Somebody waits long in each family. Right after a click the line is there, and its last ones are about to wait long.
const longWait = (s) => s.clock - s.waitedLong < families(s) || s.clock - s.clickedAt < 4
const holds = {
  new: (s) => !s.pool && busyNow(s) && !red(s) && tied(s) === 0,
  nobody: (s) => !s.pool && s.rate === 0 && s.here === 0,
  full: (s) => !s.pool && (red(s) || s.rate >= LOSES || s.ropes.every(Boolean) || s.clock - s.nowLost < families(s)),
  ready: (s) => s.pool && s.rate === 0 && s.here === 0 && usable(s) > 0 && tied(s) === 0,
  good: (s) => s.pool && usable(s) > 0 && tied(s) === 0 && !red(s) && s.people.every((p) => !s.waits(p) || p.waited < 4) && busyNow(s),
  few: (s) => s.pool && tied(s) === 0 && s.size < 4 && s.rate > ENOUGH[s.size] && longWait(s),
  many: (s) => s.pool && tied(s) === 0 && usable(s) > 4 && s.size > 4,
  crowd: (s) => s.pool && tied(s) === 0 && s.size === 4 && usable(s) >= 4 && s.rate >= ENOUGH[4] && longWait(s),
  clearing: (s) => s.pool && tied(s) === 0 && s.rate <= JUST[s.size] && (s.here > 0 || red(s)) /* Raju is still busy with them */ && s.clock - s.clickedAt < 46,
  forgot: (s) => s.pool && tied(s) > 0 && usable(s) > 0 && number(s, 'Forgotten ropes') === tied(s),
  allForgot: (s) => s.pool && tied(s) > 0 && usable(s) === 0 && number(s, 'Forgotten ropes') === tied(s),
}
// Each message stays 3 seconds, so that everybody can read it. So it may be there so long after the trouble, but not longer.
const MOMENT = 3.5
const EXACT = ['forgot', 'allForgot'] // they ask for a tap, so there must be something to tap

function play(cfg, does, seconds, found, name) {
  const s = new Sim(tryIt.sim)
  if (cfg.pool) s.setPool(true)
  s.setCount(cfg.size)
  s.setRate(cfg.rate)
  Object.assign(s, { waitedLong: -99, nowLost: -99, clickedAt: 0 })
  let bad = 0
  let [since, seen, clicked, firstId] = [0, [], true, 0]
  // How the messages follow each other: each one stays 3 seconds or more, and after a click none comes a second time.
  const change = () => {
    const key = s.mood
    if (clicked) { clicked = false; if (key !== seen.at(-1)) since = s.time; seen = [key]; return }
    if (key === seen.at(-1)) return
    if (s.time - since < 2.95 && !EXACT.includes(key)) found.set(`short ${key}`, `“${seen.at(-1)}” stayed only ${(s.time - since).toFixed(1)} s, ${name} at ${s.time.toFixed(1)}`)
    // Only the first question may come back once, when the last ones from before were sent away.
    if (seen.includes(key) && !(seen.join() === 'new,full')) found.set(`again ${key}`, `${[...seen, key].join(', ')} without a click, ${name} at ${s.time.toFixed(1)}`)
    seen.push(key)
    since = s.time
  }
  const look = () => {
    const key = s.mood
    // Nothing red in the numbers beside a good message.
    if (moods[key].ok && scores(s, 'shop').some((x) => x.bad)) found.set(`${key} red`, `${key}: a red number ${name} at ${s.time.toFixed(1)}`)
    if (holds[key](s)) { bad = 0; return }
    bad += 1 / 60
    if (bad > (moods[key].ok || EXACT.includes(key) ? 0.05 : MOMENT)) found.set(key, `${key} ${name} at ${s.time.toFixed(1)}`)
  }
  for (let i = 0; i < seconds * 60; i++) {
    if (does(s, i)) { bad = 0; clicked = true; s.clickedAt = s.clock; s.nowLost = -99; firstId = s.nextId }
    s.step(1 / 60)
    if (s.people.some((p) => (s.waits(p) && p.waited > 3.4) || p.phase === 'lost')) s.waitedLong = s.clock
    if (s.people.some((p) => p.phase === 'lost' && p.id >= firstId)) s.nowLost = s.clock
    if (s.here) s.lastHere = s.clock
    change()
    look()
  }
}

test('every live message has a rule for when it is true', () => assert.deepEqual(Object.keys(moods).sort(), Object.keys(holds).sort()))

const settings = [false, true].flatMap((pool) => [1, 2, 3, 4, 5, 6].flatMap((size) => [0, 0.2, 0.4, 0.8, 1, 1.2, 1.4, 1.8, 2.4].map((rate) => ({ pool, size, rate }))))
const untieAll = (s) => s.ropes.forEach((r) => r?.state === 'pole' && s.tap(r))
const changes = {
  nothing: {}, 'pool on, then off': { 20: (s) => s.setPool(!s.pool), 45: (s) => s.setPool(!s.pool) }, 'one forgotten': { 15: (s) => s.pool && s.forgetOne(), 35: untieAll },
  'all forgotten': Object.fromEntries([15, 18, 21, 24, 27, 30, 60].map((t) => [t, t === 60 ? untieAll : (s) => s.pool && s.forgetOne()])),
  'the crowds that the checker tried': { 20: (s) => { s.setRate(1.4) }, 40: (s) => s.setPool(!s.pool) }, 'a rope lost at 12 people': { 1: (s) => s.setRate(1.2), 15: (s) => s.pool && s.forgetOne(), 40: untieAll },
  'nobody more': { 25: (s) => s.setRate(0), 60: (s) => s.setRate(0.4) }, 'many, then few': { 5: (s) => s.setRate(2.4), 35: (s) => s.setRate(0.2) }, 'few, then many': { 5: (s) => s.setRate(0.2), 25: (s) => s.setRate(2.4) },
  'more and less ropes': { 20: (s) => s.setCount(6), 45: (s) => s.setCount(3), 60: (s) => s.setCount(1) }, 'forgotten, then fewer ropes': { 15: (s) => s.pool && s.forgetOne(), 25: (s) => s.setCount(1), 40: untieAll },
}
for (const [what, plan] of Object.entries(changes)) test(`try it with all settings, ${what}: each message is true for its whole time`, () => {
  const found = new Map()
  for (const cfg of settings) play(cfg, (s, i) => { const does = i % 60 === 0 && plan[i / 60]; if (does) does(s); return Boolean(does) }, 95, found, JSON.stringify(cfg))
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
      if (!s.pool && [2, 3, 5, 6].includes(click)) return false // these buttons are not there now
      if (click < 2) s.setRate(random(13) / 5)
      else if (click < 4) { s.setCount(1 + random(HOOKS)) } else if (click === 4) s.setPool(!s.pool)
      else if (click < 7) s.forgetOne(); else { const poles = s.ropes.filter((r) => r?.state === 'pole'); if (poles.length) s.tap(poles[random(poles.length)]) }
      return true
    }, 120, found, `round ${round}`)
  }
  assert.deepEqual([...found.values()], [])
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
  const lost = (size, rate, pool = true) => {
    const s = new Sim(tryIt.sim)
    s.setPool(pool)
    s.setCount(size)
    s.setRate(rate)
    for (let i = 0; i < 90 * 60; i++) s.step(1 / 60)
    return s.lost
  }
  for (const rate of [1, 1.4, 1.8, 2.4]) {
    for (const better of [3, 4]) for (const many of [5, 6]) assert.ok(lost(better, rate) < lost(many, rate), `${many} ropes, ${rate}`)
    for (const few of [1, 2, 3]) assert.ok(lost(few + 1, rate) < lost(few, rate) || lost(few, rate) === 0, `${few} ropes, ${rate}`)
  }
  assert.ok(lost(4, 2.4) > 0)
  assert.ok(lost(3, LOSES, false) > 0 && lost(3, 0.4, false) === 0)
  for (const [size, rate] of Object.entries(JUST)) if (rate) assert.equal(lost(Number(size), rate), 0)
})
