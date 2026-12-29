import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { steps, tryIt } from './content.js'
import { covered, layout, positions } from './layout.js'
import { allTypes } from './types.js'

const make = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('1 and 2: with a number people are much faster than with only a name', () => {
  const search = run(make(1), 90)
  const number = run(make(2), 90)
  assert.ok(search.averageTime > number.averageTime * 1.7, `${search.averageTime} ${number.averageTime}`)
  assert.equal(search.lost + number.lost, 0)
})
test('3: only the home with the wrong number gets nothing', () => {
  const sim = run(make(3), 90, (s) => {
    assert.equal(s.homes[1].has, null)
    assert.ok(!s.homes[0].failed && !s.homes[2].failed)
  })
  assert.ok(sim.lost > 10 && sim.done > sim.lost)
})
test('4 and 5: nobody walks before the desk has given the number, and the offices are asked in order', () => {
  for (const n of [4, 5]) {
    const seen = new Map()
    run(make(n), 90, (s) => s.trips.forEach((r) => {
      const list = seen.get(r.id) ?? []
      const now = r.phase === 'out' ? `out${r.office}` : r.phase
      if (list.at(-1) !== now) seen.set(r.id, [...list, now])
    }))
    const whole = [...seen.values()].filter((l) => l.at(-1) === 'back')
    assert.ok(whole.length > 12)
    for (const l of whole) {
      assert.ok(l.indexOf('tell') < l.indexOf('go') && l.indexOf('tell') > 0, l.join())
      if (n === 5) assert.deepEqual(l.filter((p) => p.startsWith('out')), ['out0', 'out1', 'out2'])
    }
  }
})
test('6: a note makes the desk many times faster, and it is wiped again and again', () => {
  const sim = make(6)
  let wiped = 0
  let had = false
  run(sim, 90, (s) => {
    const has = s.desk.notes.size > 0
    if (had && !has) wiped++
    had = has
  })
  assert.ok(wiped >= 2, `${wiped}`)
  assert.ok(sim.answers.filter((a) => a.note).length > sim.answers.filter((a) => !a.note).length)
})
test('7: works, then breaks, then works again, in every round', () => {
  for (let k = 0; k < 10; k++) {
    let story = ''
    run(make(7), 44.5, (s) => {
      const note = s.desk.notes.get('cakes')
      const now = s.shopNumber === 24 ? (s.done ? 'a' : '') : note?.no === 24 && s.lost ? 'b' : note?.no === 37 && s.homes.every((h) => h.has || h.busy) ? 'c' : ''
      if (now && story.at(-1) !== now) story += now
    })
    assert.equal(story, 'abc')
  }
})
test('8: everybody gets what they asked for', () => {
  const sim = run(make(8), 90, (s) => s.homes.forEach((h) => assert.ok(!h.has || h.has === h.want)))
  assert.equal(sim.lost, 0)
})
test('public: the real customers wait much longer when pranksters come', () => {
  assert.ok(run(type('public', 'bad'), 60).averageTime > run(type('public', 'good'), 60).averageTime * 1.6)
})
test('dynamic: the numbers of the guests change each day, and no two guests have the same', () => {
  const tags = new Set()
  run(type('dynamic', 'good'), 90, (s) => {
    assert.equal(new Set(s.homes.map((h) => h.tag)).size, 3)
    tags.add(s.homes.map((h) => h.tag).join())
  })
  assert.ok(tags.size > 5)
})
test('cname: the desk needs longer for a name that points to another name', () => {
  const sim = type('cname', 'good')
  let direct = 0
  let twice = 0
  run(sim, 60, (s) => { const a = s.answers.at(-1); if (a?.seconds > 0.6) twice++; else if (a) direct++ })
  assert.ok(direct > 0 && twice > 0)
})

test('try it: starts well, and every message can be reached', () => {
  const seen = []
  const sim = run(new Sim(tryIt.sim), 12)
  assert.equal(sim.lost, 0)
  seen.push(sim.mood)
  sim.tryMove(1); seen.push(sim.mood)
  sim.setBy('number'); seen.push(sim.mood)
  sim.tryMove(0); run(sim, 6); seen.push(sim.mood)
  sim.turnDesk(false); seen.push(sim.mood)
  sim.setBy('name'); seen.push(sim.mood)
  assert.deepEqual(seen, ['good', 'old', 'stuck', 'number', 'alone', 'closed'])
})
test('try it: an old note is seen long enough, and a wiped one helps at once', () => {
  for (let k = 0; k < 40; k++) {
    const sim = run(new Sim(tryIt.sim), 5 + Math.random() * 25)
    const note = sim.desk.notes.size
    sim.tryMove(1)
    if (!note) continue
    run(sim, 7.5, (s) => assert.equal(s.mood, 'old'))
    assert.ok(sim.lost > 0)
    if (k % 2) sim.wipe()
    else run(sim, 14)
    assert.ok(['good', 'late'].includes(sim.mood))
    run(sim, 14, green)
    assert.equal(sim.mood, 'good')
    const { lost } = sim
    run(sim, 20)
    assert.equal(sim.lost, lost)
  }
})
// A green message never stands beside a red face or a red cross on the road.
const calm = ['good', 'number', 'alone']
const green = (s) => assert.ok(!calm.includes(s.mood) || (s.homes.every((h) => !h.failed) && s.trips.every((r) => r.phase !== 'back' || r.got)))
// Looks at the message like a learner does. A click may change it at any time. If it changes by itself,
// it must have been there long enough to read.
const reader = (sim) => {
  const seen = [{ mood: sim.mood, since: sim.time }]
  const look = (clicked) => {
    const { mood, since } = seen.at(-1)
    if (sim.mood === mood) return
    if (!clicked) assert.ok(sim.time - since > 3.9, `"${mood}" was there for only ${(sim.time - since).toFixed(2)}s`)
    seen.push({ mood: sim.mood, since: sim.time })
  }
  return {
    click: (fn) => { fn(sim); look(true) },
    wait: (seconds) => run(sim, seconds, (s) => { green(s); look(false) }),
    seen: () => seen.map((x) => x.mood),
  }
}
const away = (s) => s.tryMove(1)
const home = (s) => s.tryMove(0)
const number = (s) => s.setBy('number')
test('try it: after a repair the message waits for the people who started before', () => {
  const orders = [
    [[away], (s) => s.wipe()], [[(s) => s.wipe(), away], () => {}], [[(s) => s.turnDesk(false)], (s) => s.turnDesk(true)],
    [[away], home], [[number, away], home], [[number, (s) => s.turnDesk(false), away], home],
  ]
  for (const [breaks, repair] of orders) for (const pause of [0.5, 3, 6, 12]) for (let k = 0; k < 8; k++) {
    const sim = run(new Sim(tryIt.sim), 5 + Math.random() * 25)
    const eye = reader(sim)
    breaks.forEach((b) => eye.click(b)); eye.wait(pause)
    eye.click(repair)
    const before = eye.seen().length
    // If the desk had already written the new door, moving back makes that note old, and it has to end first.
    const more = sim.mood === 'old' ? 2 : 1
    eye.wait(32)
    assert.ok(eye.seen().length - before <= more && calm.includes(sim.mood), eye.seen().join(' > '))
  }
})
test('try it: any clicks in any order, and every message can be read', () => {
  const pick = (n) => Math.floor(Math.random() * n)
  const clicks = [
    (s) => s.tryMove(pick(2)), (s) => s.setBy(pick(2) ? 'name' : 'number'), (s) => s.turnDesk(!s.desk.on),
    (s) => s.wipe(), (s) => s.setHomes(1 + pick(4)),
  ]
  for (let k = 0; k < 150; k++) {
    const eye = reader(new Sim(tryIt.sim))
    for (let i = 0; i < 25; i++) { eye.click(clicks[pick(5)]); eye.wait(Math.random() * (i % 3 ? 3 : 14)) }
  }
})
test('try it: from the name to a saved number and back, as the page asks', () => {
  for (let k = 0; k < 150; k++) {
    const eye = reader(run(new Sim(tryIt.sim), 5 + Math.random() * 25))
    eye.click(away); eye.wait(2 + Math.random() * 7)
    eye.click(number); eye.wait(2 + Math.random() * 9)
    eye.click((s) => s.setBy('name')); eye.wait(32)
    assert.equal(eye.seen().at(-1), 'good')
  }
})
test('try it: quick clicks never make a message flash or a wrong one', () => {
  for (let k = 0; k < 200; k++) {
    const sim = run(new Sim(tryIt.sim), 5 + Math.random() * 25)
    const eye = reader(sim)
    if (k % 2) { eye.click(number); eye.wait(5) }
    eye.click(away); eye.wait(6)
    eye.click(home); eye.wait(Math.random() * 4)
    eye.click(away); eye.wait(Math.random() * 2)
    const was = sim.mood
    eye.click(home)
    assert.ok(sim.unsettled || sim.mood !== 'late' || was === 'late', 'nobody has a problem, but the message says so')
    eye.wait(32)
    assert.ok(calm.includes(sim.mood))
  }
})
test('try it: each message is true for the picture', () => {
  const after = (fn) => { const s = run(new Sim(tryIt.sim), 10); fn(s); run(s, 12); const { lost, done } = s; run(s, 20); return { lost: s.lost - lost, done: s.done - done, mood: s.mood } }
  const closed = after((s) => s.turnDesk(false))
  assert.ok(closed.mood === 'closed' && closed.done === 0 && closed.lost > 3)
  const alone = after((s) => { s.turnDesk(false); s.setBy('number') })
  assert.ok(alone.mood === 'alone' && alone.lost === 0 && alone.done > 3)
  const stuck = after((s) => { s.setBy('number'); s.tryMove(1) })
  assert.ok(stuck.mood === 'stuck' && stuck.done === 0 && stuck.lost > 3)
})
test('6: after the wipe the desk rests, and only the next call makes it ask again', () => {
  const quiet = (s) => s.homes.forEach((h) => { if (!h.busy) h.next = Infinity })
  const sim = run(make(6), 10)
  assert.ok(sim.desk.notes.has('cakes'))
  quiet(sim)
  run(sim, 30, quiet)
  assert.ok(!sim.desk.notes.has('cakes') && !sim.trips.length)
  run(sim, 20, (s) => assert.ok(!s.desk.busy && !s.desk.notes.has('cakes')))
  const asked = new Set()
  sim.homes[1].next = sim.time
  run(sim, 12, (s) => { if (s.desk.busy?.phase === 'out') asked.add(s.desk.busy.office); quiet(s) })
  assert.deepEqual([...asked], [0, 1, 2])
  assert.equal(sim.desk.notes.get('cakes').no, 24)
})
test('try it: any order of changes never gets stuck', () => {
  const sim = new Sim(tryIt.sim)
  const pick = (n) => Math.floor(Math.random() * n)
  for (let k = 0; k < 500; k++) {
    ;[() => sim.setHomes(1 + pick(4)), () => sim.turnDesk(!sim.desk.on), () => sim.tryMove(pick(2)), () => sim.setBy(pick(2) ? 'name' : 'number'), () => sim.wipe()][pick(5)]()
    run(sim, Math.random() * 2)
  }
  sim.turnDesk(true); sim.setBy('name'); sim.setHomes(4); sim.wipe()
  run(sim, 15)
  const { done, lost } = sim
  run(sim, 15)
  assert.ok(sim.done - done > 5)
  assert.equal(sim.lost, lost)
  assert.ok(sim.homes.every((h) => !h.failed))
})

test('two numbers never lie on each other, and a number is hidden only while somebody passes', () => {
  const all = [...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]]), ['try it', tryIt.sim]]
  for (const [name, cfg] of all) for (const tall of [false, true]) for (const skin of ['shop', 'computer']) {
    let before = new Map()
    let hidden = 0
    let papers = 0
    run(new Sim(cfg), 60, (s, at) => {
      before = positions(s, layout(tall, s), before, true)
      const behind = covered(s.trips, before, skin)
      const seen = s.trips.filter((r) => r.phase !== 'back' && !behind.has(r.id) && before.has(r.id)).map((r) => ({ y: before.get(r.id).y, x: before.get(r.id).x + (skin === 'shop' && ['go', 'line', 'serve'].includes(r.phase) ? 17 : 0) }))
      hidden += behind.size
      papers += behind.size + seen.length
      seen.forEach((a, i) => seen.slice(i + 1).forEach((b) => { if (Math.abs(a.x - b.x) < 19 && Math.abs(a.y - b.y) < 16) assert.fail(`${name} ${tall ? 'phone' : 'laptop'} ${at.toFixed(1)}s: two numbers in one place`) }))
    })
    assert.ok(hidden < papers * 0.2, `${name} ${tall ? 'phone' : 'laptop'}: ${hidden} of ${papers} numbers are hidden`)
  }
})
