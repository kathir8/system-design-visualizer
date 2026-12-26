import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'
import { layout, place } from './layout.js'

const make = (n) => new Sim(steps[n - 1].sim)
const run = (sim, seconds, each) => {
  for (let i = 1; i <= seconds * 60; i++) { sim.step(1 / 60); each?.(sim, i / 60) }
  return sim
}
// Every setting a learner can make in "Try it yourself".
const settings = [
  ...[0.5, 3, 9].map((every) => ({ how: 'poll', every })),
  ...['long', 'stream', 'open'].flatMap((how) => [0, 4].flatMap((wish) => [99, 2].map((lines) => ({ how, wish, lines })))),
]
const trying = (change) => new Sim({ ...tryIt.sim, ...change })
const scenes = [...steps.map((s) => s.sim), ...allTypes.flatMap((t) => [t.good.sim, t.bad.sim]), ...settings.map((s) => ({ ...tryIt.sim, ...s }))]

test('1: every cycle gets ready, and nobody ever hears it', () => {
  const s = run(make(1), 90)
  assert.ok(s.repaired === 3 && s.ready.length === 3 && s.done === 0 && s.empty === 3 && s.calls === 3)
})
test('2, 3 and 4: calling too often stops the work, and calling rarely brings late news', () => {
  const [often, some, rarely] = [3, 2, 4].map((n) => run(make(n), 90))
  assert.ok(often.repaired === 0 && often.phoneTime > 85)
  assert.ok(some.done >= 5 && some.empty > some.done * 5 && some.lateBy < rarely.lateBy)
  assert.ok(rarely.repaired > some.repaired && rarely.lateBy > 5)
})
test('5 and 6: with a held or an open line, the news comes at once and no answer is empty', () => {
  const long = run(make(5), 90)
  const open = run(make(6), 90)
  for (const s of [long, open]) assert.ok(s.empty === 0 && s.lateBy < 1.6 && s.lost === 0)
  assert.ok(open.calls === 3 && long.calls >= long.done)
})
test('7: the first three homes keep their lines, and home 4 never gets one', () => {
  const s = run(make(7), 90, (x) => assert.ok(x.used <= 3 && !['ring', 'open'].includes(x.homes[3].line)))
  assert.ok(s.busyTones > 15 && s.homes[3].heard !== 'news' && s.waits(3).length === 2)
})
test('the mechanic never repairs and speaks at the same moment', () => {
  for (const cfg of scenes) {
    let before = null
    run(new Sim(cfg), 40, (s) => {
      if (before?.phone && before.work && s.work === before.work && s.onPhone) assert.equal(s.work.left, before.left)
      before = { phone: s.onPhone, work: s.work, left: s.work?.left }
    })
  }
})
test('no news disappears: it is heard, lost, still in the shop, or on its way', () => {
  for (const cfg of scenes) {
    const s = run(new Sim(cfg), 90)
    const onTheWay = s.words.filter((w) => w.kind === 'news').reduce((n, w) => n + w.count, 0)
    assert.equal(s.repaired, s.done + s.lost + s.ready.length + onTheWay, JSON.stringify(cfg))
  }
})
test('news is lost only where lines break', () => {
  for (const cfg of scenes) assert.equal(run(new Sim(cfg), 90).lost > 0, Boolean(cfg.cut), JSON.stringify(cfg))
})
test('there are never more lines in use than the shop has', () => {
  for (const cfg of scenes) run(new Sim(cfg), 60, (s) => assert.ok(s.used <= s.lines, JSON.stringify(cfg)))
})

// "Try it yourself": each live message must be true for the setting that shows it.
const TRUE = {
  often: (s) => s.phoneTime > 75 && s.repaired <= 3,
  sometimes: (s) => s.done >= 6 && s.empty > s.done * 2 && s.phoneTime < 50,
  rarely: (s) => s.phoneTime < 25 && s.lateBy > 5,
  long: (s) => s.empty === 0 && s.lateBy < 1.6 && s.calls >= s.done,
  stream: (s) => s.calls === 3 && s.lateBy < 1.6 && s.wishes === 0,
  open: (s) => s.calls === 3 && s.lateBy < 1.6 && s.wishes === 0,
  bothWays: (s) => s.calls === 3 && s.wishes > 40 && s.lateBy < 1.6,
  secondCall: (s) => s.wishes > 40 && s.calls >= s.wishes + 3,
  fewLong: (s) => s.busyTones > 10 && s.homes.every((h) => h.asked > 3),
  few: (s) => s.busyTones > 10 && s.homes[2].line !== 'open' && s.calls > 10 && (s.wish === 0 || s.wishes > 20),
  noRoom: (s) => s.refused > 30 && s.wishes === 0,
  longNoRoom: (s) => s.refused > s.wishes * 1.5 && s.wishes > 5,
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
test('a home that is left out never gets a line, and with long polling everyone gets a turn', () => {
  for (const how of ['stream', 'open']) run(trying({ how, lines: 2 }), 60, (s) => assert.notEqual(s.homes[2].line, 'open'))
  const got = new Set()
  run(trying({ how: 'long', lines: 2 }), 90, (s) => s.homes.forEach((h) => h.heard === 'news' && got.add(h.i)))
  assert.equal(got.size, 3)
})
test('every change starts clean: no switch works that the learner cannot see', () => {
  const same = (a, b) => ['how', 'every', 'wish', 'lines', 'cut', 'mood', 'calls', 'time'].forEach((k) => assert.equal(a[k], b[k], k))
  const s = trying({})
  s.set({ how: 'open' }); s.set({ wish: 4 }); s.set({ lines: 2 })
  same(s, trying({ how: 'open', wish: 4, lines: 2 }))
  run(s, 5)
  s.set({ how: 'poll' })
  same(s, trying({}))
  s.set({ how: 'long' })
  same(s, trying({ how: 'long' }))
})

test('a bell comes only on cycles of a home that asked for one', () => {
  const seen = new Set()
  run(make(6), 90, (s) => { if (s.work) seen.add(s.work.bell); s.ready.forEach((r) => r.bell && assert.ok(s.homes[r.home].bell)) })
  assert.ok(seen.has(true) && seen.has(false))
  run(make(5), 60, (s) => assert.ok(!s.work?.bell))
})
test('the picture: words never lie on each other and never leave the picture', () => {
  for (const tall of [false, true]) for (const cfg of scenes) {
    run(new Sim(cfg), 40, (s, at) => {
      if (Math.round(at * 60) % 6) return
      const L = layout(tall, s)
      const boxes = s.words.map((w) => {
        const wide = 30 // half of the longest word, “Not yet”
        const p = place(w, s.homes[w.home], L, tall ? 12 : wide)
        return { p, w }
      })
      for (const { p } of boxes) assert.ok(p.x > 28 && p.x < L.box[0] - 28 && p.y > 12 && p.y < L.box[1] - 12, JSON.stringify([tall, cfg, p]))
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const [a, b] = [boxes[i].p, boxes[j].p]
        assert.ok(Math.abs(a.x - b.x) >= 44 || Math.abs(a.y - b.y) >= 23, JSON.stringify([tall, cfg, boxes[i].w.kind, boxes[j].w.kind, a, b]))
      }
    })
  }
})
