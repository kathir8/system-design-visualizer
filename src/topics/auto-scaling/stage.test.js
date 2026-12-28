import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { Sim } from './sim.js'
import { placesOf } from './places.js'
import { steps, tryIt } from './content.js'
import { allTypes } from './types.js'

// These tests read the real picture: which words are drawn, where they are, and what is drawn over them.
let vite
let Stage
before(async () => {
  vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-auto-scaling-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  ;({ Stage } = await vite.ssrLoadModule('/src/topics/auto-scaling/Stage.jsx'))
})
after(() => vite.close())

const VIEWS = [['shop', false], ['shop', true], ['computer', false], ['computer', true]]
// A learner who sends buses, makes the crowd big, and then turns the rule on.
const busy = { 3: (s) => s.sendBus(), 5: (s) => { s.rate = 1.8 }, 9: (s) => s.sendBus(), 20: (s) => s.sendBus(), 30: (s) => s.setRule(true), 45: (s) => { s.rate = 0.2 } }
const scenes = [
  ...steps.map((s, i) => [`step ${i + 1}`, s.sim]), ['try it', tryIt.sim], ['a busy learner', tryIt.sim, busy],
  ...allTypes.flatMap((t) => [[`${t.id} good`, t.good.sim], [`${t.id} bad`, t.bad.sim]]),
]
const watch = ([, cfg, does], look, every = 12) => {
  const s = new Sim(cfg)
  const end = Math.min(cfg.loop || 60, 84)
  for (let i = 0; i < end * 60; i++) {
    if (i % 60 === 0) does?.[i / 60]?.(s)
    s.step(1 / 60)
    if (i % every === 0) look(s)
  }
}

// All words, and all people, scooters and requests, with their place in the picture.
function drawn(sim, skin, tall) {
  const texts = []
  const movers = []
  const walk = (el, at) => {
    if (Array.isArray(el)) return el.forEach((e) => walk(e, at))
    if (!el || typeof el !== 'object') return
    const { type, props: p } = el
    if (typeof type === 'function') return walk(type(p), at)
    const [, dx = 0, dy = 0] = /translate\((\S+) (\S+)\)/.exec(p.transform ?? '') ?? []
    const k = Number(/scale\(([^)]+)\)/.exec(p.transform ?? '')?.[1] ?? 1)
    const now = { x: at.x + dx * at.k, y: at.y + dy * at.k, k: at.k * k, who: p['data-who'] ?? at.who }
    if (p['data-who']) movers.push({ who: now.who, x: now.x, y: now.y })
    if (type === 'text') {
      const text = [p.children].flat().join('')
      const size = Number(p.fontSize ?? p.style?.fontSize ?? 12) * now.k
      const w = text.length * size * 0.5
      const mid = now.x + Number(p.x ?? 0) * now.k
      const base = now.y + Number(p.y ?? 0) * now.k
      texts.push({ text, l: mid - w / 2, r: mid + w / 2, t: base - size * 0.7, b: base, red: /s-bad/.test(p.className ?? ''), who: now.who })
    }
    walk(p.children, now)
  }
  walk(Stage({ sim, skin, tall, step: { title: '' } }), { x: 0, y: 0, k: 1 })
  return { texts, movers }
}

test('nobody and nothing that moves ever covers a name or a sign, in every scene, view and size', () => {
  const found = new Set()
  for (const scene of scenes) watch(scene, (s) => {
    if (s.curtain > 0) return
    for (const [skin, tall] of VIEWS) {
      const { texts, movers } = drawn(s, skin, tall)
      const half = (m) => (m.who === 'scooter' ? (tall ? 20 : 30) : skin === 'computer' ? (tall ? 7 : 11) : tall ? 7 : 11)
      for (const m of movers) for (const t of texts) {
        if (m.who === 'sit' || t.who) continue
        const h = m.who === 'scooter' ? (tall ? 30 : 45) : half(m) * (skin === 'shop' ? 1.6 : 0.8)
        const down = m.who === 'scooter' ? 0 : h
        if (Math.min(t.r, m.x + half(m)) - Math.max(t.l, m.x - half(m)) > 1 && Math.min(t.b, m.y + down) - Math.max(t.t, m.y - h) > 1) found.add(`${scene[0]}, ${skin}, tall ${tall}: ${m.who} on “${t.text}” at ${s.clock.toFixed(1)}`)
      }
    }
  })
  assert.deepEqual([...found], [])
})
test('no word leaves the picture', () => {
  for (const scene of scenes) watch(scene, (s) => {
    for (const [skin, tall] of VIEWS) for (const t of drawn(s, skin, tall).texts) assert.ok(t.l >= 0 && t.r <= (tall ? 380 : 860) && t.t >= 0 && t.b <= (tall ? 362 : 472), `${scene[0]}, ${skin}, tall ${tall}: “${t.text}”`)
  }, 30)
})
test('Shop view never uses a computer word, and Computer view never uses a shop word', () => {
  const not = { shop: /server|request|scal|load|draining|idle|user|database|team|node|copy/i, computer: /table|artist|rani|grandmother|cinema|room|next,|home|come!/i }
  for (const scene of scenes) watch(scene, (s) => {
    for (const skin of ['shop', 'computer']) for (const { text } of drawn(s, skin, false).texts) assert.doesNotMatch(text, not[skin], `${scene[0]}`)
  }, 30)
})
test('red words are only for trouble', () => {
  const red = new Set()
  for (const scene of scenes) watch(scene, (s) => { for (const [skin, tall] of VIEWS) for (const t of drawn(s, skin, tall).texts) if (t.red) red.add(t.text.replace(/\d+/, 'N')) }, 30)
  assert.ok(red.size > 2)
  for (const text of red) assert.match(text, /^\+N$|closed|clos|no|wait|stopp|restart|full|slow|busy|off/i)
})
test('everybody in the line is drawn, or counted beside it', () => {
  for (const scene of scenes) watch(scene, (s) => {
    for (const [skin, tall] of VIEWS) {
      const { people, more } = placesOf(s, tall, skin)
      const here = (list) => list.filter((p) => !['go', 'lost'].includes(p.phase)).length
      assert.equal(here(people.map((q) => q.p)) + more, here(s.people), `${scene[0]} at ${s.clock.toFixed(1)}`)
      const { texts } = drawn(s, skin, tall)
      assert.equal(texts.some((t) => /^\+\d+$/.test(t.text)), more > 0)
    }
  }, 60)
})
test('faces stay free: people do not stand on or walk through each other', () => {
  const report = []
  for (const scene of scenes) for (const [skin, tall] of VIEWS) {
    let looks = 0
    let bad = 0
    watch(scene, (s) => {
      if (s.curtain > 0 || s.line.length < 2) return
      looks++
      const { people } = placesOf(s, tall, skin)
      // Those who stand in the line, and everybody who walks somewhere.
      const near = tall ? 9 : 14
      const hit = people.some((a) => a.p.phase === 'wait' && people.some((b) => b !== a && b.p.phase !== 'walk' && Math.hypot(a.x - b.x, a.y - b.y) < near))
      if (hit) bad++
    })
    if (looks > 20 && bad / looks > 0.05) report.push(`${scene[0]}, ${skin}, tall ${tall}: ${Math.round((bad / looks) * 100)}%`)
  }
  assert.deepEqual(report, [])
})
test('those who come to a table, leave it or give up hardly ever cover each other', () => {
  const report = []
  for (const scene of scenes) for (const [skin, tall] of VIEWS) {
    let looks = 0
    let bad = 0
    watch(scene, (s) => {
      if (s.curtain > 0) return
      looks++
      const { people } = placesOf(s, tall, skin)
      // A crowd comes out of one door together. That is no mistake.
      if (people.some((a, i) => a.p.phase !== 'come' && people.some((b, k) => k > i && b.p.phase !== 'come' && Math.hypot(a.x - b.x, a.y - b.y) < (tall ? 9 : 14)))) bad++
    })
    if (bad / looks > 0.08) report.push(`${scene[0]}, ${skin}, tall ${tall}: ${Math.round((bad / looks) * 100)}%`)
  }
  assert.deepEqual(report, [])
})
test('one row: nobody has to pass the others to reach the end of the line', () => {
  for (const scene of scenes) watch(scene, (s) => {
    for (const [skin, tall] of VIEWS) assert.equal(new Set(placesOf(s, tall, skin).people.filter((q) => q.p.phase === 'wait').map((q) => q.y)).size <= 1, true)
  }, 60)
})
test('the words between two rounds never say that another day begins', () => {
  for (const scene of scenes) if (scene[1].cut) watch(scene, (s) => { if (s.curtain > 0.5) assert.ok(drawn(s, 'shop', true).texts.some((t) => t.text === 'From the start') && !drawn(s, 'shop', true).texts.some((t) => /day begins|next/i.test(t.text) && t.text !== 'Next,')) }, 6)
})
test('nobody jumps: people and scooters move in small steps', () => {
  for (const scene of scenes) {
    let before = null
    let round = 0
    watch(scene, (s) => {
      const now = new Map(placesOf(s, false, 'shop').people.map((q) => [q.p, q]))
      if (before && round === s.round) for (const [p, q] of now) {
        const b = before.get(p)
        if (b) assert.ok(Math.hypot(q.x - b.x, q.y - b.y) < 45, `${scene[0]}: ${p.phase} jumps ${Math.hypot(q.x - b.x, q.y - b.y).toFixed(0)} at ${s.clock.toFixed(1)}`)
      }
      before = now
      round = s.round
    }, 2)
  }
})
