import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './sim.js'
import { moods, tryIt } from './content.js'
import { scores } from './scores.js'

// Each live message of "Try it yourself" says something about the picture and the live numbers. Here is what must be
// true for it, read from the people, the paintings and the numbers, and not from the code that chooses the message.
// Words that say where the mice are now are true only while mice are drawn.
const HERE = /mice are\b|\beli .*kulla iruku/i
const number = (s, label) => scores(s, 'shop').find((x) => x.label.startsWith(label))?.value ?? 0
const wrongRoom = (s) => s.people.some((p) => p.kind === 'copy' && s.items.some((x) => x.id === p.item && x.room !== p.room))
const line = (s) => Math.max(...s.rooms.map((r) => r.line.length))
const cupboardFull = (s) => [0, 1].some((r) => s.items.filter((x) => x.room === r).length >= s.cap)
const holds = {
  soFar: (s) => s.place === 'cupboard' && number(s, 'Went home') === 0 && !s.people.some((p) => p.failed),
  other: (s, seen) => s.place === 'cupboard' && (seen.wrong || wrongRoom(s)),
  oneCabinet: (s) => s.place === 'cabinet' && number(s, 'Free') > 0 && number(s, 'Went home') === 0 && s.eaten === 0,
  fullRoom: (s) => s.place === 'cupboard' && cupboardFull(s),
  fullCabinet: (s) => s.place === 'cabinet' && s.items.length >= s.cap && number(s, 'Free') === 0,
  nearFull: (s) => s.place === 'cabinet' && s.cap - s.items.length <= 4 && number(s, 'Free') <= 4,
  lineRooms: (s) => s.place === 'cupboard' && line(s) >= 3,
  lineCabinet: (s) => s.place === 'cabinet' && line(s) >= 3,
  calm: (s) => s.place === 'store' && !s.slips && number(s, 'Went home') === 0, // it says nothing about the lines
  carry: (s) => s.place === 'store' && !s.slips && s.waiting >= 1,
  soon: (s) => s.slips && s.people.length > 0,
  good: (s) => s.slips && line(s) < 5 && !s.people.some((p) => p.failed),
  miceRoom: (s) => s.place === 'cupboard' && s.eaten > 0,
  miceCabinet: (s) => s.place === 'cabinet' && s.eaten > 0,
  gone: (s) => s.place !== 'store' && s.eaten > 0,
  miceStore: (s) => s.place === 'store' && s.empty,
  miceCarry: (s) => s.place === 'store' && s.empty && !s.slips && s.waiting >= 1,
  left: (s) => number(s, 'Went home') > 0 || line(s) >= 2,
  again: (s) => number(s, 'Went home') > 0 && line(s) < 4 && !s.people.some((p) => p.failed),
  quiet: (s) => s.rate === 0 && s.fresh === 0 && s.people.length === 0,
}
// A message stays 3.6 seconds, so a message about trouble may be there a moment after the trouble. A good one may not be false at all.
const MOMENT = 2.5
const EXACT = ['fullRoom', 'fullCabinet', 'miceStore', 'miceCarry', 'nearFull'] // they say where something is, or how many places are free

function play(cfg, does, seconds, found, name) {
  const s = new Sim(tryIt.sim)
  if (cfg.place !== 'cupboard') s.setPlace(cfg.place)
  s.setRate(cfg.people / 10)
  s.setFresh(cfg.fresh / 10)
  if (cfg.slips) s.setSlips(true)
  let bad = 0
  let seen = {}
  let place = s.place
  const look = () => {
    if (s.place !== place) { place = s.place; seen = {} }
    if (s.lost === 0) seen = {}
    if (s.people.some((p) => p.failed && p.why === 'other')) seen.wrong = true
    const key = s.mood
    if (Object.values(moods[key].shop).some((x) => HERE.test(x)) && !(s.clock - s.miceAt < (s.place === 'store' ? tryIt.sim.mend : 7))) found.set(`${key} here`, `${key}: the mice are not there ${name} at ${s.time.toFixed(1)}`)
    if (holds[key](s, seen)) { bad = 0; return }
    bad += 1 / 60
    if (bad > (moods[key].ok || EXACT.includes(key) ? 0.05 : MOMENT)) found.set(key, `${key} ${name} at ${s.time.toFixed(1)}`)
  }
  for (let i = 0; i < seconds * 60; i++) {
    if (does(s, i)) { bad = 0; look() }
    s.step(1 / 60)
    look()
  }
}

test('every live message has a rule for when it is true', () => assert.deepEqual(Object.keys(moods).sort(), Object.keys(holds).sort()))

const settings = [['cupboard'], ['cabinet'], ['store'], ['store', true]].flatMap(([place, slips]) => [0, 1, 2, 3, 5, 8].flatMap((people) => [0, 1, 3].map((fresh) => ({ place, slips, people, fresh }))))
const changes = {
  nothing: {}, mice: { 15: (s) => s.mice() }, 'mice twice': { 15: (s) => s.mice(), 40: (s) => s.mice() },
  'no more paintings': { 62: (s) => s.setFresh(0) }, 'nobody more': { 30: (s) => s.setRate(0) }, 'nothing more': { 30: (s) => { s.setRate(0); s.setFresh(0) } },
  'many, then few': { 10: (s) => s.setRate(0.8), 45: (s) => s.setRate(0.1) }, 'slips later': { 30: (s) => s.place === 'store' && s.setSlips(!s.slips) },
}
for (const [what, plan] of Object.entries(changes)) test(`try it with all settings, ${what}: each message is true for its whole time`, () => {
  const found = new Map()
  for (const cfg of settings) play(cfg, (s, i) => { const does = i % 60 === 0 && plan[i / 60]; if (does) does(s); return Boolean(does) }, 100, found, JSON.stringify(cfg))
  assert.deepEqual([...found.values()], [])
})
test('try it with wild clicks: each message is true for its whole time', () => {
  const found = new Map()
  let seed = 77
  const random = (n) => { seed = (seed * 48271) % 2147483647; return seed % n }
  for (let round = 0; round < 120; round++) {
    play({ place: ['cupboard', 'cabinet', 'store'][round % 3], people: random(9), fresh: random(4) }, (s) => {
      if (random(500)) return false
      const click = random(8)
      if (click === 0) s.setPlace(['cupboard', 'cabinet', 'store'][random(3)])
      else if (click < 4) s.setRate(random(9) / 10)
      else if (click < 6) s.setFresh(random(4) / 10)
      else if (click === 6) s.mice()
      else if (s.place === 'store') s.setSlips(!s.slips)
      return true
    }, 150, found, `round ${round}`)
  }
  assert.deepEqual([...found.values()], [])
})
