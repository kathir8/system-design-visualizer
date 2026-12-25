// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const closed = (s) => s.tanks.filter((t) => t.closed)
const line = (t) => t.line.length
const free = (t) => t.spots.filter((p) => !p).length
const filling = (s) => s.people.filter((p) => p.phase === 'fill')
const calm = (s) => s.waiting <= 4 && !s.people.some((p) => s.sad(p))
const busyShare = (s) => s.used / s.taps

export const claims = {
  steps: [
    [
      { says: 'one tank with one tap, and one person at a time can fill a pot', test: (s) => s.tanks.length === 1 && s.tanks[0].spots.length === 1 && filling(s).length <= 1 },
      { says: 'Soon the line is long, and everybody waits.', from: 16, test: (s) => s.waiting >= 8 },
      { says: 'Soon the line is long, and every request waits.', from: 16, test: (s) => s.waitTime > 8 && s.people.some((p) => s.sad(p)) },
    ],
    [
      { says: 'It has four taps', test: (s) => s.tanks.length === 1 && s.tanks[0].spots.length === 4 },
      { says: 'so up to four people fill their pots at the same time', from: 6, test: (s) => s.busy >= 2 && s.busy <= 4 && calm(s) && s.waitTime < 1 },
    ],
    [
      { says: 'All six taps run all the time', from: 6, test: (s) => s.used === 6 },
      { says: 'and still the line is long', from: 14, test: (s) => s.tanks.length === 1 && s.waiting >= 6 },
    ],
    [
      { says: 'Then nobody gets water.', test: (s) => !closed(s).length || (filling(s).length === 0 && s.tanks.length === 1) },
      { says: 'Sometimes the tank must be closed', from: 3.1, share: 0.5, because: 'the tank opens again after a while', test: (s) => closed(s).length === 1 },
      { says: 'The line grows, and everybody waits until the tank is open again.', test: (s) => !closed(s).length || s.waiting >= Math.min(8, (s.time - s.lastShut - 1) * 0.8) },
    ],
    [
      { says: 'puts three tanks side by side', test: (s) => s.tanks.length === 3 && s.tanks.every((t) => t.taps < 6) },
      { says: 'The same big crowd comes, and nobody waits long.', from: 14, test: (s) => calm(s) && s.rate() >= 30 },
      { says: 'tells each person which tank to go to', from: 10, test: (s) => s.tanks.every((t) => t.spots.some(Boolean) || s.heading(t).length) },
    ],
    [
      { says: 'Tank 2 gets a crack and is closed.', from: 6.1, test: (s) => s.tanks[1].closed && !s.tanks[1].spots.some(Boolean) && !s.tanks[1].line.length },
      { says: 'Its people walk over to the other two tanks.', from: 6.1, test: (s) => s.walked >= 1 && s.tanks[1].line.length === 0 },
      { says: 'everybody still gets water', from: 18, test: (s) => s.rate() >= 30 && !s.people.some((p) => s.sad(p)) },
      { says: 'These taps have more to do now', from: 11, test: (s) => busyShare(s) >= 0.75 },
    ],
    [
      { says: 'Each tank has its own book', test: (s) => s.tanks.length === 2 && s.tanks.every((t) => s.bookOf(t) === t.book) && s.tanks[0].book !== s.tanks[1].book },
      { says: 'So Home 2 gets two, and Home 5 does the same.', test: (s) => s.twice >= (s.day - 1) * 2 && s.done >= (s.day - 1) * 8 },
      { says: 'That book knows nothing about the first pot.', from: 16, test: (s) => s.twice >= 1 && s.refused === 0 },
    ],
    [
      { says: 'Now there is only one book, and both tanks look into it.', test: (s) => s.bookOf(s.tanks[0]) === s.bookOf(s.tanks[1]) },
      { says: 'so there is no second pot', test: (s) => s.twice === 0 && new Set(s.shared).size === s.shared.length },
      { says: 'Home 2 comes to the other tank for a second pot.', from: 14, test: (s) => s.refused >= 1 && s.people.every((p) => !p.again || p.tank !== p.first) },
    ],
    [
      { says: 'On normal days one tank is enough.', test: (s) => s.festival || calm(s) },
      { says: 'The owner rents three more tanks before the crowd comes.', test: (s) => !s.festival || s.tanks.length === 4 },
      { says: 'the whole town is thirsty', share: 0.45, because: 'the festival is only a part of the time', test: (s) => s.festival && calm(s) },
      { says: 'When the festival is over, the three go back', test: (s) => (s.time % 44 < 41 && s.time % 44 > 5.9) || s.time < 6 || s.tanks.length === 1 },
    ],
  ],
  types: {
    up: {
      good: [
        { says: 'One tank with four taps, one line and one book.', test: (s) => s.tanks.length === 1 && s.tanks[0].taps === 4 && s.waiting <= 1 },
        { says: 'but the only book already has their tick', from: 14, test: (s) => s.refused >= 1 && s.twice === 0 },
      ],
      bad: [
        { says: 'Nobody gets water, and the line gets long.', from: 2.6, test: (s) => s.busy === 0 && s.tanks.every((t) => t.closed) },
        { says: 'Nobody gets an answer, and the line gets long.', from: 14, test: (s) => s.waiting >= 10 },
      ],
    },
    out: {
      good: [
        { says: 'So the owner puts two more tanks beside the first two.', test: (s) => s.time < 4 || s.tanks.length === 4 || (s.time < 8.7 && s.send > s.can) },
        { says: 'No tank has to close for that, and nobody waits long.', test: (s) => !closed(s).length && s.waitTime < 3 },
        { says: 'Many more people come today.', from: 20, test: (s) => s.rate() >= 32 },
      ],
      bad: [
        { says: 'it can stand under only one tap', test: (s) => s.people.filter((p) => p.kind === 'drum' && p.phase === 'fill').length <= 1 },
        { says: 'Many other taps are free, but they cannot help.', test: (s) => s.tanks.reduce((n, t) => n + free(t), 0) >= 4 },
        { says: 'The drum still takes long.', from: 3, share: 0.8, because: 'between two drums somebody walks', test: (s) => s.people.some((p) => p.kind === 'drum' && p.phase === 'fill' && p.length >= 15) },
      ],
    },
    both: {
      good: [
        { says: 'Now Tank 2 has a crack and is closed.', from: 6.1, test: (s) => s.tanks.length === 2 && s.tanks[1].closed },
        { says: 'so nobody waits long', test: (s) => calm(s) },
      ],
      bad: [
        { says: 'nearly all taps do nothing', test: (s) => s.taps === 18 && s.busy <= 3 },
        { says: 'only a few people come', from: 12, test: (s) => s.rate() <= 6 },
      ],
    },
    job: {
      good: [
        { says: 'But the people with a pot never stand behind a tub.', test: (s) => s.tanks.every((t) => [...t.line, ...t.spots.filter(Boolean)].every((p) => p.kind === t.only)) },
        { says: 'A tub takes long to fill.', from: 12, test: (s) => s.people.some((p) => p.kind === 'tub' && p.phase === 'fill') && line(s.tanks[0]) <= 2 && !s.people.some((p) => s.sad(p)) },
      ],
      bad: [
        { says: 'The line for tubs is long.', from: 18, test: (s) => line(s.tanks[1]) >= 7 },
        { says: 'The other tank has free taps', test: (s) => free(s.tanks[0]) >= 1 && line(s.tanks[0]) <= 1 },
      ],
    },
    street: {
      good: [
        { says: 'with a book only for its own homes', test: (s) => s.tanks.every((t) => t.book.every((n) => (n - 1) % 3 === t.only)) },
        { says: 'So its own small book is enough to say no.', from: 14, test: (s) => s.twice === 0 && s.refused >= 1 },
      ],
      bad: [
        { says: 'The line at the tank of Street 1 is long.', from: 20, test: (s) => line(s.tanks[0]) >= 8 },
        { says: 'The other tanks have free taps', test: (s) => free(s.tanks[1]) >= 1 && free(s.tanks[2]) >= 1 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|users?|cores?|machines?|memory|data|database|apps?|website|load balancer|coupon|online|reports?)\b/i,
    shop: /\b(shops?|tanks?|taps?|pots?|tubs?|drums?|water|homes?|streets?|owner|kadai|thanni|kudam\w*|veet\w*|theru\w*|book)\b/i,
  },
}
