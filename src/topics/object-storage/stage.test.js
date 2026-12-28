import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { Sim } from './sim.js'
import { layout, placeHelpers, placePeople } from './places.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

// These tests read the real picture: which words are drawn, where they are, and what is drawn over them.
let vite
let Stage
before(async () => {
  vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-object-storage-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  ;({ Stage } = await vite.ssrLoadModule('/src/topics/object-storage/Stage.jsx'))
})
after(() => vite.close())

const VIEWS = [['shop', false], ['shop', true], ['computer', false], ['computer', true]]
// Learners who change many things.
const crowd = { 2: (s) => s.setRate(0.8), 4: (s) => s.setFresh(0.3), 20: (s) => s.mice(), 40: (s) => s.setRate(0.3) }
const cabinet = { 0: (s) => s.setPlace('cabinet'), ...crowd }
const store = { 0: (s) => s.setPlace('store'), ...crowd, 30: (s) => s.setSlips(true), 50: (s) => s.mice() }
// "Try it yourself" in all its states: each place, each slider at both ends, first with time to get full, then the mice, then without them.
const states = ['cupboard', 'cabinet', 'store', 'slips'].flatMap((place) => [0, 0.8].flatMap((rate) => [0, 0.3].map((fresh) => [
  `try it, ${place}, people ${rate * 10}, new ${fresh * 10}`, tryIt.sim,
  { 0: (s) => { if (place !== 'cupboard') s.setPlace(place === 'slips' ? 'store' : place); if (place === 'slips') s.setSlips(true); s.setRate(rate); s.setFresh(fresh) }, 75: (s) => s.mice() }, 100,
])))
const scenes = [
  ...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ['try it', tryIt.sim], ['busy cupboards', tryIt.sim, crowd], ['busy cabinet', tryIt.sim, cabinet], ['busy storehouse', tryIt.sim, store], ...states,
  ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]]),
]
const watch = ([, cfg, does, seconds], look, every = 12) => {
  const s = new Sim(cfg)
  const end = seconds || cfg.loop || 70
  for (let i = 0; i < end * 60; i++) {
    if (i % 60 === 0) does?.[i / 60]?.(s)
    s.step(1 / 60)
    if (i % every === 0) look(s)
  }
}

// All words, and all people, with their place in the picture.
function drawn(sim, skin, tall) {
  const texts = []
  const movers = []
  const boxes = [] // everything with four sides: rooms, papers, frames and bubbles
  let order = 0
  const walk = (el, at) => {
    if (Array.isArray(el)) return el.forEach((e) => walk(e, at))
    if (!el || typeof el !== 'object') return
    const { type, props: p } = el
    if (typeof type === 'function') return walk(type(p), at)
    const [, dx = 0, dy = 0] = /translate\((\S+) (\S+)\)/.exec(p.transform ?? '') ?? []
    const k = Number(/scale\((\S+?)[ )]/.exec(p.transform ?? '')?.[1] ?? 1)
    const now = { x: at.x + dx * at.k, y: at.y + dy * at.k, k: at.k * k, who: p['data-who'] ?? at.who }
    if (p['data-who']) movers.push({ who: now.who, x: now.x, y: now.y })
    if (type === 'rect' && p.width) {
      const l = now.x + Number(p.x ?? 0) * now.k
      const t = now.y + Number(p.y ?? 0) * now.k
      boxes.push({ l, t, r: l + p.width * now.k, b: t + p.height * now.k, fill: p.fill, edge: p.stroke, who: now.who, order: order++ })
    }
    if (type === 'text') {
      const text = [p.children].flat().join('')
      const size = Number(p.fontSize ?? p.style?.fontSize ?? 12) * now.k
      const w = text.length * size * 0.48
      const x = now.x + Number(p.x ?? 0) * now.k
      const base = now.y + Number(p.y ?? 0) * now.k
      const anchor = p.style?.textAnchor ?? p.textAnchor
      const left = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
      if (text) texts.push({ text, l: left, r: left + w, t: base - size * 0.7, b: base, red: /s-bad/.test(p.className ?? ''), who: now.who, order: order++ })
    }
    walk(p.children, now)
  }
  walk(Stage({ sim, skin, tall, step: { title: '' } }), { x: 0, y: 0, k: 1 })
  return { texts, movers, boxes }
}

test('nobody who walks or waits ever covers a name or a sign, in every scene, view and size', () => {
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { texts, movers } = drawn(s, skin, tall)
      const [w, h] = tall ? [8, 12] : [13, 22]
      for (const m of movers) for (const t of texts) {
        if (t.who === m.who || (t.who && /^[\d?]+$/.test(t.text))) continue // what a phone shows is not a name
        if (Math.min(t.r, m.x + w) - Math.max(t.l, m.x - w) > 1 && Math.min(t.b, m.y + h) - Math.max(t.t, m.y - h) > 1) found.add(`${scene[0]}, ${skin}, tall ${tall}: person on “${t.text.replace(/\d+/, 'N')}”`)
      }
    }
  })
  assert.deepEqual([...found], [])
})
test('no helper covers a name, and “not here” is said only when somebody really gets nothing', () => {
  const found = new Set()
  for (const scene of scenes) if (scene[1].scene !== 'hall') {
    let said = null
    watch(scene, (s) => {
      if (s.curtain > 0) return
      for (const tall of [false, true]) {
        const { texts } = drawn(s, 'shop', tall)
        const [w, h] = tall ? [8, 13] : [14, 24]
        for (const m of placeHelpers(layout(s, tall), s)) for (const t of texts) {
          if (s.busyMoving && t.l > (tall ? 0 : 500)) continue // they carry everything from one cabinet into the other, in front of both
          if (!t.who && t.text !== 'Not here' && Math.min(t.r, m.x + w) - Math.max(t.l, m.x - w) > 2 && Math.min(t.b, m.y + h) - Math.max(t.t, m.y - h) > 2) found.add(`${scene[0]}, tall ${tall}: helper ${m.r} ${m.s?.n} on “${t.text}”`)
        }
        if (texts.some((t) => t.text === 'Not here')) said ??= { at: s.time, lost: s.lost }
      }
      if (said && s.time > said.at + 1.3) { if (s.lost === said.lost) found.add(`${scene[0]}: “Not here”, but nobody leaves`); said = null }
    })
  }
  assert.deepEqual([...found], [])
})
test('no words lie on each other, at any moment', () => {
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { texts } = drawn(s, skin, tall)
      texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => {
        if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 2) found.add(`${scene[0]}, ${skin}, tall ${tall}: “${a.text}” and “${b.text}”`)
      }))
    }
  })
  assert.deepEqual([...found], [])
})
test('no word leaves the picture, or lies under the buttons of the phone', () => {
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    for (const [skin, tall] of VIEWS) for (const t of drawn(s, skin, tall).texts) {
      if (!(t.l >= -1 && t.r <= (tall ? 381 : 861) && t.t >= -1 && t.b <= (tall ? 458 : 478))) found.add(`${scene[0]}, ${skin}, tall ${tall}: “${t.text}” is cut`)
      if (tall && t.r > 284 && t.t < 118) found.add(`${scene[0]}, ${skin}: “${t.text}” is under the buttons`)
    }
  }, 15)
  assert.deepEqual([...found], [])
})
test('Shop view never uses a computer word, and Computer view never uses a shop word', () => {
  const not = { shop: /server|request|database|network|storage|key|disk|path|\bdrive\b|archive|block|data|version|\.jpg|\bsaved\b|connect|signed|link/i, computer: /cupboard|cabinet|drawer|register|\broom\b|storehouse|shelf|cellar|leela|\brent\b|mice|cop(y|ies)|building|painting|slip|wall\b/i }
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    for (const skin of ['shop', 'computer']) for (const tall of [false, true]) for (const { text } of drawn(s, skin, tall).texts) if (not[skin].test(text)) found.add(`${scene[0]}, ${skin}: ${text}`)
  }, 30)
  assert.deepEqual([...found], [])
})
test('red words are only for trouble', () => {
  const red = new Set()
  for (const scene of scenes) watch(scene, (s) => { for (const [skin, tall] of VIEWS) for (const t of drawn(s, skin, tall).texts) if (t.red) red.add(t.text.replace(/\d+/g, 'N')) }, 15)
  assert.ok(red.size > 5)
  for (const text of red) assert.match(text, /^(Full|Not here|Not found|Too old|Refused|Come|tomorrow|Takes|hours|Too late|(Building|Data centre) N|Paid: N|N (dots|lines) waiting)$/)
})
test('the picture never says that everything is copied, saved or done while it is not', () => {
  for (const scene of scenes) watch(scene, (s) => {
    const done = s.windows.some((op) => op && op.stages[op.i][0] === 'done')
    assert.equal(drawn(s, 'shop', true).texts.some((t) => t.text === 'Done'), done, scene[0])
  }, 30)
})
test('people do not stand on or walk through each other', () => {
  const report = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const tall of [false, true]) {
      const L = layout(s, tall)
      const all = placePeople(L, s)
      all.forEach((a, i) => all.slice(i + 1).forEach((b) => {
        if (Math.hypot(a.x - b.x, a.y - b.y) < (tall ? 11 : 20)) report.add(`${scene[0]}, tall ${tall}: ${a.p.phase} and ${b.p.phase}`)
      }))
    }
  }, 6)
  assert.deepEqual([...report], [])
})
test('nobody jumps, and nobody steps back in the first moment', () => {
  const found = new Set()
  for (const scene of scenes) for (const tall of [false, true]) {
    let before = null
    let round = 0
    let place = null
    watch(scene, (s) => {
      const L = layout(s, tall)
      const now = new Map([...placePeople(L, s).map((v) => [v.p, v]), ...(s.cfg.scene === 'hall' ? [] : placeHelpers(L, s).map((h) => [`helper ${h.r}`, h]))])
      if (before && round === s.round && place === s.place) for (const [p, q] of now) {
        const b = before.get(p)
        if (b && Math.hypot(q.x - b.x, q.y - b.y) > (tall ? 21 : 25)) found.add(`${scene[0]}, tall ${tall}: ${p.phase ?? p} jumps ${b.x.toFixed()},${b.y.toFixed()} to ${q.x.toFixed()},${q.y.toFixed()}`)
        if (b && p.phase === 'line' && s.clock < 2 && p.q > 0.1 && (tall ? q.y < b.y - 1 : q.x < b.x - 1)) found.add(`${scene[0]}: steps back`)
      }
      ;[before, round, place] = [now, s.round, s.place]
    }, 1)
  }
  assert.deepEqual([...found], [])
})
test('the words between two rounds say only that it starts again', () => {
  for (const scene of scenes) if (scene[1].loop) {
    let seen = 0
    watch(scene, (s) => { if (s.curtain > 0.5) { seen++; assert.equal(drawn(s, 'shop', true).texts.at(-1).text, 'From the start') } }, 6)
    assert.ok(seen > 0, scene[0])
  }
})

// How far two boxes lie on each other.
const over = (a, b) => Math.min(Math.min(a.r, b.r) - Math.max(a.l, b.l), Math.min(a.b, b.b) - Math.max(a.t, b.t))

test('no bubble, paper or frame covers a word, or cuts through it, in every scene, view and size', () => {
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { texts, boxes } = drawn(s, skin, tall)
      for (const t of texts) for (const b of boxes) {
        if (t.who && b.who !== t.who && /^\d+$/.test(t.text)) continue // somebody walks past another phone
        // A shelf number has a white edge and stays in front of what passes. A prize stands on the corner of its painting.
        const inside = b.l <= t.l + 3 && b.r >= t.r - 3 && b.t <= t.t + 2 && b.b >= t.b - 2
        if (s.busyMoving || (b.order < t.order && boxes.some((c) => c.order > b.order && c.order < t.order && c.fill !== 'none' && c.l <= t.l + 3 && c.r >= t.r - 3 && c.t <= t.t + 2 && c.b >= t.b - 2))) continue // a bubble of its own hides what is behind it
        if (b.order > t.order ? b.fill !== 'none' && over(t, b) > 2 : b.edge && !/^\d$/.test(t.text) && !inside && over(t, b) > 1.5) found.add(`${scene[0]}, ${skin}, tall ${tall}: ${b.order > t.order ? 'on' : 'through'} “${t.text.replace(/\d+/, 'N')}”`)
      }
    }
  })
  assert.deepEqual([...found], [])
})
test('the register and the list show every line that somebody looks for, and say how many more there are', () => {
  const found = new Set()
  let looked = 0
  for (const scene of scenes) if (scene[1].scene !== 'hall' || scene[1].shelf) watch(scene, (s) => {
    if (['book', 'block'].includes(s.place) || s.cfg.show) return
    for (const [skin, tall] of VIEWS) {
      const { texts, boxes } = drawn(s, skin, tall)
      const yellow = boxes.filter((b) => b.fill === '#ffc931').flatMap((b) => texts.filter((t) => t.order > b.order && over(t, b) > 4).map((t) => t.text))
      const where = `${scene[0]}, ${skin}, tall ${tall}`
      // Whoever is read about has a yellow line in the register.
      if (s.cfg.scene !== 'hall') for (const { job } of s.rooms) if (job?.steps[job.i]?.n === 'read') {
        looked++
        const id = s.find(job.who)?.id ?? job.who.item
        const name = s.place === 'store' ? new RegExp(`-${id}$`) : new RegExp(`: ${['elephant', 'kite', 'fish', 'peacock', 'flower', 'boat'][s.pics[id]]}`)
        if (!yellow.some((t) => name.test(t))) found.add(`${where}: no line for ${id}`)
      }
      // Whoever goes home with a copy from the storehouse had a yellow line in its list.
      if (s.cfg.shelf) for (const op of s.windows) if (op && op.kind === 'get' && op.stages[op.i][0] === 'list') { looked++; if (!yellow.some((t) => t.endsWith(`-${op.item.id}`))) found.add(`${where}: list, no line for ${op.item.id}`) }
      // Lines that are drawn, and lines that are not.
      const lines = texts.filter((t) => (s.place === 'store' ? /^[a-z]+-\d+$/ : /^\w+: [a-z]+$/).test(t.text)).length
      const more = texts.filter((t) => /^\+ \d+ more$/.test(t.text)).reduce((n, t) => n + parseInt(t.text.slice(2)), 0)
      const all = (s.cfg.scene === 'hall' ? 0 : s.lines.length) + (s.cfg.shelf ? s.items.filter((x) => x.listed).length : 0)
      if (!s.cfg.versions && lines + more !== all) found.add(`${where}: ${lines} lines and ${more} more, but there are ${all}`)
    }
  })
  assert.ok(looked > 500)
  assert.deepEqual([...found], [])
})
test('in every step but the longest ones, all lines of the register are there at once, on the phone too', () => {
  for (const scene of scenes.filter(([n]) => /^step [235678]$|^file bad$/.test(n))) watch(scene, (s) => {
    for (const tall of [false, true]) assert.ok(!drawn(s, 'shop', tall).texts.some((t) => /more$/.test(t.text)), `${scene[0]}, tall ${tall}`)
  }, 30)
})
test('Mala, Ravi and Grandpa have their name in the picture while they stand in front of a room', () => {
  for (const scene of scenes) watch(scene, (s) => {
    for (const tall of [false, true]) for (const p of s.people) {
      if (!p.name || p.phase !== 'line' || p.q > 1 || (!tall && p.room)) continue
      if (s.people.some((x) => x.phase === 'out' && x.room === p.room && Math.abs(x.q - p.q) < 2)) continue
      assert.ok(drawn(s, 'shop', tall).texts.some((t) => t.text === p.name), `${scene[0]}, tall ${tall}: ${p.name}`)
    }
  }, 30)
})

test('the states of “Try it yourself” really get full, and the mice really come and go', () => {
  const [full, empty] = [new Set(), new Set()]
  for (const scene of states) watch(scene, (s) => {
    const { texts } = drawn(s, 'shop', true)
    if (texts.some((t) => t.text === 'Full')) full.add(s.place)
    if (s.time > 75 && s.time < 78) empty.add(s.place)
    if (s.items.length >= s.cap && s.place === 'cabinet') assert.ok(texts.some((t) => t.text === 'Full'), scene[0])
  }, 30)
  assert.deepEqual([[...full].sort(), [...empty].sort()], [['cabinet', 'cupboard'], ['cabinet', 'cupboard', 'store']])
})
