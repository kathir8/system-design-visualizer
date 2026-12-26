import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Sim } from './sim.js'
import { tryIt } from './content.js'

// Draws the real picture for every setting of "Try it yourself", also in the dark and after each button.
test('the picture can be drawn with every setting, at every moment', async () => {
  const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-transactions-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  try {
    const { Stage } = await vite.ssrLoadModule('/src/topics/transactions/Stage.jsx')
    let dark = 0
    for (const [slips, locks] of [[false, false], [true, false], [true, true]]) for (const rate of [0.4, 0.8]) {
      const s = new Sim(tryIt.sim)
      s.setSlips(slips)
      s.setLocks(locks)
      s.setRate(rate)
      for (let i = 0; i < 24 * 60; i++) {
        s.step(1 / 60)
        if (i % 250 === 249) s.lightsOut()
        if (i === 900) s.setSlips(!slips)
        if (i === 1100) s.newBook()
        if (i % 37) continue
        if (s.dark) dark++
        for (const skin of ['shop', 'computer']) for (const tall of [true, false]) {
          const svg = renderToStaticMarkup(createElement(Stage, { sim: s, playing: false, skin, step: tryIt, tall }))
          assert.ok(svg.startsWith('<svg') && !/undefined|NaN/.test(svg), `${slips} ${locks} ${rate} ${skin}`)
        }
      }
    }
    assert.ok(dark > 25, `${dark}`)
  } finally {
    await vite.close()
  }
})
