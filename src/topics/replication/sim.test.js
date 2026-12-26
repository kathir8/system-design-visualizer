import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ELECT, HOUSES, Sim } from './sim.js'
import { moods, steps, tryIt } from './content.js'
import { allTypes } from './types.js'

const step = (n) => new Sim(steps[n - 1].sim)
const tried = (more) => new Sim({ ...tryIt.sim, ...more })
function run(s, seconds, look, every = 1) {
  for (let i = 0; i < seconds * 60; i++) { s.step(1 / 60); if (i % every === 0) look?.(s) }
  return s
}
// Always the same "random" numbers, so a failure can be found again.
function dice(seed) {
  let x = seed
  return (n) => Math.floor(((x = (x * 48271) % 2147483647) / 2147483647) * n)
}
const books = (s) => s.shops.filter((x) => s.open(x)).map((x) => x.book.map((r) => `${r.who}${r.v}`).join())

test('one shop has a long line, three shops with the same crowd have not', () => {
  const one = run(step(1), 60)
  const three = run(new Sim({ ...steps[0].sim, shops: 3 }), 60)
  assert.ok(one.gaveUp > 10 && three.lost === 0 && three.done > one.done * 1.5)
})
test('without a second copy the data is gone for ever, with copies it comes back', () => {
  const one = run(step(2), 90)
  assert.ok(!one.shops[0].has && one.done < 10)
  const three = run(step(3), 28)
  assert.ok(three.shops.every((s) => s.has) && three.lost === 0)
})
test('a change reaches every book, and all books end the same', () => {
  const s = run(step(4), 60)
  s.write = 0
  run(s, 10)
  assert.ok(s.acks > 8)
  assert.equal(new Set(books(s)).size, 1)
})
test('old answers come only while the change is on its way', () => {
  const s = run(step(5), 60)
  assert.ok(s.old > 5)
  s.write = 0
  run(s, 10)
  const { old } = s
  run(s, 30)
  assert.equal(s.old, old)
})
test('while there is no main shop, nothing is changed; then the changes go on', () => {
  let gaps = 0
  const s = run(step(7), 90, (x) => { if (!x.shops[x.main].up) { gaps++; assert.ok(x.noMain <= ELECT + 0.1) } })
  assert.ok(gaps > 60 * 6 && s.led >= 2 && s.lost === 0 && s.gone === 0)
})
test('replicas do not save the data from a mistake, the backup does', () => {
  const s = run(step(8), 16)
  assert.ok(s.shops.every((x) => x.wiped))
  run(s, 10)
  assert.ok(s.shops.every((x) => !x.wiped) && s.shops[1].book[1].who === 'Latha')
})

// ---- "Try it yourself" ----
test('the main shop closes right after “Done”: the change is lost, but not when “Done” waits', () => {
  for (const [wait, lost] of [['no', true], ['one', false], ['all', false]]) {
    const s = tried({ write: 0.2 })
    s.setWait(wait)
    for (let i = 0; i < 3600 && s.acks < 2; i++) s.step(1 / 60)
    assert.equal(s.acks, 2, wait)
    s.toggle(s.main)
    run(s, 8)
    assert.equal(s.gone > 0, lost, wait)
    if (lost) assert.equal(s.mood, 'gone')
  }
})
test('with “Wait for every copy”, a closed shop stops all changes, and opening it helps', () => {
  const s = tried()
  s.setWait('all')
  run(s, 6)
  s.toggle(2)
  run(s, 6)
  const { acks } = s
  run(s, 20)
  assert.equal(s.acks, acks)
  assert.equal(s.mood, 'stuck')
  s.toggle(2)
  run(s, 25)
  assert.ok(s.acks > acks)
  assert.equal(s.mood, 'fineAll')
})
test('a shop closes while the others still wait for a copy: nothing breaks', () => {
  for (let k = 1; k < 40; k++) {
    const s = tried()
    run(s, 2 + k / 10)
    s.toggle(0)
    run(s, 5)
    s.toggle(1)
    run(s, 0.5)
    s.toggle(0)
    run(s, k / 10)
    s.toggle(2)
    run(s, 15)
    assert.ok(s.openShops.length === 1 && s.done > 0)
  }
})
test('a new choice for “Done” also helps the people who wait already', () => {
  for (const to of ['no', 'one']) {
    const s = tried({ write: 0.3 })
    s.setWait('all')
    run(s, 0.1)
    s.toggle(2)
    run(s, 9)
    const waiting = s.shops[0].aside.length
    assert.ok(waiting >= 1 && s.acks === 0)
    s.setWait(to)
    if (to === 'no') assert.equal(s.acks, waiting)
    run(s, 6)
    assert.ok(s.acks >= waiting && s.gaveUp === 0, to)
  }
})
test('random clicks: books, counts and messages always tell the truth', () => {
  const seen = new Set()
  for (let round = 0; round < 200; round++) {
    const roll = dice(round + 7)
    const s = tried()
    const look = () => {
      const open = s.openShops.length
      // The main shop always knows every change that got a "Done", or the change is counted as lost.
      if (s.open(s.shops[s.main])) for (let h = 0; h < HOUSES; h++) assert.ok(s.shops[s.main].book[h].v >= s.truth[h].v, `house ${h + 1}`)
      // The green sign is there only when every open book is the same and nobody waits for a "Done".
      const [sign] = s.sign
      if (sign === 'same' || sign === 'both') {
        assert.equal(open, sign === 'same' ? 3 : 2)
        assert.equal(new Set(books(s)).size, 1)
        assert.ok(!s.people.some((p) => p.phase === 'aside'))
      }
      assert.ok(s.people.length < 60)
      const m = s.mood
      seen.add(m)
      if (s.time - s.moodSince < 0.06 && s.moodSince > 0) {
        if (m === 'closed') assert.ok(s.shops.every((x) => !x.up))
        if (m === 'alone') assert.equal(open, 1)
        if (m === 'noMain') assert.ok(!s.open(s.shops[s.main]) && open > 0)
        if (m === 'stuck') assert.ok(s.wait !== 'no' && s.shops.some((x) => !x.up))
        if (m === 'copying') assert.ok(s.shops.some((x) => x.up && !x.has))
        if (m === 'crowdAll') assert.ok(s.shops.every((x) => x.up))
        if (m === 'crowd') assert.ok(s.shops.some((x) => !x.up))
        if (m === 'gone') assert.ok(s.wait === 'no' && s.gone > 0)
        if (m === 'goneSafe') assert.ok(s.wait !== 'no' && s.gone > 0)
        if (m === 'old') assert.ok(s.old > 0)
        if (moods[m].ok) assert.ok(open >= 2 && s.open(s.shops[s.main]), `${m} is green`)
      }
    }
    for (let k = 0; k < 14; k++) {
      run(s, 0.3 + roll(90) / 10, look, 3)
      const what = roll(8)
      if (what < 5) s.toggle(roll(3))
      if (what === 5) s.setWait(['no', 'one', 'all'][roll(3)])
      if (what === 6) s.setRead((1 + roll(20)) / 10)
      if (what === 7) s.setWrite((1 + roll(6)) / 10)
    }
    // Open everything, send nothing new: all books are the same in the end.
    s.shops.forEach((x) => s.reopen(x))
    s.read = s.write = 0
    run(s, 45, look, 3)
    assert.equal(s.shops.filter((x) => s.open(x)).length, 3, `round ${round}`)
    assert.equal(new Set(books(s)).size, 1, `round ${round}: ${books(s).join(' / ')}`)
    assert.equal(s.people.length, 0, `round ${round}: somebody stays for ever`)
    assert.equal(s.rides.length, 0)
  }
  for (const id of Object.keys(moods)) assert.ok(seen.has(id), `the message ${id} never came`)
})
test('one shop closes at a time: with a waiting “Done” nothing is ever lost, and with all copies nobody gets an old answer', () => {
  for (const wait of ['one', 'all']) for (let round = 0; round < 40; round++) {
    const roll = dice(round + 99)
    const s = tried()
    s.setWait(wait)
    for (let k = 0; k < 8; k++) {
      const i = roll(3)
      run(s, 1 + roll(80) / 10)
      s.toggle(i)
      run(s, 5 + roll(50) / 10)
      s.toggle(i)
      run(s, 12) // the copy arrives before the next one closes
    }
    assert.equal(s.gone, 0, `${wait}, round ${round}`)
    if (wait === 'all') assert.equal(s.old, 0, `round ${round}`)
  }
})
test('with “Wait for every copy”, “Done” comes only when every open book has the change, also after a short break', () => {
  let dones = 0
  for (const shop of [1, 2]) for (let from = 2; from < 20; from += 0.75) for (const pause of [0.5, 1, 2, 4]) {
    const s = tried()
    s.setWait('all')
    run(s, from)
    s.toggle(shop)
    run(s, pause)
    s.toggle(shop)
    let acks = s.acks
    run(s, 25, () => {
      if (s.acks === acks) return
      acks = s.acks
      dones++
      for (const x of s.openShops) for (let h = 0; h < HOUSES; h++) assert.ok(x.book[h].v >= s.truth[h].v, `shop ${x.i + 1}, closed at ${from} for ${pause}, ${s.time.toFixed(1)}`)
    })
    assert.equal(s.old, 0, `shop ${shop + 1}, closed at ${from} for ${pause}`)
  }
  assert.ok(dones > 200)
})
test('with “Wait for every copy”, nobody hears “Done” while an open shop still waits for its new book', () => {
  let waits = 0
  for (let from = 2; from < 14; from += 0.25) for (const pause of [0.5, 2, 3.5]) {
    const s = tried({ write: 0.5 })
    s.setWait('all')
    run(s, from)
    s.toggle(1)
    run(s, pause)
    s.toggle(1)
    let acks = s.acks
    run(s, 15, () => {
      const empty = s.shops.some((x) => x.up && !x.has)
      if (empty) waits++
      if (s.acks !== acks) assert.ok(!empty, `closed at ${from} for ${pause}, ${s.time.toFixed(1)}`)
      acks = s.acks
    })
  }
  assert.ok(waits > 1000)
})
test('a helper with a full copy brings only what was in the book when he left', () => {
  let after = 0
  let lost = 0
  for (let k = 0; k < 120; k++) {
    const s = tried({ write: 0.4 })
    run(s, 3 + k / 10)
    s.toggle(2)
    run(s, 6)
    s.toggle(2)
    const left = new Map() // the book at the moment each helper left
    const look = () => {
      for (const r of s.rides) if (r.kind === 'full' && r.wait <= 0 && !left.has(r)) left.set(r, s.shops[r.from].book.map((x) => x.v))
      for (const [r, book] of left) if (!s.rides.includes(r) && !r.seen) {
        r.seen = true
        s.shops[r.to].book.forEach((x, h) => assert.ok(x.v <= book[h], `start ${k}, house ${h + 1}, ${s.time.toFixed(1)}`))
        if (s.truth.some((t, h) => t.v > book[h])) after++
      }
    }
    // The main shop closes while the helper with the copy is on the road.
    run(s, 1 + (k % 20) / 10, look)
    s.toggle(0)
    s.toggle(1)
    run(s, 12, look)
    assert.ok(s.main === 2 && s.openShops.length === 1)
    lost += s.gone
    s.shops.forEach((x) => s.reopen(x))
    s.write = 0
    run(s, 40)
    assert.equal(new Set(books(s)).size, 1)
  }
  assert.ok(after > 10 && lost > 10, `${after} changes after the helper left, ${lost} lost`)
})
test('“All shops are closed” is said only when no shop is open', () => {
  for (let k = 1; k < 40; k++) {
    const s = tried()
    const look = () => assert.ok(s.mood !== 'closed' || s.shops.every((x) => !x.up), `${k}: ${s.time.toFixed(1)}`)
    run(s, 2)
    s.toggle(1)
    s.toggle(2)
    run(s, 4, look)
    s.toggle(2)
    run(s, k / 10, look)
    s.toggle(0)
    run(s, 12, look)
    assert.ok(s.openShops.length === 1 && s.main === 2)
  }
})
test('a live message stays long enough to be read', () => {
  for (const rate of [0.1, 0.8, 2]) {
    const s = tried()
    s.setRead(rate)
    let changes = 0
    let before = s.mood
    let since = 0
    run(s, 120, () => { if (s.mood !== before) { assert.ok(s.time - since >= 2.9 || changes === 0); since = s.time; before = s.mood; changes++ } })
    assert.ok(changes <= 30, `${changes} changes`)
  }
})
test('while all shops are open, nobody gives up because of “Done”, whichever shop is the main one', () => {
  for (const main of [0, 1, 2]) for (const wait of ['one', 'all']) {
    const s = tried({ write: 0.4 })
    s.main = main
    s.setWait(wait)
    run(s, 90)
    assert.ok(s.gaveUp === 0 && s.acks > 20, `main ${main}, ${wait}: ${s.gaveUp} gave up, ${s.acks} done`)
  }
})
test('the learner sees at the start that all is well', () => {
  assert.equal(run(tried(), 3).mood, 'fine')
  assert.ok(allTypes.length === 6)
})
