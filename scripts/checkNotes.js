import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { paint } from '../src/paint.js'

// The checks every topic's code samples must pass. `folder` is the topic's import.meta.url.
export function checkNotes({ areas, allTypes, folder }) {
  const samples = areas.flatMap((a) => a.samples)
  const files = samples.flatMap((s) => s.variants?.map((v) => ({ ...v, comment: s.comment })) ?? s)
  const read = (s) => readFileSync(new URL(`./samples/${s.file}`, folder), 'utf8').split(/\r?\n/)

  test('every code note points at a line that exists, in reading order', () => {
    for (const s of files) {
      const found = s.notes.map((n) => read(s).findIndex((l) => l.includes(n.line)))
      assert.equal(found.length, 3, s.file)
      assert.ok(!found.includes(-1), `${s.file}: ${found}`)
      assert.deepEqual(found, [...found].sort((a, b) => a - b), s.file)
      assert.equal(new Set(found).size, 3, `${s.file}: two notes on one line`)
      for (const n of s.notes) assert.ok(n.en && n.ta, `${s.file}: ${n.line}`)
    }
  })
  test('colouring never changes the code', () => {
    for (const s of files) for (const line of read(s)) assert.equal(paint(line, s.comment).map(([, text]) => text).join(''), line)
  })
  test('samples with one file per type cover every type, with the same names', () => {
    for (const s of samples.filter((s) => s.variants)) {
      assert.deepEqual(s.variants.map((v) => [v.id, v.name]), allTypes.map((t) => [t.id, t.name]), s.name)
    }
  })
}
