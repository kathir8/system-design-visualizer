import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LINE, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { scores } from './scores.js'

const run = (s, seconds, look = () => {}) => { for (let i = 0; i < Math.round(seconds * 60); i++) { s.step(1 / 60); look(s) } return s }
const story = (n, seconds, look) => run(new Sim(steps[n - 1].sim), seconds, look)
const all = (s, what) => s.log.filter((l) => l.what === what)

// "Try it yourself" with these settings, from the first moment.
const mine = ({ place = 'cupboard', slips = false, people = 4, fresh = 1 }) => {
  const s = new Sim(tryIt.sim)
  if (place !== 'cupboard') s.setPlace(place)
  if (slips) s.setSlips(true)
  s.setRate(people / 10)
  s.setFresh(fresh / 10)
  return s
}
const places = [{ place: 'cupboard' }, { place: 'cabinet' }, { place: 'store' }, { place: 'store', slips: true }]
const settings = places.flatMap((p) => [0, 3, 5, 8].flatMap((people) => [0, 1, 3].map((fresh) => ({ ...p, people, fresh }))))

test('every step runs for three rounds, and each round is the same', () => {
  steps.forEach((step, i) => {
    const s = new Sim(step.sim)
    const ends = []
    run(s, step.sim.loop * 3 + 1, () => { if (s.clock > step.sim.loop - 0.02 && !(ends.at(-1)?.round === s.round)) ends.push({ round: s.round, done: s.done, lost: s.lost }) })
    assert.equal(ends.length, 3, `step ${i + 1}`)
    assert.ok(ends.every((e) => e.done === ends[0].done && e.lost === ends[0].lost), `step ${i + 1}: ${JSON.stringify(ends)}`)
  })
})
test('people go home with nothing only in the steps that say so', () => {
  steps.forEach((step, i) => assert.equal(run(new Sim(step.sim), step.sim.loop - 1).lost > 0, [2, 4].includes(i + 1), `step ${i + 1}`))
})
test('step 4: no painting is lost on the way into the bigger cabinet', () => {
  let before = 0
  story(4, 39, (s) => { assert.ok(s.items.length >= before); before = s.items.length })
})
test('step 7: a helper is out of the room again and again before the slips, and never after them', () => {
  let out = 0
  let later = 0
  story(7, 39, (s) => { if (s.atHome < 2) s.clock < 11 ? out++ : s.clock > 17 && later++ })
  assert.ok(out > 5 * 60)
  assert.equal(later, 0)
})
test('step 8: a painting is in three buildings before anybody hears “Done”, and mice cannot take the last copy', () => {
  story(8, 37, (s) => assert.ok(s.items.every((x) => x.copies.filter(Boolean).length >= 2)))
})

test('try it: nobody is drawn sad, and no red number is there, beside a green message', () => {
  for (const x of settings) for (const mice of [false, true]) {
    const s = mine(x)
    run(s, 70, () => {
      if (mice && [20, 45].includes(Math.round(s.time * 60) / 60)) s.mice()
      if (!moods[s.mood].ok) return
      assert.equal(s.sad, false, `${JSON.stringify(x)} ${s.mood} at ${s.time.toFixed(1)}`)
      assert.ok(!scores(s, 'shop').some((n) => n.bad))
    })
  }
})
test('try it: every message stays long enough to be read, also with mice twice', () => {
  for (const x of settings) for (const mice of [[], [20, 45], [20, 22]]) {
    const s = mine(x)
    let key = s.mood
    let since = 0
    let clicked = 0
    run(s, 70, () => {
      if (mice.includes(Math.round(s.time * 60) / 60)) { s.mice(); clicked = s.time }
      if (s.mood === key) return
      assert.ok(s.time - since > 3.4 || s.time - clicked < 0.05, `${JSON.stringify(x)}: ${key} for only ${(s.time - since).toFixed(1)}`)
      ;[key, since] = [s.mood, s.time]
    })
  }
})
test('try it: a message does not change all the time', () => {
  for (const x of settings) {
    const s = mine(x)
    let key = s.mood
    let changes = 0
    run(s, 60, () => { if (s.mood !== key) { changes++; key = s.mood } })
    assert.ok(changes <= 8, `${JSON.stringify(x)}: ${changes}`)
  }
})
test('try it: with a cupboard in each room some people go home with nothing, with one cabinet nobody does', () => {
  const two = run(mine({}), 40)
  assert.ok(two.lost >= 3 && two.done >= 3)
  assert.equal(two.mood, 'other')
  assert.equal(run(mine({ place: 'cabinet' }), 60).lost, 0)
})
test('try it: many people make long lines in front of the cabinet and of the helpers who carry, but not with slips', () => {
  assert.equal(run(mine({ place: 'cabinet', people: 8 }), 40).mood, 'lineCabinet')
  assert.equal(run(mine({ place: 'cupboard', people: 8 }), 40).mood, 'lineRooms')
  assert.equal(run(mine({ place: 'store', people: 8 }), 40).mood, 'carry')
  for (const people of [4, 8]) for (const fresh of [0, 1, 3]) {
    const s = run(mine({ place: 'store', slips: true, people, fresh }), 90)
    assert.equal(s.lost, 0)
    assert.equal(s.mood, 'good')
  }
})
test('try it: a cabinet and a cupboard get full, the storehouse never', () => {
  assert.equal(run(mine({ place: 'cabinet', people: 0, fresh: 3 }), 60).mood, 'fullCabinet')
  assert.equal(run(mine({ people: 0, fresh: 3 }), 70).mood, 'fullRoom')
  const s = run(mine({ place: 'store', slips: true, people: 0, fresh: 3 }), 120)
  assert.equal(s.lost, 0)
  assert.ok(s.items.length > 30)
})
test('try it: mice take the paintings for ever, but never from the storehouse', () => {
  for (const [place, left] of [['cupboard', 3], ['cabinet', 0]]) {
    const s = mine({ place, people: 0, fresh: 0 })
    run(s, 2)
    s.mice()
    assert.equal(s.items.length, left)
    assert.equal(s.eaten, 6 - left)
    assert.equal(run(s, 20).items.length, left)
  }
  for (const slips of [false, true]) {
    const s = mine({ place: 'store', slips, people: 4 })
    run(s, 10)
    const n = s.items.length
    s.mice()
    assert.equal(s.mood, 'miceStore')
    run(s, 20)
    assert.ok(s.items.length >= n && s.items.every((x) => x.copies.every(Boolean)))
    assert.equal(s.lost, 0)
  }
})
test('try it: after “the people from before are served”, they really are, and then all is good', () => {
  const s = mine({ place: 'store', people: 8, fresh: 3 })
  run(s, 40)
  assert.equal(s.mood, 'carry')
  s.setSlips(true)
  run(s, 1)
  const lost = s.lost
  run(s, 45)
  assert.equal(s.lost, lost)
  assert.equal(s.mood, 'good')
})
test('try it: wild clicks never break anything', () => {
  let seed = 5
  const random = (n) => { seed = (seed * 48271) % 2147483647; return seed % n }
  for (let round = 0; round < 30; round++) {
    const s = new Sim(tryIt.sim)
    run(s, 80, () => {
      if (random(100)) return
      const click = random(6)
      if (click === 0) s.setPlace(['cupboard', 'cabinet', 'store'][random(3)])
      if (click === 1) s.setRate(random(9) / 10)
      if (click === 2) s.setFresh(random(4) / 10)
      if (click === 3 && s.place === 'store') s.setSlips(!s.slips)
      if (click === 4) s.mice()
      assert.ok(moods[s.mood], s.mood)
      assert.ok(s.longest <= LINE)
      assert.ok(s.place === 'store' || s.items.length <= s.places)
    })
    s.setPlace('store'); s.setSlips(true); s.setRate(0.4); s.setFresh(0.1)
    run(s, 40)
    assert.equal(s.mood, 'good', `round ${round}`)
  }
})

test('try it: "so far everybody was right" never stands beside somebody who was sent wrong', () => {
  for (const before of ['cupboard', 'cabinet', 'store']) for (const rate of [0.2, 0.5, 0.8]) for (const start of [1, 8, 12]) {
    const sim = new Sim(tryIt.sim)
    sim.setRate(rate)
    if (before !== 'cupboard') sim.setPlace(before)
    for (let i = 0; i < start * 60; i++) sim.step(1 / 60)
    sim.setPlace('cupboard')
    for (let i = 0; i < 40 * 60; i++) {
      sim.step(1 / 60)
      assert.ok(!(sim.said?.key === 'soFar' && (sim.missed || sim.sad)), `${before} ${rate} ${start}: ${(i / 60).toFixed(1)}`)
    }
  }
})
