import { test } from 'node:test'
import assert from 'node:assert/strict'
import { INSIDE, Sim } from './sim.js'
import { placesOf } from './places.js'
import { labels, moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const run = (sim, seconds, each) => {
  for (let i = 0; i < seconds * 60; i++) { sim.step(1 / 60); each?.(sim) }
  return sim
}
const dice = (seed) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 }
const all = [...steps, tryIt, ...allTypes.flatMap((t) => [t.good, t.bad])].map((s) => s.sim)
const click = (s, roll) => {
  const w = roll()
  if (w < 0.2) s.setHelper(!s.helper)
  else if (w < 0.4) s.setDesk(!s.desk)
  else if (w < 0.6) s.swap()
  else if (w < 0.8) { if (s.helper) s.tapHelper() } else if (s.desk) s.tapDesk()
}

test('the shops know the rooms only while nobody goes for the students', () => {
  assert.ok(run(new Sim(steps[0].sim), 60).roomLines >= 25)
  assert.equal(run(new Sim(steps[1].sim), 60).roomLines, 0)
})
test('two rooms may change places as often as they like: with a desk nobody loses anything', () => {
  const s = new Sim(steps[4].sim)
  let changes = 0
  run(s, 120, () => { if (s.movedAt === s.time) changes++ })
  assert.ok(changes >= 10, `${changes}`)
  assert.equal(s.lost, 0)
  assert.ok(run(new Sim({ ...steps[4].sim, desk: false }), 120).lost > 10, 'without the desk many orders are lost')
})
test('step 9 has at least twice as many people as step 5', () => {
  assert.ok(steps[8].sim.town.length >= 2 * steps[4].sim.town.length)
})
test('the first picture is quiet: nothing is done, lost or on the way', () => {
  for (const cfg of all) {
    const s = new Sim(cfg)
    assert.deepEqual([s.done, s.lost, s.orders.length, s.book.length], [0, 0, 0, 0])
  }
})
test('nobody and nothing jumps or stands outside the picture', () => {
  for (const cfg of all) for (const tall of [false, true]) for (const skin of ['shop', 'computer']) {
    const s = new Sim(cfg)
    const last = new Map()
    run(s, 40, () => {
      const { people, slips } = placesOf(s, tall, skin)
      for (const p of [...people, ...slips]) {
        assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y))
        const key = `${p.key}`
        const was = last.get(key)
        const lostInside = was?.phase === 'drop' // it fades away inside, and its owner stands outside
        const fromPile = p.order?.copied && was?.phase === 'desk' && p.order.phase === 'pack' // the slip stays, and a copy is taken
        if (was && was.order === p.order && was.keeper === s.keeper && !lostInside && !fromPile) assert.ok(Math.hypot(p.x - was.x, p.y - was.y) < 30, `${cfg.scene} ${key} jumps in ${p.order?.phase}`)
        last.set(key, { x: p.x, y: p.y, order: p.order, phase: p.order?.phase, keeper: s.keeper })
      }
    })
  }
})
test('people do not stand on each other', () => {
  for (const cfg of all) for (const tall of [false, true]) {
    let near = 0
    let looks = 0
    run(new Sim(cfg), 90, (s) => {
      if (looks++ % 6) return
      const { people } = placesOf(s, tall, 'shop')
      if (people.some((a, i) => people.some((b, k) => k > i && Math.hypot(a.x - b.x, a.y - b.y) < 20))) near++
    })
    assert.ok(near * 6 < 0.01 * looks, `${JSON.stringify(cfg).slice(0, 90)} tall ${tall}: ${(600 * near / looks).toFixed(1)}%`)
  }
})
test('the learner can break it and repair it', () => {
  const s = run(new Sim(tryIt.sim), 30)
  assert.equal(s.mood, 'good')
  assert.deepEqual([s.roomLines, s.lost], [0, 0])

  s.setHelper(false)
  run(s, 20)
  assert.equal(s.mood, 'knows')
  assert.ok(s.roomLines > 3)
  s.setHelper(true)
  const { roomLines } = s
  run(s, 20)
  assert.equal(s.roomLines, roomLines, 'new lines say only “Mani”')

  s.swap()
  run(s, 5)
  assert.equal(s.mood, 'moved')
  run(s, 20)
  assert.equal(s.lost, 0)
  s.setDesk(false)
  run(s, 20)
  assert.equal(s.mood, 'wrongDoors')
  assert.ok(s.lost > 0)
  s.swap()
  run(s, 30)
  assert.equal(s.mood, 'allDoors')
  const { lost } = s
  run(s, 30)
  assert.equal(s.lost, lost)
  s.setDesk(true)

  for (const [name, stop, go] of [['helperAway', () => s.tapHelper(), () => s.tapHelper()], ['deskEmpty', () => s.tapDesk(), () => s.tapDesk()]]) {
    run(s, 12)
    stop()
    const { done } = s
    run(s, 15)
    assert.equal(s.mood, name)
    assert.ok(s.done <= done + 1 && s.lost > lost, 'nobody gets anything')
    go()
    assert.equal(s.mood, 'backAgain')
    run(s, 25)
    assert.equal(s.mood, 'good')
  }
})
test('without the desk each room opens its own locks and is slower', () => {
  const time = (desk) => { let n = 0; const s = new Sim(tryIt.sim); s.setDesk(desk); run(s, 90, () => { if (s.rooms.some((r) => r.busy)) n++ }); return n / s.madeAll }
  assert.ok(time(false) > 1.4 * time(true))
})
test('whatever the learner clicks: nobody is stuck, and every message is true and can be read', () => {
  let bad = 0
  let good = 0
  for (let seed = 1; seed <= 80; seed++) {
    const roll = dice(seed * 7919)
    const s = new Sim(tryIt.sim)
    let { mood } = s
    let since = 0
    let clicked = -9
    run(s, 120, () => {
      if (roll() < 0.004) { click(s, roll); clicked = s.time }
      for (const o of s.orders) assert.ok(s.time - o.born < 45, `seed ${seed}: an order is stuck in ${o.phase}`)
      if (s.mood !== mood) {
        // Also the message that comes with a click stays. Only a new click, or the rooms when they move, may change it.
        if (Math.max(clicked, s.movedAt) <= since)
          assert.ok(s.time - since > 2.5, `seed ${seed}: ${mood} stayed only ${(s.time - since).toFixed(2)}`)
        mood = s.mood
        since = s.time
      }
      assert.ok(moods[mood], mood)
      if (!s.keeper) assert.ok(!s.desk || s.orders.every((o) => !INSIDE.includes(o.phase) || o.phase === 'drop'))
      if (mood === 'good') assert.ok(s.desk && s.helper)
      if (moods[mood].ok) {
        good++
        if (mood !== 'backAgain' && (s.orders.some((o) => o.failed) || s.askers.some((a) => a.has && !a.has.got))) bad++
      }
    })
  }
  assert.equal(bad, 0, `${bad} of ${good} looks: a good message beside a sad face`)
})
test('every message is true, also when two things are broken together', () => {
  for (const helper of ['off', 'up', 'away']) for (const desk of ['off', 'up', 'away']) for (const swap of [false, true]) {
    const s = new Sim(tryIt.sim)
    if (helper === 'off') s.setHelper(false)
    if (desk === 'off') s.setDesk(false)
    if (swap) s.swap()
    run(s, 25)
    if (helper === 'away') s.tapHelper()
    if (desk === 'away') s.tapDesk()
    run(s, 25)
    const { done, lost, mood } = s
    const made = s.rooms.map((r) => r.made)
    run(s, 60)
    const name = `${helper} ${desk} ${swap}: ${mood}`
    const wrong = desk === 'off' && swap
    assert.equal(s.mood, mood, name)
    assert.equal(Boolean(moods[mood].ok), helper !== 'away' && desk !== 'away' && !wrong, name)
    for (const view of ['shop', 'computer']) {
      const { en } = moods[mood][view]
      if (desk === 'away') assert.ok(!/shop is open|website is fine|proxy is on/i.test(en) && /Selvi|reverse proxy is stopped|both proxies/i.test(en), name)
      if (helper === 'away') assert.ok(/Mani|forward proxy is stopped|both proxies/i.test(en), name)
      if (wrong) assert.ok(/changed places|swapped addresses/.test(en), name)
      if (/nobody gets|every request fails|students get nothing|No request/i.test(en)) assert.ok(s.done === done && s.lost > lost, `${name}: somebody is served`)
      if (/\bmany\b/.test(en)) assert.ok(s.lost > lost && s.done > done, `${name}: many, but not all`)
      if (moods[mood].ok) assert.ok(s.done > done && s.lost === lost, name)
    }
    if (mood === 'wrongDoors') assert.ok(s.rooms[2].made > made[2] && s.rooms[0].made + s.rooms[1].made === made[0] + made[1], 'only photos are served')
  }
})
test('“It is fine again” is seen beside sad faces, and long enough', () => {
  let seen = 0
  for (let i = 0; i < 300; i++) {
    const s = run(new Sim(tryIt.sim), 5 + (i % 17) * 0.7)
    const tap = i % 2 ? () => s.tapHelper() : () => s.tapDesk()
    tap()
    run(s, 3 + i * 0.043)
    tap()
    const first = s.mood
    let stay = 0
    while (s.mood === first && stay < 10) { s.step(1 / 60); stay += 1 / 60 }
    if (first === 'backAgain') seen++
    assert.ok(stay > 3, `try ${i}: ${first} stayed only ${stay.toFixed(2)}`)
  }
  assert.ok(seen > 250, `${seen}`)
})
test('every advice of a red message really repairs the trouble, in every state', () => {
  const names = (text) => text.match(/“[^”]+”/g) ?? []
  const seen = new Set()
  for (const helper of ['off', 'up', 'away']) for (const desk of ['off', 'up', 'away']) for (const swap of [false, true]) for (const view of ['shop', 'computer']) {
    const broken = () => {
      const s = new Sim(tryIt.sim)
      if (helper === 'off') s.setHelper(false)
      if (desk === 'off') s.setDesk(false)
      if (swap) s.swap()
      run(s, 25)
      if (helper === 'away') s.tapHelper()
      if (desk === 'away') s.tapDesk()
      return run(s, 25)
    }
    const { mood } = broken()
    if (moods[mood].ok) continue
    seen.add(mood)
    const { en, ta } = moods[mood][view]
    assert.deepEqual(names(ta), names(en), `${mood} ${view}: both languages name the same controls`)
    const is = (key) => `“${labels[key][view]}”`
    // The parts beside “or” are different ways to repair it. Each one must be enough.
    en.split(/\bor\b/i).forEach((way) => {
      const s = broken()
      const name = `${helper} ${desk} ${swap} ${mood}: ${way}`
      const both = /tap both/i.test(way)
      let did = 0
      const act = (when, does) => { if (when) { does(); did++ } }
      act(both || /tap (his|the forward proxy)/i.test(way) || (/tap the proxy/i.test(way) && mood === 'helperAway'), () => s.tapHelper())
      act(both || /tap her/i.test(way) || (/tap the proxy/i.test(way) && mood === 'deskEmpty'), () => s.tapDesk())
      for (const said of names(way)) {
        const on = /turn on/i.test(way)
        assert.ok(on || /turn off|press/i.test(way), name)
        act(said === is('helper'), () => s.setHelper(on))
        act(said === is('desk'), () => s.setDesk(on))
        act(said === is('swap'), () => s.swap())
      }
      assert.equal(did, names(way).length + (both ? 2 : /\btap\b/i.test(way) ? 1 : 0), `${name}: a control has the wrong name`)
      assert.ok(did > 0, `${name}: no control is named`)
      run(s, 25)
      const { lost, done } = s
      run(s, 30)
      assert.ok(moods[s.mood].ok && s.lost === lost && s.done > done, `${name}: still ${s.mood}`)
    })
  }
  assert.deepEqual([...seen].sort(), Object.keys(moods).filter((k) => !moods[k].ok).sort())
})
