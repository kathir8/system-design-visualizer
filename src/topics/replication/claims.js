// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const at = (from, test) => ({ from, test })
const line = (s, i) => s.shops[i].line.length
const leaving = (s, how) => s.people.filter((p) => p.phase === 'leave' && p.how === how)
const writers = (s) => s.people.filter((p) => p.kind === 'write')
const names = (s) => s.book.map((r) => r.who ?? '-').join()
const ups = (s) => s.shops.filter((x) => x.up)
const closed = (s) => ups(s).length < s.shops.length
const equal = (s) => s.shops.every((x) => !x.has || names(x) === names(s.shops[0]))
const late = (s, i) => s.behind(s.shops[i]) > 0
const asks = (s, p) => s.shops[p.shop].line[0] === p && p.at > 0
const loop = 'it is only a part of each round'
const short = 'it is a short moment, and it comes again and again'

export const claims = {
  steps: [
    [
      { says: 'everybody must ask here', test: (s) => s.shops.length === 1 && s.people.every((p) => p.shop === 0) },
      { says: 'The line grows', ...at(12, (s) => line(s, 0) >= 7) },
      { says: 'some give up and leave', ...at(18, (s) => s.gaveUp > 0) },
    ],
    [
      { says: 'the book is ruined', ...at(9, (s) => !s.shops[0].has) },
      { says: 'Now everybody goes home with nothing.', ...at(11, (s) => leaving(s, 'ok').length === 0 && s.lost > 0) },
      { says: 'There is no second book.', test: (s) => s.shops.length === 1 },
    ],
    [
      { says: 'Each shop has a full copy of the book.', share: 0.75, because: 'one book is ruined now and then', test: (s) => s.shops.every((x) => x.has) && equal(s) },
      { says: 'the lines stay short', test: (s) => s.shops.every((x) => x.line.length <= 3) && s.lost === 0 },
      { says: 'the other two still have every line', test: (s) => s.shops.filter((x) => x.has).length >= 2 && equal(s) },
      { says: 'When one database loses its data', ...at(9, (s) => s.shops[2].ruinedAt > 0) },
      { says: 'Soon that shop gets a new copy.', share: 0.75, because: loop, ...at(16, (s) => s.shops[2].has) },
    ],
    [
      { says: 'all changes go to one shop, the main shop', test: (s) => writers(s).every((p) => p.shop === s.main) },
      { says: 'It writes them first.', test: (s) => [1, 2].every((i) => s.shops[i].book.every((r, h) => r.v <= s.shops[0].book[h].v)) },
      { says: 'Then helpers on cycles take each change to the other two shops.', share: 0.3, because: 'the helpers rest between two changes', test: (s) => s.rides.filter((r) => r.wait <= 0).length === 2 },
      { says: 'Then it sends each change to the other two', test: (s) => s.shops.every((x) => x.book.every((r, h) => r.v >= s.truth[h].v || s.time - s.truth[h].at < 2.2)) },
    ],
    [
      { says: 'the book in Shop 3 still has the old one', from: 3, share: 0.5, because: 'the helper arrives after some time', test: (s) => late(s, 2) },
      { says: 'Whoever asks about it there now gets an old answer.', test: (s) => leaving(s, 'old').every((p) => p.shop === 2) },
      { says: 'gets an old answer', ...at(12, (s) => s.old > 0) },
      { says: 'A little later that book is right again.', from: 3, share: 0.15, because: loop, test: (s) => !late(s, 2) },
    ],
    [
      { says: 'So they look in the main shop', test: (s) => s.people.filter((p) => p.own).every((p) => p.shop === s.main && p.how !== 'old') },
      { says: 'wants to see their name in the book', ...at(14, (s) => s.owned > 0) },
      { says: 'In Shop 3 it may not be there yet.', from: 3, share: 0.5, because: 'the helper arrives after some time', test: (s) => late(s, 2) },
      { says: 'All the others still ask in Shop 2 and Shop 3.', test: (s) => s.old === 0 && s.people.every((p) => p.kind === 'write' || p.own || p.shop !== s.main) },
    ],
    [
      { says: 'The main shop closes without warning.', ...at(16, (s) => s.noMainEver) },
      { says: 'so they still answer', test: (s) => ups(s).length >= 2 && s.lost === 0 && s.old === 0 },
      { says: 'for a short time nobody can change anything', test: (s) => s.shops[s.main].up || s.shops.every((x) => x.say?.how !== 'done') },
      { says: 'Then a shop with the newest book becomes the main shop.', ...at(18, (s) => s.gone === 0 && s.led > 0) },
      { says: 'it gets a new copy', share: 0.9, because: 'the copy needs a moment on the road', test: (s) => ups(s).every((x) => x.has) },
    ],
    [
      { says: 'soon everybody goes home with nothing', share: 0.2, because: loop, test: (s) => s.shops.every((x) => x.wiped) },
      { says: 'Rani crosses out the whole book', ...at(8, (s) => s.wipes > 0) },
      { says: 'So three books do not help against a mistake.', ...at(14, (s) => s.shops.length === 3 && s.shops.every((x) => x.has) && s.lost > 0) },
      { says: 'It brings the rows back.', share: 0.45, because: loop, from: 20, test: (s) => s.restored > 0 && s.shops.every((x) => !x.wiped && names(x) === '-,Latha,-,Babu') },
    ],
    [
      { says: 'Everybody gets an answer, and no change is lost.', test: (s) => s.lost === 0 && s.gone === 0 && s.old === 0 },
      { says: 'Now and then one shop closes', share: 0.25, because: 'most of the time all three are open', test: closed },
      { says: 'The whole town asks in the three shops', from: 3, share: 0.95, because: 'now and then a few go home at the same time', test: (s) => s.people.length >= 5 },
      { says: 'the changes go to the main shop', test: (s) => writers(s).every((p) => p.phase === 'leave' || p.shop === s.main) },
    ],
  ],
  types: {
    async: {
      good: [
        { says: 'the main shop does not wait for them', test: (s) => s.shops.every((x) => x.aside.length === 0) },
        { says: 'the helpers ride later', share: 0.6, because: 'they rest between two changes', test: (s) => s.rides.length > 0 },
        { says: 'So nobody stands around', test: (s) => s.lost === 0 && s.gone === 0 && s.shops.every((x) => x.line.length <= 3) },
      ],
      bad: [
        { says: 'its book does not have this change', ...at(16, (s) => s.gone > 0) },
        { says: 'The person comes back, and the line is not there.', test: (s) => s.people.filter((p) => p.again).every((p) => s.shops[p.shop].book[p.h].who !== p.again) },
        { says: 'the main shop closes before the helpers leave', test: (s) => s.shops[s.main].up || s.rides.length === 0 },
      ],
    },
    sync: {
      good: [
        { says: 'Only when both other shops say yes, it says “Done”.', test: (s) => !closed(s) ? s.shops.every((x) => s.behind(x) === 0 || !x.has) : true },
        { says: 'Then the main shop closes.', ...at(16, (s) => s.noMainEver) },
        { says: 'every book has the change, so nothing is lost', test: (s) => s.gone === 0 && s.old === 0 && s.lost === 0 && s.shops.every((x) => !x.up || !x.has || s.behind(x) === 0) },
      ],
      bad: [
        { says: 'So nobody hears “Done”.', test: (s) => s.shops[2].up || s.shops.every((x) => x.say?.how !== 'done') },
        { says: 'The people stand and wait', from: 7, share: 0.5, because: loop, test: (s) => !s.shops[2].up && s.shops[0].aside.length > 0 },
        { says: 'in the end they give up and leave', ...at(18, (s) => s.gaveUp > 0) },
        { says: 'Shop 3 is closed today.', from: 5, share: 0.6, because: loop, test: (s) => !s.shops[2].up },
      ],
    },
    semi: {
      good: [
        { says: 'Each change is now in two books', test: (s) => s.truth.every((t, h) => s.shops.filter((x) => x.book[h].v >= t.v).length >= 2) },
        { says: 'So people wait a little', test: (s) => s.shops[0].aside.every((p) => p.t < 5) },
        { says: 'the work goes on', test: (s) => s.lost === 0 && s.gone === 0 },
        { says: 'Shop 3 is closed today.', from: 5, share: 0.6, because: loop, test: (s) => !s.shops[2].up },
      ],
      bad: [
        { says: 'Whoever asks there now gets an old answer', test: (s) => leaving(s, 'old').every((p) => p.shop === 2) },
        { says: 'although the change is done', ...at(16, (s) => s.old > 0) },
        { says: 'the helper is still on the long way to Shop 3', from: 5, share: 0.4, because: 'later the helper arrives', test: (s) => late(s, 2) && s.rides.some((r) => r.to === 2 && r.change?.done) },
        { says: 'Shop 2 is near, and its yes comes quickly.', test: (s) => !late(s, 1) },
      ],
    },
    single: {
      good: [
        { says: 'Both must go to the main shop, one after the other.', test: (s) => writers(s).every((p) => p.shop === 0) },
        { says: 'The second one hears at once: “Taken.”', ...at(8, (s) => s.no > 0) },
        { says: 'So no house is ever given to two people.', test: (s) => s.gone === 0 && s.lost === 0 },
      ],
      bad: [
        { says: 'Its line grows', from: 14, test: (s) => line(s, 0) >= 7 },
        { says: 'some give up and leave', ...at(18, (s) => s.gaveUp > 0) },
        { says: 'Shop 2 and Shop 3 have almost nothing to do', test: (s) => line(s, 1) + line(s, 2) <= 2 },
      ],
    },
    multi: {
      good: [
        { says: 'people change things in any of the three', ...at(12, (s) => s.wrote.filter(Boolean).length === 3) },
        { says: 'For some time the books are different.', from: 9, share: 0.4, because: loop, test: (s) => !s.road && !equal(s) },
        { says: 'soon all books are the same again', share: 0.12, because: loop, test: (s) => s.road && equal(s) && s.time > 20 },
        { says: 'The road between the shops is closed.', from: 6, share: 0.45, because: loop, test: (s) => !s.road && s.rides.every((r) => r.wait > 0 || s.time - s.shut < 3) },
      ],
      bad: [
        { says: 'so both hear “Done”', ...at(10, (s) => s.gone > 0) },
        { says: 'Only one name can stay.', share: 0.75, because: 'a change needs a moment to reach the others', test: equal },
        { says: 'The other person comes back and has lost the house.', test: (s) => s.people.filter((p) => p.again).every((p) => s.shops[p.shop].book[p.h].who !== p.again) },
        { says: 'one in Shop 2 and one in Shop 3', share: 0.08, because: short, test: (s) => writers(s).filter((p) => p.who && p.phase !== 'leave').length === 2 && [1, 2].every((i) => s.shops[i].line.some((p) => p.kind === 'write')) },
      ],
    },
    leaderless: {
      good: [
        { says: 'So the answer is always right.', test: (s) => s.old === 0 && s.lost === 0 },
        { says: 'its book has old lines', share: 0.1, from: 13, because: 'the old lines are corrected when somebody asks for them', test: (s) => s.shops[2].up && late(s, 2) },
        { says: 'every question goes to two shops', test: (s) => s.shops.every((x) => x.say?.kind !== 'read' || ['both', 'gone'].includes(x.say.how) || x.say.two?.length === 2) },
        { says: 'the line with the higher number is newer', ...at(20, (s) => s.fixed > 0) },
        { says: 'two yeses are enough', test: (s) => s.truth.every((t, h) => s.shops.filter((x) => x.book[h].v >= t.v).length >= 2) },
      ],
      bad: [
        { says: 'only one is open', from: 5, share: 0.6, because: loop, test: (s) => ups(s).length === 1 },
        { says: 'So people leave with nothing until a second shop opens.', test: (s) => ups(s).length > 1 || s.time - s.shut < 3 || leaving(s, 'ok').length === 0 },
        { says: 'So all requests fail', ...at(12, (s) => s.lost > 0) },
      ],
    },
  },
  // Words that belong to one view only.
  viewWords: {
    shop: /\b(shops?|books?|rani|cycles?|helpers?|rain|town|pencil|kadai(?!si)\w*|mazhai|road)\b/i,
    computer: /\b(databases?|servers?|replicas?|primary|network|data|rows?|requests?|disk|app|saved?|machines?|users?)\b/i,
  },
}
