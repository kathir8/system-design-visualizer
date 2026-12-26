// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { LONG, SET } from './sim.js'

const calm = (s) => s.lost === 0 && s.sentBack === 0
const one = (s) => s.tripsEach === null || s.tripsEach === 1
const quick = (s, most) => s.averageTime !== null && s.averageTime < most
const served = (s, most) => s.homes.every((h) => !h.order || s.time - h.order.since < most) // nobody waits for long
const waiting = (s) => s.counters.reduce((n, c) => n + c.queue.length, 0)

export const claims = {
  steps: [
    [
      { says: 'each one works in its own way', test: (s) => new Set(s.counters.map((c) => c.way)).size === 3 && !s.same },
      { says: 'People do it the wrong way first', test: (s) => s.homes.every((h) => !h.trip || (h.order.trips === 1) === (h.trip.way !== s.counters[h.trip.counter].way)) },
      { says: 'must walk again', from: 11, test: (s) => s.tripsEach === 2 && s.sentBack > 0 && s.lost === 0 },
    ],
    [
      { says: 'Nobody is sent back, and one trip is enough.', from: 6, test: (s) => calm(s) && s.done > 0 && s.tripsEach === 1 && s.extra === 0 && quick(s, 6) },
      { says: 'you get a ready set', test: (s) => s.homes.every((h) => !h.trip?.bag || h.trip.bag.length === SET) },
    ],
    [
      { says: 'Each home needs only one thing today.', test: (s) => s.homes.every((h) => !h.order || h.order.all === 1) },
      { says: 'The other three are not needed', from: 6, test: (s) => s.homes.filter((h) => h.pile.length === 3).length >= 2 && s.extra >= 3 },
      { says: 'the address always sends its full answer, so four things come', test: (s) => s.homes.every((h) => !h.trip?.bag || h.trip.bag.length === SET) },
    ],
    [
      { says: 'so somebody walks three times', from: 16, test: (s) => s.done > 0 && s.tripsEach === 3 && s.lost === 0 },
      { says: 'each time a full set comes home', from: 10, test: (s) => s.homes.every((h) => h.pile.length >= 3 && h.pile.length <= 9) },
      { says: 'Here each one waits for the one before.', test: (s) => s.asked <= s.homes.reduce((n, h) => n + h.orders * 3 + 3, 0) },
    ],
    [
      { says: 'there is one counter, and you bring a list', test: (s) => s.counters.length === 1 && s.counters[0].style === 'list' && s.homes.every((h) => !h.trip || h.trip.asks.length === 3) },
      { says: 'One trip is enough, and nothing extra comes home.', from: 8, test: (s) => calm(s) && s.tripsEach === 1 && s.extra === 0 && quick(s, 9) },
      { says: 'packs just the things on your list', test: (s) => s.homes.every((h) => !h.trip?.bag || h.trip.bag.length === h.trip.asks.length) },
    ],
    [
      { says: 'Home 3 wants fourteen things.', test: (s) => !s.homes[2].trip || s.homes[2].trip.asks.length === LONG },
      { says: 'each thing must be picked by hand', from: 9, share: 0.35, because: 'the short lists are packed too', test: (s) => s.counters[0].busy?.home === 2 },
      { says: 'the others stand in the line', from: 9, share: 0.35, because: 'after the long list, the line moves again', test: (s) => s.counters[0].busy?.home === 2 && waiting(s) >= 1 },
    ],
    [
      { says: 'Above, they write full sentences.', test: (s) => s.lanes.length === 2 && !s.lanes[0].codes && s.lanes[1].codes },
      { says: 'The shop sends notes to its store room all day long.', from: 1, share: 0.95, because: 'there is a very short rest between two notes', test: (s) => s.lanes.some((l) => l.notes.length > 0) },
      { says: 'Below, many more orders get done.', from: 15, test: (s) => s.lanes[1].done >= s.lanes[0].done * 1.5 && s.lanes[1].done > s.lanes[0].done + 1 },
    ],
    [
      { says: 'One home asks for a ready set of books.', test: (s) => s.counters[0].style === 'sets' && (!s.homes[0].trip || (s.homes[0].trip.counter === 0 && s.homes[0].trip.kind === 'book')) },
      { says: 'Another home brings a list.', test: (s) => s.counters[1].style === 'list' && (!s.homes[1].trip || s.homes[1].trip.counter === 1) },
      { says: 'short codes fly to the store room', from: 5, share: 0.55, because: 'a note goes out after each order', test: (s) => s.lanes[0].codes && s.lanes[0].notes.length > 0 },
      { says: 'One app can use all three.', from: 8, test: (s) => calm(s) && s.done > 0 && s.lanes[0].done > 0 },
    ],
  ],
  types: {
    rest: {
      good: [
        { says: 'All three homes need the full set of books.', test: (s) => s.homes.every((h) => !h.order || h.order.all === SET) },
        { says: 'The sets are packed already, so nobody waits long.', from: 6, test: (s) => calm(s) && s.done > 0 && s.extra === 0 && quick(s, 6) && served(s, 8) && s.line <= 2 },
      ],
      bad: [
        { says: 'Each home needs one small thing from every counter.', test: (s) => s.homes.every((h) => !h.order || h.order.all === 3) },
        { says: 'They walk three times and carry home nine things that nobody needs.', from: 16, test: (s) => s.tripsEach === 3 && s.extra >= s.done * 9 },
      ],
    },
    graphql: {
      good: [
        { says: 'Each home needs something different', test: (s) => s.homes.every((h, i) => !h.order || h.order.all === [1, 3, 2][i]) },
        { says: 'Everyone walks once', from: 7, test: (s) => calm(s) && s.tripsEach === 1 && s.extra === 0 && quick(s, 8) },
      ],
      bad: [
        { says: 'All three homes want the same four books.', test: (s) => s.homes.every((h) => !h.trip || (h.trip.asks.length === SET && h.trip.kind === 'book')) },
        { says: 'So somebody almost always waits in the line.', from: 8, share: 0.7, because: 'sometimes the next person is still on the road', test: (s) => waiting(s) >= 1 },
      ],
    },
    grpc: {
      good: [
        { says: 'Both sides have the same code book.', test: (s) => s.lanes.length === 2 && s.lanes.every((l) => l.codes) },
        { says: 'the next note does not have to wait for the answer', from: 2, test: (s) => s.lanes.some((l) => l.notes.length >= 2) },
        { says: 'many orders get done', from: 12, test: (s) => s.done >= s.time * 0.9 },
      ],
      bad: [
        { says: 'They have no code book', test: (s) => !s.homes[0].book && !s.homes[1].book && s.homes[2].book },
        { says: 'So they go home with nothing.', from: 8, test: (s) => s.lost > 0 && s.homes.slice(0, 2).every((h) => h.got.length === 0) },
        { says: 'Only the shop gets its set.', from: 8, test: (s) => s.done > 0 && (!s.homes[2].trip?.answer || s.homes[2].trip.answer === 'ok') },
      ],
    },
    soap: {
      good: [
        { says: 'School 3 has no stamp', test: (s) => !s.homes[2].stamp && s.homes[0].stamp && s.homes[1].stamp },
        { says: 'sent away with nothing', from: 9, test: (s) => s.lost > 0 && s.done > s.lost && s.homes[2].got.length === 0 },
      ],
      bad: [
        { says: 'Each school needs only one thing.', test: (s) => s.homes.every((h) => !h.order || h.order.all === 1) },
        { says: 'So somebody almost always waits in the line, for one small thing.', from: 8, share: 0.65, because: 'sometimes the next person is still filling the form', test: (s) => waiting(s) >= 1 },
        { says: 'checks every line of it', from: 5, share: 0.9, because: 'the next form may still be on the road', test: (s) => Boolean(s.counters[0].busy) },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|phones?|laptops?|apps?|requests?|programs?|screens?|websites?|web pages?|internet|browsers?|databases?|REST|GraphQL|gRPC|SOAP|XML|JSON|quer(y|ies)|address(es)?|APIs?)\b/i,
    shop: /\b(homes?|counters?|shops?|store room|bags?|stamps?|code book|schools?|roads?|walks?|kadai|veedu|veetla|veetuku|veetu)\b/i,
  },
}
