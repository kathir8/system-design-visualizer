import { test } from 'node:test'
import assert from 'node:assert/strict'
import { openTopics, problems } from './topicRules.js'

for (const t of openTopics) {
  test(`${t.path}: follows every rule of AGENTS.md that a computer can check`, async () => {
    assert.deepEqual(await problems(t.path), [])
  })
}
