import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { areas } from './notes.js'
import { allTypes } from './types.js'
import { paint } from '../../paint.js'

const files = areas.flatMap((a) => a.samples).flatMap((s) => s.variants?.map((v) => ({ ...v, comment: s.comment })) ?? s)

test('every code note points at a line that exists, in reading order', () => {
  for (const s of files) {
    const lines = readFileSync(new URL(`./samples/${s.file}`, import.meta.url), 'utf8').split('\n')
    const found = s.notes.map((n) => lines.findIndex((l) => l.includes(n.line)))
    assert.ok(!found.includes(-1), `${s.file}: ${found}`)
    assert.deepEqual(found, [...found].sort((a, b) => a - b), s.file)
  }
})

test('colouring never changes the code', () => {
  for (const s of files) {
    for (const line of readFileSync(new URL(`./samples/${s.file}`, import.meta.url), 'utf8').split(/\r?\n/)) {
      assert.equal(paint(line, s.comment).map(([, text]) => text).join(''), line)
    }
  }
})

test('NGINX has code for every type, with the same names', () => {
  const nginx = areas.flatMap((a) => a.samples).find((s) => s.name === 'NGINX')
  assert.deepEqual(nginx.variants.map((v) => [v.id, v.name]), allTypes.map((t) => [t.id, t.name]))
})
