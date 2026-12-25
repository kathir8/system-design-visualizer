// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const parts = (s, who) => s.partsOf(who) ?? { road: 0, hand: 0, wait: 0, work: 0 }
const total = (p) => p.road + p.hand + p.wait + p.work
const biggest = (s, name) => Object.entries(parts(s)).every(([k, v]) => k === name || v < parts(s)[name])
const about = (n, want) => Math.abs(n - want) < 0.25
const lying = (s) => s.stations[0].items
const full = (s) => s.stations.every((x) => x.busy)
const PLAIN = 3.6 // the time of one shirt from the next street: road 2.4, ironing 1.2

export const claims = {
  steps: [
    [
      { says: 'the shirt is on the road for a long time', from: 8.5, test: (s) => parts(s).road > parts(s).work * 4 && biggest(s, 'road') },
      { says: 'So Home 1 waits long for one shirt.', from: 8.5, test: (s) => s.averageTime > 7 && s.sad(0) },
      { says: 'The ironing is quick', test: (s) => s.trips.every((t) => t.parts.work < 1.4) && s.waiting === 0 },
    ],
    [
      { says: 'The ironing takes just as long as before.', from: 5, test: (s) => about(parts(s).work, 1.2) },
      { says: 'so the shirt is back in half the time', from: 5, test: (s) => s.averageTime < 7.6 / 2 && !s.sad(0) },
    ],
    [
      { says: 'three homes send one shirt after another', from: 3, test: (s) => s.homes.length === 3 && s.homes.every((h, i) => s.trips.filter((t) => t.who === i).length >= 2) },
      { says: 'That person finishes about eight shirts in 10 seconds', from: 12, test: (s) => s.rate() >= 7 && s.rate() <= 9 && s.stations.length === 1 },
      { says: 'Soon the pile is high, and every shirt waits a long time.', from: 16, test: (s) => s.waiting >= 12 && biggest(s, 'wait') && s.homes.every((h, i) => s.sad(i)) },
    ],
    [
      { says: 'The shop finishes more than twice as many shirts', from: 14, test: (s) => s.rate() > 8.4 * 2 },
      { says: 'the pile is gone', test: (s) => s.waiting <= 1 },
      { says: 'The road and the ironing take just as long as before', from: 5, test: (s) => about(parts(s).road, 2.4) && about(parts(s).work, 1.2) && s.averageTime < PLAIN + 0.3 },
    ],
    [
      { says: 'It irons eight shirts together', test: (s) => !s.stations[0].busy || lying(s).length === 8 },
      { says: 'so it finishes just as many', from: 20, test: (s) => Math.abs(((s.done + s.trips.filter((t) => t.phase === 'back').length) / (s.time - 4.7)) * 10 - 20) < 3 },
      { says: 'But it starts only when it is full.', test: (s) => s.stations[0].busy === (lying(s).length === 8) },
      { says: 'so a shirt is away longer', from: 9, test: (s) => s.averageTime > PLAIN + 1.3 && parts(s).wait > 0.7 },
      { says: 'The first shirts lie there and wait for the others', share: 0.4, because: 'the other part of the time the machine works', test: (s) => !s.stations[0].busy && lying(s).length > 0 },
    ],
    [
      { says: 'Most shirts are back soon.', from: 6, test: (s) => [0, 1].every((i) => s.homes[i].last < 5 && !s.sad(i)) },
      { says: 'The average time still looks good.', from: 6, test: (s) => s.averageTime < 5 },
      { says: 'Only the slowest one tells you that Home 3 waits long, every time.', from: 14, test: (s) => s.slowest.who === 2 && s.slowest.seconds > 9 && s.slowest.seconds > s.averageTime * 2 && s.homes[2].last > 9 },
    ],
    [
      { says: 'So one table is kept for Home 1', test: (s) => s.stations[0].items.every((t) => t.who === 0) && s.stations[1].items.every((t) => t.who === 1) },
      { says: 'One gets it quickly', from: 5, test: (s) => s.averageOf(0) < PLAIN + 0.3 && s.homes[0].last < 4 },
      { says: 'the other gets many', from: 14, test: (s) => s.rate(1) >= s.rate(0) * 4 && s.averageOf(1) > s.averageOf(0) + 1 },
    ],
  ],
  types: {
    road: {
      good: [
        { says: 'The cycle is there and back soon, so nobody waits long for a shirt.', from: 6, test: (s) => s.averageTime < 4 && s.homes.every((h, i) => !s.sad(i)) },
      ],
      bad: [
        { says: 'nothing lies in the pile', test: (s) => s.waiting === 0 },
        { says: 'every shirt is away for long, because it is on the road most of the time', from: 10.5, test: (s) => s.homes.every((h, i) => h.last > 7 && s.sad(i)) && parts(s).road > total(parts(s)) * 0.75 },
        { says: 'Three people are ready to iron', test: (s) => s.stations.length === 3 && s.busy < 3 },
      ],
    },
    count: {
      good: [
        { says: 'Each home sends only one shirt, so the counting is over in a moment.', from: 7, test: (s) => s.trips.every((t) => t.pieces === 1) && parts(s).hand < 0.7 && s.averageTime < 4.8 },
      ],
      bad: [
        { says: 'they must be counted one by one, and that takes the longest', from: 9, test: (s) => biggest(s, 'hand') && parts(s).hand > 3.4 && s.averageTime > 6.5 },
        { says: 'The big machine irons all six at once, so that is quick.', from: 9, test: (s) => parts(s).work < 1.4 },
      ],
    },
    line: {
      good: [
        { says: 'so nothing lies in the pile', test: (s) => s.waiting === 0 },
      ],
      bad: [
        { says: 'each shirt lies in the pile much longer than on the table', from: 14, test: (s) => biggest(s, 'wait') && parts(s).wait > parts(s).work * 3 && s.waiting >= 8 },
        { says: 'The ironing is as quick as before.', from: 6, test: (s) => about(parts(s).work, 1.2) && s.stations.length === 2 },
        { says: 'four homes send one shirt after another', from: 3, test: (s) => s.homes.every((h, i) => s.trips.filter((t) => t.who === i).length >= 2) },
      ],
    },
    work: {
      good: [
        { says: 'Each one needs only a moment under the iron, so it is soon back at home.', from: 7, test: (s) => parts(s).work < 1.4 && s.averageTime < 4 && s.waiting === 0 },
      ],
      bad: [
        { says: 'silk needs slow and careful ironing, so each saree is away for long', from: 11.5, test: (s) => biggest(s, 'work') && s.homes.every((h, i) => h.last > 8 && s.sad(i)) },
        { says: 'nothing lies in the pile', test: (s) => s.waiting === 0 },
      ],
    },
    bundles: {
      good: [
        { says: 'Under the picture, the number of bundles and the number of clothes are the same.', test: (s) => s.rate() === s.bundles },
        { says: 'more bundles mean more work done', from: 14, test: (s) => s.rate() > 15 },
      ],
      bad: [
        { says: 'The shop finishes only a few bundles', from: 14, test: (s) => s.bundles <= 4 },
        { says: 'there are five clothes in every bundle', from: 14, test: (s) => s.rate() === s.bundles * 5 && s.rate() >= 10 },
      ],
    },
    clothes: {
      good: [
        { says: 'If you count the clothes and not the bundles, you see how much this shop really finishes.', from: 14, test: (s) => s.rate() >= 20 && s.bundles <= 6 && s.homes.every((h, i) => !s.sad(i)) },
      ],
      bad: [
        { says: 'But all three people iron all the time', from: 3, share: 0.99, because: 'it needs a moment to take the next piece', test: full },
        { says: 'Fewer clothes get done than on the good day', from: 14, test: (s) => s.rate() < 20 },
        { says: 'the pile is high', from: 18, test: (s) => s.waiting >= 7 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|phones?|network|data|workers?|reports?|latency|throughput|apps?|batch|p95|files?)\b/i,
    shop: /\b(shops?|shirts?|sarees?|clothes|cycles?|tables?|iron\w*|homes?|pile|bundles?|kadai|veet[lu]\w*|sattai|thuni\w*|pudavai|kuviyal|mootai)\b/i,
  },
}
