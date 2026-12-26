import { test } from 'node:test'
import assert from 'node:assert/strict'
import { result } from './github.js'

const run = (more) => ({ workflow_runs: [{ id: 7, head_sha: 'abcdef1234', created_at: 'today', status: 'completed', conclusion: 'success', ...more }] })

test('a good check says PASS, and a running one says that it still runs', () => {
  assert.match(result(() => run()).text, /^PASS \(abcdef1/)
  const running = result(() => run({ status: 'in_progress', conclusion: null }))
  assert.match(running.text, /^STILL RUNNING/)
  assert.doesNotMatch(running.text, /PASS/)
})

test('a failed check shows the topic and its problem, but not the parts that passed', () => {
  const pages = {
    'actions/runs/7/jobs': { jobs: [{ id: 1, name: 'part 1', conclusion: 'success' }, { id: 2, name: 'part 2', conclusion: 'failure' }] },
    'check-runs/2/annotations': [{ annotation_level: 'failure', title: 'cache', message: 'a label is cut' }, { annotation_level: 'warning', title: '', message: 'old version' }],
  }
  const { ok, text } = result((path) => pages[path] ?? run({ conclusion: 'failure' }))
  assert.equal(ok, false)
  assert.match(text, /part 2: failure\n {2}cache: a label is cut/)
  assert.doesNotMatch(text, /part 1|old version/)
})

test('when GitHub gives no answer, it never says PASS', () => {
  const { ok, text } = result(() => ({ message: 'API rate limit exceeded' }))
  assert.equal(ok, false)
  assert.match(text, /rate limit/)
})
