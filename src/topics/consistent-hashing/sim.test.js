import test from 'node:test'
import assert from 'node:assert/strict'
import { HOMES, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, look, hz = 60) => {
  for (let i = 0; i < seconds * hz; i++) { sim.step(1 / hz); look?.(sim) }
  return sim
}
const start = (more = {}) => new Sim({ ...tryIt.sim, ...more })
const spread = (s) => s.booths.map((b) => s.homesOf(b.i).length)
const scenes = [...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ...allTypes.flatMap((t) => ['good', 'bad'].map((d) => [`${t.id} ${d}`, t[d].sim]))]
const RULES = ['count', 'ring', 'many', 'limit', 'score', 'draw', 'list']

test('counting moves 18 of 24 homes when a booth opens, the ring only a few', () => {
  const change = (rule) => { const s = new Sim({ rule, room: 4 }); s.open(3); return s.moved.homes.length }
  assert.equal(change('count'), 18)
  assert.equal(change('ring'), 4)
  for (const rule of ['many', 'score', 'draw']) assert.equal(change(rule), 6, rule)
})

test('on the ring, only homes of a closed booth move, and only to a new booth', () => {
  for (const rule of ['ring', 'many', 'limit', 'score']) for (let i = 0; i < 4; i++) {
    const s = new Sim({ rule, open: 4 })
    const own = s.homesOf(i)
    s.open(i, false)
    assert.deepEqual(s.moved.homes, own, `${rule} close ${i + 1}`)
    s.open(i)
    assert.deepEqual(s.homesOf(i), own, `${rule} open ${i + 1}`)
    assert.deepEqual(s.moved.homes, own)
  }
})

test('with one board a neighbour gets everything, with four boards all others share', () => {
  const s = new Sim({ rule: 'ring' })
  s.open(1, false)
  assert.deepEqual(spread(s), [7, 0, 17])
  for (let i = 0; i < 4; i++) {
    const m = new Sim({ rule: 'many', open: 4 })
    assert.deepEqual(spread(m), [6, 6, 6, 6])
    m.open(i, false)
    assert.ok(spread(m).every((n, k) => (k === i ? n === 0 : n >= 7 && n <= 9)), spread(m).join())
  }
})

test('every home has exactly one open booth, in every rule and with every booth closed or open', () => {
  for (const rule of RULES.slice(0, 5)) for (let mask = 1; mask < 16; mask++) {
    const s = new Sim({ rule, open: 4 })
    for (let i = 0; i < 4; i++) if (!(mask & (1 << i))) s.open(i, false)
    assert.equal(spread(s).reduce((a, b) => a + b), HOMES)
    for (let h = 1; h <= HOMES; h++) assert.ok(s.booths[s.owner(h)].up)
  }
})

test('nobody is lost from the count: each child is served, leaves with nothing, or is still there', () => {
  for (const [name, cfg] of scenes) {
    const s = new Sim(cfg)
    const before = s.id - s.people.filter((p) => p.phase !== 'leave').length
    run(s, 120)
    assert.equal(s.id - before, s.done + s.lost + s.people.filter((p) => p.phase !== 'leave').length, name)
  }
})

test('milk is only given with the card, and the office takes one call at a time', () => {
  for (const [name, cfg] of scenes) {
    const s = new Sim(cfg)
    run(s, 90, () => {
      for (const b of s.booths) {
        if (b.job?.how === 'milk') assert.ok(b.cards.has(b.job.p.home), name)
        if (!b.up) assert.ok(!b.job && !b.cards.size, name)
      }
      assert.equal(new Set(s.calls).size, s.calls.length)
      assert.equal(s.booths.filter((b) => b.job?.how === 'call' && b.job.t > 0 && b !== s.calls[0]).length, 0, name)
    })
  }
})

test('where the text does not say that somebody leaves with nothing, nobody does, also not after ten minutes', () => {
  const sad = ['step 2', 'many bad', 'limit bad', 'draw bad']
  const lost = scenes.filter(([n]) => !sad.includes(n)).map(([n, cfg]) => [n, run(new Sim(cfg), 600).lost]).filter((x) => x[1])
  assert.deepEqual(lost, [])
})

test('children on the road walk forward, and never on top of each other', () => {
  for (const [name, cfg] of scenes) {
    const s = new Sim(cfg)
    run(s, 60, () => {
      const at = s.people.filter((p) => p.phase === 'road').map((p) => p.at).sort((a, b) => a - b)
      at.forEach((a, i) => { const next = i + 1 < at.length ? at[i + 1] : at[0] + HOMES; if (at.length > 1) assert.ok(next - a > 0.3, `${name} ${s.time.toFixed(1)} ${a} ${next}`) })
    })
  }
})

test('try it: any clicks at any time never stop the work, at any picture rate', () => {
  let n = 11
  const chance = (k) => { n = (Math.imul(n, 1103515245) + 12345) >>> 0; return (n >>> 8) % k }
  for (const hz of [30, 60, 144]) for (let r = 0; r < 6; r++) {
    const s = start({ seed: r + 1 })
    for (let k = 0; k < 14; k++) {
      const what = chance(4)
      if (what < 2) s.toggle(chance(4))
      else if (what === 2) s.setRule(['count', 'ring', 'many'][chance(3)])
      else s.setHot(s.hot ? 0 : 5)
      run(s, 1 + chance(4), null, hz)
    }
    for (let i = 0; i < 4; i++) s.open(i)
    s.setHot(0)
    s.setRate(1)
    run(s, 60, null, hz)
    const done = s.done
    const lost = s.lost
    run(s, 30, null, hz)
    assert.ok(s.done - done >= 20, `${hz} ${r}: only ${s.done - done}`)
    assert.equal(s.lost, lost)
    assert.ok(s.waiting <= 8)
  }
})

test('try it: every message can be reached, and it fits the picture', () => {
  const seen = new Set()
  const see = (s) => seen.add(s.mood)
  const go = (more, work, seconds = 40) => { const s = start(more); run(s, 5, see); work(s); run(s, seconds, see); return s }
  go({}, () => {})
  go({ rule: 'count' }, (s) => s.open(3))
  go({}, (s) => s.open(3))
  go({ rule: 'ring' }, (s) => { s.open(1, false); s.setRate(1.8) }, 80)
  go({}, (s) => s.setHot(5), 80)
  go({}, (s) => s.setRate(4), 80)
  go({}, (s) => { s.open(3); s.setRate(5) }, 120)
  go({}, (s) => [0, 1, 2].forEach((i) => s.open(i, false)))
  go({ rate: 0.4 }, (s) => [0, 1].forEach((i) => s.open(i, false)), 120)
  for (let r = 1; r < 12; r++) go({ seed: r, rate: 2.6 }, () => {}, 60)
  assert.deepEqual(Object.keys(moods).filter((m) => !seen.has(m)), [])
})

test('try it: a message stays long enough to be read', () => {
  for (const rule of ['count', 'ring', 'many']) for (const rate of [1, 1.5, 2.4, 4]) {
    const s = start({ rule, rate })
    let since = 0
    let mood = s.mood
    let changes = 0
    const look = () => { if (s.mood !== mood) { assert.ok(s.time - since >= 4.9 || changes === 0, `${rule} ${rate}: ${mood} only ${(s.time - since).toFixed(1)}s`); mood = s.mood; since = s.time; changes++ } }
    run(s, 20, look)
    s.open(3)
    run(s, 40, look)
    s.open(1, false)
    run(s, 40, look)
    assert.ok(changes <= 14, `${rule} ${rate}: ${changes} changes`)
  }
})

test('try it: a green message never stands beside a long line', () => {
  for (const rule of ['count', 'ring', 'many']) for (const rate of [1, 1.5, 2, 3]) {
    const s = start({ rule, rate })
    let long = 0
    run(s, 90, () => {
      const bad = ['fine', 'fineCount', 'fineOne'].includes(s.mood) && Math.max(...s.booths.map((b) => b.line.length)) >= 6
      long = bad ? long + 1 / 60 : 0
      assert.ok(long < 4, `${rule} ${rate} ${s.time.toFixed(0)}`)
    })
  }
})
test('try it: one open booth with a very long line never stands still, and the message is about what happens', () => {
  for (const fps of [30, 60]) {
    const s = start()
    s.setRate(5)
    let idle = 0, longest = 0, wrong = 0
    const run = (to) => { while (s.time < to) {
      s.step(1 / fps)
      const b = s.booths[2]
      idle = b.line.length > 3 && !b.job ? idle + 1 / fps : 0
      longest = Math.max(longest, idle)
      if (s.mood === 'most' && Math.max(...s.booths.map((x) => x.line.length)) > 8 && !s.calls.length) wrong += 1 / fps
    } }
    run(40); s.toggle(0); run(50); s.toggle(1); run(200)
    assert.ok(longest < 3, `the booth stood still for ${longest.toFixed(1)} s`)
    assert.ok(wrong < 12, `the wrong message stood for ${wrong.toFixed(1)} s`)
  }
})
