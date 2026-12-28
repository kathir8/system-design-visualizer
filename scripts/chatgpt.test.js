import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answers, question } from './chatgpt.js'

const commit = 'abcdef1234567890'
const id = 'final/proxy/round-2/abcdef1'
const at = (m) => new Date(Date.UTC(2026, 0, 1, 0, m)).toISOString()
const now = (m) => Date.parse(at(m))
const asked = { login: 'kathir8', at: at(0), body: question('final', 'proxy', 2, commit) }
const says = (body, m = 10, login = 'chatgpt-codex-connector[bot]') => ({ login, at: at(m), body })

const answer = (...list) => answers(...list)[0] ?? { state: 'NOTHING ASKED' }

test('the question starts the task, names the right file and asks for the old problems again', () => {
  assert.match(asked.body, /^@codex /)
  assert.doesNotMatch(asked.body, /@codex review/)
  assert.match(asked.body, /\.chatgpt\/final-checker\.md/)
  assert.match(asked.body, /round 2: the old problems/)
  assert.ok(asked.body.includes(`CHECK-ID: ${id}`))
})

test('a result counts for its own question only', () => {
  for (const state of ['PASS', 'PROBLEMS', 'CANNOT CHECK']) assert.equal(answer([asked, says(`RESULT ${id}: ${state}`)], now(11)).state, state)
  assert.equal(answer([asked, says('RESULT final/proxy/round-1/1111111: PASS')], now(11)).state, 'WAITING')
})

test('nobody else can say PASS, because the project is public', () => {
  assert.equal(answer([asked, says(`RESULT ${id}: PASS`, 5, 'stranger')], now(11)).state, 'WAITING')
  assert.equal(answer([{ ...asked, login: 'stranger' }, says(`RESULT ${id}: PASS`)], now(11)).state, 'NOTHING ASKED')
})

test('a limit, a missing setup and silence are never a PASS', () => {
  assert.equal(answer([asked, says('You have reached your Codex usage limits.')], now(11)).state, 'LIMIT')
  assert.equal(answer([asked, says('To use Codex here, create an environment for this repo.')], now(11)).state, 'SETUP')
  assert.equal(answer([asked], now(89)).state, 'WAITING')
  assert.equal(answer([asked], now(90)).state, 'NO ANSWER')
  assert.equal(answer([asked, says('Looks good to me.')], now(90)).state, 'UNCLEAR')
  assert.equal(answer([asked, says(`RESULT ${id}: PASS\nRESULT ${id}: PROBLEMS`)], now(11)).state, 'UNCLEAR')
})

test('a result that talks about limits is still a result', () => {
  assert.equal(answer([asked, says(`RESULT ${id}: PROBLEMS\nThe sample has no rate limit.`)], now(11)).state, 'PROBLEMS')
})

test('two checks at the same time do not mix, and an old round does not count', () => {
  const story = { ...asked, at: at(2), body: question('story', 'saga', 1, commit) }
  const both = answers([asked, story, says('RESULT story/saga/round-1/abcdef1: PROBLEMS')], now(11))
  assert.deepEqual(both.map((a) => a.state), ['WAITING', 'PROBLEMS'])
  const next = { ...asked, at: at(20), body: question('story', 'saga', 2, commit) }
  assert.deepEqual(answers([story, says('RESULT story/saga/round-1/abcdef1: PASS'), next], now(21)).map((a) => a.state), ['WAITING'])
})

test('after a limit the same question can be asked again', () => {
  const limit = says('You have reached your Codex usage limits.', 5)
  const again = { ...asked, at: at(60) }
  assert.equal(answer([asked, limit, again], now(61)).state, 'WAITING')
  assert.equal(answer([asked, limit, again, says(`RESULT ${id}: PASS`, 70)], now(71)).state, 'PASS')
})
