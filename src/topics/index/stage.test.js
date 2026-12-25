import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Sim } from './sim.js'
import { tryIt } from './content.js'

// Draws the real picture for every setting of "Try it yourself", also while a notebook is being written.
test('the picture can be drawn with every question and every notebook, at every moment', async () => {
  const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', cacheDir: 'node_modules/.vite-index-test', esbuild: { jsx: 'automatic' }, server: { middlewareMode: true, hmr: false, watch: null, ws: false }, optimizeDeps: { noDiscovery: true } })
  try {
    const { Stage } = await vite.ssrLoadModule('/src/topics/index/Stage.jsx')
    let made = 0
    for (const question of ['TITLE', 'WRITER', 'SWAP']) for (const start of [[], ['titles'], ['writers']]) for (const id of ['titles', 'writers']) {
      const s = new Sim({ ...tryIt.sim, notebooks: start })
      s.setQuestion(question)
      s.setNotebook(id, !s.has(id))
      for (let i = 0; i < 12 * 60; i++) {
        s.step(1 / 60)
        if (i % 20) continue
        if (s.desk?.own) made++
        for (const skin of ['shop', 'computer']) for (const tall of [true, false]) {
          const svg = renderToStaticMarkup(createElement(Stage, { sim: s, playing: false, skin, step: tryIt, tall }))
          assert.ok(svg.startsWith('<svg') && !/undefined|NaN/.test(svg), `${question} ${start} ${id} ${skin}`)
        }
      }
    }
    assert.ok(made > 50, `${made}`)
  } finally {
    await vite.close()
  }
})
