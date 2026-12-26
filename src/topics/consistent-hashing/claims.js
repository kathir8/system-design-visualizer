// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { HOMES } from './sim.js'

const line = (s, i) => s.booths[i].line.length
const lines = (s) => s.booths.map((b) => b.line.length)
const homes = (s, i) => s.homesOf(i).length
const at = (from, test) => ({ from, test })
const loop = 'it is only a part of each round'
const round = (s, n) => s.time % n
// True outside this part of the round, so the test looks only at the part that the words talk about.
const during = (s, every, a, b, ok) => round(s, every) < a || round(s, every) > b || ok
const right = (s) => s.people.filter((p) => ['line', 'turn'].includes(p.phase)).every((p) => p.booth === s.owner(p.home))
const missing = (s) => s.booths.reduce((n, b) => n + b.line.filter((p) => !b.cards.has(p.home)).length, 0)
const luck = [
  { says: '20 homes walk to', test: (s) => homes(s, 0) === 20 },
  { says: 'line is long', from: 12, share: 0.85, because: 'when a few are ready, it is shorter for a moment', test: (s) => line(s, 0) >= 4 },
]

export const claims = {
  steps: [
    [
      { says: 'with 24 homes', test: () => HOMES === 24 },
      { says: 'The homes count: 1, 2, 3, 1, 2, 3.', test: (s) => [1, 2, 3, 4, 5, 6].every((h) => s.owner(h) === (h - 1) % 3) && [0, 1, 2].every((i) => homes(s, i) === 8) },
      { says: 'That booth keeps the milk card of the home', test: (s) => s.booths.every((b) => s.homesOf(b.i).every((h) => b.cards.has(h))) && s.called === 0 },
      { says: 'Each child gets milk quickly.', test: (s) => s.lost === 0 && Math.max(...lines(s)) <= 5 },
    ],
    [
      { says: 'Ponni opens a fourth booth', share: 0.45, because: loop, test: (s) => s.booths[3].up },
      { says: '18 of the 24 homes get another booth', ...at(6.1, (s) => s.moved.homes.length === 18) },
      { says: 'The office takes one call at a time.', test: (s) => s.booths.filter((b) => b.job?.how === 'call').length === s.calls.length && s.calls.every((b, i) => !i || b.job.t === 0) },
      { says: 'the booth must phone the milk office', ...at(11, (s) => s.called >= 2) },
      { says: 'The lines grow', from: 16, share: 0.8, because: 'after some time the lines are shorter again', test: (s) => s.waiting >= 8 },
      { says: 'some leave with nothing', ...at(20, (s) => s.time < 30 || s.lost > 0) },
    ],
    [
      { says: 'Each booth puts up one board at the road.', test: (s) => s.boards.length === 3 && new Set(s.boards.map((b) => b.booth)).size === 3 },
      { says: 'Every child walks along the road, always in the same direction.', test: (s) => s.people.filter((p) => p.phase === 'road').every((p) => (p.at - p.home + 24) % 24 <= 9) },
      { says: 'So each home finds the same booth every day, and all its cards are there.', test: (s) => right(s) && s.called === 0 && s.lost === 0 },
    ],
    [
      { says: 'Only the 4 homes before this board turn in here now.', test: (s) => !s.booths[3].up || s.homesOf(3).join() === '16,17,18,19' },
      { says: 'All other homes walk to the same board as before', ...at(6.1, (s) => s.moved.homes.length === 4) },
      { says: 'The office gets only a few calls, and everybody gets milk.', test: (s) => s.lost === 0 && s.calls.length <= 2 && missing(s) <= 5 },
    ],
    [
      { says: 'Today Booth 2 closes for some time', share: 0.5, because: loop, test: (s) => !s.booths[1].up },
      { says: 'Its children just walk on to the next board, and that is Booth 3.', test: (s) => s.booths[1].up || (line(s, 1) === 0 && homes(s, 2) === 17) },
      { says: 'The homes of Booth 1 see no change at all.', test: (s) => homes(s, 0) === 7 && s.booths[0].line.every((p) => s.booths[0].cards.has(p.home)) },
      { says: 'its line gets long', ...at(10, (s) => during(s, 48, 20, 31, line(s, 2) >= 5)) },
    ],
    [
      ...luck,
      { says: 'Booth 2 and Booth 3 have only 2 homes each, and very little to do.', test: (s) => homes(s, 1) === 2 && homes(s, 2) === 2 && line(s, 1) <= 2 && line(s, 2) <= 2 },
    ],
    [
      { says: 'puts up four boards', test: (s) => [0, 1, 2].every((i) => s.boards.filter((b) => b.booth === i).length === 4) },
      { says: 'Every booth gets 8 homes', test: (s) => [0, 1, 2].every((i) => homes(s, i) === 8) },
      { says: 'the lines stay short', test: (s) => Math.max(...lines(s)) <= 5 && s.lost === 0 },
    ],
    [
      { says: 'Booth 2 closes again', share: 0.5, because: loop, test: (s) => !s.booths[1].up },
      { says: 'After each of them comes the board of a different booth.', test: (s) => { const b = s.boards; return b.every((x, i) => x.booth !== b[(i + 1) % b.length].booth) && [0, 2, 3].every((i) => b.some((x, k) => x.booth === 1 && b[(k + 1) % b.length].booth === i)) } },
      { says: 'each of the other three booths gets 2 of them', test: (s) => [0, 2, 3].every((i) => homes(s, i) === (s.booths[1].up ? 6 : 8)) },
      { says: 'No booth gets a very long line.', test: (s) => Math.max(...lines(s)) <= 6 && s.lost === 0 },
    ],
    [
      { says: 'so many more children come', test: (s) => during(s, 48, 9, 31, s.rate > 2 * 1.2) },
      { says: 'Ponni opens Booth 4 just before, and closes it after the rush', test: (s) => during(s, 48, 4, 35, s.booths[3].up) && during(s, 48, 37, 47, !s.booths[3].up) },
      { says: 'Each time only 6 homes change', ...at(3.1, (s) => s.moved.homes.length === 6) },
      { says: 'All children get their milk', test: (s) => s.lost === 0 && Math.max(...lines(s)) <= 7 },
    ],
  ],
  types: {
    ring: {
      good: [
        { says: 'The 4 homes before the board come here now.', test: (s) => !s.booths[3].up || homes(s, 3) === 4 },
        { says: 'The other 20 homes keep their booth, and nobody leaves without milk.', ...at(5.1, (s) => s.moved.homes.length === 4 && s.lost === 0) },
      ],
      bad: [...luck, { says: 'Only 2 homes go to Booth 2, and it has almost nothing to do.', test: (s) => homes(s, 1) === 2 && line(s, 1) <= 2 }],
    },
    many: {
      good: [
        { says: 'Booth 3 closes, and its four boards are covered.', test: (s) => s.boards.filter((b) => b.booth === 2 && b.up).length === (s.booths[2].up ? 4 : 0) },
        { says: 'So the 6 homes are shared, and nobody leaves without milk.', ...at(6.1, (s) => s.moved.homes.length === 6 && s.lost === 0 && [0, 1, 3].every((i) => homes(s, i) < 10)) },
      ],
      bad: [
        { says: 'one home always goes to the same booth', test: (s) => s.people.filter((p) => p.home === 5 && p.booth >= 0).every((p) => p.booth === 2) },
        { says: 'So the line of Booth 3 grows', from: 15, share: 0.9, because: 'when a few are ready, it is shorter for a moment', test: (s) => line(s, 2) >= 6 },
        { says: 'some leave with nothing', ...at(20, (s) => s.time < 30 || s.lost > 0) },
      ],
    },
    limit: {
      good: [
        { says: 'now a booth may have only 4 in its line', test: (s) => Math.max(...lines(s)) <= 4 },
        { says: 'So the big work is shared, and nobody leaves without milk.', ...at(20, (s) => s.lost === 0 && s.sentOn > 0) },
      ],
      bad: [
        { says: 'So many must walk on', ...at(12, (s) => s.sentOn >= 5) },
        { says: 'The office gets call after call.', from: 10, share: 0.7, because: 'between two calls the phone is free for a moment', test: (s) => s.calls.length > 0 },
        { says: 'Soon all booths are full, and the shortest line must take the next child.', from: 20, share: 0.8, because: 'at the start the lines are still growing', test: (s) => Math.min(...lines(s)) >= 2 },
        { says: 'So the lines get long', from: 20, share: 0.7, because: 'when somebody gives up, a line is shorter for a moment', test: (s) => lines(s).reduce((a, b) => a + b, 0) >= 9 },
        { says: 'some leave with nothing', ...at(20, (s) => s.time < 40 || s.lost > 0) },
      ],
    },
    score: {
      good: [
        { says: 'No boards are needed.', test: (s) => s.boards.length === 0 },
        { says: 'When Booth 2 closes, only its 6 homes change', ...at(5.1, (s) => s.moved.homes.length === 6) },
        { says: 'the other booths share them', test: (s) => [0, 2, 3].every((i) => homes(s, i) === (s.booths[1].up ? 6 : 8)) && s.lost === 0 },
      ],
      bad: [
        { says: 'it must look at the points of all 100', test: (s) => s.cfg.each * s.booths.length === 100 && s.people.filter((p) => p.phase !== 'door').every((p) => p.checked >= 100) },
        { says: 'So everybody starts late', ...at(8, (s) => s.people.filter((p) => p.phase === 'door').length >= 4) },
        { says: 'the booths wait', share: 0.9, because: 'sometimes two children come at the same time', test: (s) => Math.max(...lines(s)) <= 3 },
      ],
    },
    draw: {
      good: [
        { says: 'only these 6 homes go to Booth 4', ...at(6.1, (s) => s.moved.homes.length === 6 && homes(s, 3) === (s.booths[3].up ? 6 : 0)) },
        { says: 'every booth has 6 homes', test: (s) => !s.booths[3].up || [0, 1, 2, 3].every((i) => homes(s, i) === 6) },
        { says: 'All others stay.', test: (s) => s.lost === 0 },
      ],
      bad: [
        { says: 'So the homes of Booth 2 still walk to the closed door.', test: (s) => homes(s, 1) === 8 && s.people.filter((p) => p.booth === 1).every((p) => s.owner(p.home) === 1) },
        { says: 'Now Booth 2 closes.', share: 0.55, because: loop, test: (s) => !s.booths[1].up },
        { says: 'leave with nothing', ...at(15, (s) => s.lost > 0) },
      ],
    },
    list: {
      good: [
        { says: 'Ponni gives it three pairs, one from each booth', ...at(7.1, (s) => s.moved === null || during(s, 48, 7.2, 29.9, homes(s, 3) === 6)) },
        { says: 'the work is always fair', test: (s) => s.lost === 0 && (during(s, 48, 7.2, 29.9, [0, 1, 2, 3].every((i) => homes(s, i) === 6))) },
      ],
      bad: [
        { says: 'Booth 4 stands there with no child at all', ...at(1.1, (s) => s.booths[3].up && line(s, 3) === 0 && homes(s, 3) === 0) },
        { says: 'the other three have long lines', from: 12, share: 0.9, because: 'when a few are ready, a line is shorter for a moment', test: (s) => line(s, 0) + line(s, 1) + line(s, 2) >= 12 },
      ],
    },
  },
  viewWords: {
    shop: /\b(shops?|homes?|booths?|milk|cards?|child|children|boards?|roads?|park|ponni|office|walks?|doors?|pasanga|pasangalum|veedu|veetuku|veetla|paal|kalyanam|jodi|lucky draw)\b/i,
    computer: /\b(servers?|keys?|databases?|cache|rings?|requests?|hash|slots?|copy|copies|nodes?|clients?)\b/i,
  },
}
