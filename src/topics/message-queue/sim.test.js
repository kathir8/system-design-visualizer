import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { held, home, layout, mostSlips, slipsIn } from './layout.js'

const make = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}
// Nothing gets lost without being counted: each slip is ready, in the tray, in a hand, in the other box, or gone.
const all = (s) => new Set([...s.tray, ...s.staff.flatMap((w) => w.slip ?? []), ...s.odd].map((x) => x.id)).size + s.done + s.gone.length

test('1 and 2: with a tray, nobody waits long and nobody gives up', () => {
  const [old, tray] = [run(make(1), 90), run(make(2), 90)]
  assert.ok(old.waitTime > 8 && old.gaveUp >= 5, `${old.waitTime} ${old.gaveUp}`)
  assert.ok(tray.waitTime < 3 && tray.gaveUp === 0)
})
test('3: the rush makes the tray full, not the line, and then the tray gets empty', () => {
  let line = 0
  const seen = []
  const s = run(make(3), 90, (x) => { line = Math.max(line, x.line.length); seen.push(x.waiting) })
  assert.ok(s.peak >= 5 && line <= 2)
  const top = seen.indexOf(Math.max(...seen))
  assert.ok(seen.slice(top).includes(0))
})
test('4: slips wait while the worker is away, and all of them get printed', () => {
  const s = make(4)
  run(s, 19)
  assert.ok(s.waiting >= 3 && s.lost === 0)
  run(s, 20)
  assert.ok(s.waiting <= 1 && s.done >= 8)
})
test('5: one worker is too slow, and three workers empty the tray', () => {
  const s = make(5)
  run(s, 16)
  const full = s.waiting
  run(s, 50)
  assert.ok(full >= 4 && s.waiting <= 1, `${full} ${s.waiting}`)
  assert.ok(s.staff.every((w) => w.did >= 5))
})
test('6 and 7: without the clip a slip is lost with its worker, and with the clip it is not', () => {
  const [lost, safe] = [run(make(6), 90), run(make(7), 90)]
  assert.ok(lost.gone.length >= 4 && lost.lost === lost.gone.length)
  assert.ok(safe.saved >= 4 && safe.lost === 0)
  assert.ok(safe.done > lost.done)
})
test('8: a bad slip is tried exactly three times', () => {
  const s = run(make(8), 90)
  assert.ok(s.odd.length >= 2 && s.odd.every((x) => x.bad && x.tries === 3))
  assert.equal(s.ready.some((r) => s.odd.some((x) => x.id === r.id)), false)
})
test('each slip is counted in every scene', () => {
  for (const cfg of [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim])]) run(new Sim(cfg), 60, (s) => assert.equal(all(s), s.count))
})
test('types: the order is wrong in the plain queue, right in the strict one, and a big slip stops the strict one', () => {
  const [plain, strict] = [run(type('plain', 'bad'), 90), run(type('strict', 'good'), 90)]
  assert.ok(plain.wrong >= 6 && strict.wrong === 0 && strict.done >= 12)
  let idle = 0
  run(type('strict', 'bad'), 90, (s) => { if (s.waiting >= 2 && s.staff.some((w) => w.at === 'idle')) idle++ })
  assert.ok(idle > 25 * 60, `${idle / 60}`)
})
test('types: urgent slips pass the others, and too many of them stop the others', () => {
  const good = run(type('first', 'good'), 90)
  assert.ok(good.started.some((x) => x.over))
  const bad = type('first', 'bad')
  run(bad, 90)
  assert.ok(bad.oldest((x) => !x.urgent) > 40 && bad.oldest((x) => x.urgent) < 15)
})
test('types: no slip starts before its time, and many at the same time start late', () => {
  for (const day of ['good', 'bad']) run(type('later', day), 90, (s) => s.started.forEach((x) => assert.ok(x.late >= 0)))
  assert.ok(run(type('later', 'good'), 90).started.every((x) => x.late < 0.6))
  let late = 0
  run(type('later', 'bad'), 90, (s) => { late = Math.max(late, ...s.started.map((x) => x.late)) })
  assert.ok(late > 10)
})

const wait = (s, seconds, each) => run(s, seconds, each)
test('try it: each message says what the picture shows', () => {
  const s = new Sim(tryIt.sim)
  wait(s, 15)
  assert.equal(s.mood, 'calm')
  s.set({ rate: 30 })
  assert.equal(s.mood, 'grows')
  const before = s.waiting
  wait(s, 25)
  assert.ok(s.waiting > before + 5)
  s.set({ workers: 3, rate: 10 })
  assert.equal(s.mood, 'empties')
  wait(s, 45)
  assert.ok(s.waiting <= 1 && s.mood === 'calm')
  s.sendHome()
  wait(s, 8, (x) => { if (!x.armed && x.staff.some((w) => w.at === 'home') && x.news) assert.equal(x.mood, x.time < x.news.until ? 'saved' : 'calm') })
  wait(s, 20)
  assert.equal(s.lost, 0)
  s.set({ keep: false })
  wait(s, 8)
  s.sendHome()
  wait(s, 10)
  assert.equal(s.lost, 1)
  s.set({ box: false })
  s.addBad()
  assert.equal(s.mood === 'round' || s.mood === 'lost', true)
  wait(s, 30)
  assert.equal(s.odd.length, 0)
  assert.equal(s.mood, 'round')
  s.set({ box: true })
  wait(s, 15)
  assert.ok(s.odd.length === 1 && s.mood === 'calm')
  s.set({ workers: 0 })
  assert.equal(s.mood, 'nobody')
  wait(s, 20)
  assert.ok(s.waiting >= 3 && s.staff.every((w) => !w.slip))
})
test('try it: with random clicks, each message stays long enough and nothing gets lost in secret', () => {
  const chance = (n) => Math.floor(Math.random() * n)
  const used = new Set()
  for (let round = 0; round < 40; round++) {
    const s = new Sim(tryIt.sim)
    let since = 0
    let mood = s.mood
    const look = (clicked) => (x) => {
      if (x.mood === mood) return
      const stayed = x.time - since
      // The worker who was sent home leaves a little after the click, and that news must come at once.
      const news = x.mood === 'lost' || x.mood === 'saved'
      assert.ok(news || clicked.at >= since || stayed > 1.9, `${mood} was gone after ${stayed.toFixed(1)}s, then ${x.mood}`)
      mood = x.mood
      used.add(mood)
      since = x.time
    }
    for (let k = 0; k < 14; k++) {
      const clicks = [() => s.set({ rate: 4 + chance(14) * 2 }), () => s.set({ workers: chance(4) }), () => s.set({ keep: !s.keep }), () => s.set({ box: !s.box }), () => s.addBad(), () => { if (s.workers && !s.armed) s.sendHome() }]
      clicks[chance(clicks.length)]()
      run(s, 1 + chance(12), look({ at: s.time }))
      assert.equal(all(s), s.count)
      assert.ok(moods[s.mood])
    }
  }
  assert.ok(used.size >= 7, [...used].join(' '))
})
test('everything stays inside the picture, and the tray has room for every slip', () => {
  const scenes = [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim]), tryIt.sim]
  for (const cfg of scenes) for (const tall of [false, true]) {
    run(new Sim(cfg), 60, (s) => {
      const L = layout(tall, s)
      const [w, h] = L.box
      if (!s.rate) assert.ok(s.tray.length <= mostSlips(L))
      for (const p of [...slipsIn(s, L), ...s.staff.map((x) => held(s, L, x)).filter(Boolean)]) assert.ok(p.x > 20 && p.x < w - 20 && p.y > 12 && p.y < h - 12, `${p.x} ${p.y}`)
      for (const c of s.out) assert.ok(Number.isFinite(home(L, c).x))
    })
  }
})
test('a slip always has the number of its customer, also after people give up', () => {
  for (const cfg of [steps[0].sim, steps[2].sim, tryIt.sim]) {
    const s = new Sim(cfg)
    run(s, 90, (x) => { for (const w of x.staff) if (w.slip) assert.equal(w.slip.id, w.slip.who); if (!x.queue && x.desk?.waits) assert.equal(x.staff[0].slip.id, x.line[0].id) })
    s.addBad()
    run(s, 20, (x) => { const ids = x.tray.map((y) => y.id); assert.equal(new Set(ids).size, ids.length) })
  }
})
test('try it: the message about a worker who went home is true, also when the switch was turned in the middle', () => {
  for (const keep of [true, false]) for (let wait = 1; wait < 14; wait += 0.31) {
    const s = new Sim({ ...tryIt.sim, keep })
    run(s, wait)
    s.set({ keep: !keep })
    s.sendHome()
    const lost = s.lost
    while (s.armed) s.step(1 / 60)
    assert.equal(s.mood, s.lost > lost ? 'lost' : 'saved')
  }
})
test('try it: after the last worker is gone, a new worker does not go home at once', () => {
  const s = new Sim(tryIt.sim)
  s.set({ workers: 0 })
  s.armed = true
  run(s, 5)
  s.set({ workers: 1 })
  run(s, 30, (x) => assert.ok(x.staff.every((w) => w.at !== 'home')))
})
