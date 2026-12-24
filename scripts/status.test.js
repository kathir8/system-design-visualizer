import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { allTopics } from '../src/roadmap.js'
import { file, withStatus } from './status.js'

test('AGENTS.md status matches src/roadmap.js (if not, run: npm run status)', () => {
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  assert.equal(text, withStatus(text))
})

test('every completed topic has its folder and its line in App.jsx', () => {
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8')
  for (const t of allTopics.filter((t) => t.path)) {
    assert.ok(existsSync(new URL(`../src/topics/${t.path}`, import.meta.url)), t.path)
    assert.ok(app.includes(`'${t.path}': `), `${t.path} is missing in the list of pages in App.jsx`)
  }
})
