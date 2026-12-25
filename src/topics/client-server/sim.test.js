import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ALONE, Sim, TRAVEL } from './sim.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const make = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('1 and 2: one kitchen is much faster than cooking alone', () => {
  const alone = run(make(1), 90)
  const shared = run(make(2), 90)
  assert.ok(alone.averageTime >= ALONE - 0.1)
  assert.ok(shared.averageTime * 2 < alone.averageTime, `${shared.averageTime} ${alone.averageTime}`)
  assert.ok(shared.done > alone.done)
})
test('3: an answer goes out only after a question, never more answers than questions', () => {
  run(make(3), 90, (s) => {
    assert.ok(s.done + s.trips.length <= s.asked)
    if (!s.clients.some((c) => c.busy)) assert.ok(!s.nodes[0].busy && !s.trips.length)
  })
})
test('5: the changed order is refused every time, and nobody else is', () => {
  const sim = run(make(5), 90, (s) => {
    assert.equal(s.clients[1].has, null)
    assert.ok(s.clients[0].failed === '' && s.clients[2].failed === '')
  })
  assert.ok(sim.refused > 10)
  assert.equal(sim.lost, 0)
})
test('6: every order visits the second place before the answer goes home', () => {
  const been = new Set()
  run(make(6), 90, (s) => s.trips.forEach((r) => {
    if (r.phase === 'make' && r.at === 1) been.add(r.id)
    if (r.phase === 'back') assert.ok(been.has(r.id))
    if (r.ready) assert.ok(been.has(r.id)) // the kitchen cooks only after the batter has come
  }))
  assert.ok(been.size > 15)
})
test('7: one client that leaves stops nobody, but a closed kitchen stops everybody', () => {
  let left = 0
  let closed = 0
  let nothing = null // for each table: how often it got nothing since the kitchen closed
  let before = []
  run(make(7), 27 * 6, (s, t) => {
    if (t > 5 && t < 11.5) { left++; assert.ok(s.nodes[0].on && !s.clients[1].on && s.lost === 0) }
    if (!s.nodes[0].on) {
      nothing ??= { since: t, times: s.clients.map(() => 0) }
      s.clients.forEach((c, i) => {
        if (c.failed === 'none' && before[i].failed !== 'none') nothing.times[i]++
        // An answer that was already on its way may still arrive. After that, no food comes.
        if (c.has && !before[i].has) assert.ok(t - nothing.since <= TRAVEL + 0.05, `food ${t - nothing.since}s after closing`)
      })
    } else if (nothing) {
      assert.ok(nothing.times.every((n) => n > 0), `${nothing.times}`)
      closed++
      nothing = null
    }
    before = s.clients.map((c) => ({ ...c }))
  })
  assert.ok(left > 300)
  assert.equal(closed, 6)
})
test('8: five tables are served without long waits', () => {
  const sim = run(make(8), 90)
  assert.equal(sim.lost, 0)
  assert.ok(sim.averageTime < 3.5, `${sim.averageTime}`)
})
test('two and three: the same busy day has a shorter line with a counter in between', () => {
  const two = run(type('two', 'bad'), 90)
  const three = run(type('three', 'good'), 90)
  assert.ok(two.averageTime > three.averageTime * 1.3, `${two.averageTime} ${three.averageTime}`)
  assert.ok(three.done > two.done * 1.3, `${three.done} ${two.done}`)
})
test('thin: a slow road makes every answer slow', () => {
  assert.ok(run(type('thin', 'bad'), 60).averageTime > run(type('thin', 'good'), 60).averageTime * 2.5)
})
test('thick: the kitchen is asked once for each table, and never again', () => {
  const sim = type('thick', 'good')
  const kits = new Set()
  run(sim, 60, (s) => s.trips.forEach((r) => kits.add(r.id)))
  assert.equal(kits.size, 3)
  assert.equal(sim.lost, 0)
  assert.ok(sim.done > 15)
})

test('try it: starts well, and every message can be reached', () => {
  const seen = new Set()
  const sim = run(new Sim(tryIt.sim), 20)
  seen.add(sim.mood)
  assert.equal(sim.mood, 'good')
  assert.equal(sim.lost, 0)
  sim.setClients(5); seen.add(sim.mood)
  sim.setClients(3); sim.setCheater(true); seen.add(sim.mood)
  sim.setCheater(false); sim.leave(1); seen.add(sim.mood)
  sim.leave(0); sim.leave(2); seen.add(sim.mood)
  sim.come(0); sim.come(1); sim.come(2); sim.turnOff(); seen.add(sim.mood)
  sim.setAlone(true); seen.add(sim.mood)
  assert.deepEqual([...seen].sort(), ['alone', 'cheat', 'crowd', 'empty', 'good', 'left', 'off'])
})
test('try it: too many tables really make a line and longer waits', () => {
  const few = run(new Sim(tryIt.sim), 60)
  const many = new Sim({ ...tryIt.sim, clients: 5 })
  let line = 0
  run(many, 60, (s, t) => { if (t > 10 && s.nodes[0].queue.length) line++ })
  assert.equal(many.mood, 'crowd')
  assert.ok(line / 3000 > 0.9, `${line / 3000}`)
  assert.ok(many.averageTime > few.averageTime * 1.2, `${many.averageTime} ${few.averageTime}`)
})
test('try it: when each table cooks for itself, a closed kitchen does not matter, also for a new table', () => {
  const sim = new Sim(tryIt.sim)
  run(sim, 5)
  sim.setAlone(true)
  sim.turnOff()
  sim.setClients(5)
  run(sim, 30)
  assert.equal(sim.lost, 0)
  assert.equal(sim.trips.length, 0)
  assert.ok(sim.clients.every((c) => c.has === 'own' || c.cooking > 0))
})
test('try it: the message changes only when the learner changes something', () => {
  const sim = new Sim(tryIt.sim)
  const changes = [(s) => s.setClients(5), (s) => s.setCheater(true), (s) => s.turnOff(), (s) => s.turnOn(), (s) => s.leave(2), (s) => s.setAlone(true), (s) => s.come(2), (s) => s.setAlone(false), (s) => s.setClients(1)]
  for (const change of changes) {
    change(sim)
    const { mood } = sim
    run(sim, 20, (s) => assert.equal(s.mood, mood))
  }
})
test('try it: any order of changes never gets stuck', () => {
  const sim = new Sim(tryIt.sim)
  const pick = (n) => Math.floor(Math.random() * n)
  for (let k = 0; k < 400; k++) {
    const i = pick(sim.clients.length)
    ;[() => sim.setClients(1 + pick(5)), () => (sim.nodes[0].on ? sim.turnOff() : sim.turnOn()), () => sim.setAlone(!sim.alone),
      () => sim.setCheater(sim.cheater < 0), () => (sim.clients[i].on ? sim.leave(i) : sim.come(i))][pick(5)]()
    run(sim, Math.random() * 2)
  }
  sim.turnOn(); sim.setAlone(false); sim.setCheater(false); sim.setClients(3)
  sim.clients.forEach((c, i) => { if (!c.on) sim.come(i) })
  run(sim, 15)
  const { done } = sim
  run(sim, 15)
  assert.ok(sim.done - done > 5)
  assert.ok(sim.clients.every((c) => !c.failed))
})
test('try it: a changed price is refused soon after the learner turns it on', () => {
  for (let k = 0; k < 20; k++) {
    const sim = run(new Sim({ ...tryIt.sim, clients: 4 }), 10 + Math.random() * 5)
    sim.setCheater(true)
    run(sim, 9.5, (s) => assert.equal(s.clients[0].has, null))
    assert.ok(sim.refused > 0)
  }
})
