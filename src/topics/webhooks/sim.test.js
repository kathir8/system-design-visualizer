import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { layout, place, way } from './layout.js'

const make = (n) => new Sim(steps[n - 1].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}
// Every setting a learner can make in "Try it yourself".
const KEYS = ['marks', 'okFirst', 'numbers', 'again', 'open']
const settings = Array.from({ length: 32 }, (_, n) => Object.fromEntries(KEYS.map((k, i) => [k, Boolean((n >> i) & 1)])))
const trying = (change) => new Sim({ ...tryIt.sim, ...change })
const scenes = [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim]), ...settings.map((s) => ({ ...tryIt.sim, ...s }))]
const fine = { marks: true, okFirst: true, numbers: true, again: true, open: true }

test('1 and 2: with an address in the book, no walk is for nothing', () => {
  const [ask, hook] = [run(make(1), 90), run(make(2), 90)]
  assert.ok(ask.empty > 20 && ask.empty > ask.done && ask.lateBy > hook.lateBy + 1)
  assert.ok(hook.asks === 0 && hook.noOk === 0 && hook.walks === hook.came)
})
test('3 and 4: working first writes every box three times, and OK first writes it once', () => {
  const s = run(make(3), 90)
  const old = s.shops[0].board / s.shops[0].truth
  assert.ok(old > 2 && old <= 3 && s.known === 0)
  const good = run(make(4), 90)
  let most = 0
  run(make(4), 90, (x) => { most = Math.max(most, ...x.shops.map((y) => y.nail.length)) })
  assert.ok(most >= 2 && good.done >= 20)
  assert.ok(good.twice === 0 && good.noOk === 0 && good.wrong === 0)
})
test('5: each rest after a closed door is longer, and nothing is lost', () => {
  const s = make(5)
  const starts = []
  let at = 'office'
  run(s, 18, () => {
    const h = s.shops[1].helper
    if (h.at === 'go' && at !== 'go' && h.news[0].id === 2) starts.push(s.time)
    at = h.at
  })
  assert.ok(starts.length >= 2)
  const rests = starts.slice(1).map((t, i) => t - starts[i])
  assert.deepEqual(rests, [...rests].sort((a, b) => a - b))
  run(s, 72)
  assert.ok(s.lost === 0 && s.shut >= 4 && s.wrong === 0)
})
test('6: the same number is written twice in shop 1 and never in shop 2', () => {
  const s = run(make(6), 90)
  assert.ok(s.twice >= 4 && s.known >= 4)
  assert.equal(s.shops[1].board, s.shops[1].truth)
  assert.equal(s.shops[0].board - s.shops[0].truth, s.twice)
})
test('7: every fake note is believed in shop 1 and refused in shop 2', () => {
  const s = run(make(7), 90)
  assert.ok(s.fooled >= 8 && s.caught >= 8)
  assert.equal(s.shops[0].board - s.shops[0].truth, s.fooled)
  assert.equal(s.shops[1].board, s.shops[1].truth)
})
test('no news disappears: a shop knows it, it is lost, or somebody still has it', () => {
  for (const cfg of scenes.filter((c) => !c.ask)) {
    const s = run(new Sim(cfg), 90)
    const waiting = new Set(s.shops.flatMap((x) => [...x.news, ...x.walker.news, ...x.nail.flat(), ...(x.job?.news ?? []), ...(x.desk?.news ?? [])]).filter((n) => !n.known && !n.fake).map((n) => n.id))
    assert.equal(s.came, s.done + s.lost + waiting.size, JSON.stringify(cfg))
  }
})
test('the number "News heard" goes up when a shop gets the news, not when the work is done', () => {
  const s = make(4)
  run(s, 60, () => assert.equal(s.heard, s.shops.reduce((n, x) => n + x.nail.length + (x.job ? 1 : 0), s.done)))
  assert.ok(run(make(4), 4).heard === 1)
  for (const change of settings.filter((c) => c.open)) for (let at = 1; at < 14; at += 0.7) {
    const t = run(trying(change), at)
    t.set({ open: false })
    run(t, 6, () => assert.ok(t.heard >= t.done && t.heard + t.lost <= t.came, `${JSON.stringify(change)} ${at}`))
    t.set({ open: true })
    run(t, 20, () => assert.ok(t.heard >= t.done && t.heard + t.lost <= t.came, `${JSON.stringify(change)} ${at}`))
  }
})
test('a first frame that comes a little too early changes nothing', () => {
  for (const cfg of scenes) {
    const [s, fresh] = [new Sim(cfg), new Sim(cfg)]
    s.step(-0.01)
    assert.deepEqual(s, fresh)
  }
})
test('news is lost only where the office does not come again, or where a question gets no answer', () => {
  for (const cfg of scenes) if (run(new Sim(cfg), 90).lost) assert.ok(cfg.again === false || cfg.ask, JSON.stringify(cfg))
})
test('a closed shop does nothing at all', () => {
  const s = make(5)
  let before = null
  run(s, 60, () => {
    const x = s.shops[1]
    if (before && !before.open && !x.open) assert.ok(x.board === before.board && x.job?.left === before.left)
    before = { open: x.open, board: x.board, left: x.job?.left }
  })
})

// "Try it yourself": each live message must be true for the setting that shows it.
const TRUE = {
  fooled: (s) => s.fooled >= 3 && s.wrong > 0,
  slowTwice: (s) => s.noOk > 8 && s.twice >= 4 && s.wrong > 0,
  slow: (s) => s.noOk > 8 && s.known >= 5 && s.wrong === 0,
  twice: (s) => s.twice >= 4 && s.wrong > 0,
  once: (s) => s.walks <= s.came && s.wrong === 0,
  safe: (s) => s.wrong === 0 && s.lost === 0 && s.known >= 3 && s.caught >= 5 && s.done >= 10,
  closedWait: (s) => s.done === 0 && s.lost === 0 && s.shut > 8 && s.wrong === 0,
  closedLost: (s) => s.done === 0 && s.lost > 8,
}
test('every live message is used, and is true for its setting', () => {
  const seen = new Set()
  for (const change of settings) {
    const s = trying(change)
    const first = s.mood
    seen.add(first)
    run(s, 90, (x) => assert.equal(x.mood, first))
    assert.ok(TRUE[first](s), `${first} ${JSON.stringify(change)}`)
  }
  assert.deepEqual([...seen].sort(), Object.keys(moods).sort())
})
test('closing and opening goes on with the same day: with retries all news arrives, without them it is lost', () => {
  const s = run(trying(fine), 20)
  const before = s.done
  s.set({ open: false })
  run(s, 25)
  assert.ok(s.time > 40 && s.done <= before && s.shops[0].news.length >= 3)
  s.set({ open: true })
  run(s, 80)
  assert.ok(s.lost === 0 && s.wrong === 0 && s.shops[0].news.length <= 2 && s.done > before + 6)
  const once = run(trying({ ...fine, again: false }), 20)
  once.set({ open: false })
  run(once, 25)
  once.set({ open: true })
  assert.ok(once.lost >= 2 && run(once, 30).lost >= 2)
})
test('closing in the middle of the work never loses a note, in any setting with retries', () => {
  for (const change of settings.filter((c) => c.again && c.open)) for (let at = 1; at < 14; at += 0.7) {
    const s = run(trying(change), at)
    s.set({ open: false })
    run(s, 6)
    s.set({ open: true })
    run(s, 40)
    assert.equal(s.lost, 0)
    assert.ok(s.done >= 2, `${JSON.stringify(change)} ${at}`)
    if (change.numbers && change.marks) assert.equal(s.wrong, 0, `${JSON.stringify(change)} ${at}`)
  }
})
test('every other change starts a new day with exactly the settings the learner sees', () => {
  const s = run(trying({}), 30)
  s.set({ marks: true, open: true })
  assert.ok(s.time === 0 && s.wrong === 0 && s.shops[0].marks && !s.shops[0].okFirst)
  s.set({ open: false })
  s.set({ okFirst: true, open: s.shops[0].open })
  assert.ok(!s.shops[0].open && s.shops[0].marks && s.shops[0].okFirst)
})
test('the picture: nobody in the street stands on somebody else or leaves the picture', () => {
  for (const tall of [false, true]) for (const cfg of scenes) {
    run(new Sim(cfg), 40, (s, at) => {
      if (Math.round(at * 60) % 6) return
      const L = layout(tall, s)
      for (const x of s.shops) {
        const list = []
        if (x.helper.at !== 'office') list.push(place(L, x.i, -1, way(x.helper)))
        if (x.cheat.at !== 'away') list.push(place(L, x.i, 1, 0.35 + way(x.cheat) * 0.65))
        if (x.walker.at !== 'shop') list.push(place(L, x.i, 1, x.walker.at === 'desk' ? 0 : 1 - way(x.walker)))
        for (const p of list) assert.ok(p.x > 24 && p.x < L.box[0] - 24 && p.y > 50 && p.y < L.box[1] - 24, JSON.stringify([tall, cfg, p]))
        if (list.length > 1) assert.ok(Math.abs(list[0].x - list[1].x) >= 60 || Math.abs(list[0].y - list[1].y) >= 76, JSON.stringify([tall, cfg, list]))
      }
    })
  }
})
