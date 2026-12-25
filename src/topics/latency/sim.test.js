import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FAR, LONG, PEOPLE, Sim, WINDOW } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const step = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const scenes = [...steps, tryIt, ...allTypes.flatMap((t) => [t.good, t.bad])]
const near = (a, b, by = 0.1) => assert.ok(Math.abs(a - b) <= by, `${a} is not near ${b}`)

test('nothing gets lost: every bundle is on the way, in the shop, or back', () => {
  for (const s of scenes) {
    run(new Sim(s.sim), 60, (sim) => {
      assert.equal(sim.asked, sim.done + sim.trips.length)
      assert.equal(sim.lost, 0)
    })
  }
})
test('the four parts together are the time that a clock would show', () => {
  for (const s of scenes) {
    const sim = new Sim(s.sim)
    const began = new Map()
    run(sim, 60, () => {
      const here = new Set(sim.trips.map((t) => t.id))
      for (const [id, t] of began) if (!here.has(id)) { near(Object.values(t.parts).reduce((a, b) => a + b), sim.time - t.began, 0.12); began.delete(id) }
      sim.trips.forEach((t) => began.set(t.id, t))
    })
  }
})
test('one place never has more clothes than it can take', () => {
  for (const s of scenes) run(new Sim(s.sim), 60, (sim) => sim.stations.forEach((p) => assert.ok(p.kind === 'table' ? p.items.length <= 1 : p.items.reduce((n, t) => n + t.pieces, 0) <= p.size)))
})
test('the rope holds exactly what was finished in the last 10 seconds, and it all fits', () => {
  for (const s of scenes) {
    run(new Sim(s.sim), 90, (sim) => {
      assert.ok(sim.rope.every((r) => sim.time - r.at < WINDOW))
      assert.ok(sim.rate() <= 30, `${sim.rate()} do not fit`)
    })
  }
})
test('the pile always fits in the picture', () => {
  for (const s of scenes) run(new Sim(s.sim), 90, (sim) => assert.ok(sim.queue.length <= 30))
})
test('1 and 2: only the road changes, not the ironing', () => {
  const [far, close] = [run(step(1), 60), run(step(2), 60)]
  near(far.partsOf().work, close.partsOf().work)
  near(far.partsOf().road, 2 * FAR)
  assert.ok(close.averageTime < far.averageTime / 2)
})
test('3, 4 and 5: the same shirts come each time', () => {
  assert.deepEqual(steps[2].sim.homes, steps[3].sim.homes)
  assert.deepEqual(steps[2].sim.homes, steps[4].sim.homes)
})
test('5: the machine finishes as many as three people, but each shirt is away longer', () => {
  const [three, machine] = [step(4), step(5)].map((sim) => { run(sim, 20); const from = sim.done; run(sim, 80); return { rate: (sim.done - from) / 80, time: sim.averageTime } })
  near(three.rate, machine.rate, 0.12)
  assert.ok(machine.time > three.time * 1.3)
})
test('6: at least nine of ten are quick, and the slowest is always a saree', () => {
  const sim = step(6)
  run(sim, 15)
  run(sim, 75, (s) => {
    const last = s.lastOf()
    assert.ok(last.filter((r) => r.seconds < 5).length >= last.length * 0.9)
    assert.equal(s.slowest.who, 2)
  })
})
test('types: only the part that the bad day is about grows', () => {
  for (const [id, part] of [['road', 'road'], ['count', 'hand'], ['line', 'wait'], ['work', 'work']]) {
    const [good, bad] = ['good', 'bad'].map((day) => run(type(id, day), 60).partsOf())
    for (const p of ['road', 'hand', 'wait', 'work']) if (p === part) assert.ok(bad[p] > good[p] + 2.5, `${id} ${p}`); else near(bad[p], good[p], 0.5)
  }
})

// "Try it yourself"
const fresh = (seconds = 15) => run(new Sim(tryIt.sim), seconds)
const all = []
for (const far of [false, true]) for (const kind of ['cotton', 'silk']) for (let people = 1; people <= PEOPLE; people++) for (let send = 3; send <= 27; send += 3) all.push({ far, kind, people, send })
const set = (sim, { far, kind, people, send }) => { sim.setFar(far); sim.setClothes(kind); sim.setPeople(people); sim.setSend(send); return sim }

test('the time always fits in the time bar', () => {
  for (const c of scenes) {
    run(new Sim(c.sim), 90, (s) => {
      const times = s.show === 'tail' ? [s.slowest?.seconds ?? 0] : s.show === 'two' ? [0, 1].map((i) => s.averageOf(i)) : [s.averageTime]
      assert.ok(Math.max(...times) <= s.scale, `${c.title ?? ''} ${times}`)
    })
  }
  for (const c of all) run(set(new Sim(tryIt.sim), c), 60, (s) => assert.ok(s.averageTime <= s.scale))
})
test('on a good day nobody has to be sad', () => {
  for (const t of allTypes) for (let k = 0; k < 5; k++) run(new Sim(t.good.sim), 90, (s) => assert.ok(s.homes.every((h, i) => !s.sad(i)), t.id))
})
test('try it: every message can be seen, and it matches the picture after some time', () => {
  const seen = new Set()
  for (const c of all) {
    const sim = run(set(new Sim(tryIt.sim), c), 40)
    const word = sim.mood
    const where = JSON.stringify(c)
    seen.add(word)
    run(sim, 20, (s) => {
      // A shop that gets only a little too much can go from one of these to the other.
      const much = ['more', 'over', 'full']
      assert.ok(s.mood === word || (much.includes(word) && much.includes(s.mood)), where)
      if (word === 'good' || word === 'spare' || word === 'most') {
        assert.ok(s.homes.every((h, i) => !s.sad(i)), `${where}: a red face`)
        assert.ok(s.waiting <= 3, `${where}: ${s.waiting} wait`)
      }
      if (s.mood === 'over' || s.mood === 'full') assert.ok(s.queue.length >= 3 && s.partsOf().wait > 1.5, `${where}: ${s.queue.length} wait`)
      if (word === 'far') assert.ok(s.partsOf().road > s.partsOf().wait, where)
      if (word === 'slow') assert.ok(s.partsOf().work > s.partsOf().road, where)
    })
    if (word === 'more') assert.ok(c.send / sim.can > 1 && c.send / sim.can < 1.3, where)
  }
  assert.deepEqual([...Object.keys(moods)].filter((m) => !seen.has(m)), ['settling'].filter((m) => m in moods && !seen.has(m)))
})
test('try it: the largest pile fits in the picture', () => {
  for (const far of [false, true]) for (const kind of ['cotton', 'silk']) run(set(new Sim(tryIt.sim), { far, kind, people: 1, send: 27 }), 120, (s) => assert.ok(s.queue.length <= 32, `${s.queue.length}`))
})
test('try it: more people take the pile away, and the message waits for that', () => {
  const sim = fresh()
  assert.equal(sim.mood, 'good')
  sim.setSend(27)
  run(sim, 25)
  assert.equal(sim.mood, 'over')
  assert.ok(sim.waiting > 8)
  sim.setPeople(4)
  assert.equal(sim.mood, 'settling')
  let last = sim.waiting
  let words = [sim.mood]
  run(sim, 40, (s) => {
    if (s.mood !== words.at(-1)) words.push(s.mood)
    if (s.mood !== 'settling') assert.ok(s.waiting <= 4 && s.homes.every((h, i) => !s.sad(i)))
  })
  assert.ok(sim.waiting < last)
  assert.equal(words.length, 2, words.join())
})
test('try it: a message stays long enough to read it', () => {
  for (let round = 0; round < 40; round++) {
    const sim = fresh(5)
    let since = sim.time
    let word = sim.mood
    for (let k = 0; k < 6; k++) {
      const c = all[Math.floor(Math.random() * all.length)]
      const way = Math.floor(Math.random() * 4)
      if (way === 0) sim.setSend(c.send)
      else if (way === 1) sim.setPeople(c.people)
      else if (way === 2) sim.setFar(c.far)
      else sim.setClothes(c.kind)
      word = sim.mood
      since = sim.time
      run(sim, 25, (s) => {
        if (s.mood === word) return
        assert.ok(s.time - since > 2.9, `${word} stayed only ${s.time - since} seconds`)
        word = s.mood
        since = s.time
      })
      assert.notEqual(sim.mood === 'settling' && sim.time - sim.changed > 40, true)
    }
  }
})
test('try it: help always comes to an end', () => {
  for (const c of all) {
    const sim = run(set(new Sim(tryIt.sim), { ...c, people: 1, send: 27 }), 30)
    sim.setPeople(c.people)
    sim.setSend(c.send)
    for (let k = 0; k < 40 && sim.mood === 'settling'; k++) run(sim, 10) // a shop that is nearly full needs long to catch up
    assert.notEqual(sim.mood, 'settling', JSON.stringify(c))
  }
})
test('try it: a person who leaves first finishes the shirt', () => {
  const sim = fresh()
  sim.setPeople(4)
  sim.setSend(27)
  run(sim, 10)
  sim.setPeople(1)
  assert.equal(sim.people, 1)
  run(sim, 5, (s) => assert.equal(s.asked, s.done + s.trips.length))
  assert.equal(sim.stations.length, 1)
})
test('try it: a home is sad exactly when it waits too long', () => {
  const sim = set(new Sim(tryIt.sim), { far: true, kind: 'cotton', people: 4, send: 6 })
  run(sim, 30)
  assert.ok(sim.homes.every((h, i) => h.last > LONG && sim.sad(i)))
})
test('try it: shirts keep coming while somebody moves the slider', () => {
  for (const [list, wait] of [[[24, 27], 0.1], [[3, 6, 9, 12, 15, 18, 21, 24, 27, 24, 21, 18, 15, 12, 9, 6], 0.1], [[6, 9], 0.5], [[6, 9], 1]]) {
    let sent = 0
    let planned = 0
    for (let round = 0; round < 10; round++) {
      const sim = set(new Sim(tryIt.sim), { far: false, kind: 'cotton', people: 4, send: list[0] })
      run(sim, 5)
      const before = sim.asked
      for (let t = 0, i = 0; t < 20; t += wait, i++) {
        const send = list[i % list.length]
        sim.setSend(send)
        planned += (send * wait) / 10
        run(sim, wait)
      }
      sent += sim.asked - before
    }
    assert.ok(Math.abs(sent / planned - 1) < 0.1, `${list} every ${wait}s: ${sent} sent, ${planned.toFixed(0)} planned`)
  }
})
test('try it: a green message never stands beside a red face or a pile', () => {
  const calm = (sim, where) => run(sim, 120, (s) => {
    if (['good', 'spare', 'most'].includes(s.mood)) assert.ok(s.waiting <= 3 && s.homes.every((h, i) => !s.sad(i)), where)
  })
  for (const c of all.filter((c) => !c.far && c.kind === 'cotton')) calm(set(new Sim(tryIt.sim), c), JSON.stringify(c))
  // The hardest case: one person, and the change comes while the shop is already running.
  for (let round = 0; round < 80; round++) {
    const sim = fresh(5 + Math.random() * 10)
    sim.setPeople(1)
    sim.setSend(6)
    calm(sim, 'one person, changed while running')
  }
})
