// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const served = (s) => s.clients.every((c) => c.has || c.busy)
const quick = (s) => s.lost === 0 && s.clients.every((c) => !c.busy || s.time - c.since < 3.4)

export const claims = {
  steps: [
    [
      { says: 'This dosa shop has no kitchen.', test: (s) => s.nodes.length === 0 && s.trips.length === 0 },
      { says: 'It takes a long time, and every dosa is different.', from: 12, test: (s) => s.recent.every((took) => took > 5.5) && s.clients.every((c) => !c.has || c.has === 'own') },
    ],
    [
      { says: 'It comes quickly, and every dosa is the same.', from: 5, test: (s) => quick(s) && s.clients.every((c) => !c.has || c.has === 'same') },
      { says: 'A waiter takes your order there and brings the dosa back.', share: 0.5, because: 'customers eat between two orders', test: (s) => s.trips.length > 0 },
    ],
    [
      { says: 'The kitchen never sends a dosa that nobody ordered.', test: (s) => s.done + s.trips.length <= s.asked },
      { says: 'When there is no order, the cook rests.', test: (s) => s.trips.length > 0 || !s.nodes[0].busy },
      { says: 'When there is no order, the cook rests.', share: 0.3, because: 'the other part of the time somebody has ordered', test: (s) => s.trips.length === 0 },
    ],
    [{ says: 'The kitchen makes the same dosa for each of them.', from: 5, test: (s) => s.lost === 0 && s.kinds.length === 3 && s.clients.every((c) => !c.has || c.has === 'same') && served(s) }],
    [
      { says: 'It looks at its own price list and says no.', from: 5, test: (s) => s.refused > 0 && !s.clients[1].has },
      { says: 'The other tables get their dosa.', from: 5, test: (s) => s.lost === 0 && s.done > 0 && [0, 2].every((i) => s.clients[i].has || s.clients[i].busy) },
    ],
    [
      { says: 'the kitchen asks the batter shop', from: 6, share: 0.5, because: 'customers eat between two orders', test: (s) => s.trips.some((r) => ['pass', 'return'].includes(r.phase) || r.at === 1) },
      { says: 'for each order it asks the batter shop next door', from: 6, test: (s) => s.lost === 0 && s.trips.every((r) => r.phase !== 'back' || r.ready) },
    ],
    [
      { says: 'Table 2 goes home, and the other tables still get their dosa.', share: 0.25, because: 'this is the first part of each round', test: (s) => !s.clients[1].on && s.nodes[0].on && [0, 2].every((i) => { const c = s.clients[i]; return c.has || (c.busy && s.time - c.since < 4) || s.time - c.next < 0.1 }) },
      { says: 'every table gets nothing', share: 0.15, because: 'this is the second part of each round', test: (s) => !s.nodes[0].on && s.clients.every((c) => !c.has) },
    ],
    [{ says: 'one good kitchen does the work for all of them', from: 5, test: (s) => s.lost === 0 && s.clients.length === 5 && served(s) && s.averageTime < 4 }],
  ],
  types: {
    two: {
      good: [{ says: 'there is no line', test: (s) => s.lost === 0 && s.nodes[0].queue.length <= 1 }, { says: 'there is no line', share: 0.93, because: 'two orders can meet for a moment', test: (s) => s.nodes[0].queue.length === 0 }],
      bad: [{ says: 'A line forms at the cook, and everyone waits.', from: 8, share: 0.95, because: 'the line moves forward when one order is finished', test: (s) => s.nodes[0].queue.length >= 2 && s.averageTime > 6 }],
    },
    three: {
      good: [{ says: 'They work at the same time, so the line stays short.', from: 5, share: 0.97, because: 'orders can meet for a moment', test: (s) => s.lost === 0 && s.nodes.every((n) => n.queue.length <= 2) && s.averageTime < 6 }],
      bad: [
        { says: 'The cook is ready and has nothing to do.', test: (s) => s.nodes[1].on && !s.nodes[1].busy && !s.nodes[1].queue.length },
        { says: 'every table gets nothing', test: (s) => s.done === 0 && s.clients.every((c) => !c.has) },
      ],
    },
    thin: {
      good: [{ says: 'Every table gets the same good dosa.', from: 5, test: (s) => quick(s) && served(s) && s.clients.every((c) => !c.has || c.has === 'same') }],
      bad: [
        { says: 'each time everyone waits for the waiter', from: 12, test: (s) => s.lost === 0 && s.recent.every((took) => took > 6) },
        { says: 'each time everyone waits for the waiter', from: 12, share: 0.8, because: 'they eat for a moment', test: (s) => s.clients.filter((c) => c.busy).length >= 2 },
      ],
    },
    thick: {
      good: [
        { says: 'the kitchen closes, and the tables still make dosas', from: 16, test: (s) => !s.nodes[0].on && s.lost === 0 && s.recent.length > 0 && s.trips.length === 0 && s.clients.every((c) => c.has || c.cooking > 0) },
        { says: 'The kitchen sends batter to each table once.', from: 6, test: (s) => s.clients.every((c) => c.kept) && s.trips.length === 0 },
      ],
      bad: [{ says: 'Table 2 waits a very long time for each dosa', from: 6, share: 0.85, because: 'it does get one in the end', test: (s) => s.clients[1].cooking > 0 }],
    },
  },
  viewWords: {
    computer: /\b(servers?|clients?|phones?|requests?|databases?|apps?|websites?|internet|users?|screens?|programs?|computers?)\b/i,
    shop: /\b(kitchens?|tables?|dosas?|cooks?|waiters?|customers?|batter|stoves?|plates?|maavu|aduppu)\b/i,
  },
}
