import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { Sim } from './sim.js'
import { layout, placesOf } from './places.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

// These tests read the real picture: what is drawn, where it is, and what a tap on it does.
let vite
let Stage
before(async () => {
  vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-proxy-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  ;({ Stage } = await vite.ssrLoadModule('/src/topics/proxy/Stage.jsx'))
})
after(() => vite.close())

const VIEWS = [['shop', false], ['shop', true], ['computer', false], ['computer', true]]
const scenes = [...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ['try it', tryIt.sim], ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]])]
const watch = (cfg, seconds, look, every = 6) => {
  const s = new Sim(cfg)
  for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); if (i % every === 0) look(s) }
  return s
}

// All texts, circles and rectangles in the order in which they are drawn, with their place in the picture.
function drawn(s, skin, tall, change) {
  const out = []
  const walk = (el, at) => {
    if (Array.isArray(el)) return el.forEach((e) => walk(e, at))
    if (!el || typeof el !== 'object') return
    const { type, props: p } = el
    if (typeof type === 'function') return walk(type(p), at)
    const [, dx = 0, dy = 0] = /translate\((\S+) (\S+)\)/.exec(p.transform ?? '') ?? []
    const k = Number(/scale\(([^)]+)\)/.exec(p.transform ?? '')?.[1] ?? 1)
    const now = { x: at.x + dx * at.k, y: at.y + dy * at.k, k: at.k * k, tap: p.onClick ?? at.tap, off: at.off || p.pointerEvents === 'none', top: at.top ?? el, stroke: p.stroke ?? at.stroke }
    const box = (x, y, w, h) => ({ x: now.x + x * now.k, y: now.y + y * now.k, w: w * now.k, h: h * now.k })
    const n = (v) => Number(v ?? 0)
    if (type === 'text') {
      const text = [p.children].flat().join('')
      const w = text.length * p.style.fontSize * 0.53
      out.push({ ...now, type, text, c: p.className, anchor: p.style.textAnchor, ...box(n(p.x) - (p.style.textAnchor === 'start' ? 0 : p.style.textAnchor === 'end' ? w : w / 2), n(p.y) - p.style.fontSize * 0.75, w, p.style.fontSize * 0.75) })
    }
    if (type === 'rect') out.push({ ...now, type, ...box(n(p.x), n(p.y), n(p.width), n(p.height)) })
    if (type === 'circle') out.push({ ...now, type, ...box(n(p.cx) - n(p.r), n(p.cy) - n(p.r), 2 * p.r, 2 * p.r) })
    if (type === 'path') out.push({ ...now, type, d: p.d, stroke: p.stroke ?? at.stroke })
    walk(p.children, { ...now, top: type === 'svg' ? undefined : now.top })
  }
  walk(Stage({ sim: s, skin, tall, change, step: tryIt }), { x: 0, y: 0, k: 1 })
  return out
}
const over = (a, b, by = 0) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > by && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > by
const slipBox = (s, skin, L) => {
  const lower = skin === 'computer' || !['hand', 'yard', 'out', 'line', 'back', 'home', 'look'].includes(s.order.phase) ? 0 : 9
  const w = skin === 'computer' ? 42 : 38
  return { x: s.x - (w / 2) * L.k, y: s.y + (lower - 14) * L.k, w: w * L.k, h: 28 * L.k }
}

test('a tap on Mani or Selvi reaches them, wherever they are and whatever lies on them', () => {
  for (const [skin, tall] of VIEWS) {
    let away = 0
    watch(tryIt.sim, 60, (s) => {
      const hit = (x, y) => {
        const top = drawn(s, skin, tall, (fn) => fn({ tapHelper: () => { hit.who = 'helper' }, tapDesk: () => { hit.who = 'desk' } }))
          .filter((e) => e.w && !e.off && x > e.x && x < e.x + e.w && y > e.y && y < e.y + e.h).at(-1)
        hit.who = null
        top?.tap?.()
        return hit.who
      }
      const { L, people } = placesOf(s, tall, skin)
      const mani = skin === 'shop' ? people.find((p) => p.helper) : L.base
      if (Math.hypot(mani.x - L.base.x, mani.y - L.base.y) > 60) away++
      for (const dy of [-10, 0, 8]) assert.equal(hit(mani.x, mani.y + dy), 'helper', `${skin} tall ${tall} at ${s.time.toFixed(1)}: Mani, ${s.carrying?.phase}`)
      for (const dy of [-10, 0, 8]) assert.equal(hit(L.desk.x + 3, L.desk.y + dy), 'desk', `${skin} tall ${tall} at ${s.time.toFixed(1)}: Selvi`)
    }, 20)
    if (skin === 'shop') assert.ok(away > 20, `on the road ${away} times`)
  }
})
test('step 7: the paper with the two names covers no other name, not the box and not the one in the middle', () => {
  for (const [skin, tall] of VIEWS) {
    let seen = 0
    watch(steps[6].sim, 60, (s) => {
      const all = drawn(s, skin, tall)
      const to = all.find((e) => e.text?.startsWith('To: '))
      const { L, people, slips } = placesOf(s, tall, skin)
      if (!to) return
      seen++
      const mine = all.filter((e) => e.top === to.top)
      const paper = mine.find((e) => e.type === 'rect')
      const where = `${skin} tall ${tall} at ${s.time.toFixed(1)}`
      assert.ok(paper.x > 0 && paper.y > 0 && paper.x + paper.w < L.W, where)
      assert.ok(!tall || paper.x < 268 && paper.x + paper.w < 272 || paper.y > 66, `${where}: under the buttons`)
      for (const e of all) if (e.type === 'text' && !mine.includes(e)) assert.ok(!over(paper, e, -1), `${where}: covers “${e.text}”`)
      assert.ok(!over(paper, slipBox(slips[0], skin, L)), `${where}: covers the box`)
      const r = tall ? 20 : 24
      const middle = skin === 'computer' ? [{ x: L.base.x - r, y: L.base.y - r, w: 2 * r, h: 2 * r }] : people.map((p) => ({ x: p.x - 11 * L.k, y: p.y - 20 * L.k, w: 22 * L.k, h: 35 * L.k }))
      for (const p of middle) assert.ok(!over(paper, p), `${where}: covers a person or the proxy`)
      const from = mine.find((e) => e.text?.startsWith('From: '))
      assert.ok(!/s-bad/.test(from.c), `${where}: “${from.text}” is no problem, but it is red`)
    })
    assert.ok(seen > 200, `${seen}`)
  }
})
test('phone: nobody covers the name of a room, at home or on the way', () => {
  const wide = { Anu: 22.5, Bala: 23.7, Charu: 33.5, Dev: 22.4 } // measured in the browser
  for (const [id, cfg] of scenes.filter(([, c]) => c.students)) {
    let looks = 0
    watch(cfg, 90, (s) => {
      const { L, people } = placesOf(s, true, 'shop')
      const names = drawn(s, 'shop', true).filter((e) => e.type === 'text' && e.c.includes('s-soft') && wide[e.text])
        .map((e) => ({ ...e, w: wide[e.text], x: e.x + (e.w - wide[e.text]) / (e.anchor === 'end' ? 1 : 2) }))
      assert.equal(names.length, cfg.students, id)
      for (const p of people) {
        const k = p.home ? 0.95 : L.k
        const long = !p.helper && p.who.kind === 'student' && p.who.i % 2 === 0
        const hair = { x: p.x - 12.3 * k, y: p.y - 15 * k, w: 24.6 * k, h: 19 * k }
        const body = { x: p.x - 11.8 * k, y: p.y - 5.8 * k, w: 23.6 * k, h: 21.6 * k }
        for (const n of names) {
          const dx = Math.max(n.x - p.x, 0, p.x - n.x - n.w)
          const dy = Math.max(n.y - (p.y - 11 * k), 0, p.y - 11 * k - n.y - n.h)
          assert.ok(Math.hypot(dx, dy) > 9.3 * k && !over(body, n) && !(long && over(hair, n)), `${id} at ${s.time.toFixed(1)}: ${p.key} covers “${n.text}”`)
        }
      }
      looks++
    }, 3)
    assert.ok(looks > 1000)
  }
})
test('homes stand beside the road, and no home and no box lies on the name of somebody in the middle', () => {
  for (const [id, cfg] of scenes) for (const [skin, tall] of VIEWS) {
    const L = layout(tall, new Sim(cfg), skin)
    const homes = (cfg.town ?? []).map((i) => ({ x: L.house(i).x - 14, y: L.house(i).y - 14, w: 28, h: 28 }))
    for (const h of homes) assert.ok(!over(h, L.road), `${id} ${skin} tall ${tall}: a home on the road`)
    for (const [i, a] of homes.entries()) for (const b of homes.slice(i + 1)) assert.ok(!over(a, b), `${id} ${skin} tall ${tall}: two homes`)
    let on = 0
    let looks = 0
    watch(cfg, 45, (s) => {
      looks++
      const names = drawn(s, skin, tall).filter((e) => e.type === 'text' && /s-line/.test(e.c) && !/Thief|Bad program/.test(e.text))
      assert.ok(names.length > 0 || cfg === steps[0].sim, `${id}: no name`)
      for (const n of names) for (const h of homes) assert.ok(!over(n, h), `${id} ${skin} tall ${tall}: “${n.text}” on a home`)
      const { slips } = placesOf(s, tall, skin)
      if (names.some((n) => slips.some((o) => over(n, slipBox(o, skin, L), 3)))) on++
    })
    assert.ok(on <= 0.005 * looks, `${id} ${skin} tall ${tall}: a box lies on a name ${on} of ${looks} times`)
  }
})
test('the wall of the hostel has no way around the one in the middle', () => {
  for (const [skin, tall] of VIEWS) {
    const s = new Sim(allTypes.find((t) => t.id === 'gate').good.sim)
    const { L } = placesOf(s, tall, skin)
    const wall = drawn(s, skin, tall).find((e) => e.d && e.stroke === '#7a4a21').d.match(/-?[\d.]+/g).map(Number)
    const ends = tall ? [wall[0], wall[2], wall[3], wall[5]] : [wall[1], wall[2], wall[4], wall[5]]
    const [middle, end] = tall ? [L.base.x, L.W] : [L.base.y, L.H]
    assert.ok(ends[0] <= 6 && ends[3] >= end - 6 && ends[1] > middle - 50 && ends[1] < middle && ends[2] > middle && ends[2] < middle + 95, `${skin} tall ${tall}: ${ends}`)
  }
})
test('one line is “1 line”', () => {
  const said = new Set()
  watch(allTypes.find((t) => t.id === 'open').bad.sim, 30, (s) => {
    for (const [skin, tall] of VIEWS) for (const e of drawn(s, skin, tall)) if (/^\d+ lines?$/.test(e.text ?? '')) said.add(e.text)
  })
  assert.ok(said.has('1 line') && said.has('2 lines') && !said.has('1 lines'), [...said].join(', '))
})
test('phone: in each list of addresses, the name ends well before its arrow, also after the addresses change', () => {
  const wide = { Pages: 34, Payments: 57, Photos: 41, Search: 42, Printing: 48, Binding: 46, Photo: 34, 'ID cards': 48 } // a little more than measured in the browser
  let rows = 0
  const orders = new Set()
  for (const [id, cfg] of scenes) for (const skin of ['shop', 'computer']) {
    watch(cfg, 40, (s) => {
      const all = drawn(s, skin, true).filter((e) => e.type === 'text')
      for (const arrow of all.filter((e) => /^→ \d$/.test(e.text))) {
        const name = all.find((e) => e.anchor === 'start' && Math.abs(e.y + e.h - arrow.y - arrow.h) < 0.1 && e.x < arrow.x && arrow.x - e.x < 110)
        assert.ok(wide[name?.text], `${id}: no name before ${arrow.text}`)
        assert.ok(arrow.x + arrow.w - 20 - name.x - wide[name.text] > 6, `${id} ${skin} at ${s.time.toFixed(1)}: “${name.text}” runs into its arrow`)
        rows++
        orders.add(`${name.text} ${arrow.text}`)
      }
    }, 60)
  }
  assert.ok(rows > 500 && orders.size > 8, `${rows} ${orders.size}`)
})
