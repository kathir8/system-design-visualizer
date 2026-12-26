import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CROWD, EACH, FEW, LONG, MOST, READ, Sim, SWAP, TANKS, TAPS, WINDOW } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); look?.(sim) }
  return sim
}
const step = (n) => new Sim(steps[n - 1].sim)
const type = (id, day) => new Sim(allTypes.find((t) => t.id === id)[day].sim)
const scenes = [...steps, tryIt, ...allTypes.flatMap((t) => [t.good, t.bad])]
const range = (from, to, by = 1) => Array.from({ length: Math.floor((to - from) / by) + 1 }, (_, i) => from + i * by)
const GREEN = Object.keys(moods).filter((k) => moods[k].ok)

test('nobody gets lost, and nobody stands in two places', () => {
  for (const s of scenes) {
    let seen = 0
    run(new Sim(s.sim), 60, (sim) => {
      assert.equal(sim.lost, 0)
      for (const t of sim.tanks) {
        t.line.forEach((p) => assert.ok(p.phase === 'line' && p.tank === t))
        t.spots.forEach((p) => p && assert.ok((p.phase === 'fill' || p.phase === 'check') && p.tank === t))
      }
      const placed = sim.tanks.reduce((n, t) => n + t.line.length + t.spots.filter(Boolean).length, 0)
      assert.equal(placed, sim.people.filter((p) => !['come', 'go'].includes(p.phase)).length)
      seen = Math.max(seen, sim.people.length)
    })
    assert.ok(seen > 0)
  }
})
test('one tap serves one person, and a closed tank serves nobody', () => {
  for (const s of scenes) {
    run(new Sim(s.sim), 60, (sim) => {
      assert.ok(sim.busy <= sim.taps)
      sim.tanks.forEach((t) => assert.ok(!t.closed || !t.spots.some(Boolean)))
    })
  }
})
test('1 and 2: the same crowd, but the bigger tank serves all of it', () => {
  assert.equal(steps[0].sim.send, steps[1].sim.send)
  const [small, big] = [run(step(1), 60), run(step(2), 60)]
  assert.ok(small.rate() <= 4 && small.waiting > 15)
  assert.ok(big.rate() >= 12 && big.waiting <= 1)
})
test('3, 5 and 6: the same crowd is too much for the biggest tank, and fine for three smaller ones', () => {
  assert.deepEqual([2, 4, 5].map((i) => steps[i].sim.send), Array(3).fill(steps[2].sim.send))
  assert.equal(steps[2].sim.tanks[0].taps, TAPS)
  assert.ok(steps[4].sim.tanks.every((t) => t.taps < TAPS))
  assert.ok(run(step(3), 60).waiting > 15)
  assert.ok(run(step(5), 60).waiting <= 2)
  assert.ok(run(step(6), 60).waiting <= 4)
})
test('4: after every break the line gets empty again', () => {
  let empty = 0
  let before = 1
  run(step(4), 90, (s) => { if (s.waiting === 0 && before > 0 && s.time > 13) empty++; before = s.waiting })
  assert.ok(empty >= 2, `${empty}`)
})
test('7 and 8: with two books two homes get two pots every day, with one book nobody does', () => {
  for (const [n, twice] of [[7, true], [8, false]]) {
    let last = { day: 1, twice: 0, refused: 0 }
    run(step(n), 90, (s) => {
      if (s.day === last.day) return
      assert.equal(s.twice - last.twice, twice ? 2 : 0)
      assert.equal(s.refused - last.refused, twice ? 0 : 2)
      last = { day: s.day, twice: s.twice, refused: s.refused }
    })
    assert.ok(last.day >= 4)
  }
})
test('9: the tanks come before the crowd and go after it, and nobody has to hurry away', () => {
  run(step(9), 132, (s) => {
    const now = s.time % 44
    if (now > 6.1 && now < 33.9) assert.equal(s.tanks.length, 4)
    if (now > 41) assert.equal(s.tanks.length, 1)
    assert.ok(!s.people.some((p) => s.sad(p)))
  })
})
test('street and job: everybody stands at the right tank', () => {
  for (const day of ['good', 'bad']) {
    run(type('street', day), 60, (s) => s.people.forEach((p) => assert.equal(p.tank.only, p.street)))
    run(type('job', day), 60, (s) => s.people.forEach((p) => assert.equal(p.tank.only, p.kind)))
  }
})
test('out: more tanks do not fill a drum faster', () => {
  const time = (sim) => { let from; let took; run(sim, 40, (s) => { const d = s.people.find((p) => p.kind === 'drum'); if (d?.phase === 'fill') from ??= s.time; if (d?.phase === 'go') took ??= s.time - from }); return took }
  const cfg = allTypes.find((t) => t.id === 'out').bad.sim
  assert.ok(Math.abs(time(new Sim(cfg)) - time(new Sim({ ...cfg, tanks: cfg.tanks.slice(0, 1) }))) < 0.1)
})

// ---- "Try it yourself"

const all = range(1, TANKS).flatMap((tanks) => range(1, TAPS).flatMap((taps) => range(FEW, MOST, 4).map((send) => ({ tanks, taps, send }))))
const start = (c) => new Sim({ ...tryIt.sim, tanks: Array.from({ length: c.tanks }, () => ({ taps: c.taps })), send: c.send, start: { taps: c.taps } })
const calmNow = (s) => s.waiting <= CROWD && s.waitTime <= LONG

test('try it: the message matches the picture in every setting', () => {
  for (const c of all) {
    const sim = run(start(c), 50)
    // If only a few too many come, the line needs longer to grow.
    for (let k = 0; k < 12 && sim.mood === 'more'; k++) run(sim, 5)
    const where = JSON.stringify(c)
    if (c.send > (c.tanks * c.taps * WINDOW) / EACH) assert.equal(sim.mood, 'over', where)
    else {
      assert.ok(['lonely', 'good', 'spare', 'most'].includes(sim.mood), `${where} ${sim.mood}`)
      run(sim, 20, (s) => assert.ok(calmNow(s) && GREEN.includes(s.mood), `${where} ${s.mood}`))
    }
  }
})
test('try it: a green message about good times never stands beside a sad face or a long line', () => {
  const pick = (list) => list[Math.floor(Math.random() * list.length)]
  for (let round = 0; round < 60; round++) {
    const sim = start(pick(all))
    for (let k = 0; k < 12; k++) {
      const n = Math.random()
      if (n < 0.3) sim.setSend(pick(range(FEW, MOST, 4)))
      else if (n < 0.5) sim.setSize(pick(range(1, TAPS)))
      else if (n < 0.7) sim.setCount(pick(range(1, TANKS)))
      else { const t = pick(sim.staying); sim.setBroken(t, t.closed !== 'broken') }
      run(sim, Math.random() * 12, (s) => {
        assert.ok(moods[s.mood], s.mood)
        if (['lonely', 'good', 'spare', 'most', 'partly'].includes(s.mood)) assert.ok(calmNow(s), `${s.mood}: ${s.waiting} wait`)
        if (['swap', 'closed'].includes(s.mood)) assert.equal(s.busy, 0)
        if (s.mood === 'rolling') assert.ok(s.open.length > 0 || s.busy > 0 || s.tanks.some((t) => !t.closed && t.line.length + s.heading(t).length > 0))
        assert.ok(s.tanks.length <= TANKS && new Set(s.tanks.map((t) => t.place)).size === s.tanks.length)
      })
    }
  }
})
test('try it: help always comes to an end', () => {
  for (const c of all.filter((c) => c.send <= (c.tanks * c.taps * WINDOW) / EACH)) {
    const sim = run(start({ tanks: 1, taps: 1, send: MOST }), 40)
    sim.setCount(c.tanks)
    sim.setSize(c.taps)
    sim.setSend(c.send)
    for (let k = 0; k < 18 && !['lonely', 'good', 'spare', 'most'].includes(sim.mood); k++) run(sim, 10)
    assert.ok(calmNow(sim), `${JSON.stringify(c)} ${sim.mood}`)
  }
})
test('try it: with one tank a new size stops everything, with two the other goes on', () => {
  for (const tanks of [1, 2]) {
    const sim = run(start({ tanks, taps: 2, send: 6 }), 20)
    sim.setSize(4)
    run(sim, SWAP - 0.2, (s) => assert.equal(s.mood, tanks === 1 ? 'swap' : 'rolling'))
    run(sim, SWAP * tanks)
    assert.ok(sim.tanks.every((t) => t.taps === 4 && !t.closed))
  }
})
test('try it: people keep coming while somebody moves the slider', () => {
  for (const [list, wait] of [[[38, 42], 0.1], [range(FEW, MOST, 4), 0.1], [[6, 10], 0.5], [[6, 10], 1]]) {
    let came = 0
    let planned = 0
    for (let round = 0; round < 10; round++) {
      const sim = run(start({ tanks: 4, taps: 6, send: list[0] }), 5)
      const before = sim.count
      for (let t = 0, i = 0; t < 20; t += wait, i++) {
        const send = list[i % list.length]
        sim.setSend(send)
        planned += (send * wait) / WINDOW
        run(sim, wait)
      }
      came += sim.count - before
    }
    assert.ok(Math.abs(came / planned - 1) < 0.12, `${list} every ${wait}s: ${came} came, ${planned.toFixed(0)} planned`)
  }
})
test('try it: a message stays long enough to read it', () => {
  for (const c of all) {
    const sim = start(c)
    let last = sim.mood
    let since = 0
    let changes = 0
    run(sim, 60, (s) => {
      if (s.mood === last) return
      if (since) assert.ok(s.time - since >= 2.5, `${JSON.stringify(c)}: ${last} only ${(s.time - since).toFixed(1)}s`)
      last = s.mood
      since = s.time
      changes++
    })
    assert.ok(changes <= 3, `${JSON.stringify(c)}: ${changes} changes`)
  }
  assert.ok(LONG > 0)
})

test('the first picture may come a moment before the clock starts', () => {
  for (const s of scenes) {
    const sim = new Sim(s.sim)
    sim.step(-0.01)
    assert.ok(sim.time >= 0)
  }
})

test('try it: a new tank also helps the people of a closed one', () => {
  for (const tanks of [1, 2, 3]) {
    const sim = start({ tanks, taps: 4, send: 10 })
    sim.tanks.forEach((t) => sim.setBroken(t, true))
    run(sim, 15)
    assert.ok(sim.waiting >= 8)
    sim.setCount(tanks + 1)
    run(sim, 1, (s) => assert.ok(s.tanks.every((t) => !t.closed || !t.line.length)))
    run(sim, 60)
    assert.ok(calmNow(sim), `${tanks}: ${sim.waiting} wait`)
  }
})
test('try it: the message stays quiet while an old line gets short', () => {
  for (const c of all.filter((c) => c.send <= (c.tanks * c.taps * WINDOW) / EACH)) {
    const sim = run(start({ tanks: c.tanks, taps: c.taps, send: MOST }), 40)
    sim.setSend(c.send)
    let last = sim.mood
    let since = sim.time
    let changes = 0
    run(sim, 90, (s) => {
      if (s.mood === last) return
      assert.ok(s.time - since >= 2.5, `${JSON.stringify(c)}: ${last} only ${(s.time - since).toFixed(1)}s, then ${s.mood}`)
      last = s.mood
      since = s.time
      changes++
    })
    assert.ok(changes <= 3, `${JSON.stringify(c)}: ${changes} changes`)
  }
})
test('out: a drum never comes in together with somebody else', () => {
  const sim = type('out', 'bad')
  run(sim, 240, (s) => {
    const drum = s.people.find((p) => p.kind === 'drum' && p.phase === 'come')
    if (drum) assert.ok(s.people.every((p) => p === drum || p.phase !== 'come' || Math.abs(p.began - drum.began) >= 0.5))
  })
})

test('try it: nobody stays at a broken tank, whatever the learner does', () => {
  const pick = (list) => list[Math.floor(Math.random() * list.length)]
  for (let round = 0; round < 80; round++) {
    const sim = run(start(pick(all)), 6)
    for (let k = 0; k < 10; k++) {
      const n = Math.random()
      if (n < 0.2) sim.setSize(pick(range(1, TAPS)))
      else if (n < 0.5) sim.setCount(pick(range(1, TANKS)))
      else { const t = pick(sim.staying); sim.setBroken(t, t.closed !== 'broken') }
      run(sim, Math.random() * 6, (s) => {
        if (s.open.length) assert.ok(s.tanks.every((t) => t.closed !== 'broken' || !t.line.length))
      })
    }
  }
})
test('try it: after any one change every message can be read, and the last one stays', () => {
  const least = { time: 99 }
  const watch = (sim, where) => {
    run(sim, 0.1) // a new size starts with the next picture
    let last = sim.mood
    let since = sim.time
    let changes = 0
    run(sim, 75, (s) => {
      if (s.mood === last) return
      const time = s.time - since
      if (time < least.time) Object.assign(least, { time, where: `${where}: ${last}, then ${s.mood}` })
      last = s.mood
      since = s.time
      changes++
    })
    assert.ok(changes <= 5, `${where}: ${changes} changes`)
  }
  for (const c of all.filter((c) => (c.send + c.taps + c.tanks) % 3 === 0)) {
    const where = JSON.stringify(c)
    const changes = {
      size: (s) => s.setSize(c.taps),
      count: (s) => s.setCount(c.tanks),
      close: (s) => s.setBroken(s.tanks[0], true),
    }
    watch((() => { const s = run(start({ ...c, taps: 2 }), 25); changes.size(s); return s })(), `size ${where}`)
    watch((() => { const s = run(start({ ...c, tanks: 1 }), 25); changes.count(s); return s })(), `count ${where}`)
    watch((() => { const s = run(start(c), 25); changes.close(s); return s })(), `close ${where}`)
    watch((() => { const s = run(start(c), 15); changes.close(s); run(s, 8); s.setBroken(s.tanks[0], false); return s })(), `open ${where}`)
  }
  assert.ok(least.time >= 2.5, `${least.time.toFixed(1)}s ${least.where}`)
})

test('try it: a short new size does not send people around, and they are served after it', () => {
  const sim = run(start({ tanks: 2, taps: 2, send: 30 }), 26)
  sim.setSize(3)
  run(sim, SWAP * 2 + 0.5, (s) => {
    assert.equal(s.walked, 0)
    if (s.time > 26.1) assert.ok(s.open.length === 1 || s.tanks.every((t) => t.taps === 3))
  })
  run(sim, 1)
  assert.ok(sim.tanks.every((t) => t.spots.every(Boolean) || t.rest.some((r) => r > sim.time - 0.1)))
})
test('try it: the words about the people from before go in time, and do not come back', () => {
  // These lines get short very slowly, because one tap serves everybody.
  const slow = [
    [{ tanks: 1, taps: 1, send: 6 }, (s) => s.setSend(FEW)],
    [{ tanks: 2, taps: 1, send: 22 }, (s) => { s.setCount(1); s.setSend(FEW) }],
    [{ tanks: 3, taps: 1, send: 22 }, (s) => { s.setCount(1); s.setSend(FEW) }],
    [{ tanks: 1, taps: 1, send: 14 }, (s) => { s.setCount(4); s.setSend(6) }],
    [{ tanks: 1, taps: 1, send: 34 }, (s) => { s.setCount(2); s.setSend(FEW) }],
  ]
  for (const [first, change] of slow) for (let round = 0; round < 8; round++) {
    const sim = run(start(first), 20 + round * 0.3)
    change(sim)
    const now = sim.time
    let alone = 0
    let gone = false
    run(sim, 100, (s) => {
      const old = s.people.some((p) => p.began <= now && (p.phase === 'line' || (p.phase === 'come' && p.moved)))
      const red = s.people.some((p) => s.sad(p))
      // New people who stood behind the old line can still get a red face. The next one is at the tap 2.5 seconds later.
      alone = s.mood === 'settling' && !old && !red && s.waiting <= 2 ? alone + 1 / 60 : 0
      assert.ok(alone < EACH + READ + 0.1, `${JSON.stringify(first)}: nobody from before, no red face, message for ${alone.toFixed(1)}s`)
      // And no green words about a good shop while somebody has a red face.
      if (GREEN.includes(s.mood) && s.mood !== 'settling') { gone = true; assert.ok(!red, s.mood) }
      assert.ok(!gone || s.mood !== 'settling', `${JSON.stringify(first)}: the message came back`)
    })
  }
})
test('try it: a click after the line is gone does not bring the words about it back', () => {
  for (const first of [{ tanks: 1, taps: 2, send: 18 }, { tanks: 1, taps: 3, send: 26 }, { tanks: 2, taps: 1, send: 18 }]) for (let round = 0; round < 16; round++) {
    const sim = run(start(first), 18)
    sim.setSend(FEW)
    for (let i = 0; i < 90 * 60 && (i < 60 || sim.waiting); i++) sim.step(1 / 60)
    assert.equal(sim.waiting, 0)
    run(sim, (round % 8) * 0.25)
    sim.setCount(first.tanks + 1)
    const done = sim.done
    const busy = sim.busy
    let gone = false
    run(sim, 30, (s) => {
      gone ||= GREEN.includes(s.mood) && s.mood !== 'settling'
      assert.ok(!gone || s.mood !== 'settling', `${JSON.stringify(first)} ${round}: the message came back`)
    })
    assert.ok(sim.done >= done + busy)
  }
})
test('try it: every pot counts as done, also the pots of the people from before', () => {
  const sim = run(start({ tanks: 1, taps: 2, send: 30 }), 20)
  let made = sim.done
  sim.setCount(4)
  sim.setSend(FEW)
  run(sim, 60, (s) => {
    if (s.done > made) { assert.ok(s.finished.length > 0 && s.time - s.finished.at(-1).at < 0.02); made = s.done }
  })
})
test('try it: the words about the people from before go away soon after their line is gone', () => {
  const pick = (list) => list[Math.floor(Math.random() * list.length)]
  const wrong = (sim, seconds) => {
    let since = null
    run(sim, seconds, (s) => {
      if (s.mood !== 'settling' || s.waiting > 2) since = null
      else since ??= s.time
      assert.ok(since === null || s.time - since < 8, `${s.waiting} wait, message for ${(s.time - since).toFixed(1)}s`)
    })
  }
  const slow = run(start({ tanks: 1, taps: 2, send: 30 }), 30)
  slow.setCount(4)
  slow.setSend(FEW)
  wrong(slow, 90)
  const shut = run(start({ tanks: 1, taps: 2, send: FEW }), 20)
  shut.setBroken(shut.tanks[0], true)
  run(shut, 12)
  shut.setBroken(shut.tanks[0], false)
  wrong(shut, 60)
  for (let round = 0; round < 60; round++) {
    const sim = run(start(pick(all)), 20)
    sim.setCount(pick(range(1, TANKS)))
    sim.setSend(pick(range(FEW, MOST, 4)))
    wrong(sim, 60)
  }
})
