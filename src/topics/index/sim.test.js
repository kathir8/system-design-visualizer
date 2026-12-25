import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DRAWERS, Sim, TITLES, drawerOf } from './sim.js'
import { moods, steps, tryIt } from './content.js'

const run = (s, seconds, each = () => {}) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); each(s) } return s }
const step = (n) => new Sim(steps[n - 1].sim)
const tried = (change = () => {}) => { const s = new Sim(tryIt.sim); change(s); return s }
// Every notebook must say the same as the shelf.
const agree = (s) => {
  if (s.has('titles')) assert.deepEqual(s.pages('titles').flatMap((p) => p.lines).map((l) => [l.title, l.place, l.price]).sort(), s.books.map((b) => [b.title, b.place, b.price]).sort())
  if (s.has('writers')) for (const b of s.boxes('writers')) assert.deepEqual(b.places, s.books.filter((x) => x.writer === b.name).map((x) => x.place))
}

test('the books stand in the order they came, and no title is there twice', () => {
  assert.equal(new Set(TITLES).size, 20)
  assert.notDeepEqual(TITLES, [...TITLES].sort())
  for (const n of [2, 3, 4, 5, 7, 8]) assert.deepEqual(step(n).books.map((b) => b.title), TITLES)
})

test('the notebook makes the same crowd much quicker', () => {
  const before = run(step(2), 60)
  const after = run(step(3), 60)
  assert.ok(before.lost > 5 && after.lost === 0)
  assert.ok(after.averageTime * 3 < before.averageTime, `${after.averageTime} ${before.averageTime}`)
})

test('every answer is right in every step', () => {
  for (let n = 1; n <= steps.length; n++) {
    let seen = 0
    const s = step(n)
    run(s, 60, () => {
      const j = s.last
      if (!j?.reply.titles || j.checked) return
      j.checked = true
      seen++
      assert.deepEqual([...j.reply.titles].sort(), s.books.filter((b) => s.fits(b, j.ask)).map((b) => b.title).sort())
      assert.ok(j.reply.titles.length > 0)
    })
    assert.ok(seen > 0, `step ${n}`)
  }
})

test('a notebook knows a new book only after it was written there', () => {
  const s = step(6)
  let late = 0
  run(s, 20, () => {
    if (s.desk?.ask.do === 'NEW' && s.desk.at === 1) { late++; assert.equal(s.pages('titles').flatMap((p) => p.lines).length, s.books.length - 1) }
    if (!s.desk) agree(s)
  })
  assert.ok(late > 100)
  assert.equal(s.books.length, 24)
})

test('a story step that starts again starts clean', () => {
  const s = step(5)
  run(s, 30)
  assert.deepEqual(s.notebooks, ['titles', 'writers'])
  run(s, 5)
  assert.deepEqual(s.notebooks, ['titles'])
  assert.equal(run(step(6), 25).books.length, 20)
})

test('the drawer rule always gives a drawer that exists', () => {
  for (const t of TITLES) assert.ok(drawerOf(t) >= 1 && drawerOf(t) <= DRAWERS)
})

// ---- Try it yourself

const QUESTIONS = ['TITLE', 'WRITER', 'SWAP']
const LISTS = [[], ['titles'], ['writers'], ['titles', 'writers']]
const set = (s, question, lists, rate) => { s.setQuestion(question); s.notebooks = [...lists]; s.setRate(rate) }

test('it starts calm, and without the notebook the line grows until the notebook is back', () => {
  const s = run(tried(), 30)
  assert.ok(s.lost === 0 && s.mood === 'quick')
  s.setNotebook('titles', false)
  run(s, 25)
  assert.ok(s.lost > 0 && s.mood === 'noBook')
  s.setNotebook('titles', true)
  run(s, 0.1)
  assert.equal(s.mood, 'making')
  run(s, 30)
  const { lost } = s
  run(s, 30)
  assert.equal(s.lost, lost)
  assert.equal(s.mood, 'quick')
})

test('the wrong notebook does not help', () => {
  const s = run(tried((x) => x.setQuestion('WRITER')), 30)
  assert.ok(s.lost > 0 && s.mood === 'wrongBook')
  s.setNotebook('writers', true)
  run(s, 40)
  assert.ok(moods[s.mood].ok, s.mood)
})

test('a notebook that is being written is not lost when the question changes', () => {
  const s = run(tried((x) => x.setQuestion('WRITER')), 5)
  s.setNotebook('writers', true)
  s.setQuestion('SWAP')
  assert.deepEqual(s.notebooks, ['titles', 'writers'])
  assert.equal(s.making, null)
})

test('with exchanges, two notebooks are too much and no notebook is enough', () => {
  const s = run(tried((x) => set(x, 'SWAP', ['titles', 'writers'], 0.6)), 40)
  assert.ok(s.lost > 0 && s.mood === 'writeMany')
  s.setNotebook('titles', false)
  s.setNotebook('writers', false)
  run(s, 30)
  assert.equal(s.lost, 0)
  assert.equal(s.mood, 'writeOnce')
})

test('nobody leaves while the message says that the work is quick enough', () => {
  for (const fps of [30, 60, 144]) for (const q of QUESTIONS) for (const lists of LISTS) for (const rate of [0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.3]) {
    const s = tried((x) => set(x, q, lists, rate))
    if (s.tooMany) continue
    for (let i = 0; i < 80 * fps; i++) s.step(1 / fps)
    assert.equal(s.lost, 0, `${fps} ${q} ${lists} ${rate}`)
  }
})

test('people really leave while the message says that it is too much', () => {
  for (const q of QUESTIONS) for (const lists of LISTS) for (let rate = 0.1; rate < 1.55; rate += 0.1) {
    const s = tried((x) => set(x, q, lists, rate))
    if (!s.tooMany) continue
    let most = 0
    run(s, 100, () => { most = Math.max(most, s.waiting) })
    assert.ok(most > 2 || s.lost > 0, `${q} ${lists} ${rate.toFixed(1)}: ${most}`)
  }
})

test('the live message stays long enough to be read', () => {
  for (const q of QUESTIONS) for (const lists of LISTS) for (const rate of [0.1, 0.4, 0.8, 1.5]) {
    const s = run(tried((x) => set(x, q, lists, rate)), 5)
    let changes = 0
    let old = s.mood
    run(s, 60, () => { if (s.mood !== old) { changes++; old = s.mood } })
    assert.ok(changes <= 4, `${q} ${lists} ${rate}: ${changes} changes`)
  }
})

test('changing things all the time never breaks the picture', () => {
  const s = tried()
  let seed = 7
  const pick = (n) => { seed = (seed * 16807) % 2147483647; return seed % n }
  for (let i = 0; i < 400; i++) {
    ;[() => s.setQuestion(QUESTIONS[pick(3)]), () => s.setRate(0.1 + pick(15) * 0.1), () => { const id = ['titles', 'writers'][pick(2)]; if (!s.making) s.setNotebook(id, !s.has(id)) }][pick(3)]()
    run(s, 0.7)
    assert.ok(moods[s.mood], s.mood)
    assert.equal(new Set(s.notebooks).size, s.notebooks.length)
    assert.equal(s.books.length, 20)
    assert.ok(s.boxes('writers').every((b) => b.places.length <= 5)) // a longer list would not fit on a phone
    assert.equal(new Set(s.books.map((b) => b.title)).size, 20)
    if (!s.desk) agree(s)
  }
})
