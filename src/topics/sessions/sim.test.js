import { test } from 'node:test'
import assert from 'node:assert/strict'
import { COUNTERS, FREE, KEEPS, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const scenes = [...steps, tryIt, ...allTypes.flatMap((t) => [t.good, t.bad])]
const trying = (keep, counters) => {
  const sim = new Sim(tryIt.sim)
  sim.setKeep(keep)
  sim.setCounters(counters)
  return sim
}
// A row of numbers that looks like chance, but is the same in every test run.
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }

function sound(sim) {
  const at = sim.counters.filter((c) => c.at).length
  const line = sim.counters.reduce((n, c) => n + c.line.length, 0)
  assert.equal(at + line, sim.people.filter((p) => ['line', 'serve', 'look'].includes(p.phase)).length, 'everybody at a counter stands there once')
  assert.equal(new Set(sim.people.map((p) => p.id)).size, sim.people.length)
  for (const c of sim.counters) {
    if (c.closed && sim.open.length) assert.ok(!c.at && !c.line.length, 'nobody stays at a closed counter')
    if (c.closed || c.change) assert.equal(c.mind.size, 0)
    for (const n of c.mind.values()) assert.ok(n >= 0 && n <= FREE + 1)
  }
  for (const p of sim.people) assert.ok(p.cups >= 0 && p.cups <= FREE)
}

test('nobody gets lost, and nobody stands in two places', () => {
  for (const s of scenes) run(new Sim(s.sim), 90, sound)
})
test('every third tea is free only when the count was known', () => {
  for (const s of scenes) {
    const sim = run(new Sim(s.sim), 90)
    assert.ok(sim.free + sim.lost <= sim.done / (FREE + 1) + sim.people.length, 'nobody gets more than one free tea in a round')
  }
})
test('a book and a card never lose a count, whatever happens to the counters', () => {
  for (const keep of ['book', 'card']) {
    const roll = dice(7)
    const sim = trying(keep, 3)
    run(sim, 200, (s) => {
      if (roll() < 0.01) {
        const what = roll()
        if (what < 0.3) s.setCounters(1 + Math.floor(roll() * COUNTERS))
        else if (what < 0.7) { const c = s.counters[Math.floor(roll() * s.counters.length)]; if (!c.going) s.setBroken(c, !c.closed) } else s.swapAll()
      }
      sound(s)
      assert.equal(s.lost, 0)
      assert.ok(!s.forgotten)
    })
    assert.ok(sim.free > 5)
  }
})
test('with the count in the head, a second counter breaks it, and one counter repairs it', () => {
  const sim = trying('head', 2)
  run(sim, 40)
  assert.ok(sim.lost >= 3)
  assert.equal(sim.mood, 'split')
  sim.setCounters(1)
  run(sim, 30)
  const before = sim.lost
  run(sim, 40)
  assert.equal(sim.lost, before)
  assert.equal(sim.mood, 'head')
})
test('always the same counter: closing it loses its counts, and only those', () => {
  const sim = trying('same', 2)
  run(sim, 30)
  assert.equal(sim.lost, 0)
  const c = sim.counters[1]
  const theirs = sim.people.filter((p) => p.home === c.place && p.cups).length
  sim.setBroken(c, true)
  assert.ok(theirs > 0)
  assert.equal(sim.mood, 'gone')
  run(sim, 40)
  assert.ok(sim.lost > 0 && sim.lost <= theirs)
  assert.equal(sim.mood, 'moved')
})
test('new tea masters empty every head, but not the book', () => {
  for (const [keep, loses] of [['head', true], ['same', true], ['copy', false], ['book', false], ['card', false]]) {
    const sim = trying(keep, keep === 'head' ? 1 : 3)
    run(sim, 21)
    assert.equal(sim.lost, 0)
    sim.swapAll()
    run(sim, 30)
    assert.equal(sim.lost > 0, loses, keep)
    assert.ok(sim.counters.every((c) => c.shifts === 1))
  }
})
test('without the book everybody waits, and when it is back nothing is lost', () => {
  const sim = trying('book', 2)
  run(sim, 20)
  sim.setBook(true)
  run(sim, 15)
  const { done } = sim
  assert.equal(sim.waiting, sim.people.length)
  assert.equal(sim.mood, 'noBook')
  run(sim, 10)
  assert.equal(sim.done, done)
  sim.setBook(false)
  run(sim, 40)
  assert.equal(sim.lost, 0)
  assert.ok(sim.done > done + 10)
})
test('when every counter is closed nobody gets tea, and one open counter helps again', () => {
  for (const keep of KEEPS) {
    const sim = trying(keep, 2)
    run(sim, 12)
    sim.counters.forEach((c) => sim.setBroken(c, true))
    const { done } = sim
    run(sim, 15, sound)
    assert.equal(sim.mood, 'closed')
    assert.equal(sim.done, done)
    sim.setBroken(sim.counters[0], false)
    run(sim, 20, sound)
    assert.ok(sim.done > done + 4, keep)
  }
})
test('any clicks in any order keep the shop in order', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const roll = dice(seed * 77)
    const sim = new Sim(tryIt.sim)
    run(sim, 120, (s) => {
      if (roll() < 0.02) {
        const what = roll()
        const staying = s.counters.filter((c) => !c.going)
        if (what < 0.2) s.setKeep(KEEPS[Math.floor(roll() * KEEPS.length)])
        else if (what < 0.45) s.setCounters(1 + Math.floor(roll() * COUNTERS))
        else if (what < 0.75) { const c = staying[Math.floor(roll() * staying.length)]; s.setBroken(c, !c.closed) } else if (what < 0.9) s.swapAll()
        else if (s.keep === 'book') s.setBook(!s.bookAway)
      }
      sound(s)
      assert.ok(moods[s.mood], s.mood)
    })
    if (sim.keep === 'book') sim.setBook(false)
    sim.counters.filter((c) => c.closed).forEach((c) => sim.setBroken(c, false))
    const { done } = sim
    run(sim, 20)
    assert.ok(sim.done > done, 'the shop goes on')
  }
})
test('a live message stays long enough to be read, and every message can be seen', () => {
  const seen = new Set()
  const tours = [
    ...KEEPS.flatMap((k) => [1, 2, 3, 4].map((n) => [(s) => { s.setKeep(k); s.setCounters(n) }])),
    ...KEEPS.flatMap((k) => [2, 3].map((n) => [(s) => { s.setKeep(k); s.setCounters(n) }, (s) => s.setBroken(s.counters[1], true), (s) => s.setBroken(s.counters[1], false), (s) => s.swapAll()])),
    ...KEEPS.map((k) => [(s) => { s.setKeep(k); s.setCounters(2) }, (s) => s.counters.forEach((c) => s.setBroken(c, true)), (s) => s.setBroken(s.counters[0], false)]),
    [(s) => { s.setKeep('book'); s.setCounters(2) }, (s) => s.setBook(true), (s) => s.setBook(false)],
    [(s) => s.swapAll()],
  ]
  for (const wait of [11, 13.3, 16.7]) for (const tour of tours) {
    const sim = new Sim(tryIt.sim)
    run(sim, 5)
    for (const act of tour) {
      delete act.last
      act(sim)
      let mood = sim.mood
      let since = 0
      run(sim, wait, (s) => {
        seen.add(s.mood)
        since += 1 / 60
        if (s.mood === mood) return
        if (act.last === undefined && since < 0.1) { act.last = 1; mood = s.mood; return } // the answer to the click itself
        assert.ok(since >= 2.5, `"${mood}" was there for only ${since.toFixed(1)}s, then "${s.mood}"`)
        mood = s.mood
        since = 0
      })
    }
  }
  assert.deepEqual([...seen].sort(), Object.keys(moods).sort())
})
test('a green message never stands beside a count that is lost', () => {
  for (const keep of KEEPS) {
    const sim = trying(keep, 3)
    run(sim, 15)
    sim.setBroken(sim.counters[2], true)
    run(sim, 40, (s) => { if (moods[s.mood].ok) assert.ok(!s.sad && !s.forgotten, keep) })
  }
})
