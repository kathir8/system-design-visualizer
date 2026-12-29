import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const make = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}

test('1 and 2: nobody is understood without the slip, everybody is with it', () => {
  const talk = run(make(1), 60)
  const slips = run(make(2), 60)
  assert.ok(talk.done === 0 && talk.lost > 20 && talk.book.length === 0)
  assert.ok(slips.done > 20 && slips.lost + slips.refused === 0)
})
test('3 and 4: lines are written one after the other, the first one first', () => {
  for (const [n, now] of [[3, (s) => s.slip.written], [4, (s) => s.reply.written]]) {
    let last = 0
    const seen = new Set()
    run(make(n), 60, (s) => {
      const w = now(s)
      assert.ok(w === 0 || w >= last || last >= 3, `${n}: ${last} ${w}`)
      last = w
      seen.add(Math.floor(w))
    })
    assert.ok(seen.has(1) && seen.has(2) && seen.has(3))
  }
})
test('5: each home gets its own kind of answer', () => {
  const sim = run(make(5), 60)
  assert.deepEqual(sim.homes.map((h) => (h.reply ?? { code: sim.trips.find((t) => t.who === sim.homes.indexOf(h))?.reply?.code }).code ?? 'on the way').filter((c) => c !== 'on the way').every((c) => [200, 404, 500].includes(c)), true)
  assert.ok(sim.refused > sim.done)
})
test('6: the order appears, is read, changes and goes away, in this order', () => {
  const story = []
  run(make(6), 80, (s) => {
    const now = JSON.stringify(s.book.map((o) => o.items))
    if (story.at(-1) !== now) story.push(now)
  })
  assert.deepEqual(story.slice(0, 4), ['[]', '[{"rice":2}]', '[{"rice":5}]', '[]'])
  assert.ok(story.length >= 8)
})
test('7: the same home is served with a name and refused without it', () => {
  const sim = run(make(7), 90)
  assert.ok(sim.done > 5 && Math.abs(sim.done - sim.refused) <= 1)
})
test('get: too many questions make every answer slow', () => {
  assert.ok(run(type('get', 'bad'), 60).averageTime > run(type('get', 'good'), 60).averageTime * 2)
})
test('sending twice: POST makes two, PUT keeps one, "more" adds two times', () => {
  const end = (id, day) => {
    let last
    run(type(id, day), 60, (s) => { if (s.homes[0].slip?.second && s.homes[0].reply) last = s.book.map((o) => o.items) })
    return last
  }
  assert.deepEqual(end('post', 'bad'), [{ rice: 2 }, { rice: 2 }])
  assert.deepEqual(end('put', 'good'), [{ rice: 5, sugar: 1 }])
  assert.deepEqual(end('patch', 'bad'), [{ rice: 4 }])
})
test('PUT with one line loses the other line, PATCH keeps it', () => {
  const put = type('put', 'bad')
  const patch = type('patch', 'good')
  run(put, 7); run(patch, 5)
  assert.deepEqual(put.book[0].items, { rice: 5 })
  assert.deepEqual(patch.book[0].items, { rice: 5, sugar: 1 })
})
test('many on one road is much faster than one at a time, and a fall costs lanes less', () => {
  const time = (id, day) => run(type(id, day), 90).averageTime
  assert.ok(time('single', 'bad') > time('line', 'good') * 3)
  assert.ok(time('line', 'bad') > time('line', 'good') + 2)
  assert.ok(time('lanes', 'good') < time('line', 'bad'))
  assert.ok(time('lanes', 'bad') > time('line', 'good') + 3)
})
test('on the road, nobody stands on another one', () => {
  for (const day of ['good', 'bad']) {
    run(type('line', day), 60, (s) => {
      for (const phase of ['go', 'back']) {
        const t = s.things.filter((x) => x.phase === phase || (phase === 'back' && x.phase === 'fallen')).map((x) => x.t).sort((a, b) => a - b)
        t.forEach((v, i) => { if (i && v > 0.01) assert.ok(v - t[i - 1] > 0.05 || t[i - 1] === 0, `${phase} ${t}`) })
      }
    })
  }
})

// "Try it yourself"
test('try it: a full book can always be emptied, also after many orders', () => {
  const sim = new Sim(tryIt.sim)
  for (let k = 0; k < 12; k++) {
    while (sim.book.length < 5) { sim.edit({ do: 'NEW' }); sim.send(); sim.finish() }
    assert.equal(sim.mood, 'last')
    while (sim.book.length) {
      const { no } = sim.book.at(-1)
      assert.ok(no <= sim.highest)
      sim.edit({ do: 'CANCEL', no }); sim.send(); sim.finish()
      assert.equal(sim.mood, 'cancel')
    }
  }
})
test('try it: finish brings the reply at once, and does nothing when no slip is on its way', () => {
  const sim = new Sim(tryIt.sim)
  sim.finish()
  assert.equal(sim.mood, 'ready')
  sim.send(); sim.finish()
  assert.equal(sim.mood, 'show')
  assert.equal(sim.away, false)
})
const ask = (sim, part) => { if (part) sim.edit(part); sim.send(); run(sim, 5); return sim.mood }
test('try it: every message can be reached, and it says what happened', () => {
  const sim = new Sim(tryIt.sim)
  const seen = new Set([sim.mood])
  assert.equal(sim.mood, 'ready')
  sim.send(); seen.add(sim.mood); run(sim, 5)
  const expect = (part, mood) => { assert.equal(ask(sim, part), mood); seen.add(mood) }
  assert.equal(sim.mood, 'show'); seen.add('show')
  expect({ do: 'CHANGE' }, 'change')
  assert.deepEqual(sim.book[0].items, { rice: 5 })
  expect({ do: 'NEW' }, 'new')
  assert.equal(sim.book.length, 3)
  expect(null, 'new'); expect(null, 'last')
  assert.equal(sim.book.length, 5)
  expect(null, 'full')
  expect({ do: 'CANCEL', no: 2 }, 'cancel')
  assert.equal(sim.book.length, 4)
  expect(null, 'missing')
  expect({ name: false }, 'who')
  expect({ trouble: true }, 'trouble')
  expect({ trouble: false, do: 'SHOW', no: 1, name: true }, 'show')
  assert.deepEqual([...seen].sort(), Object.keys(moods).sort())
})
test('try it: the message stays until the learner does something, and "on its way" can be read', () => {
  const sim = new Sim(tryIt.sim)
  sim.send()
  let way = 0
  run(sim, 10, (s) => { if (s.mood === 'away') way++ })
  assert.ok(way / 60 > 3, `${way / 60}`)
  const { mood } = sim
  run(sim, 60, (s) => assert.equal(s.mood, mood))
})
test('try it: the large slip always shows what was sent, and nothing changes on the way', () => {
  const sim = new Sim(tryIt.sim)
  sim.edit({ do: 'CANCEL', no: 2 })
  assert.equal(sim.slip.slip.do, 'CANCEL')
  sim.send()
  sim.edit({ do: 'NEW' }); sim.send()
  assert.equal(sim.draft.do, 'CANCEL')
  run(sim, 5, (s) => assert.equal(s.slip.slip.do, 'CANCEL'))
  assert.equal(sim.sent, 1)
  sim.edit({ no: 1 })
  assert.equal(sim.slip.slip.no, 1)
  assert.equal(sim.reply.reply, null)
})
test('try it: any order of changes never gets stuck', () => {
  const sim = new Sim(tryIt.sim)
  const pick = (list) => list[Math.floor(Math.random() * list.length)]
  for (let k = 0; k < 300; k++) {
    pick([() => sim.edit({ do: pick(['NEW', 'SHOW', 'CHANGE', 'CANCEL']) }), () => sim.edit({ no: pick([1, 2, 3, 9]) }), () => sim.edit({ name: !sim.draft.name }), () => sim.edit({ trouble: !sim.trouble }), () => sim.send()])()
    run(sim, Math.random() * 3)
    assert.ok(sim.book.length <= 5 && moods[sim.mood])
  }
  run(sim, 6)
  const { sent } = sim
  sim.send(); run(sim, 6)
  assert.equal(sim.sent, sent + 1)
  assert.ok(sim.homes[0].reply && !sim.trips.length)
})
test('try it: one message is true for the whole trip, on the way there and on the way back', () => {
  const sim = new Sim(tryIt.sim)
  const phases = new Set()
  for (const part of [{ do: 'NEW' }, { do: 'CANCEL', no: 2 }, { do: 'SHOW', no: 9 }, { name: false }]) {
    sim.edit(part)
    sim.send()
    run(sim, 6, (s) => {
      const [trip] = s.trips
      if (!trip) return
      phases.add(trip.phase)
      assert.equal(s.mood, 'away')
    })
  }
  for (const phase of ['go', 'make', 'back']) assert.ok(phases.has(phase), phase)
  // So the words speak about the wait for the reply, and not about the way there.
  for (const skin of ['shop', 'computer']) {
    assert.ok(!/on its way|poitu iruku/.test(moods.away[skin].en + moods.away[skin].ta))
    assert.ok(/wait until .*(reply|response)/.test(moods.away[skin].en) && /(reply|response).* varaikum wait/i.test(moods.away[skin].ta))
  }
})
