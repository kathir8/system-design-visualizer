import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PARTS, Sim } from './sim.js'
import { tryIt } from './content.js'

// These tests read the real picture of "Try it yourself".
let vite
let Stage
before(async () => {
  vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-website-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  ;({ Stage } = await vite.ssrLoadModule('/src/topics/website/Stage.jsx'))
})
after(() => vite.close())

const run = (sim, seconds) => { for (let i = 0; i < seconds * 60; i++) sim.step(1 / 60) }
const draw = (sim, skin, tall, change = () => {}) => renderToStaticMarkup(createElement(Stage, { sim, playing: false, skin, step: tryIt, tall, change }))
const VIEWS = [['shop', false], ['shop', true], ['computer', false], ['computer', true]]

// The names of everything that can be tapped, in the order of drawing, and if one lies inside another.
const taps = (svg) => {
  const list = []
  const open = []
  for (const [tag, close, inside] of svg.matchAll(/<(\/?)g\b([^>]*)>/g)) {
    if (tag.endsWith('/>')) continue
    if (close) { open.pop(); continue }
    const name = inside.includes('role="button"') ? inside.match(/aria-label="([^"]*)"/)[1] : null
    if (name) list.push({ name, nested: open.some(Boolean) })
    open.push(name)
  }
  return list
}

test('refresh and Buy are two things to tap for every home and phone, and Buy is not inside refresh', () => {
  for (const [skin, tall] of VIEWS) for (const homes of [1, 2, 3, 4]) {
    const sim = new Sim({ ...tryIt.sim, visitors: homes, every: 1000 })
    run(sim, 8)
    sim.visitors.forEach((v, i) => sim.visit(i))
    run(sim, 8)
    const list = taps(draw(sim, skin, tall))
    assert.equal(list.length, homes * 2)
    assert.ok(list.every((t) => !t.nested))
    list.forEach((t, k) => assert.match(t.name, k % 2 ? /^Buy on / : /^Refresh /))
    assert.equal(taps(draw(sim, skin, tall, null)).length, 0, 'a story step has nothing to tap')
  }
})
test('the picture says that only a part came, and Buy says what it does', () => {
  for (const [skin, tall] of VIEWS) {
    const sim = new Sim({ ...tryIt.sim, visitors: 1, every: 1000 })
    run(sim, 8)
    assert.ok(!draw(sim, skin, tall).includes('Only a part'))
    assert.ok(draw(sim, skin, tall).includes('>Buy<'))
    sim.buy(0)
    assert.ok(draw(sim, skin, tall).includes('>Thank you!<'))
    for (const part of PARTS.slice(1)) {
      sim.missing = new Set([part])
      sim.visit(0)
      run(sim, 8)
      sim.buy(0)
      const svg = draw(sim, skin, tall)
      assert.ok(svg.includes('Only a part'), part)
      assert.ok(svg.includes(part === 'actions' ? '>Buy ?<' : '>Thank you!<'), part)
    }
    sim.missing = new Set(['words'])
    sim.visit(0)
    run(sim, 8)
    assert.ok(draw(sim, skin, tall).includes('Not found') && !draw(sim, skin, tall).includes('>Buy'))
    sim.turnOff()
    sim.visit(0)
    run(sim, 8)
    assert.ok(draw(sim, skin, tall).includes('No answer'))
  }
})
