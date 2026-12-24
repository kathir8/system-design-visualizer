// The rules of AGENTS.md that a computer can check. A topic that breaks one is refused.
// `npm test` runs them for every topic that is open on the main page. `npm run check` runs them and more.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { allTopics } from '../src/roadmap.js'

const root = new URL('../', import.meta.url)
export const topicFolder = (path) => new URL(`src/topics/${path}/`, root)
export const openTopics = allTopics.filter((t) => t.path)

const FILES = ['content.js', 'claims.js', 'sim.js', 'sim.test.js', 'Stage.jsx', 'notes.js', 'notes.test.js', 'code.js']
const RECAP = ['Use it when', 'You may not need it when', 'What you gain', 'What it costs', 'Tools people use']
const FACTS = ['gain', 'cost', 'when', 'real']
const AREAS = { Frontend: ['JavaScript', 'Angular'], Backend: ['Node.js', 'C#'], DevOps: null }
const WATCH = 90 // seconds
const ROUNDS = 3 // simulations use chance, so each one is watched more than once
const LONGEST = 32 // words in one English sentence
const LOSES = 0.03 // if more people than this leave with nothing, the words must say so
const LEAVING = {
  en: /\b((people|some|and) leave|give up|turned back|sent away|sends people away|loses?|lost|fails?|failed|no answer|gets? nothing|with nothing|cannot be reached|nobody can (reach|get) it|see an error|wrong (counter|server))\b/i,
  ta: /(kelamb|thirumbi po|mudiyadhu” nu|miss aa|fail|poiduchu|verum kai|onnum kidaikadhu|badhil varadhu|badhil illa|mudiyala|yaaralaiyum|error varum|thappana)/i,
}

// Tanglish words that must never be in a heading, a button, a label or the quiz.
const TANGLISH = /\b(iruku|irukum|irukura|pannu|panna|pannum|thaan|illa|enna|enga|yaaru|vela|venum|aagum|aagudhu|pogum|podhum|unaku|ellam|ellarum|oru|andha|indha|adhu|idhu|kadai|romba|konjam|ippo|mudiyadhu|nalla|maari|madhiri)\b/i
const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/
const SECRET = /(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*['"][^'"$<{]{6,}|-----BEGIN|AKIA[0-9A-Z]{16}/i

const load = (path, file) => import(new URL(file, topicFolder(path)))

// Every scene that has its own words and picture.
export async function scenes(path) {
  const { steps } = await load(path, 'content.js')
  const { allTypes } = existsSync(new URL('types.js', topicFolder(path))) ? await load(path, 'types.js') : { allTypes: [] }
  return [
    ...steps.map((s, i) => ({ ...s, id: `step ${i + 1}`, claims: (c) => c.steps?.[i] })),
    ...allTypes.flatMap((t) => ['good', 'bad'].map((day) => ({
      id: `${t.id} ${day}`, title: `${t.name}, ${day} day`, ...t[day], claims: (c) => c.types?.[t.id]?.[day],
    }))),
  ]
}

// Watches one scene and says how much of the time the picture shows what the words say.
export function watch(Sim, cfg, { from = 0, test }) {
  let yes = 0
  let all = 0
  for (let round = 0; round < ROUNDS; round++) {
    const sim = new Sim(cfg)
    for (let i = 0; i <= WATCH * 60; i++) {
      if (i) sim.step(1 / 60) // the very first picture counts too
      if (i / 60 < from) continue
      all++
      if (test(sim)) yes++
    }
  }
  return yes / all
}

// How many of the visitors in this scene leave with nothing.
function losing(Sim, cfg) {
  const sim = new Sim(cfg)
  for (let i = 0; i < WATCH * 60; i++) sim.step(1 / 60)
  return sim.lost / Math.max(1, sim.lost + sim.done)
}

export async function problems(path) {
  const bad = []
  const say = (ok, text) => { if (!ok) bad.push(text) }
  const missing = FILES.filter((f) => !existsSync(new URL(f, topicFolder(path))))
  if (missing.length) return missing.map((f) => `the file ${f} is missing`)
  const hasTypes = existsSync(new URL('types.js', topicFolder(path)))

  const { steps, tryIt, recap, quiz, labels, moods } = await load(path, 'content.js')
  const { claims } = await load(path, 'claims.js')
  const { Sim } = await load(path, 'sim.js')
  const { areas } = await load(path, 'notes.js')
  const types = hasTypes ? await load(path, 'types.js') : null

  // Headings, buttons, labels and the quiz: one plain English string.
  const plain = (text, where) => {
    say(typeof text === 'string' && text.trim(), `${where}: must be plain English text`)
    if (typeof text !== 'string') return
    say(!TANGLISH.test(text), `${where}: has Tanglish, "${text}"`)
    say(!TAMIL_SCRIPT.test(text), `${where}: has Tamil script`)
  }
  // Explanations: simple English and Tanglish, each written for itself.
  const both = (words, where, least = 0.3) => {
    if (!words?.en?.trim() || !words?.ta?.trim()) return say(false, `${where}: needs both en and ta`)
    say(words.en !== words.ta, `${where}: English and Tanglish are the same text`)
    say(!TAMIL_SCRIPT.test(words.en + words.ta), `${where}: has Tamil script`)
    say(!TANGLISH.test(words.en), `${where}: the English has Tanglish`)
    const english = new Set(words.en.toLowerCase().match(/[a-z]+/g))
    const own = words.ta.toLowerCase().match(/[a-z]+/g) ?? []
    say(own.filter((w) => !english.has(w)).length >= own.length * least, `${where}: the Tanglish is mostly the English text`)
    for (const s of words.en.split(/[.?!:]\s/)) say(s.split(/\s+/).length <= LONGEST, `${where}: a sentence is too long, "${s.slice(0, 60)}..."`)
  }
  const views = (part, where) => {
    both(part?.shop, `${where}, shop`)
    both(part?.computer, `${where}, computer`)
  }

  // Each view uses only its own words.
  const viewWords = claims.viewWords
  say(viewWords?.shop && viewWords?.computer, 'claims.js needs viewWords: words that belong to one view only')
  const apart = (part, where) => {
    if (!viewWords || !part?.shop || !part?.computer) return
    for (const lang of ['en', 'ta']) {
      const inShop = part.shop[lang]?.match(viewWords.computer)
      const inComputer = part.computer[lang]?.match(viewWords.shop)
      say(!inShop, `${where} ${lang}: the Shop view has the computer word "${inShop?.[0]}"`)
      say(!inComputer, `${where} ${lang}: the Computer view has the shop word "${inComputer?.[0]}"`)
    }
  }

  // Story
  say(steps.length >= 5 && steps.length <= 9, `the story has ${steps.length} steps, it needs 5 to 9`)
  say(new Set(steps.map((s) => s.title)).size === steps.length, 'two steps have the same heading')
  steps.forEach((s, i) => { plain(s.title, `step ${i + 1} heading`); views(s, `step ${i + 1}`) })
  plain(tryIt?.title, 'Try it yourself heading')
  views(tryIt, 'Try it yourself')
  apart(tryIt, 'Try it yourself')
  Object.entries(moods ?? {}).forEach(([k, m]) => apart(m, `live message ${k}`))
  say(moods && Object.keys(moods).length >= 3, 'Try it yourself needs live messages')
  Object.entries(moods ?? {}).forEach(([k, m]) => views(m, `live message ${k}`))
  say(Object.values(moods ?? {}).some((m) => m.ok) && Object.values(moods ?? {}).some((m) => !m.ok), 'the learner must be able to break something and fix it')
  const flat = (x) => (typeof x === 'string' ? [x] : Object.values(x).flatMap(flat))
  flat(labels ?? {}).forEach((l) => plain(l, `label "${l}"`))

  // Types
  if (types) {
    plain(types.typesIntro?.title, 'types heading')
    both(types.typesIntro?.text, 'types intro')
    say(types.allTypes.length > 1, 'only one type: leave the types section out')
    types.typeGroups.forEach((g) => plain(g.title, 'types group heading'))
    for (const t of types.allTypes) {
      plain(t.name, `${t.id} name`)
      plain(t.tech, `${t.id} technical name`)
      for (const part of ['good', 'bad', ...FACTS]) {
        views(t[part], `${t.id} ${part}`)
        apart(t[part], `${t.id} ${part}`)
      }
    }
  } else say(typeof claims.oneType === 'string', 'no types.js: claims.js must say why there is only one type, as `oneType`')

  // If people leave with nothing in the picture, both views must say it.
  for (const scene of await scenes(path)) {
    const share = losing(Sim, scene.sim)
    if (share > LOSES) for (const view of ['shop', 'computer']) for (const lang of ['en', 'ta']) say(LEAVING[lang].test(scene[view]?.[lang] ?? ''), `${scene.id}: ${Math.round(share * 100)}% get nothing in the picture, but the ${view} text (${lang}) does not say it`)
  }

  // The picture must show what the words say, all the time.
  for (const scene of await scenes(path)) {
    const list = scene.claims(claims)
    if (!list?.length) { say(false, `${scene.id}: no claim proves that the picture matches the words`); continue }
    const words = [scene.shop?.en, scene.computer?.en].join(' ').replace(/[’‘]/g, "'")
    for (const c of list) {
      say(words.includes(c.says.replace(/[’‘]/g, "'")), `${scene.id}: the text does not say "${c.says}"`)
      say(!(c.share < 1) || c.because, `${scene.id}: "${c.says}" is not shown all the time, so it needs a \`because\``)
      say((c.from ?? 0) <= 20, `${scene.id}: "${c.says}" starts too late, after ${c.from} seconds`)
      const got = watch(Sim, scene.sim, c)
      say(got >= (c.share ?? 1), `${scene.id}: "${c.says}" is true only ${(got * 100).toFixed(2)}% of the time, it needs ${(c.share ?? 1) * 100}%`)
    }
  }

  // Recap, quiz and code
  both(recap?.line, 'What to remember line')
  say(JSON.stringify(recap?.points?.map((p) => p.head)) === JSON.stringify(RECAP), `What to remember needs exactly: ${RECAP.join(', ')}`)
  // A list of tools is mostly names, and names are the same in both languages.
  recap?.points?.forEach((p) => both(p.body, p.head, p.head === 'Tools people use' ? 0.1 : 0.3))
  say(quiz.length >= 3 && quiz.length <= 5, `the quiz has ${quiz.length} questions, it needs 3 to 5`)
  quiz.forEach((q, i) => {
    plain(q.q, `question ${i + 1}`)
    q.options.forEach((o) => plain(o, `question ${i + 1} answer`))
    say(q.options.length >= 2 && q.options[q.right] !== undefined, `question ${i + 1}: has no right answer`)
    both(q.why, `question ${i + 1} reason`)
  })
  say(new Set(quiz.map((q) => q.right)).size > 1, 'the right answer is always in the same place')
  say(JSON.stringify(areas.map((a) => a.name)) === JSON.stringify(Object.keys(AREAS)), 'code needs Frontend, Backend and DevOps, in this order')
  for (const a of areas) {
    say(a.samples.length === 2, `${a.name}: needs two languages or tools`)
    if (AREAS[a.name]) say(JSON.stringify(a.samples.map((s) => s.name)) === JSON.stringify(AREAS[a.name]), `${a.name}: needs ${AREAS[a.name].join(' and ')}`)
  }
  for (const f of readdirSync(new URL('samples/', topicFolder(path)))) {
    say(!SECRET.test(readFileSync(new URL(`samples/${f}`, topicFolder(path)), 'utf8')), `samples/${f}: looks like it has a password or key`)
  }
  return bad
}

// A short code for the exact version of a topic. It changes when any file of the topic changes.
export function version(path) {
  const hash = createHash('sha256')
  const add = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      if (e.isDirectory()) add(new URL(`${e.name}/`, dir))
      else hash.update(e.name).update(readFileSync(new URL(e.name, dir), 'utf8').replace(/\r/g, ''))
    }
  }
  add(topicFolder(path))
  return hash.digest('hex').slice(0, 10)
}

// The report of the separate checker: one row for every scene, all OK, for this exact version.
export async function reviewProblems(path) {
  const file = new URL(`reviews/${path}.md`, root)
  if (!existsSync(file)) return [`reviews/${path}.md is missing: a separate checker has not looked at this topic`]
  const text = readFileSync(file, 'utf8')
  const bad = []
  if (!text.includes(`Version: ${version(path)}`)) bad.push(`the topic changed after the review. Review it again, for version ${version(path)}`)
  const rows = new Map([...text.matchAll(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/gm)].map(([, id, result, saw]) => [id, { result, saw }]))
  const need = [...(await scenes(path)).map((s) => s.id), 'try it', 'story', 'english', 'tanglish', 'facts', 'code']
  for (const id of need) {
    const row = rows.get(id)
    if (!row) bad.push(`the review says nothing about "${id}"`)
    else if (row.result !== 'OK') bad.push(`the review of "${id}" is not OK: ${row.saw}`)
    else if (row.saw.length < 20) bad.push(`the review of "${id}" does not say what was seen`)
  }
  return bad
}
