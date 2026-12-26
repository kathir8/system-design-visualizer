import { test } from 'node:test'
import assert from 'node:assert/strict'
import { failures, note, notes, partOf } from './ci-check.js'

const OUTPUT = `NOT OK  all tests
          - ✖ one test (3ms)
OK      build: works

website (version 8fa1abf42d)
OK      screens: 10 looks
        12 pictures for the reviewer are in check-pictures/website

ip-dns (version b8ede7c91c)
OK      screens: 10 looks
NOT OK  words inside the pictures
          - step 8, shop: "?" lies on "?"
          - cname good: "37" lies on "?"
        90 pictures for the reviewer are in check-pictures/ip-dns
OK      review by a separate checker: every scene is OK

NOT DONE. Fix everything above and run this again.`

test('every topic is checked in exactly one part', () => {
  const paths = ['a', 'b', 'c', 'd', 'e', 'f']
  assert.deepEqual([1, 2, 3, 4].flatMap((p) => partOf(paths, p, 4)).sort(), paths)
})

test('only the problems are reported, each with its topic', () => {
  assert.deepEqual(failures(OUTPUT), [
    { name: 'whole project', text: 'NOT OK  all tests\n- ✖ one test (3ms)' },
    { name: 'ip-dns', text: 'NOT OK  words inside the pictures\n- step 8, shop: "?" lies on "?"\n- cname good: "37" lies on "?"' },
  ])
  assert.deepEqual(failures('OK      all tests: pass\n\nDONE. Everything passes.'), [])
})

test('no problem is lost when there are more than GitHub can show', () => {
  const many = Array.from({ length: 14 }, (_, i) => ({ name: `t${i}`, text: `problem ${i}` }))
  const shown = notes(many)
  assert.equal(shown.length, 10)
  many.forEach((m) => assert.ok(shown.some((s) => s.text.split('\n').includes(m.text))))
})

test('a note keeps its lines and signs', () => {
  assert.equal(note({ name: 'a, b', text: '50%\nnext' }), '::error title=a%2C b::50%25%0Anext')
})
