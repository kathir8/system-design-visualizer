import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FULL, Sim } from './sim.js'
import { allTypes } from './types.js'

const day = (id, which) => new Sim(allTypes.find((t) => t.id === id)[which].sim)
const run = (s, seconds, each = () => {}) => { for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); each(s) } return s }
const time = (id, which) => run(day(id, which), 60).averageTime

test('every answer is right on every day', () => {
  for (const t of allTypes) for (const which of ['good', 'bad']) {
    const s = day(t.id, which)
    let seen = 0
    run(s, 60, () => {
      const j = s.last
      if (!j || j.checked) return
      j.checked = true
      seen++
      const books = s.racks ? s.racks.flatMap((r) => r.books) : s.books
      if (j.reply.titles) {
        assert.ok(j.reply.titles.length > 0, `${t.id} ${which}`)
        assert.deepEqual([...j.reply.titles].sort(), books.filter((b) => s.fits(b, j.ask)).map((b) => b.title).sort())
      }
      if (j.reply.price) assert.equal(j.reply.price, books.find((b) => b.title === j.ask.title).price)
    })
    assert.ok(seen > 5, `${t.id} ${which}`)
  }
})

test('nobody gives up on any day', () => {
  for (const t of allTypes) for (const which of ['good', 'bad']) assert.equal(run(day(t.id, which), 90).lost, 0, t.id)
})

test('the good day is quicker than the bad day', () => {
  for (const t of allTypes) assert.ok(time(t.id, 'good') < time(t.id, 'bad'), `${t.id} ${time(t.id, 'good')} ${time(t.id, 'bad')}`)
})

test('drawers: two looks for one title, the whole shelf for a range', () => {
  const most = (which) => { const s = day('hash', which); let n = 0; run(s, 40, () => { n = Math.max(n, s.desk?.plan.length ?? 0) }); return n }
  assert.equal(most('good'), 2)
  assert.equal(most('bad'), 20)
})

test('racks: no book is lost while half of them move, and each board is right in the end', () => {
  const s = day('clustered', 'bad')
  const count = () => s.racks.reduce((n, r) => n + r.books.length, 0)
  run(s, 17, () => assert.ok(count() === 21 || count() === 22))
  assert.equal(count(), 22)
  assert.deepEqual(s.racks.map((r) => `${r.from}${r.to}`), ['AE', 'FJ', 'KL', 'MO', 'PT'])
  for (const r of s.racks) { assert.ok(r.books.length <= FULL); for (const b of r.books) assert.ok(b.title[0] >= r.from && b.title[0] <= r.to) }
})

test('a price in the notebook is the same as on the book when nobody is writing', () => {
  const s = day('covering', 'bad')
  run(s, 60, () => { if (!s.desk) for (const l of s.pages('titles').flatMap((p) => p.lines)) assert.equal(l.price, s.books[l.place - 1].price) })
})
