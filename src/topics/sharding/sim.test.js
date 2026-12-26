import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (s, seconds, look, every = 1) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); if (look && i % every === 0) look(s) } }
const tried = (cfg) => new Sim({ ...tryIt.sim, ...cfg })
const step = (n, cfg) => new Sim({ ...steps[n - 1].sim, ...cfg })
const dice = (seed) => (n) => Math.floor(((seed = (seed * 48271) % 2147483647) / 2147483647) * n)

// Every bag is in exactly one place: on a shelf, on the road, or in somebody's hands. No two bags in one place.
function whole(s, where) {
  const cells = s.items.map((x) => `${x.at}/${x.cell}`)
  assert.equal(new Set(cells).size, cells.length, `${where}: two bags in one place`)
  assert.equal(new Set(s.items.map((x) => x.n)).size, s.items.length, `${where}: two bags with the same number`)
  assert.ok(s.items.every((x) => x.cell >= 0 && x.cell < s.cfg.space), where)
  const wanted = [...s.out, ...s.people.filter((p) => p.act === 'get' && p.phase !== 'leave' && !p.runner)].flatMap((o) => o.items)
  const kept = s.items.filter((x) => !wanted.includes(x) && !s.people.some((p) => p.phase === 'line' && p.act === 'put' && p.items.includes(x)))
  assert.equal(kept.length, 0, `${where}: a bag that nobody comes back for`)
}

test('the same crowd: too much for one counter, easy for three', () => {
  const one = new Sim({ shops: 1, rule: 'one', space: 40, rate: 1.1 })
  const three = new Sim({ rule: 'hash', rate: 1.1 })
  run(one, 90)
  run(three, 90)
  assert.ok(one.gaveUp > 15 && three.lost === 0, `${one.gaveUp}, ${three.lost}`)
})
test('without a rule people ask at two counters or so, with a rule at one', () => {
  const none = step(3)
  const rule = step(4)
  run(none, 120)
  run(rule, 120)
  assert.ok(none.asks > 1.7 && none.asks < 2.3, `${none.asks}`)
  assert.equal(rule.asks, 1)
})
test('numbers that count up: number groups fill one counter, taking turns fills all', () => {
  const range = step(5)
  const hash = step(6)
  run(range, 60)
  run(hash, 60)
  assert.ok(range.took[0] === 0 && range.took[1] === 0 && range.took[2] > 20)
  assert.ok(Math.max(...hash.took) - Math.min(...hash.took) <= 3)
})
test('a fourth counter: three of four bags move when the numbers take turns, none with number groups or a list', () => {
  let share = 0
  for (let k = 0; k < 12; k++) {
    const s = tried({ start: 24, seed: 50 + k, next: 41 + k })
    s.setCount(4)
    share += s.plan.move / s.plan.of / 12
    run(s, 15, () => whole(s, `start ${k}`), 5)
    assert.ok(s.moves.length === 0 && s.items.every((x) => x.at === (x.n - 1) % 4))
  }
  assert.ok(share > 0.65 && share < 0.85, `${share}`)
  const range = tried({ rule: 'range' })
  run(range, 5)
  range.setCount(4)
  assert.equal(range.moved, 0)
  run(range, 15)
  assert.ok(range.took[3] > 5 && range.took[0] + range.took[1] === 0)
  const list = new Sim({ rule: 'list', shops: 2, room: 3 })
  list.setCount(3)
  run(list, 20)
  assert.ok(list.moved === 0 && list.took[2] > 3)
})
test('a closed counter: only its own people wait, and nothing is lost', () => {
  const s = tried()
  run(s, 3)
  s.toggle(1)
  run(s, 6)
  const wait = s.people.filter((p) => p.phase === 'line' && p.age > 4)
  assert.ok(wait.length > 0 && wait.every((p) => p.shop === 1))
  const [a, b] = [s.took[0], s.took[2]]
  run(s, 20)
  assert.ok(s.took[0] > a && s.took[2] > b && s.lost > 0)
  s.toggle(1)
  s.rate = 0.0001
  s.nextNew = 1e9
  run(s, 60)
  assert.equal(s.items.length, 0, 'everybody got the bag back')
})
test('a lost token: all open counters are searched, and the bag is found', () => {
  const s = tried()
  run(s, 3)
  const red = s.items.find((x) => x.star)
  assert.ok(s.search())
  assert.equal(s.people.filter((p) => p.runner).length, 3)
  assert.equal(s.search(), false, 'only one search at a time')
  run(s, 14)
  assert.ok(s.searched === 1 && !s.items.includes(red))
  // When its counter is closed, the bag is not found now, but later.
  const t = tried({ rate: 0.2 })
  run(t, 3)
  t.search()
  const bag = t.items.find((x) => x.star)
  t.toggle(bag.at)
  run(t, 25)
  assert.ok(t.people.some((p) => p.phase === 'help') || t.lost > 0)
  t.toggle(bag.at)
  run(t, 40)
  assert.ok(!t.items.includes(bag) && !t.people.some((p) => p.phase === 'help'))
})
test('random clicks: no bag is lost, messages tell the truth, and at the end everybody has the bag', () => {
  for (let round = 0; round < 120; round++) {
    const roll = dice(round + 11)
    const s = tried({ seed: round + 3 })
    const look = () => {
      whole(s, `round ${round}, ${s.time.toFixed(1)}`)
      assert.ok(moods[s.mood], s.mood)
      if (s.time - s.moodSince > 0.06 || s.moodSince < 0) return
      const mine = s.shops.filter((x) => x.i < s.count)
      const shut = mine.filter((x) => !x.up).length
      const m = s.mood
      if (m === 'closedAll') assert.equal(shut, mine.length)
      if (m === 'closed') assert.equal(shut, 1)
      if (m === 'moving') assert.ok(s.moves.length > 0)
      if (['hot', 'fineRange'].includes(m)) assert.equal(s.rule, 'range')
      if (['crowd', 'full'].includes(m)) assert.ok(s.count === 3)
      if (moods[m].ok) assert.equal(shut, 0, m)
    }
    for (let k = 0; k < 14; k++) {
      run(s, 0.3 + roll(80) / 10, look, 3)
      const what = roll(9)
      if (what < 4) s.toggle(roll(4))
      if (what === 4) s.setRule(['hash', 'range'][roll(2)])
      if (what === 5 || what === 6) s.setCount(3 + roll(2))
      if (what === 7) s.setRate((2 + roll(23)) / 10)
      if (what === 8) s.search()
    }
    s.shops.forEach((x) => { if (x.i < s.count && !x.up) s.toggle(x.i) })
    s.nextNew = 1e9
    run(s, 90, look, 3)
    assert.equal(s.items.length + s.people.length + s.out.length + s.moves.length, 0, `round ${round}: something is left`)
  }
})
test('a live message stays long enough to be read, and does not change all the time', () => {
  for (const cfg of [{}, { rule: 'range' }, { rate: 2 }, { rate: 2, room: 4, shops: 4 }]) {
    const s = tried(cfg)
    let changes = 0
    let before = s.mood
    let since = 0
    run(s, 120, () => { if (s.mood !== before) { assert.ok(s.time - since >= (moods[before].ok && !moods[s.mood].ok ? 0.9 : 2.9) || !changes, `${before} to ${s.mood}`); since = s.time; before = s.mood; changes++ } })
    assert.ok(changes <= 20, `${JSON.stringify(cfg)}: ${changes} changes`)
  }
})
test('the learner breaks it with number groups and mends it with turns', () => {
  const s = tried()
  run(s, 20)
  assert.ok(moods[s.mood].ok && s.lost === 0)
  s.setRule('range')
  run(s, 45)
  assert.equal(s.mood, 'hot')
  const lost = s.lost
  s.setRule('hash')
  run(s, 30)
  const later = s.lost
  run(s, 30)
  assert.ok(moods[s.mood].ok && s.lost === later, `${s.mood}, ${lost}, ${later}, ${s.lost}`)
})
test('number groups, then a fourth counter: the message does not say that the others have little to do while they have a long line', () => {
  for (let k = 0; k < 10; k++) {
    const s = tried({ rate: 1.6, seed: 5 + k })
    s.setRule('range')
    run(s, 20)
    s.setCount(4)
    let seen = false
    run(s, 25, () => {
      const others = Math.max(...s.shops.slice(0, 3).map((x) => x.line.length))
      if (s.mood === 'before') seen = true
      if (s.mood === 'hot' && s.time - s.moodSince < 0.1) assert.ok(others < 4, `${others} at the others`)
    })
    assert.ok(seen)
  }
})
test('a closed counter gives no bags away and takes none', () => {
  for (const [shut, count] of [[1, 4], [0, 4]]) {
    const s = tried()
    run(s, 4)
    s.toggle(shut)
    run(s, 0.5)
    const there = s.on(shut).map((x) => x.id).sort().join()
    s.setCount(count)
    run(s, 12, () => {
      assert.equal(s.items.filter((x) => x.at === shut).map((x) => x.id).sort().join(), there)
      assert.equal(s.mood === 'moving', false)
    })
    s.toggle(shut)
    run(s, 25)
    assert.ok(s.moves.length === 0 && s.items.every((x) => x.at === (x.n - 1) % 4))
  }
})
test('four counters and at once three again: nobody carries a bag for nothing, and the number counts each walk', () => {
  const s = tried()
  run(s, 3)
  s.setCount(4)
  run(s, 0.1)
  s.setCount(3)
  assert.equal(s.moves.length, 0)
  run(s, 10)
  assert.equal(s.moved, 0)
  let walks = 0
  const going = new Set()
  const look = () => s.moves.forEach((m) => { if (m.t > 0 && !going.has(m)) { going.add(m); walks++ } })
  s.setCount(4)
  run(s, 1.5, look)
  s.setCount(3)
  run(s, 25, look)
  assert.ok(walks > 0 && s.moved === walks, `${walks} walks, ${s.moved} shown`)
})
test('“all good” goes away soon when people give up or a line gets long', () => {
  const s = tried({ rate: 2.4, serve: 1.1 })
  let bad = 0
  run(s, 60, () => {
    const wrong = moods[s.mood].ok && (s.shops.some((x) => x.line.length > 7) || s.time - s.lastCrowd < 3)
    bad = wrong ? bad + 1 / 60 : 0
    assert.ok(bad < 1.2, `${s.time}`)
  })
  assert.ok(s.gaveUp > 0)
})
test('the token of the red bag is lost, and the bag was red before', () => {
  const s = step(7)
  let red = null
  run(s, 60, () => {
    const now = s.everything.filter((x) => x.star)
    assert.ok(now.length <= 1)
    if (red && s.everything.includes(red)) assert.ok(red.star)
    if (now[0]) red = now[0]
  })
  assert.ok(s.searched >= 4)
})
test('full shelves and one counter less: the work never stops, at any speed of the screen', () => {
  for (const hz of [60, 90, 120, 144]) for (let k = 0; k < 8; k++) {
    const s = tried({ seed: 3 + k, rate: 2.4 })
    s.setCount(4)
    for (let i = 0; i < 50 * hz; i++) s.step(1 / hz)
    s.setCount(3)
    let [before, since] = [s.done + s.full, s.time]
    for (let i = 0; i < 60 * hz; i++) {
      s.step(1 / hz)
      if (s.done + s.full !== before) { before = s.done + s.full; since = s.time }
      assert.ok(s.time - since < 6, `${hz} Hz, start ${k}: nobody was served for 6 s`)
    }
  }
})
test('where the text does not say that somebody leaves with nothing, nobody does, also not after ten minutes', () => {
  const quiet = [...[3, 4, 6, 7, 8, 9].map((n) => [`step ${n}`, steps[n - 1].sim]), ...allTypes.map((t) => [`${t.id} good`, t.good.sim]), ['hash bad', allTypes.find((t) => t.id === 'hash').bad.sim]]
  const lost = quiet.map(([name, cfg]) => { const s = new Sim(cfg); run(s, 600); return `${name}: ${s.lost}` }).filter((x) => !x.endsWith(': 0'))
  assert.deepEqual(lost, [])
})
test('step 2 has the same crowd as step 1, and two helpers need half the time of one', () => {
  assert.equal(steps[0].sim.rate, steps[1].sim.rate)
  assert.equal(steps[1].sim.serve, new Sim(steps[0].sim).cfg.serve / 2)
})
