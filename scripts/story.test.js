import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { loadStory, people, storyProblems } from './story.js'

const long = 'Every morning the tired helper asks Meena for the list, because the drum is loud, and at the end nobody knows the way, so all of them wait and wait until the sun goes down behind the big red temple wall.'
const both = (en) => ({ shop: { en, ta: 'x' }, computer: { en: long, ta: 'x' } })
const heads = ['Use it when', 'You may not need it when', 'What you gain', 'What it costs', 'Tools people use']
const good = () => ({
  plan: 'State: written\nRound: 1\n',
  content: {
    steps: Array.from({ length: 5 }, () => ({ title: 'A', ...both(long) })),
    tryIt: { title: 'B', ...both(long) },
    recap: { line: { en: 'a', ta: 'a' }, points: heads.map((head) => ({ head, body: { en: 'a', ta: 'a' } })) },
    quiz: Array.from({ length: 3 }, () => ({ q: 'a', why: { en: 'a', ta: 'a' } })),
  },
  types: {
    allTypes: [{
      id: 'one', good: both(long), bad: both(long), gain: both(long), cost: both(long), when: both(long),
      real: both('A ration shop on the first day of the month, where every family waits for a turn'),
    }],
  },
})

test('a good story has no problems', () => assert.deepEqual(storyProblems(good()), []))

test('names are found in the middle of a sentence, in two steps or more', () => {
  assert.deepEqual(people(good().content.steps), ['Meena'])
  assert.deepEqual(people(good().content.steps.slice(0, 1)), [])
})

test('a real-life example with a person of the story is refused', () => {
  const story = good()
  story.types.allTypes[0].real = both('At the big match in the village Meena listens for each name on the long list')
  assert.match(storyProblems(story).join(), /one real: "Meena" is from the story/)
})

test('a day that only says what happens is too short', () => {
  const story = good()
  story.types.allTypes[0].bad = both('The drum keeps going and both answers are lost')
  assert.match(storyProblems(story).join(), /one bad: only 9 words/)
})

test('missing Tanglish, a missing recap point and a wrong first line are found', () => {
  const story = good()
  story.content.steps[0].shop.ta = ''
  story.content.recap.points.pop()
  story.plan = '# Plan'
  const all = storyProblems(story).join()
  assert.match(all, /steps\.0\.shop: English or Tanglish is missing/)
  assert.match(all, /"Tools people use" is missing/)
  assert.match(all, /first line/)
})

// A story with "State: problems" may still be wrong. All others must pass.
for (const file of readdirSync(new URL('../stories/', import.meta.url))) {
  const topic = file.replace('.md', '')
  if (!existsSync(new URL(`../src/topics/${topic}/content.js`, import.meta.url))) continue
  test(`story of ${topic}`, async (t) => {
    const story = await loadStory(topic)
    if (/^State: problems/.test(story.plan)) return t.skip('the Writer is fixing it')
    assert.deepEqual(storyProblems(story), [])
  })
}
