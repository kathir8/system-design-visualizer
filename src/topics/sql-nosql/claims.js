// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { near } from './sim.js'

const now = (s, i = 0) => s.desks[i].job // the one at the desk
const reply = (s, name) => s.people.find((p) => p.name === name).reply
const says = (s, name, time) => { const r = reply(s, name); return !r || r.time === time }
const heard = (s, names) => names.every((n) => { const p = s.people.find((x) => x.name === n); return p.at > 0 })
const asked = (s, what) => s.desks.filter((d) => d.job?.ask.do === what).map((d) => d.job)
const total = (list, key) => list.reduce((n, x) => n + (x[key] ?? 0), 0)
const one = (s, what, n) => asked(s, what).every((j) => j.plan.length === n)
const fits = (s) => s.trips.every((t) => Object.keys(t).every((k) => ['no', 'name', ...s.columns].includes(k)))
const answers = (s, what, ok) => s.people.every((p) => p.reply?.do !== what || ok(p.reply))
const ends = 'the line moves up when one family is done'

export const claims = {
  steps: [
    [
      { says: 'Kavi corrects one line and forgets two.', from: 3, test: (s) => s.corrected === 1 && s.trips.filter((t) => t.to === 'Ooty').map((t) => t.leaves).join() === '6:00,7:00,7:00' },
      { says: 'Bala and Dinesh are told the old time', from: 12, test: (s) => s.wrong > 0 && says(s, 'Bala', '7:00') && says(s, 'Dinesh', '7:00') && heard(s, ['Bala', 'Dinesh']) },
      { says: 'the app shows two different times for the same bus', from: 9, test: (s) => s.done > 0 && s.wrong > 0 && says(s, 'Asha', '6:00') },
    ],
    [
      { says: 'Kavi corrects one line.', from: 3, test: (s) => s.corrected === 1 && s.buses[0].leaves === '6:00' },
      { says: 'tells the right time', test: (s) => s.wrong === 0 && says(s, 'Dinesh', '6:00') && says(s, 'Chitra', '9:00') },
      { says: 'finds the trip, looks up its bus in the other list', test: (s) => asked(s, 'MINE').every((j) => j.plan.length === 2 && j.plan[0].place.startsWith('t:') && j.plan[1].place.startsWith('b:')) },
    ],
    [
      { says: 'Kavi runs down one column.', test: (s) => asked(s, 'LUNCHES').every((j) => j.plan.length === s.trips.length && j.plan.every((p) => p.place.endsWith(':lunch'))) && answers(s, 'LUNCHES', (r) => r.count === total(s.trips, 'lunch')) },
      { says: 'how many seats are taken on the Ooty bus', test: (s) => asked(s, 'SEATS').every((j) => j.plan.filter((p) => p.place.endsWith(':seats')).length === 3) && answers(s, 'SEATS', (r) => r.count === 9) },
      { says: 'who goes to Madurai', test: (s) => answers(s, 'WHO', (r) => r.names.join() === 'Chitra,Hari') },
      { says: 'the lists can answer questions', from: 9, test: (s) => s.wrong === 0 && s.done >= 3 },
    ],
    [
      { says: 'Esha must wait until Kavi draws a new column', share: 0.33, because: 'the other part of the time nothing new comes', test: (s) => Boolean(s.drawing) },
      { says: 'Farook waits behind', share: 0.12, because: 'only until the first column is ready', test: (s) => s.drawing === 'boat' && s.desks[0].queue.some((j) => j.ask.name === 'Farook') },
      { says: 'For all the others, the new box stays empty.', test: (s) => s.trips.filter((t) => t.boat).length <= 1 && s.empty === (s.columns.length - 2) * s.trips.length - s.trips.filter((t) => t.boat || t.pass).length },
      { says: 'cannot be saved, until somebody changes the table', test: fits },
    ],
    [
      { says: 'Nobody has to draw a column.', test: (s) => !s.columns.length && !s.drawing && s.waiting <= 1 },
      { says: 'one envelope has the whole answer', test: (s) => one(s, 'PLAN', 1) && one(s, 'NEW', 1) },
      { says: 'Each document can have different things in it.', from: 7, test: (s) => new Set(s.envelopes.map((e) => Object.keys(e).join())).size >= 5 },
    ],
    [
      { says: 'Kavi corrects two envelopes and forgets one.', from: 4, test: (s) => s.corrected === 2 && s.envelopes.filter((e) => e.to === 'Ooty').map((e) => e.leaves).join() === '5:00,5:00,6:00' },
      { says: 'Dinesh is told the old time', from: 12, test: (s) => s.wrong > 0 && says(s, 'Dinesh', '6:00') && heard(s, ['Dinesh']) },
      { says: 'inside many envelopes', test: (s) => s.envelopes.filter((e) => e.to === 'Ooty' && e.leaves).length === 3 && says(s, 'Asha', '5:00') && says(s, 'Bala', '5:00') },
    ],
    [
      { says: 'One desk is too slow, and the line grows.', test: (s) => s.desks.length === 3 || s.time - s.began < 8 || s.waiting >= 3 },
      { says: 'three desks: A to C, D to F and G to I', share: 0.55, because: 'each round starts with one desk', test: (s) => s.desks.length === 3 && s.desks.every((d, i) => !d.job || Math.floor(d.job.ask.i / 3) === i) },
      { says: 'The lines get short.', test: (s) => s.time - s.began < 14 || s.desks.every((d) => d.queue.length <= 1) },
      { says: 'each desk can work alone', share: 0.45, because: 'at first there is one desk, and later one of them can be free for a moment', test: (s) => s.desks.filter((d) => d.job).length >= 2 },
    ],
    [
      { says: 'The money is in a list', test: (s) => asked(s, 'MONEY').every((j) => j.plan.length === 4 && j.plan.every((p) => p.place.startsWith('p:'))) },
      { says: 'the total must be exact', from: 7, test: (s) => s.wrong === 0 && s.done > 0 && answers(s, 'MONEY', (r) => r.money === 4100) },
      { says: 'The trip plans are in envelopes', test: (s) => asked(s, 'PLAN').every((j) => j.plan.length === 1 && j.plan[0].place === `e:${j.ask.i}`) },
    ],
  ],
  types: {
    relational: {
      good: [
        { says: 'The two lists always agree', test: (s) => s.buses.every((b) => b.left + total(s.trips.filter((t) => t.bus === b.no), 'seats') === (b.no === 1 ? 3 : 6)) },
        { says: 'only one is left, so Kavi says no', test: (s) => s.people.filter((p) => p.name !== 'Bala').every((p) => p.reply?.ok !== false) && !reply(s, 'Bala')?.ok },
        { says: 'Esha takes the last one.', share: 0.45, because: 'the other families come before', test: (s) => s.buses[0].left === 0 && s.trips.some((t) => t.name === 'Esha') },
      ],
      bad: [
        { says: 'The line gets long', from: 10, share: 0.97, because: ends, test: (s) => s.waiting >= 3 },
        { says: 'some families give up and leave', from: 15, test: (s) => s.lost > 0 },
        { says: 'Each answer needs both lists', test: (s) => one(s, 'MINE', 2) },
      ],
    },
    document: {
      good: [
        { says: 'each time Kavi opens only one envelope', from: 5, test: (s) => one(s, 'PLAN', 1) && s.done > 0 && s.wrong === 0 },
        { says: 'four very different trips', test: (s) => new Set(s.envelopes.map((e) => Object.keys(e).join())).size === 4 },
      ],
      bad: [
        { says: 'Kavi has to open all nine, one after the other.', test: (s) => one(s, 'LUNCHES', 9) && answers(s, 'LUNCHES', (r) => r.count === 23) },
        { says: 'they wait behind the cook', share: 0.4, because: 'between two totals they get their own plan', test: (s) => now(s)?.ask.do === 'LUNCHES' && s.waiting >= 1 },
      ],
    },
    keyvalue: {
      good: [
        { says: 'One look is enough, so the crowd moves fast.', test: (s) => one(s, 'GET', 1) && s.waiting <= 1 && s.lost === 0 },
        { says: 'goes straight to locker 7', test: (s) => asked(s, 'GET').every((j) => j.plan[0].place === `k:${j.ask.token}`) },
      ],
      bad: [
        { says: 'Kavi must open one locker after the other', share: 0.45, because: 'only some families lost their token', test: (s) => now(s)?.plan.length === 10 },
        { says: 'the others wait behind', share: 0.3, because: 'the line starts when the search takes long', test: (s) => now(s)?.plan.length === 10 && s.waiting >= 1 },
      ],
    },
    wide: {
      good: [
        { says: 'one strip is enough', test: (s) => asked(s, 'WHERE').every((j) => j.plan.length <= 5 && j.plan.every((p) => p.bus === j.ask.bus)) },
        { says: 'the town is written at the end of that strip', test: (s) => s.jobs.every((j) => !(j.phase === 'back' && j.t < 0.6) || j.reply.stops.join() === s.strips[1].places.slice(-3).map((p) => p.stop).join()) },
        { says: 'All four buses write at the same time, and nobody waits.', test: (s) => { const n = s.strips.map((x) => x.total); return Math.max(...n) - Math.min(...n) <= 1 && s.waiting <= 1 } },
      ],
      bad: [
        { says: 'Kavi must read every strip from start to end', test: (s) => asked(s, 'STOPPED').every((j) => j.plan.length === 20 && new Set(j.plan.map((p) => p.bus)).size === 4) },
        { says: 'asks which buses were there', test: (s) => answers(s, 'STOPPED', (r) => r.buses.join() === '2,3') },
        { says: 'read every row from start to end', share: 0.5, because: 'Asha also walks and rests', test: (s) => asked(s, 'STOPPED').length === 1 },
      ],
    },
    graph: {
      good: [
        { says: 'does not look at the other towns', test: (s) => asked(s, 'NEAR').every((j) => j.plan.length <= 5) },
        { says: 'Kavi follows the threads from Salem', test: (s) => asked(s, 'NEAR').every((j) => j.plan.slice(1).every((p, k) => j.plan.slice(0, k + 1).some((q) => near(q.n).includes(p.n)))) },
        { says: 'Where can I go from Salem with one change of bus?', test: (s) => !reply(s, 'Asha') || reply(s, 'Asha').towns.join() === '2,5' },
      ],
      bad: [
        { says: 'Kavi must look at every pin on the wall', test: (s) => one(s, 'HOTELS', 9) && answers(s, 'HOTELS', (r) => r.count === 5) },
        { says: 'look at every person', share: 0.4, because: 'Asha also walks and rests', test: (s) => asked(s, 'HOTELS').length === 1 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|databases?|tables?|documents?|SQL|NoSQL|apps?|keys?|rows?|websites?|device)\b/i,
    shop: /\b(Kavi|lists?|envelopes?|desks?|lockers?|tokens?|strips?|threads?|pins?|shop|kadai|families|family|cook|suvar|suvathula|wall)\b/i,
  },
}
