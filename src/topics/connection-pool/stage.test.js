import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { Sim } from './sim.js'
import { cordAt, placesOf, seatAt, vanAt } from './places.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

// These tests read the real picture: which words are drawn, where they are, and what is drawn over them.
let vite
let Stage
before(async () => {
  vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-connection-pool-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  ;({ Stage } = await vite.ssrLoadModule('/src/topics/connection-pool/Stage.jsx'))
})
after(() => vite.close())

const VIEWS = [['shop', false], ['shop', true], ['computer', false], ['computer', true]]
const pool = (size, rate, lose = 0) => ({ 0: (s) => { s.setPool(true); s.setCount(size); s.setRate(rate) }, ...Object.fromEntries(Array.from({ length: lose }, (_, i) => [4 + i * 3, (s) => s.forgetOne()])) })
// "Try it yourself" in all its states: new ropes or a pool, every size, a small and a big crowd, one rope or all of them forgotten.
const states = [
  ...[0, 0.4, 1, 2.4].map((rate) => [`try it, new ropes, ${rate * 10} people`, tryIt.sim, { 0: (s) => s.setRate(rate) }, 40]),
  ...[1, 2, 4, 6].flatMap((size) => [0, 0.4, 2.4].flatMap((rate) => [0, size].map((lose) => [`try it, ${size} ropes, ${rate * 10} people, ${lose} forgotten`, tryIt.sim, pool(size, rate, lose), 40]))),
]
// A learner who changes many things.
const busy = { 2: (s) => s.setRate(1.8), 14: (s) => s.setPool(true), 18: (s) => s.setCount(6), 26: (s) => s.forgetOne(), 28: (s) => s.forgetOne(), 32: (s) => s.setCount(1), 38: (s) => s.setCount(6), 41: (s) => s.setPool(false), 50: (s) => { s.setPool(true); s.setRate(0.4) }, 53: (s) => s.forgetOne(), 58: (s) => s.ropes.forEach((r) => r?.state === 'pole' && s.tap(r)) }
const scenes = [
  ...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ['a busy learner', tryIt.sim, busy], ...states,
  ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]]),
]
// Every test looks at the same moments, so each picture is made only once.
const kept = new Map()
const draw = (scene, s, skin, tall) => {
  const key = `${scene[0]} ${Math.round(s.time * 60)} ${skin} ${tall}`
  if (!kept.has(key)) kept.set(key, drawn(s, skin, tall))
  return kept.get(key)
}
const watch = ([, cfg, does, seconds], look, every = 15) => {
  const s = new Sim(cfg)
  const end = seconds || cfg.loop || 70
  for (let i = 0; i < end * 60; i++) {
    if (i % 60 === 0) does?.[i / 60]?.(s)
    s.step(1 / 60)
    if (i % every === 0) look(s)
  }
}

// All words, all people and all boxes, with their place in the picture.
function drawn(sim, skin, tall, change) {
  const texts = []
  const movers = []
  const boxes = []
  const taps = []
  const faces = []
  const cores = []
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
      const box = { l, t, r: l + p.width * now.k, b: t + (p.height ?? 0) * now.k, fill: p.fill, edge: p.stroke, who: now.who, order: order++ }
      if (p['data-tap'] !== undefined) taps.push({ ...box, tap: p.onClick })
      else boxes.push(box)
    }
    if (type === 'circle' && p.r === '8.500' && p.cy === '-11') { const y = now.y - 11 * now.k; const r = 8.5 * now.k; faces.push({ l: now.x - r, r: now.x + r, t: y - r, b: y + r, who: now.who, order: order++ }) }
    if (type === 'rect' && ['#55e0b0', '#c9cede'].includes(p.fill)) cores.push(boxes.at(-1))
    // Circles with a number, and lines and signs that are drawn as a path, can hide something too.
    if (type === 'circle' && p.fill && p.fill !== 'none' && p.r > 7 && p.r !== '8.500') boxes.push({ l: now.x - p.r * now.k, r: now.x + p.r * now.k, t: now.y - p.r * now.k, b: now.y + p.r * now.k, fill: p.fill, who: now.who, order: order++ })
    if (type === 'text') {
      const text = [p.children].flat().join('')
      const size = Number(p.fontSize ?? p.style?.fontSize ?? 12) * now.k
      const w = text.length * size * 0.5
      const x = now.x + Number(p.x ?? 0) * now.k
      const base = now.y + Number(p.y ?? 0) * now.k
      const anchor = p.style?.textAnchor ?? p.textAnchor
      const left = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
      if (text) texts.push({ text, l: left, r: left + w, t: base - size * 0.7, b: base, red: /s-bad/.test(p.className ?? ''), order: order++ })
    }
    walk(p.children, now)
  }
  walk(Stage({ sim, skin, tall, step: { title: '' }, change }), { x: 0, y: 0, k: 1 })
  return { texts, movers, boxes, taps, faces, cores }
}
const over = (a, b) => Math.min(Math.min(a.r, b.r) - Math.max(a.l, b.l), Math.min(a.b, b.b) - Math.max(a.t, b.t))
const isNo = (t) => /^\d+$/.test(t) // the small number on a rope: a basket may pass over it

test('nobody who walks or waits ever covers a name or a sign, in every scene, view and size', () => {
  const found = new Map()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { texts, movers } = draw(scene, s, skin, tall)
      const k = placesOf(s, tall).L.k
      const [l, r, up, down] = skin === 'computer' ? [13, 13, 11, 11] : [12, s.cfg.solo || s.cfg.stand ? 12 : 23, 22, 15]
      for (const m of movers) for (const t of texts) if (over(t, { l: m.x - l * k, r: m.x + r * k, t: m.y - up * k, b: m.y + down * k }) > 1) found.set(`${scene[0]}, ${skin}, tall ${tall}: ${m.who} on “${t.text}”`, s.clock.toFixed(1))
    }
  })
  assert.deepEqual([...found], [])
})
test('no words lie on each other, at any moment', () => {
  const found = new Map()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { texts } = draw(scene, s, skin, tall)
      texts.forEach((a, i) => texts.slice(i + 1).forEach((b) => { if (over(a, b) > 1.5) found.set(`${scene[0]}, ${skin}, tall ${tall}: “${a.text}” and “${b.text}”`, s.clock.toFixed(1)) }))
    }
  })
  assert.deepEqual([...found], [])
})
test('no word leaves the picture, or lies under the buttons of the phone', () => {
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    for (const [skin, tall] of VIEWS) for (const t of draw(scene, s, skin, tall).texts) {
      if (!(t.l >= -1 && t.r <= (tall ? 381 : 861) && t.t >= -1 && t.b <= (tall ? 438 : 477))) found.add(`${scene[0]}, ${skin}, tall ${tall}: “${t.text}” is cut`)
      if (tall && t.r > 284 && t.t < 120) found.add(`${scene[0]}, ${skin}: “${t.text}” is under the buttons`)
    }
  }, 15)
  assert.deepEqual([...found], [])
})
test('no box, bubble, basket or cord covers a word', () => {
  const found = new Map()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { L, people, ropes } = placesOf(s, tall)
      const { texts, boxes } = draw(scene, s, skin, tall)
      for (const t of texts) {
        if (isNo(t.text)) continue
        for (const b of boxes) if (b.order > t.order && b.fill !== 'none' && over(t, b) > 1.5) found.set(`${scene[0]}, ${skin}, tall ${tall}: a box on “${t.text}”`, s.clock.toFixed(1))
        // A rope is a line of several pieces. Look at many points of it.
        const lines = ropes.filter((q) => q.part > 0).map((q) => [q.sill, ...q.shown])
        if (!/^(2.6|Madurai|All in 2.6!|Only Madurai|Lost)$/.test(t.text)) for (const line of lines) for (let i = 1; i < line.length; i++) for (let f = 0; f <= 1; f += 0.02) {
          const [x, y] = [line[i - 1].x + (line[i].x - line[i - 1].x) * f, line[i - 1].y + (line[i].y - line[i - 1].y) * f]
          if (x > t.l && x < t.r && y > t.t && y < t.b) found.set(`${scene[0]}, ${skin}, tall ${tall}: a rope through “${t.text}”`, s.clock.toFixed(1))
        }
        for (const q of ropes) if (q.basket && over(t, { l: q.basket.x - 10, r: q.basket.x + 10, t: q.basket.y - 9, b: q.basket.y + 9 }) > 2 && !/^(2.6|Madurai|All in 2.6!|Only Madurai|Lost)$/.test(t.text)) found.set(`${scene[0]}, ${skin}, tall ${tall}: a basket on “${t.text}”`, s.clock.toFixed(1))
      }
    }
  }, 30)
  assert.deepEqual([...found], [])
})
test('no box, sign, bubble or number ever covers a face or a core of the database, not for one moment', () => {
  const found = new Map()
  let [faces, cores] = [0, 0]
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const d = draw(scene, s, skin, tall)
      const things = [...d.boxes.filter((b) => b.fill !== 'none' && b.fill !== 'transparent' && !b.who), ...d.texts.map((t) => ({ ...t, fill: `“${t.text}”` }))]
      for (const f of [...d.faces, ...d.cores]) for (const b of things) if (b.order > f.order && !d.cores.includes(b) && over(f, b) > 0.8) found.set(`${scene[0]}, ${skin}, tall ${tall}: ${b.fill} on ${f.fill ? 'a core' : `the face of ${f.who ?? 'Raju or the keeper'}`}`, `${s.clock.toFixed(1)}, ${over(f, b).toFixed(1)}`)
      if (d.cores.length) { cores++; d.cores.forEach((a, i) => d.cores.slice(i + 1).forEach((b) => { if (over(a, b) > 1) found.set(`${scene[0]}, tall ${tall}: a core on a core`, s.clock.toFixed(1)) })) }
      faces += d.faces.length
    }
  })
  assert.ok(faces > 10000 && cores > 1000)
  assert.deepEqual([...found], [])
})
test('step 9: no rope hangs in front of the face of Raju or his brother', () => {
  const s = new Sim(steps[8].sim)
  const { type } = Stage({ sim: s, skin: 'shop', tall: true }).props.children.flat().filter((e) => typeof e?.type === 'function').find((e) => e.type.name === 'Raju')
  const names = Stage({ sim: s, skin: 'shop', tall: true }).props.children.flat().map((e) => e?.type?.name)
  assert.ok(type && names.lastIndexOf('Raju') > names.lastIndexOf('Rope'))
})
test('grow, bad day: who gives up goes back to the bus, and the bus is still there', () => {
  let seen = 0
  const { sim } = allTypes.find((t) => t.id === 'grow').bad
  for (const tall of [false, true]) {
    const last = new Map()
    watch(['', sim], (s) => {
      const { L, people } = placesOf(s, tall)
      const here = new Set(people.map((q) => q.p))
      for (const q of people) if (q.p.phase === 'lost') { assert.equal(vanAt(L, s)?.dx, 0); last.set(q.p, q) }
      for (const [p, q] of last) if (!here.has(p)) { seen++; last.delete(p); assert.ok(Math.hypot(q.x - L.door.x, q.y - L.door.y) < 14, `tall ${tall}: ${q.x}, ${q.y}`) }
    }, 1)
  }
  assert.ok(seen > 6)
})
test('a cord from the shared stand never crosses a name, a sign, or somebody else in a seat', () => {
  const found = new Set()
  let seen = 0
  for (const scene of scenes.filter(([, sim]) => sim.seats)) watch(scene, (s) => {
    for (const [skin, tall] of VIEWS) {
      const { L } = placesOf(s, tall)
      const sitting = s.people.filter((p) => p.seat !== undefined && p.phase === 'sit')
      const names = draw(scene, s, skin, tall).texts.filter((t) => /^(Shop \d|Server \d|Shanthi|Shared pool|Stopped|Gone home)$/.test(t.text))
      for (const p of sitting.filter((q) => q.state === 'rope')) {
        seen++
        const line = cordAt(L, p)
        for (let i = 1; i < line.length; i++) for (let f = 0; f <= 1; f += 0.02) {
          const [x, y] = [line[i - 1].x + (line[i].x - line[i - 1].x) * f, line[i - 1].y + (line[i].y - line[i - 1].y) * f]
          for (const t of names) if (x > t.l && x < t.r && y > t.t && y < t.b) found.add(`${scene[0]}, ${skin}, tall ${tall}: through “${t.text}”`)
          for (const q of sitting) if (q !== p && Math.abs(seatAt(L, q).x - x) < 6 * L.k && Math.abs(seatAt(L, q).y - y) < 14 * L.k) found.add(`${scene[0]}, ${skin}, tall ${tall}: over somebody in seat ${q.seat}`)
        }
      }
    }
  }, 10)
  assert.ok(seen > 1000)
  assert.deepEqual([...found], [])
})
test('Shop view never uses a computer word, and Computer view never uses a shop word', () => {
  const not = { shop: /server|request|database|connect|pool|core|\bapp\b|login|password|user|query|question|data/i, computer: /rope|raju|brother|kavitha|shanthi|bangle|basket|hook|slip|shop|home|beep|size|bell/i }
  for (const scene of scenes) watch(scene, (s) => {
    for (const skin of ['shop', 'computer']) for (const tall of [false, true]) for (const { text } of draw(scene, s, skin, tall).texts) assert.doesNotMatch(text, not[skin], scene[0])
  }, 30)
})
test('red words are only for trouble, and never beside a good message', () => {
  const red = new Set()
  for (const scene of scenes) watch(scene, (s) => { for (const [skin, tall] of VIEWS) for (const t of draw(scene, s, skin, tall).texts) if (t.red) red.add(t.text.replace(/\d+/g, 'N')) }, 15)
  assert.ok(red.size > 8)
  for (const text of red) assert.match(text, /^(No hook|is free!|Too many|connections|Lost|Gone home|Stopped|Beep!|Too late|Wrong size|Wrong data|\+N)$/)
})
test('the words in the picture are true', () => {
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    const { texts } = draw(scene, s, 'shop', true)
    const has = (w) => texts.filter((t) => t.text === w).length
    assert.equal(has('Lost'), s.lostRopes, scene[0])
    if (has('No hook')) assert.ok(s.clock - s.has('full').at(-1).at < 1.7 && s.has('full').at(-1).taken === 6, scene[0])
    if (has('Gone home')) assert.equal(s.keeper, false)
    if (has('Beep!')) assert.ok(s.clock - s.ringAt < 1.6 && s.people.some((p) => p.phase === 'lost'))
    if (has('Take the')) assert.ok(s.ropes.some((r) => r?.stage === 'clear' || s.clock - s.said.at > 1), scene[0])
    if (has('Always') && s.cfg.show === 'fixed') assert.equal(s.up.length, texts.some((t) => t.text === '1 rope') ? 1 : 3)
    if (has('One basket:')) assert.ok(s.trip > 0)
    const more = texts.filter((t) => /^\+\d+$/.test(t.text)).reduce((n, t) => n + Number(t.text), 0)
    const shown = placesOf(s, true).people.filter((q) => ['come', 'wait'].includes(q.p.phase)).length
    if (!s.cfg.seats) assert.equal(shown + more, s.people.filter((p) => ['come', 'wait'].includes(p.phase)).length, scene[0])
  }, 15)
})
test('people do not stand on or walk through each other', () => {
  const found = new Map()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const tall of [false, true]) {
      const { people } = placesOf(s, tall)
      people.forEach((a, i) => people.slice(i + 1).forEach((b) => {
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < (tall ? 11 : 18)) found.set(`${scene[0]}, tall ${tall}: ${a.p.phase} and ${b.p.phase}`, `${s.clock.toFixed(1)} d ${d.toFixed()}`)
      }))
    }
  }, 6)
  assert.deepEqual([...found], [])
})
test('nobody jumps, and nobody steps back in the first moment', () => {
  const found = new Map()
  for (const scene of scenes) for (const tall of [false, true]) {
    let last = null
    let round = 0
    watch(scene, (s) => {
      const now = new Map(placesOf(s, tall).people.map((q) => [q.p, q]))
      if (last && round === s.round) for (const [p, q] of now) {
        const b = last.get(p)
        if (b && Math.hypot(q.x - b.x, q.y - b.y) > (tall ? 21 : 30)) found.set(`${scene[0]}, tall ${tall}: ${p.phase}`, `${s.clock.toFixed(1)} ${b.x.toFixed()},${b.y.toFixed()} to ${q.x.toFixed()},${q.y.toFixed()}`)
        if (b && p.phase === 'wait' && s.clock < 2 && q.x > b.x + 1) found.set(`${scene[0]}: steps back`, s.clock)
      }
      ;[last, round] = [now, s.round]
    }, 1)
  }
  assert.deepEqual([...found], [])
})
test('a tap on the forgotten rope itself brings it back, in both views and sizes', () => {
  for (const [skin, tall] of VIEWS) {
    const s = new Sim(tryIt.sim)
    s.setPool(true)
    s.setCount(6)
    for (let i = 0; i < 6; i++) { s.forgetOne(); for (let k = 0; k < 400; k++) s.step(1 / 60) }
    for (let left = 6; left > 0; left--) {
      assert.equal(s.lostRopes, left)
      const { taps, boxes, movers } = drawn(s, skin, tall, (f) => f(s))
      assert.equal(taps.length, left)
      const { L, ropes } = placesOf(s, tall)
      const q = ropes.find((r) => r.r.state === 'pole')
      const hit = taps.filter((t) => q.x > t.l && q.x < t.r && L.spot > t.t && L.spot < t.b)
      assert.ok(hit.length >= 1)
      // No other box lies above it. People let the tap through.
      assert.ok(!boxes.some((b) => b.order > hit.at(-1).order && over(b, hit.at(-1)) > 0) && movers)
      hit.at(-1).tap()
    }
  }
})
test('the words between two rounds say only that it starts again', () => {
  for (const scene of scenes) if (scene[1].loop) {
    let seen = 0
    watch(scene, (s) => { if (s.curtain > 0.5 && s.curtain < 1) { seen++; assert.equal(drawn(s, 'shop', true).texts.at(-1).text, 'From the start') } }, 1)
    assert.ok(seen > 0, scene[0])
  }
})
