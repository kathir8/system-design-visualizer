import { test } from 'node:test'
import assert from 'node:assert/strict'
import { order, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const step = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)

test('1: the tailor remembers all day, and nothing after the night', () => {
  let most = 0
  run(step(1), 60, (s) => {
    most = Math.max(most, s.lines.length)
    if (s.dark > 0 || s.batch === 1) assert.equal(s.lines.length, 0)
  })
  assert.equal(most, 3)
})
test('2 and 3: slips need many looks and a long line, the register needs one look and no line', () => {
  let line = 0
  const slips = run(step(2), 90)
  const register = run(step(3), 90, (s) => { line = Math.max(line, s.queue.length) })
  assert.ok(slips.averageLooks > 3)
  assert.ok(slips.averageTime > register.averageTime * 4)
  assert.equal(register.averageLooks, 1)
  assert.ok(line <= 1)
})
test('2: everybody gets the slip with their own name, and no slip is ever lost', () => {
  run(step(2), 60, (s) => {
    assert.deepEqual(s.lines.map((o) => o.no).sort(), [1, 2, 3, 4, 5, 6, 7, 8])
    const d = s.desks[0]
    if (d.who && d.stage === 'tell') assert.equal(d.looks.at(-1), `line:${d.who.ask.no}`)
  })
})
test('no two orders look the same, so a name and a dress are enough to find a slip', () => {
  const all = Array.from({ length: 20 }, (_, i) => order(i + 1)).map((o) => o.name + o.dress)
  assert.equal(new Set(all).size, 20)
})
test('5: Ravi and Anu are sent away first, and then their orders are written down', () => {
  const said = []
  run(step(5), 20, (s) => s.people.filter((p) => p.reply).forEach((p) => { if (!said.some((x) => x.id === p.id)) said.push({ id: p.id, ok: p.reply.ok, why: p.reply.why }) }))
  assert.deepEqual(said.slice(0, 5).map((x) => x.why ?? 'ok'), ['ok', 'size', 'name', 'ok', 'ok'])
})
test('6: the second person always reads the number of the first', () => {
  const sim = run(step(6), 90)
  const added = sim.lines.reduce((n, o) => n + o.many - 1, 0)
  assert.equal(added, sim.done)
  assert.ok(sim.done > 15)
})
test('7: the light goes out only while a line is half written, and that line gets its number once', () => {
  let cuts = 0
  let before = 0
  const sim = run(step(7), 90, (s) => {
    if (s.dark > 0 && before === 0) { cuts++; assert.ok(s.desks[0].crossed) }
    before = s.dark
  })
  assert.ok(cuts >= 4)
  assert.equal(new Set(sim.lines.map((o) => o.no)).size, sim.lines.length)
})
test('8: old and new orders, and questions, all in one busy minute', () => {
  const kinds = new Set()
  const sim = run(step(8), 60, (s) => s.people.forEach((p) => kinds.add(p.ask.do)))
  assert.deepEqual([...kinds].sort(), ['add', 'find', 'newest'])
  assert.ok(sim.done > 60)
})
test('nobody asks for a line that is not on the open page', () => {
  for (const s of [step(3), step(8), new Sim({ ...tryIt.sim, store: 'register', lines: 20 })]) {
    run(s, 90, (sim) => sim.looking.forEach((id) => assert.ok(sim.page.some((o) => `line:${o.no}` === id), id)))
  }
})
test('nobody disappears: who comes in also goes out', () => {
  for (const scene of [...steps, ...allTypes.flatMap((t) => [t.good, t.bad])]) {
    const sim = run(new Sim(scene.sim), 60)
    const inside = sim.people.filter((p) => !p.reply).length
    assert.equal(sim.asked, sim.done + sim.lost + sim.refused + sim.wrong + inside)
  }
})

// Try it yourself: every message must be true for whatever the learner has set.
const each = (fn) => { for (const store of ['head', 'slips', 'register']) for (const lines of [5, 20]) for (const rate of [4, 12, 25]) for (const night of [false, true]) {
  const sim = new Sim(tryIt.sim)
  sim.setStore(store); sim.setLines(lines); sim.setPerMinute(rate)
  if (night) { sim.sleep(); while (sim.dark > 0) { assert.equal(sim.mood, 'night'); sim.step(1 / 60) } }
  fn(sim, `${store} ${lines} ${rate} ${night}`)
} }
test('try it: the message is true, and it does not change by itself', () => {
  each((sim, name) => {
    const mood = sim.mood
    let most = 0
    let sum = 0
    let count = 0
    run(sim, 60, (s) => {
      assert.equal(s.mood, mood, name)
      if (s.time < 30) return
      most = Math.max(most, s.queue.length); sum += s.queue.length; count++
    })
    if (moods[mood].ok) {
      assert.equal(sim.lost, 0, name)
      assert.ok(most <= 2, `${name}: ${most} people wait, but the message is green`)
    }
    if (mood === 'forgot') assert.equal(sim.done, 0, name)
    if (mood === 'slow') assert.ok(sum / count > 2.5, `${name}: only ${sum / count} wait`)
  })
})
test('try it: a change in the middle of the night does not undo the night', () => {
  for (const [store, mood] of [['head', 'forgot'], ['register', 'safe']]) {
    const sim = new Sim(tryIt.sim)
    sim.setStore(store); run(sim, 5); sim.sleep(); run(sim, 1); sim.setPerMinute(25)
    assert.equal(sim.mood, mood)
    run(sim, 20)
    assert.equal(sim.mood, mood)
    if (store === 'head') assert.equal(sim.done, 0)
    else assert.equal(sim.lost, 0)
    // Another store, or another number of orders, is a new start.
    sim.sleep(); run(sim, 1); sim.setLines(20)
    assert.equal(sim.mood, store === 'head' ? 'head' : 'good')
    run(sim, 20)
    assert.equal(sim.lost, 0)
  }
})
test('try it: the learner can break it and fix it', () => {
  const sim = new Sim(tryIt.sim)
  assert.equal(sim.mood, 'head')
  run(sim, 10); sim.sleep()
  assert.equal(sim.mood, 'night') // nothing is said about the morning before it comes
  run(sim, 12)
  assert.equal(sim.mood, 'forgot')
  assert.ok(sim.lost > 0)
  sim.setStore('register'); run(sim, 5); sim.sleep(); run(sim, 20)
  assert.equal(sim.mood, 'safe')
  assert.ok(sim.people.every((p) => !p.reply || p.reply.ok))
})

test('6: Meena and Ravi only change orders of their own family', () => {
  const sim = new Sim(steps[5].sim)
  for (let i = 0; i < 90 * 60; i++) sim.step(1 / 60)
  const changed = sim.lines.filter((o) => o.many > 1).map((o) => o.name)
  assert.ok(changed.length >= 3)
  assert.ok(changed.every((n) => n === 'Meena' || n === 'Ravi'), changed.join())
})

test('a counter stays empty for a moment before the next person comes, and no order is written twice', () => {
  for (const { sim: cfg, title } of steps) {
    const sim = new Sim(cfg)
    const left = sim.desks.map(() => null) // when the last person went away
    const who = sim.desks.map(() => null)
    for (let i = 0; i < 90 * 60; i++) {
      sim.step(1 / 60)
      sim.desks.forEach((d, k) => {
        if (d.who === who[k]) return
        if (d.who && left[k] !== null) assert.ok((i - left[k]) / 60 > 0.25, title)
        if (!d.who) left[k] = i
        else assert.equal(who[k], null, title)
        who[k] = d.who
      })
      assert.equal(new Set(sim.lines.map((o) => o.no)).size, sim.lines.length, title)
    }
  }
})
