// What the words of each scene say, and the proof that the picture shows it.
// `says` is copied from the English text. `test` must be true from `from` seconds until the end.
// A claim that is not true all the time has a `share` and says why in `because`.
const everyone = (s, test) => s.visitors.every((v) => v.page && test(v.page))
// Nobody has been away much longer than the walk there and back.
const quick = (s) => s.lost === 0 && s.visitors.every((v) => !v.busy || s.time - v.since < 2.6)
const sum = (list) => list.reduce((a, b) => a + b, 0)

export const claims = {
  steps: [
    [
      { says: 'The owner tells them one by one.', test: (s) => s.lost === 0 && (s.queue.length === 0 || s.busy !== null) },
      { says: 'The others stand and wait.', from: 5, share: 0.8, because: 'for a moment people are on the road', test: (s) => s.waiting >= 2 },
    ],
    [
      { says: 'there is nobody to tell them', test: (s) => s.night && !s.on && s.done === 0 },
      { says: 'They go back with no answer.', test: (s) => s.visitors.every((v) => !v.page || v.page.error === 'noAnswer') && s.trips.every((r) => r.phase === 'go' || r.refused) },
    ],
    [
      { says: 'Whoever asks gets a copy at once', test: quick },
      { says: 'even at night', share: 0.15, because: 'night is less than half of the time, and between two visits nobody is on the road', test: (s) => s.night && s.trips.some((r) => r.phase === 'back' && r.found) },
    ],
    [
      { says: 'The helper walks there, asks for the page, and brings a copy home for you.', test: (s) => s.trips.length <= 1 && s.lost === 0 },
      { says: 'brings a copy home for you', from: 6, test: (s) => s.visitors[0].page.parts.has('page') },
      { says: 'The helper walks there', share: 0.5, because: 'the helper rests between two trips', test: (s) => s.trips.length === 1 },
    ],
    [
      { says: 'The paper with the words comes first.', test: (s) => !s.visitors[0].page || s.visitors[0].page.parts.has('words') },
      { says: 'So helpers go again and bring each one.', share: 0.3, because: 'the page then rests, complete', test: (s) => s.trips.some((r) => r.part !== 'words') },
    ],
    [
      { says: 'a paper that is already at home still shows the old one', share: 0.35, because: 'after a refresh everyone has the new price', test: (s) => s.visitors.some((v) => s.isOld(v)) },
      { says: 'The next person who asks gets the new price.', from: 10, share: 0.6, because: 'homes ask again one after another', test: (s) => s.visitors.some((v) => v.page?.price === s.price) },
    ],
    [{ says: 'A helper who comes now goes back with nothing.', test: (s) => !s.on && s.done === 0 && s.trips.every((r) => r.phase === 'go' || r.refused) }],
    [{ says: 'each home sends its helper', from: 8, test: (s) => s.visitors.every((v) => v.round > 0) }, { says: 'the same list reaches every home', from: 5, test: (s) => s.marks && s.lost === 0 && everyone(s, (p) => !p.error) }],
  ],
  types: {
    ready: {
      good: [{ says: 'nobody waits', from: 5, test: (s) => quick(s) && everyone(s, (p) => !p.error) }],
      bad: [{ says: 'everyone gets the price list again', from: 5, test: (s) => s.wrong === s.done && everyone(s, (p) => !p.own) }],
    },
    fresh: {
      good: [{ says: 'everyone gets their own', from: 5, test: (s) => s.lost === 0 && s.wrong === 0 && everyone(s, (p) => p.own) }],
      bad: [
        { says: 'a line forms', from: 5, share: 0.8, because: 'for a moment people are on the road', test: (s) => s.waiting >= 2 },
        { says: 'everyone waits', from: 20, test: (s) => s.recent.every((took) => took > 4) },
      ],
    },
    app: {
      good: [
        { says: 'The first time is slow.', from: 8, test: (s) => s.firstTimes.length >= 3 && s.firstTimes.every((took) => took > 4) },
        { says: 'Every time after that is quick.', from: 10, test: (s) => s.nextTimes.length > 0 && s.nextTimes.every((took) => took < 2.6) },
        { says: 'After that it sends only a small note', test: (s) => s.trips.every((r) => r.part === 'note' || !s.visitors[r.who].kept) },
        { says: 'A new home starts with the frame again.', from: 16, test: (s) => s.firstTimes.length > 3 },
      ],
      bad: [{ says: 'Until then the wall is empty.', share: 0.5, because: 'the frame does arrive in the end', test: (s) => sum(s.visitors.map((v) => (v.page ? 0 : 1))) >= 2 }],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|browser|apps?|websites?|internet|users?|screens?|program)\b/i,
    shop: /\b(shop|owner|helpers?|papers?|homes?|kadai|veetu?ku|veetla)\b/i,
  },
}
