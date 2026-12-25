// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const row = Array.from({ length: 6 }, (_, i) => i)
const inOrder = (s) => row.every((i) => s.shelf[i] === s.number - 5 + i) // only the shop touches the shelf
const answered = (c) => c.reply || c.state === 'away' || c.got + c.turned === 0 || c.crowd
const wrong = (s, i, why) => { const { reply } = s.callers[i]; return !reply || reply.ok || reply.why === why }
const has = (s, i) => s.trips.some((t) => t.who === i)
const waiting = (s) => s.main?.phase === 'wait' && s.ready === 2

export const claims = {
  steps: [
    [
      { says: 'Soon everything is mixed up', from: 12, test: (s) => s.mixed >= 4 },
      { says: 'most people go home with nothing', from: 14, test: (s) => s.lost > s.done },
      { says: 'move the other boxes around', share: 0.5, because: 'the other part of the time they walk', test: (s) => s.trips.some((t) => t.phase === 'search') },
    ],
    [
      { says: 'everyone gets what they asked for', from: 7, test: (s) => s.refused === 0 && s.callers.every((c) => c.got && answered(c)) },
      { says: 'Now nobody walks inside.', test: (s) => s.kind === 'window' && inOrder(s) },
      { says: 'a board that lists everything you can ask for', test: (s) => same(s.lines.map((l) => l.do), ['SEND', 'WHERE', 'PRICE']) && s.trips.every((t) => s.lines.some((l) => l.do === t.ask.do)) },
    ],
    [
      { says: 'To find a parcel, you give its number and get the place.', test: (s) => s.trips.every((t) => t.ask.do !== 'WHERE' || (t.ask.no && (!t.reply || t.reply.place))) },
      { says: 'what you can ask, what you give, and what you get', test: (s) => s.refused === 0 && s.lines.every((l) => l.needs.length === 1) },
      { says: 'Each line on the board has three parts', share: 0.7, because: 'the home rests between two questions', test: (s) => s.trips.length === 1 },
    ],
    [
      { says: 'Home 1 forgets the address, and the window says so.', from: 5, test: (s) => wrong(s, 0, 'address') && s.callers[0].turned > 0 },
      { says: 'Home 2 asks for a cake, and that is not on the board.', from: 6, test: (s) => s.callers[1].got === 0 && s.callers[1].turned > 0 && wrong(s, 1, 'board') },
      { says: 'Inside, nothing gets mixed up.', test: inOrder },
      { says: 'Home 1 comes again with the address and gets a number.', from: 11, test: (s) => s.callers[0].got > 0 && Math.abs(s.callers[0].turned - s.callers[0].got) <= 1 },
    ],
    [
      { says: 'Another day a machine does it.', share: 0.4, because: 'on the other days it is the worker', test: (s) => s.inside === 'machine' },
      { says: 'The window and the board stay the same.', test: (s) => s.lines.length === 3 && !s.board.pin },
      { says: 'the homes notice nothing, ask the same way, and still get their answers', from: 7, test: (s) => s.refused === 0 && s.callers.every((c) => c.got && answered(c)) && s.averageTime < 6 },
    ],
    [
      { says: 'Homes that still ask the old way are sent away.', test: (s) => !s.board.pin || s.board.old || !s.busy || s.busy.ask.pin || !s.busy.reply.ok },
      { says: 'Home 3 knows it and gives one.', test: (s) => s.callers[2].turned === 0 && s.trips.every((t) => t.who !== 2 || t.reply?.ok !== false) },
      { says: 'One day the board also asks for a PIN code.', from: 7.5, share: 0.7, because: 'at the start of each round the old board is there', test: (s) => s.lines.some((l) => l.needs.includes('pin')) },
      { says: 'Now both ways work.', test: (s) => !s.board.old || !s.busy || s.busy.reply.ok },
      { says: 'next to the new one', share: 0.35, because: 'first the board has only one of them', test: (s) => s.lines.filter((l) => l.do === 'SEND').length === 2 },
    ],
    [
      { says: 'You get all three answers, and nobody goes inside.', from: 9, test: (s) => s.rounds > 0 && s.lost + s.refused === 0 },
      { says: 'You send people to the flower shop, the wedding hall and the courier shop.', test: (s) => !s.planner && s.trips === s.asks.filter((a) => a.phase !== 'home').length },
    ],
  ],
  types: {
    open: {
      good: [
        { says: 'Nobody has to show a card.', test: (s) => !s.needCard && s.refused === 0 && s.trips.every((t) => !t.ask.card) },
        { says: 'go home with an answer', from: 8, test: (s) => s.callers.length === 4 && s.callers.every((c) => c.got && answered(c)) && s.averageTime < 6 },
      ],
      bad: [
        { says: 'Home 3 sends one child after another, and never stops.', from: 5, test: (s) => s.trips.filter((t) => t.who === 2).length >= 5 },
        { says: 'The line gets long.', from: 8, share: 0.95, because: 'the line moves when one person is done', test: (s) => s.queue.length >= 3 },
        { says: 'they must wait behind all these children', from: 14, test: (s) => [0, 1].every((i) => s.callers[i].times.at(-1) > 5.5) },
      ],
    },
    partner: {
      good: [
        { says: 'A stranger has no card, and is sent away.', from: 6, test: (s) => s.callers[2].got === 0 && s.callers[2].turned > 0 },
        { says: 'The sweet shop and the book shop each have a card.', from: 6, test: (s) => s.bills.sweet > 0 && s.bills.book > 0 && s.callers[0].turned + s.callers[1].turned === 0 },
      ],
      bad: [
        { says: 'the stranger’s parcels go on the bill of the sweet shop', from: 12, test: (s) => s.refused === 0 && s.callers[2].got > 0 && s.bills.sweet > s.bills.book + 1 && s.bills.sweet >= s.callers[0].got + s.callers[2].got },
      ],
    },
    private: {
      good: [
        { says: 'Nobody is sent away.', test: (s) => s.refused === 0 },
        { says: 'When the board changes, they all hear about it at the same moment.', from: 10, test: (s) => new Set(s.callers.map((c) => c.knowsNew)).size === 1 && s.callers[0].knowsNew === s.board.pin },
      ],
      bad: [
        { says: 'The new worker has to guess, and is sent away again and again.', from: 6, test: (s) => s.callers[2].turned > 0 && s.callers[2].turned > s.callers[2].got * 2 },
        { says: 'The driver and the packer know what to say.', test: (s) => s.callers[0].turned + s.callers[1].turned === 0 },
        { says: 'nobody wrote anything on the board', test: (s) => s.blank },
      ],
    },
    composite: {
      good: [
        { says: 'you go only to the wedding planner', test: (s) => s.trips === 1 && s.planner },
        { says: 'The planner asks all three at the same time', test: (s) => new Set(s.asks.map((a) => a.at)).size === 1 || s.main.phase === 'go' },
        { says: 'gives you everything in one bag', from: 8, test: (s) => s.rounds > 0 && [0, 3].includes(s.here) },
      ],
      bad: [
        { says: 'the planner waits, and you get nothing until the flowers come', test: (s) => s.asks[0].phase === 'here' || s.here === 0 },
        { says: 'The hall and the courier shop answered long ago.', share: 0.3, because: 'the other part of the time people walk, or the bag is there', test: waiting },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|apps?|APIs?|phones?|endpoints?|requests?|data|databases?|programs?|websites?|keys?|versions?|contract|network|error|40[014])\b/,
    shop: /\b(shops?|windows?|boards?|workers?|homes?|planners?|courier|shelf|cards?|child|children|machines?|boxes|kadai|kozhandhai\w*|veet[lu]\w*|mandapam)\b/i,
  },
}
