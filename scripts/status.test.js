import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { allTopics } from '../src/roadmap.js'
import { file, withStatus } from './status.js'

test('AGENTS.md status matches src/roadmap.js (if not, run: npm run status)', () => {
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  assert.equal(text, withStatus(text))
})

test('every completed topic has its folder', () => {
  for (const t of allTopics) if (t.path) assert.ok(existsSync(new URL(`../src/topics/${t.path}`, import.meta.url)), t.path)
})
