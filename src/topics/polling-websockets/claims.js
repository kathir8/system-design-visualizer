// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const calledOnce = (s) => s.homes.every((h) => h.asked <= 1) // and never called again
const lined = (s, line) => s.homes.filter((h) => h.line === line).length
const held = (s) => lined(s, 'held')
const fast = (s) => s.lateBy !== null && s.lateBy < 1.6 // the road alone takes 0.7 seconds
const atWork = (s) => !s.onPhone && s.work !== null

export const claims = {
  steps: [
    [
      { says: 'Each home calls once', test: (s) => calledOnce(s) && s.done === 0 },
      { says: 'nobody at home knows it', test: (s) => s.homes.every((h) => h.heard === null || h.heard === 'none') },
      { says: 'Soon the cycles are ready', from: 13, test: (s) => s.ready.length === 3 && s.calls === 3 },
    ],
    [
      { says: 'most of the answers are “Not yet”', from: 5, test: (s) => s.empty > s.done * 2 },
      { says: 'Now they do hear the news.', from: 20, test: (s) => s.done >= 1 },
      { says: 'while the mechanic holds the phone, the repair stops', from: 5, share: 0.35, because: 'the phone rings, and then it is quiet again', test: (s) => s.onPhone },
    ],
    [
      { says: 'The phone rings all the time.', from: 3, share: 0.95, because: 'there is a very short rest between two calls', test: (s) => s.onPhone },
      { says: 'So nothing gets ready.', test: (s) => s.repaired === 0 && s.ready.length === 0 && s.done === 0 },
    ],
    [
      { says: 'The mechanic has free hands', from: 4, share: 0.7, because: 'a call still comes sometimes', test: atWork },
      { says: 'a ready cycle stands in the shop for a long time', from: 20, test: (s) => s.lateBy > 5 },
      { says: 'the news lies there for a long time', from: 10, share: 0.7, because: 'sometimes all news was just told', test: (s) => s.ready.length >= 1 },
    ],
    [
      { says: 'do not say “Not yet”', test: (s) => s.empty === 0 },
      { says: 'stays on the line', from: 5, share: 0.95, because: 'after each answer there is a new call', test: (s) => held(s) >= 2 },
      { says: 'the home hears it at once', from: 12, test: fast },
      { says: 'It holds the request until there is news', test: (s) => s.homes.every((h) => h.line !== 'held' || !s.waits(h.i).length || s.jobs.some((j) => j.home === h.i)) },
    ],
    [
      { says: 'each home calls one time, and nobody hangs up', from: 5, test: (s) => calledOnce(s) && lined(s, 'open') === 3 && s.calls === 3 },
      { says: 'The home can also speak at any time', from: 14, test: (s) => s.wishes >= 3 && s.done >= 2 },
      { says: 'the server can send news at any moment', from: 12, test: fast },
    ],
    [
      { says: 'three homes have taken them', from: 5, test: (s) => s.homes.slice(0, 3).every((h) => h.line === 'open') && s.used === 3 },
      { says: 'hears only the busy tone', test: (s) => !['ring', 'open'].includes(s.homes[3].line) && [null, 'busy'].includes(s.homes[3].heard) },
      { says: 'Its cycle is ready, and it does not know.', from: 20, test: (s) => s.waits(3).length > 0 },
    ],
    [
      { says: 'it calls only now and then', from: 5, share: 0.6, because: 'sometimes it is just calling', test: (s) => s.homes[0].line === 'none' },
      { says: 'It keeps the line open', from: 5, test: (s) => s.homes[1].line === 'open' && s.homes[1].asked === 1 },
      { says: 'messages go both ways', from: 12, test: (s) => s.wishes >= 1 && s.done >= 1 },
    ],
  ],
  types: {
    poll: {
      good: [
        { says: 'between the calls all lines are free', from: 5, share: 0.35, because: 'the two homes call at different times', test: (s) => lined(s, 'none') === s.homes.length },
        { says: 'The mechanic has a lot of time for the cycles.', from: 4, share: 0.65, because: 'a call still comes sometimes', test: atWork },
        { says: 'The news comes a little late', from: 20, test: (s) => s.lateBy > 2.5 },
      ],
      bad: [
        { says: 'Nearly every answer is “Not yet”.', from: 5, test: (s) => s.empty > s.done * 15 },
        { says: 'The mechanic is on the phone most of the time', from: 3, share: 0.85, because: 'there is a short rest between two calls', test: (s) => s.onPhone },
        { says: 'the repair hardly moves', test: (s) => s.repaired <= 2 },
      ],
    },
    long: {
      good: [
        { says: 'The homes stay on the line and wait.', from: 5, share: 0.95, because: 'after each answer there is a new call', test: (s) => held(s) >= 2 },
        { says: 'they hear it at once, and nobody hears “Not yet”', from: 14, test: (s) => fast(s) && s.empty === 0 },
      ],
      bad: [
        { says: 'After every single answer the call ends, and the home must call again.', from: 5, test: (s) => s.calls >= s.done && s.calls <= s.done + 4 },
        { says: 'about half of the time', from: 5, test: (s) => s.phoneTime > s.time * 0.4 && s.phoneTime < s.time * 0.7 },
      ],
    },
    sse: {
      good: [
        { says: 'Each home calls only once and listens.', from: 5, test: (s) => s.calls === 3 && lined(s, 'open') === 3 && s.wishes === 0 },
        { says: 'One piece of news after the other comes on the same call', from: 15, test: (s) => s.done > s.calls * 1.5 && fast(s) },
      ],
      bad: [
        { says: 'on this line they can only listen', test: (s) => s.words.every((w) => w.kind !== 'wish' || w.second) },
        { says: 'So they make a second call for each thing', from: 10, test: (s) => s.calls >= s.wishes + 2 && s.wishes >= 3 },
        { says: 'the phone rings a lot again', from: 5, share: 0.4, because: 'the phone is quiet between two calls', test: (s) => s.onPhone },
      ],
    },
    ws: {
      good: [
        { says: 'All of it goes over the one call', from: 5, test: (s) => s.calls === 2 && lined(s, 'open') === 2 },
        { says: 'Both sides have a lot to say today.', from: 15, test: (s) => s.done >= 2 && s.wishes >= 5 },
      ],
      bad: [
        { says: 'What the mechanic says into a dead line is lost.', from: 20, test: (s) => s.lost >= 1 },
        { says: 'The line breaks now and then', from: 6, share: 0.3, because: 'after a while the home calls again', test: (s) => s.homes.some((h) => h.line === 'cut') },
        { says: 'must call again', from: 15, test: (s) => s.calls >= 3 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|apps?|requests?|programs?|screens?|websites?|web pages?|internet|browsers?|connections?|polling|WebSockets?|Server-Sent Events|HTTP|data)\b/i,
    shop: /\b(homes?|shops?|cycles?|mechanic|repairs?|phones?|call(s|ed|ing)?|busy tone|kadai|veedu|veetla|veetuku|veetukum|veetlayum)\b/i,
  },
}
