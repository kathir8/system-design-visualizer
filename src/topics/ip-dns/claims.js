// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const fine = (h) => Boolean(h.has) || (h.busy && !h.failed)
const allFine = (s) => s.lost === 0 && s.homes.every((h) => h.has || h.busy)
const talk = (r) => ['call', 'wait', 'think', 'out', 'in', 'tell'].includes(r.phase)
const quick = (s) => s.homes.every((h) => !h.busy || s.time - h.since < 3.4)
const never = (s, i) => !s.homes[i].has && (s.homes[i].busy || s.homes[i].failed)
// Nobody is lost, and everybody who came back has something. `from` is after everyone has started.
const everyone = (says, from = 3, share) => ({ says, from, test: allFine, ...share })
const noteOf = (s) => s.desk.notes.get('cakes')
// After a wipe, only the next call brings a note again. So each new note must come right after the last office has
// answered the call that stood at the desk, and nobody asks the offices while there is no call or while a note is there.
const looked = new WeakMap()
const onlyForACall = (s) => {
  const before = looked.get(s)
  const now = { round: s.rounds, note: noteOf(s), call: s.desk.busy, office: s.desk.busy?.office }
  looked.set(s, now)
  const asking = ['out', 'in'].includes(now.call?.phase)
  if (asking && (now.note || !s.homes[now.call.who].busy)) return false
  if (!before || before.round !== now.round || !now.note || now.note === before.note) return true
  return before.call?.office === 2 && s.answers.at(-1).asked === 3 && !s.answers.at(-1).note
}

export const claims = {
  steps: [
    [
      { says: 'all the doors look the same', test: (s) => s.plain },
      { says: 'they knock on one door after another', from: 12, test: (s) => s.lost === 0 && s.recent.length > 0 && s.recent.every((v) => v.tried >= 3) },
      { says: 'they knock on one door after another', share: 0.75, because: 'they rest between two visits', test: (s) => s.trips.some((r) => r.phase !== 'back') },
    ],
    [
      { says: 'People who know the number go straight to that door', from: 5, test: (s) => s.lost === 0 && quick(s) && s.recent.every((v) => v.tried === 1) },
      everyone('they are back soon with the cake'),
    ],
    [
      { says: 'Home 2 mixes it up and goes to Door 42, not Door 24.', test: (s) => s.trips.every((r) => s.doors[r.to].no === (r.who === 1 ? 42 : 24)) },
      { says: 'So Home 2 gets nothing, again and again.', from: 3, test: (s) => never(s, 1) },
      { says: 'Home 2 mixes it up', from: 3, test: (s) => fine(s.homes[0]) && fine(s.homes[2]) },
    ],
    [
      { says: 'The desk says, “Door 24.” Then you go to that door yourself.', test: (s) => s.trips.every((r) => talk(r) || (r.no === 24 && r.asked > 0)) },
      { says: 'The desk never brings the cake.', test: (s) => s.trips.every((r) => !talk(r) || !r.got) },
      { says: 'You call the desk and say only the name', share: 0.45, because: 'the other part of the time they walk or rest', test: (s) => s.trips.some(talk) },
      everyone('Then you go to that door yourself.', 5),
    ],
    [
      { says: 'So for each call it asks others.', share: 0.6, because: 'the other part of the time nobody calls', from: 2, test: (s) => ['out', 'in'].includes(s.desk.busy?.phase) },
      { says: 'The market office says which street to ask.', share: 0.4, because: 'the answers come one after another', test: (s) => s.desk.heard > 0 },
      { says: 'So for each call it asks others.', from: 6, test: (s) => s.lost === 0 && s.answers.every((a) => a.asked === 3 && !a.note) },
    ],
    [
      { says: 'The next home that calls gets the number at once.', from: 5, test: (s) => s.lost === 0 && s.answers.every((a) => (a.note ? a.seconds < 0.5 : a.seconds > 2.5)) },
      { says: 'the desk writes the answer in a notebook', from: 5, share: 0.8, because: 'the note is wiped, and then the desk asks again', test: (s) => noteOf(s)?.no === 24 },
      { says: 'After some time the desk wipes the note, because a shop can move.', share: 0.08, because: 'it happens only now and then', from: 5, test: (s) => !noteOf(s) },
      { says: 'At the next call it asks again.', test: onlyForACall },
    ],
    [
      { says: 'People go there and get nothing.', share: 0.2, because: 'this is the middle part of each round', test: (s) => s.shopNumber === 37 && noteOf(s)?.no === 24 && s.lost > 0 },
      { says: 'the notebook at the desk still says Door 24', share: 0.2, because: 'this is the middle part of each round', test: (s) => s.shopNumber === 37 && noteOf(s)?.no === 24 },
      { says: 'everyone finds the shop', share: 0.3, because: 'this is the last part of each round', test: (s) => s.shopNumber === 37 && noteOf(s)?.no === 37 && s.homes.every((h) => !h.failed) },
      { says: 'the desk asks again at the next call', test: onlyForACall },
    ],
    [
      everyone('each one reaches the right shop', 4),
      { says: 'Each person says a name, the desk gives the number', test: (s) => s.homes.every((h) => !h.has || h.has === h.want) && s.trips.every((r) => talk(r) || s.doors[r.to].shop === r.want) },
    ],
  ],
  types: {
    public: {
      good: [everyone('Every home gets its cake.'), { says: 'Anyone who has the number can walk in', from: 5, test: quick }],
      bad: [
        { says: 'A line forms, and the real customers wait long.', from: 10, share: 0.95, because: 'the line moves when one person leaves', test: (s) => s.doors[1].queue.length >= 1 && s.averageTime > 4.5 },
        { says: 'come back again and again', from: 3, test: (s) => s.trips.some((r) => s.homes[r.who].kind === 'prank') },
        { says: 'They buy nothing', test: (s) => s.lost === 0 && s.homes.every((h) => h.kind !== 'prank' || !h.has) },
      ],
    },
    private: {
      good: [
        { says: 'The workers get it quickly.', from: 4, test: (s) => quick(s) && fine(s.homes[0]) && fine(s.homes[1]) },
        { says: 'A stranger on the street wants it too, but cannot come in and gets nothing.', from: 4, test: (s) => never(s, 2) && s.trips.every((r) => r.who !== 2 || r.to === null) },
      ],
      bad: [{ says: 'The friends get nothing.', from: 4, test: (s) => never(s, 1) && never(s, 2) && fine(s.homes[0]) }],
    },
    static: {
      good: [everyone('Every home gets its cake.'), { says: 'Anbu Cakes stays at Door 24', test: (s) => s.shopNumber === 24 }, { says: 'The days go by', from: 6, test: (s) => s.day > 0 }],
      bad: [
        { says: 'By mistake two shops have the number 24.', test: (s) => s.doors.every((d) => d.no === 24) },
        { says: 'Some people come to the wrong one and get nothing.', from: 12, test: (s) => s.lost > 0 && s.done > s.lost },
        { says: 'Some people come to the wrong one and get nothing.', from: 5, share: 0.6, because: 'only some of them go to the wrong one', test: (s) => s.homes.some((h) => h.failed) || s.trips.some((r) => r.to === 1) },
      ],
    },
    dynamic: {
      good: [everyone('nobody comes to look for them'), { says: 'Each day they get any free room, so their own number changes.', test: (s) => new Set(s.homes.map((h) => h.tag)).size === 3 }],
      bad: [
        { says: 'People go to the door of yesterday and get nothing.', from: 3, test: (s) => s.done === 0 && s.homes.every((h) => !h.has && h.number !== s.shopNumber) },
        { says: 'each day it is another one', from: 7, test: (s) => s.day > 0 },
      ],
    },
    v4: {
      good: [everyone('Every home finds its shop.'), { says: 'The doors have short numbers', test: (s) => s.style === 'short' && s.homes.every((h) => !h.has || h.has === h.want) }],
      bad: [
        { says: 'People look for it on the street and get nothing.', from: 3, test: (s) => never(s, 1) && never(s, 2) && fine(s.homes[0]) },
        { says: 'there is no number left for it', test: (s) => s.doors.filter((d) => d.no === null).length === 1 && s.trips.every((r) => (r.who === 0 ? r.no === 24 : r.no === null && r.to === null)) },
      ],
    },
    v6: {
      good: [everyone('Every home finds its shop.'), { says: 'The new toy shop gets its own number too.', test: (s) => s.doors.every((d) => d.no !== null) && s.style === 'long' }],
      bad: [{ says: 'So Home 2 gets nothing, and the other homes have no problem.', from: 3, test: (s) => never(s, 1) && fine(s.homes[0]) && fine(s.homes[2]) && s.trips.every((r) => r.who !== 1 || r.to === null) }],
    },
    a: {
      good: [everyone('every home finds its shop', 4), { says: 'The list has one line for each name', test: (s) => s.lines.every((l) => !l.same) && s.homes.every((h) => !h.has || h.has === h.want) }],
      bad: [{ says: 'People who use those names get nothing.', from: 4, test: (s) => never(s, 1) && never(s, 2) && fine(s.homes[0]) }],
    },
    cname: {
      good: [everyone('All three names still lead to the shop.', 4), { says: 'When the shop moves, the owner corrects one line.', from: 18, test: (s) => s.shopNumber === 37 && s.lines.filter((l) => l.no === 37).length === 1 }],
      bad: [{ says: 'The shop is open, but everyone gets nothing.', from: 4, test: (s) => s.done === 0 && s.doors[0].shop === 'cakes' && s.homes.every((h, i) => never(s, i)) }],
    },
    mx: {
      good: [everyone('Both reach the right place.', 4), { says: 'Letters go to the post room at Door 52.', test: (s) => s.trips.every((r) => talk(r) || s.doors[r.to].no === (s.homes[r.who].kind === 'letter' ? 52 : 24)) }],
      bad: [
        { says: 'People get their cake, so nobody sees a problem.', from: 4, test: (s) => fine(s.homes[0]) },
        { says: 'But the letters find a closed door, and the senders get nothing back.', from: 4, test: (s) => never(s, 1) && never(s, 2) && s.trips.every((r) => talk(r) || r.who === 0 || !s.doors[r.to].on) },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|phones?|requests?|databases?|apps?|websites?|web|internet|computers?|dns|ip|cache|ttl|browsers?|laptops?|routers?|wi-fi|networks?|email|mails?)\b/i,
    shop: /\b(doors?|desks?|homes?|cakes?|notebooks?|rooms?|streets?|buildings?|kadai|lodge|guests?|markets?)\b/i,
  },
}
