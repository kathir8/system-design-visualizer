// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const items = (s, no) => s.book.find((o) => o.no === no)?.items
const seen = (s, i, code) => { const { reply } = s.homes[i]; return !reply || reply.code === code }
const asked = (s, i) => s.homes[i].reply || s.homes[i].state !== 'rest' || s.time - s.homes[i].next < 0.1 // has an answer, or is waiting for one
const first = (s) => s.homes[0]
// After the shop has read the slip for the second time.
const twice = (s) => first(s).slip?.second && s.trips.every((t) => t.reply)

export const claims = {
  steps: [
    [
      { says: 'The shopkeeper cannot understand', test: (s) => s.done === 0 && s.book.length === 0 && s.trips.every((t) => !t.reply || !t.reply.code) },
      { says: 'every child goes home with nothing', from: 8, test: (s) => s.lost > 0 && s.homes.every((h) => !h.reply?.order) },
    ],
    [
      { says: 'every home gets a reply', from: 7, test: (s) => s.lost === 0 && s.refused === 0 && s.homes.every((h, i) => asked(s, i)) },
      { says: 'writes the order in the book', test: (s) => s.homes.every((h) => !h.reply || same(h.reply.order.items, h.slip.items)) && s.book.length === s.made },
    ],
    [
      { says: 'Only a full slip goes to the shop.', test: (s) => !s.trips.length || first(s).written >= 4 },
      { says: 'First you write what to do', share: 0.4, because: 'after that the slip is on its way', test: (s) => first(s).state === 'write' && s.trips.length === 0 },
    ],
    [
      { says: 'Last comes the paper you wanted, here your order with its number.', test: (s) => !first(s).reply || (first(s).reply.order.no > 0 && s.reply.written === 3) },
      { says: 'The first line says how it went', share: 0.3, because: 'the other part of the time the child is on the way or the slip is being read', test: (s) => s.busy?.phase === 'reply' },
      { says: 'The shopkeeper also answers on a printed slip.', test: (s) => s.trips.every((t) => t.phase !== 'back' || t.written >= 3) },
    ],
    [
      { says: 'Home 1 asks about order 1 and gets it.', from: 6, test: (s) => seen(s, 0, 200) && asked(s, 0) },
      { says: 'Home 2 writes order 9 by mistake, and that is not in the book.', from: 6, test: (s) => seen(s, 1, 404) && asked(s, 1) && !items(s, 9) },
      { says: 'tea fell on that line of the book', from: 6, test: (s) => seen(s, 2, 500) && asked(s, 2) && s.book[2].stain },
    ],
    [
      { says: 'NEW writes an order in the book.', test: (s) => s.book.length <= 1 && s.trips.every((t) => !(t.slip.do === 'NEW' && t.reply) || items(s, t.reply.order.no)) },
      { says: 'SHOW only reads it.', test: (s) => s.trips.every((t) => !(t.slip.do === 'SHOW' && t.reply) || same(items(s, t.slip.no), { rice: 2 })) },
      { says: 'CHANGE corrects it.', test: (s) => s.trips.every((t) => !(t.slip.do === 'CHANGE' && t.reply) || same(items(s, t.slip.no), { rice: 5 })) },
      { says: 'CANCEL takes it out.', test: (s) => s.refused === 0 && s.trips.every((t) => !(t.slip.do === 'CANCEL' && t.reply) || s.book.length === 0) },
    ],
    [
      { says: 'A slip with your name gets an answer.', test: (s) => !first(s).reply || !first(s).slip.name || first(s).reply.code === 200 },
      { says: 'does not remember the last one, and asks, “Who are you?”', test: (s) => !first(s).reply || first(s).slip.name || first(s).reply.code === 401 },
      { says: 'Soon you send the next one without your name.', from: 8, share: 0.3, because: 'every second slip has the name', test: (s) => first(s).slip && !first(s).slip.name },
    ],
    [
      { says: 'Every home gets its reply.', from: 5, test: (s) => s.lost === 0 && s.refused === 0 && s.homes.length === 5 && s.homes.every((h, i) => asked(s, i)) && s.averageTime < 4 },
      { says: 'every home sends slips', from: 5, share: 0.8, because: 'some replies come at the same moment', test: (s) => s.trips.length >= 2 },
    ],
  ],
  types: {
    get: {
      good: [{ says: 'Nothing in it changes', test: (s) => s.lost + s.refused === 0 && same(s.book.map((o) => o.items), [{ rice: 2 }, { sugar: 1 }, { dal: 1 }]) }],
      bad: [
        { says: 'A line forms, and everyone waits.', from: 8, share: 0.95, because: 'the line moves forward when one slip is read', test: (s) => s.queue.length >= 2 && s.averageTime > 5 },
        { says: 'The answer is the same each time', test: (s) => s.homes.every((h) => !h.reply || same(h.reply.order.items, items(s, h.slip.no))) },
      ],
    },
    post: {
      good: [{ says: 'Each slip becomes one new line in the book', test: (s) => s.lost + s.refused === 0 && s.book.length === s.made && s.book.every((o, i) => o.no === i + 1) }],
      bad: [
        { says: 'Now the book has the same order twice.', share: 0.4, because: 'first the slip must go two times', test: (s) => s.book.length === 2 && same(s.book[0].items, s.book[1].items) },
        { says: 'sends the slip again', test: (s) => !twice(s) || s.book.length === 2 },
      ],
    },
    put: {
      good: [
        { says: 'there is still one order, and it is right', test: (s) => s.book.length === 1 && (!twice(s) || same(items(s, 1), { rice: 5, sugar: 1 })) },
        { says: 'the home sends the same slip again', share: 0.4, because: 'the other part of the time it is the first slip', test: twice },
      ],
      bad: [{ says: 'The sugar is gone', share: 0.5, because: 'first the slip must reach the shop', test: (s) => same(items(s, 1), { rice: 5 }) }],
    },
    patch: {
      good: [
        { says: 'The sugar stays as it was.', test: (s) => items(s, 1).sugar === 1 },
        { says: 'The shopkeeper corrects that one line.', share: 0.5, because: 'first the slip must reach the shop', test: (s) => same(items(s, 1), { rice: 5, sugar: 1 }) },
      ],
      bad: [{ says: 'the book says 4 kg', share: 0.4, because: 'first the slip must go two times', test: (s) => items(s, 1).rice === 4 && twice(s) }],
    },
    delete: {
      good: [
        { says: 'Orders 1 and 3 stay.', test: (s) => same(items(s, 1), { rice: 2 }) && same(items(s, 3), { dal: 1 }) },
        { says: 'it is out of the book', share: 0.45, because: 'first the slip must reach the shop', test: (s) => !items(s, 2) },
      ],
      bad: [
        { says: 'Order 1 is gone', share: 0.6, because: 'first the slip must reach the shop', test: (s) => !items(s, 1) && items(s, 2) },
        { says: 'when the home asks for it, it is not in the book', test: (s) => !first(s).reply || first(s).slip.do !== 'SHOW' || first(s).reply.code === 404 },
      ],
    },
    single: {
      good: [
        { says: 'A child brings the first one, and then goes for the second one.', test: (s) => s.alone && s.things.filter((x) => !['home', 'here'].includes(x.phase)).length <= 1 },
        { says: 'it does not take long', from: 8, test: (s) => s.averageTime < 7 },
      ],
      bad: [
        { says: 'Nobody can go before that child is back', test: (s) => s.things.every((x, i) => i === 0 || x.phase === 'home' || s.things[i - 1].phase === 'here') },
        { says: 'all the others wait at home', from: 0, share: 0.6, because: 'in the end the last things arrive', test: (s) => s.things.filter((x) => x.phase === 'home').length >= 2 },
      ],
    },
    line: {
      good: [
        { says: 'All six things are at home in a short time.', from: 8, test: (s) => s.averageTime < 6.5 },
        { says: 'Six children walk on the same road, one behind the other.', test: (s) => s.way === 'line' && s.things.every((x, i) => !i || x.phase !== 'back' || s.things[i - 1].phase !== 'back' || x.t < s.things[i - 1].t) },
      ],
      bad: [
        { says: 'everyone behind must stop and wait', test: (s) => !s.fallen || (s.here === 0 && s.things.slice(1).every((x) => x.phase !== 'back' || x.t < s.fallen.t)) },
        { says: 'The first child falls.', share: 0.25, because: 'the child gets up again', test: (s) => s.fallen?.i === 0 },
      ],
    },
    lanes: {
      good: [
        { says: 'The others walk past and reach home.', share: 0.2, because: 'the first child gets up again', test: (s) => s.fallen?.i === 0 && s.here === 5 },
        { says: 'Only one thing comes late.', test: (s) => s.things[0].phase !== 'here' || s.here === 6 },
      ],
      bad: [
        { says: 'does not let people use the lanes', test: (s) => s.things.every((x) => s.way !== 'lanes' || x.t <= 0.5) },
        { says: 'Everything comes later.', from: 12, test: (s) => s.averageTime > 8 },
        { says: 'then take the old single road', share: 0.45, because: 'first they go to the gate and come back', test: (s) => s.turned && s.way === 'line' },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|clients?|phones?|requests?|responses?|databases?|data|apps?|websites?|internet|browsers?|headers?|status|network|connections?|streams?|photos?|computers?|HTTP|GET|POST|PATCH|PUT|DELETE|PDF)\b/,
    shop: /\b(shops?|shopkeepers?|slips?|child|children|homes?|books?|tea|wind|rain|roads?|lanes?|kadai|kadaikaar\w*|kozhandhai\w*|veetu?\w*|kaathu|mazhai)\b/i,
  },
}
