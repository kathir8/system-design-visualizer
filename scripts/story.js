// `npm run story -- <topic>`: finds the mistakes in a new story that a computer can find.
// It does not say that a story is good. The Story checker still reads every sentence.
import { existsSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// The shortest texts allowed, in English words. All finished stories of the newest topics are longer.
const SHORTEST = { step: 25, day: 25 }
const AVERAGE = { step: 40, day: 35, fact: 11, real: 14 }
const DAYS = ['good', 'bad']
const FACTS = ['gain', 'cost', 'when']
const VIEWS = ['shop', 'computer']
const POINTS = ['Use it when', 'You may not need it when', 'What you gain', 'What it costs', 'Tools people use']

const count = (text) => text.trim().split(/\s+/).length
const isText = (o) => o && typeof o === 'object' && ('en' in o || 'ta' in o)
const english = (o) => (isText(o) ? [o.en ?? ''] : VIEWS.map((v) => o?.[v]?.en ?? ''))

// Names of people: words with a capital letter in the middle of a sentence, in at least two steps.
export function people(steps) {
  const seen = {}
  for (const step of steps) {
    const names = new Set((step.shop?.en ?? '').match(/(?<=[a-z,] )[A-Z][a-z]{2,}/g) ?? [])
    for (const name of names) seen[name] = (seen[name] ?? 0) + 1
  }
  return Object.keys(seen).filter((name) => seen[name] > 1)
}

export function storyProblems({ content, types, plan }) {
  const problems = []
  const { steps = [], tryIt, recap, quiz = [] } = content
  const allTypes = types?.allTypes ?? []

  const [first = '', second = ''] = (plan ?? '').split(/\r?\n/)
  if (!/^State: \w+/.test(first)) problems.push('plan: the first line must be "State: written"')
  if (!/^Round: \d+/.test(second)) problems.push('plan: the second line must be "Round: 1"')

  const missing = (o, place) => {
    if (!o || typeof o !== 'object') return
    if (isText(o)) {
      if (!o.en?.trim() || !o.ta?.trim()) problems.push(`${place}: English or Tanglish is missing`)
      return
    }
    for (const key of Object.keys(o)) missing(o[key], `${place}.${key}`)
  }
  missing({ steps, tryIt, recap, quiz }, 'content')
  missing(types ?? {}, 'types')

  if (steps.length < 5 || steps.length > 9) problems.push(`content: ${steps.length} steps, it must be 5 to 9`)
  if (quiz.length < 3 || quiz.length > 5) problems.push(`content: ${quiz.length} quiz questions, it must be 3 to 5`)
  if (!tryIt) problems.push('content: "Try it yourself" is missing')
  for (const head of POINTS) {
    if (!recap?.points?.some((p) => p.head === head)) problems.push(`recap: "${head}" is missing`)
  }

  const texts = { step: [], day: [], fact: [], real: [] }
  const add = (kind, o, place) => {
    for (const text of english(o)) {
      const words = text.trim() ? count(text) : 0
      texts[kind].push(words)
      if (words < (SHORTEST[kind] ?? 1)) problems.push(`${place}: only ${words} words. Say what happens, why, and how it ends`)
    }
  }
  steps.forEach((step, i) => add('step', { shop: step.shop, computer: step.computer }, `step ${i + 1}`))
  for (const type of allTypes) {
    for (const day of DAYS) add('day', type[day], `${type.id} ${day}`)
    for (const fact of FACTS) add('fact', type[fact], `${type.id} ${fact}`)
    add('real', type.real, `${type.id} real`)
  }
  for (const [kind, list] of Object.entries(texts)) {
    const average = list.length ? list.reduce((a, b) => a + b, 0) / list.length : Infinity
    if (average < AVERAGE[kind]) problems.push(`${kind} texts: ${average.toFixed(0)} words on average, it must be ${AVERAGE[kind]} or more`)
  }

  const names = people(steps)
  for (const type of allTypes) {
    const real = type.real?.shop?.en ?? ''
    const name = names.find((n) => new RegExp(`\\b${n}\\b`).test(real))
    if (name) problems.push(`${type.id} real: "${name}" is from the story. Take another place of daily life`)
  }
  return problems
}

export async function loadStory(topic, root = new URL('../', import.meta.url)) {
  const file = (path) => new URL(path, root)
  const load = (path) => (existsSync(file(path)) ? import(file(path).href) : undefined)
  const plan = file(`stories/${topic}.md`)
  return {
    content: await load(`src/topics/${topic}/content.js`),
    types: await load(`src/topics/${topic}/types.js`),
    plan: existsSync(plan) ? readFileSync(plan, 'utf8') : '',
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const topic = process.argv[2]
  if (!/^[a-z0-9-]+$/.test(topic ?? '')) {
    console.log('Say which story, for example: npm run story -- rate-limiting')
    process.exit(1)
  }
  const story = await loadStory(topic)
  const problems = story.content ? storyProblems(story) : [`src/topics/${topic}/content.js is missing`]
  if (story.content && !story.types) console.log('No types.js. This is right only if the concept has one type.')
  for (const problem of problems) console.log(`- ${problem}`)
  console.log(problems.length ? `NOT READY: ${problems.length} problems` : 'READY for the Story checker')
  process.exitCode = problems.length ? 1 : 0
}
