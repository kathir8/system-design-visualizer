// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { GROUP } from './sim.js'

const at = (from, test) => ({ from, test })
const line = (s, i) => s.shops[i].line.length
const lines = (s) => s.shops.map((x) => x.line.length)
const shelf = (s, i) => s.on(i).length
const inLine = (s) => s.people.filter((p) => p.phase === 'line' && !p.runner)
const left = (s, how) => s.people.filter((p) => p.phase === 'leave' && p.how === how)
const group = (n) => Math.min(2, Math.floor((n - 1) / GROUP))
const round = (s) => s.time % 48 // step 8 begins again after 48 seconds
const settled = (s) => s.moves.length === 0
const loop = 'it is only a part of each round'
const hot = [
  { says: 'Its line grows', from: 14, share: 0.9, because: 'when many leave at the same time it is shorter for a moment', test: (s) => line(s, 2) >= 7 },
  { says: 'some give up and leave', ...at(20, (s) => s.gaveUp > 0) },
  { says: 'its shelf gets full', from: 18, share: 0.4, because: 'sometimes one bag goes out before the next one comes', test: (s) => shelf(s, 2) >= s.cfg.space - 1 },
]

export const claims = {
  steps: [
    [
      { says: 'everybody gives it at one counter', test: (s) => s.shops.length === 1 && s.people.every((p) => p.shop === 0) },
      { says: 'The line grows', from: 12, test: (s) => line(s, 0) >= 6 },
      { says: 'some give up and leave', ...at(18, (s) => s.gaveUp > 0) },
    ],
    [
      { says: 'Now the line is short.', test: (s) => line(s, 0) <= 6 && s.gaveUp === 0 },
      { says: 'the shelf has only 18 places', test: (s) => s.cfg.space === 18 && shelf(s, 0) <= 18 },
      { says: 'Soon there is no place', from: 3, share: 0.35, because: 'when somebody takes a bag, one place is free again', test: (s) => s.freeCell(0) < 0 },
      { says: 'some new people are sent away', ...at(20, (s) => s.full > 0) },
    ],
    [
      { says: 'any counter takes any bag', ...at(12, (s) => s.took.every((n) => n > 0)) },
      { says: 'There is place for all.', test: (s) => s.full === 0 && s.gaveUp === 0 },
      { says: 'people go from counter to counter and ask', ...at(14, (s) => s.asks > 1.5) },
      { says: 'Most hear “Not here” first.', share: 0.5, because: 'the answer is only on the desk when somebody asks', test: (s) => s.shops.some((x) => x.say?.how === 'none') || inLine(s).some((p) => p.seen.length > 0) },
    ],
    [
      { says: 'Counter 1 keeps 1 to 20, Counter 2 keeps 21 to 40, and Counter 3 keeps 41 to 60.', test: (s) => s.items.every((x) => x.at === group(x.n) && x.n <= 60) },
      { says: 'each person goes straight to the right counter', test: (s) => inLine(s).every((p) => p.shop === group(p.items[0].n) && p.seen.length === 0) && s.asks <= 1 && s.lost === 0 },
      { says: 'Now the app asks only one database.', ...at(16, (s) => s.asks === 1) },
    ],
    [
      { says: 'the tokens are given one after another: 41, 42, 43', test: (s) => s.next === 41 + s.came[0] + s.came[1] + s.came[2] },
      { says: 'all these numbers belong to Counter 3', test: (s) => s.took[0] + s.took[1] === 0 && inLine(s).every((p) => p.act === 'get' || p.shop === 2) },
      { says: 'Counter 1 and Counter 2 have almost nothing to do.', test: (s) => line(s, 0) + line(s, 1) <= 3 },
      ...hot,
    ],
    [
      { says: 'the lines stay short', test: (s) => Math.max(...lines(s)) <= 5 && s.lost === 0 },
      { says: 'All three have the same work', ...at(16, (s) => Math.max(...s.took) - Math.min(...s.took) <= 3) },
      { says: 'Now each new person goes to another counter than the last one.', test: (s) => { const n = inLine(s).filter((p) => p.act === 'put').sort((a, b) => a.items[0].n - b.items[0].n); return n.every((p, i) => !i || n[i - 1].items[0].n + 1 !== p.items[0].n || p.shop !== n[i - 1].shop) } },
    ],
    [
      { says: 'My bag is red, with a star.', test: (s) => s.everything.filter((x) => x.star).length <= 1 && s.people.filter((p) => p.phase === 'help' && !p.runner).every((p) => p.items[0].star) },
      { says: 'Three helpers go to all three counters', share: 0.3, because: loop, test: (s) => s.people.filter((p) => p.runner).length === 3 && new Set(s.people.filter((p) => p.runner).map((p) => p.shop)).size === 3 },
      { says: 'each shelf is searched', ...at(12, (s) => s.searched > 0) },
      { says: 'All counters work for one single bag.', share: 0.12, because: 'each search takes only a moment', test: (s) => s.shops.every((x) => x.line[0]?.runner && x.line[0].at > 0) },
      { says: 'It must ask all three databases', test: (s) => s.lost === 0 && s.people.filter((p) => p.phase === 'leave' && p.helper !== undefined).every((p) => p.helper === 3) },
    ],
    [
      { says: 'More people come', test: (s) => round(s) < 8 || round(s) > 10 || s.waiting >= 6 },
      { says: 'Malar opens a fourth counter', ...at(14, (s) => s.took[3] > 0 && (s.shops[3].up || s.count === 3)) },
      { says: 'most bags are in the wrong place', ...at(11, (s) => s.plan.move > s.plan.of / 2) },
      { says: 'Helpers must carry them to another counter', share: 0.15, because: loop, test: (s) => s.moves.filter((m) => m.t > 0).length > 0 },
      { says: 'the lines wait', test: (s) => s.shops.every((x) => !s.busy(x) || !x.line[0] || x.line[0].at < s.secs(x.line[0])) && s.lost === 0 },
      { says: 'the bags move once more', ...at(20, (s) => !settled(s) || s.items.every((x) => x.at === (x.n - 1) % s.count)) },
    ],
    [
      { says: 'All four counters have work', from: 3, share: 0.85, because: 'now and then one line is empty for a moment', test: (s) => lines(s).every((n) => n > 0) },
      { says: 'nobody is sent away', test: (s) => s.lost === 0 },
      { says: 'every bag is found at the first counter', test: (s) => s.asks <= 1 && s.people.every((p) => p.seen.length <= 1) },
      { says: 'The whole town stands at the four counters.', from: 3, share: 0.95, because: 'now and then a few go home at the same time', test: (s) => s.waiting >= 7 },
    ],
  ],
  types: {
    range: {
      good: [
        { says: 'These numbers belong to the same counter.', test: (s) => s.people.filter((p) => p.guide).every((p) => new Set(p.items.map((x) => group(x.n))).size === 1) },
        { says: 'the guide with the flag stands in only one line', test: (s) => s.people.filter((p) => p.guide).every((p) => p.seen.length <= 1 && [0, 4].includes(p.left.length)) },
        { says: 'A guide brings the bags of four friends', share: 0.3, because: 'the guide comes again and again, and other people come too', test: (s) => s.people.some((p) => p.guide && p.items.length === 4) },
      ],
      bad: [
        { says: 'So everybody goes to Counter 3.', test: (s) => s.took[0] + s.took[1] === 0 },
        ...hot,
        { says: 'The other two counters are nearly empty.', from: 15, test: (s) => line(s, 0) + line(s, 1) <= 3 && shelf(s, 0) + shelf(s, 1) <= 7 },
      ],
    },
    hash: {
      good: [
        { says: 'All three counters have the same work', ...at(16, (s) => Math.max(...s.took) - Math.min(...s.took) <= 3) },
        { says: 'the lines stay short', test: (s) => Math.max(...lines(s)) <= 5 && s.lost === 0 },
        { says: 'every shelf has free places', test: (s) => [0, 1, 2].every((i) => s.freeCell(i) >= 0) },
      ],
      bad: [
        { says: 'numbers that follow each other are at different counters', test: (s) => s.people.filter((p) => p.guide).every((p) => new Set(p.items.map((x) => s.home(x))).size === 3) },
        { says: 'must stand in three lines, one after another', test: (s) => s.people.filter((p) => p.guide && p.phase === 'leave' && p.act === 'get').every((p) => p.seen.length === 3) },
        { says: 'to give the bags and again to get them back', share: 0.45, because: 'other people come too', test: (s) => s.people.some((p) => p.guide && p.phase === 'line') },
      ],
    },
    list: {
      good: [
        { says: 'No bag has to move!', test: (s) => s.moved === 0 && s.moves.length === 0 },
        { says: 'Then Counter 3 opens.', ...at(7, (s) => s.shops[2].up) },
        { says: 'The list only sends new bags there.', ...at(18, (s) => s.took[2] > 0) },
        { says: 'hears the right counter from the list', test: (s) => s.asks <= 1 && s.lost === 0 },
      ],
      bad: [
        { says: 'the long line is not at the counters, it is at the list', from: 14, test: (s) => s.list.line.length >= 6 && Math.max(...lines(s)) <= 3 },
        { says: 'Some give up and leave there', ...at(20, (s) => s.gaveUp > 0 && left(s, 'gaveUp').every((p) => p.shop === 'list')) },
        { says: 'the three counters have almost nothing to do', test: (s) => Math.max(...lines(s)) <= 3 },
      ],
    },
    gate: {
      good: [
        { says: 'Nobody walks to another gate', test: (s) => inLine(s).every((p) => p.shop === p.items[0].gate) },
        { says: 'all three lines stay short', test: (s) => Math.max(...lines(s)) <= 5 && s.lost === 0 },
      ],
      bad: [
        { says: 'nearly everybody comes in there', ...at(12, (s) => s.came[2] >= 3 * (s.came[0] + s.came[1])) },
        { says: 'The other two counters have little to do', test: (s) => line(s, 0) + line(s, 1) <= 4 },
        ...hot,
      ],
    },
    kind: {
      good: [
        { says: 'Each shelf has just one kind of thing', test: (s) => s.items.every((x) => x.kind === x.at) },
        { says: 'the three lines stay short', test: (s) => Math.max(...lines(s)) <= 5 && s.lost === 0 },
      ],
      bad: [
        { says: 'nearly everybody has an umbrella', ...at(12, (s) => s.came[2] >= 3 * (s.came[0] + s.came[1])) },
        { says: 'Counter 1 and Counter 2 stand there with little to do.', test: (s) => line(s, 0) + line(s, 1) <= 4 },
        ...hot,
      ],
    },
  },
  // Words that belong to one view only.
  viewWords: {
    shop: /\b(shops?|counters?|bags?|malar|helpers?|shel(f|ves)|tokens?|gates?|umbrellas?|helmets?|town|kadai(?!si)\w*|kudai|mazhai)\b/i,
    computer: /\b(databases?|servers?|shards?|sharding|hash|network|data|rows?|requests?|disk|app|saved?|machines?|users?|orders?|region|table)\b/i,
  },
}
