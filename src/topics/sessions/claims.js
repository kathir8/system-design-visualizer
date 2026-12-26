// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { SERVE, TELL } from './sim.js'

const open = (s) => s.counters.filter((c) => !c.closed && !c.going)
const minds = (s) => s.counters.reduce((n, c) => n + c.mind.size, 0)
const who = (s, id) => s.people.find((p) => p.id === id)
// What the shop knows about a person is what this person really had.
const known = (s) => s.people.every((p) => p.copier || s.counters.filter((c) => !c.change && (s.keep !== 'same' || c.place === p.home)).every((c) => s.knows(p, c) === p.cups))
const allGood = (s) => s.lost === 0 && !s.forgotten && s.free >= Math.floor((s.time - 14) / 8)
const cycle = (s, { counter, at, shut, again }) => ({ c: s.counters[counter], shut: s.time >= at + 0.1 && (s.time - at) % (shut + again) < shut - 0.1 && (s.time - at) % (shut + again) > 0.1 })
const ANU = 1
const RAVI = 2

export const claims = {
  steps: [
    [
      { says: 'one tea for Anu, two teas for Ravi', test: (s) => s.time > 0.01 || (s.counters[0].mind.get(ANU) === 1 && s.counters[0].mind.get(RAVI) === 2) },
      { says: 'There is one tea master, who keeps every count in the head', test: (s) => s.counters.length === 1 && known(s) },
      { says: 'So everybody gets the free tea at the right time.', from: 14, test: allGood },
    ],
    [
      { says: 'but the new head is empty', test: (s) => !s.counters[0].change || minds(s) === 0 },
      { says: 'Ravi had two teas and now wants the free one.', test: (s) => !s.counters[0].change || who(s, RAVI).cups === 2 },
      { says: 'The count is lost, and Ravi has to start again.', from: 10, test: (s) => s.lost >= 1 && (who(s, RAVI).face !== 'happy') },
    ],
    [
      { says: 'and each tea master knows only about one', test: (s) => s.counters.length === 2 && s.counters.every((c) => (c.mind.get(ANU) ?? 0) <= 1) },
      { says: 'So Anu gets no free tea.', test: (s) => who(s, ANU).face !== 'happy' },
      { says: 'The count is lost, and the others lose theirs too.', from: 12, test: (s) => s.lost >= 3 && s.free === 0 },
    ],
    [
      { says: 'the helper sends you back to the same counter every time', test: (s) => s.counters.every((c) => [...c.line, c.at].every((p) => !p || p.home === c.place)) },
      { says: 'That tea master knows you, and the count is right.', test: (s) => s.time > 9 || known(s) },
      { says: 'But then Counter 2 closes.', from: 9.1, test: (s) => { const { c, shut } = cycle(s, { counter: 1, at: 9, shut: 11, again: 22 }); return !shut || (c.closed && !c.mind.size && !c.at) } },
      // Every closing loses the counts of three people, not only the first one.
      { says: 'Their counts are lost.', from: 20, test: (s) => s.lost >= Math.max(1, 3 * Math.floor((s.time - 9 + 13) / 33)) },
      { says: 'Later Counter 2 opens again, with a new tea master who knows nobody.', from: 20, test: (s) => { const { c, shut } = cycle(s, { counter: 1, at: 9, shut: 11, again: 22 }); return shut || c.closed || (s.time - 9) % 33 < 0.2 || (c.shifts >= 1 && ((s.time - 9) % 33 > 11.2 || !c.mind.size)) } },
    ],
    [
      { says: 'Now no tea master keeps a count in the head.', test: (s) => minds(s) === 0 },
      { says: 'All counts are in one book, under your name.', test: (s) => s.people.every((p) => (s.book.get(p.id) ?? 0) === p.cups) },
      { says: 'and your count is always right', from: 14, test: allGood },
    ],
    [
      { says: 'Counter 2 closes, and later it opens again with a new tea master.', from: 5.1, test: (s) => { const { c, shut } = cycle(s, { counter: 1, at: 5, shut: 9, again: 8 }); return (!shut || c.closed) && (s.time < 14.1 || c.shifts >= 1) } },
      { says: 'Its people simply go to another counter.', test: (s) => !s.counters[1].closed || (!s.counters[1].at && !s.counters[1].line.length) },
      { says: 'No count is lost', from: 14, test: (s) => allGood(s) && minds(s) === 0 },
    ],
    [
      { says: 'You carry a small card, and the tea master puts a stamp on it for each tea.', test: (s) => s.people.every((p) => p.card === p.cups) },
      { says: 'There is also a way without a book.', test: (s) => s.keep === 'card' && !s.book.size && minds(s) === 0 },
      { says: 'With two stamps the next tea is free', from: 14, test: allGood },
    ],
    [
      { says: 'On a normal evening one counter is enough.', test: (s) => s.time % 50 > 3.9 || (open(s).length === 1 && s.people.length === 2 && s.waiting <= 1) },
      { says: 'Three more counters open before the crowd comes', test: (s) => !s.rush || (open(s).length === 4 && s.people.length === 6) },
      { says: 'and many more people want tea', share: 0.4, because: 'the match is only a part of the evening', test: (s) => s.people.length === 6 },
      { says: 'Every count stays right', from: 14, test: (s) => s.lost === 0 && !s.forgotten },
    ],
  ],
  types: {
    head: {
      good: [
        { says: 'The tea master knows every count', test: (s) => s.counters.length === 1 && known(s) },
        { says: 'Everybody gets the free tea at the right time.', from: 14, test: allGood },
      ],
      bad: [
        { says: 'each one knows only the teas from one counter', test: (s) => s.counters.length === 3 && s.keep === 'head' },
        { says: 'so most counts are lost', from: 14, test: (s) => s.lost > s.free * 2 },
      ],
    },
    same: {
      good: [
        { says: 'Two people belong to each counter.', test: (s) => s.counters.every((c) => s.people.filter((p) => p.home === c.place).length === 2) },
        { says: 'so no count is lost', from: 14, test: (s) => allGood(s) && known(s) },
      ],
      bad: [
        { says: 'Now the tea masters change, one counter after the other.', test: (s) => s.counters.filter((c) => c.change).length <= 1 },
        { says: 'You still go to your own counter', test: (s) => s.counters.every((c) => [...c.line, c.at].every((p) => !p || p.home === c.place)) },
        { says: 'So counts are lost at every change.', from: 15, test: (s) => s.lost >= Math.floor((s.time - 1) / 18) * 2 },
      ],
    },
    copy: {
      good: [
        { says: 'the tea master tells the count to the other counter too', from: 10, test: (s) => s.told >= 1 },
        { says: 'and that tea master already knows them', from: 8.1, test: (s) => !s.counters[1].closed || s.people.every((p) => s.knows(p, s.counters[0]) === p.cups) },
        { says: 'No count is lost.', from: 14, test: allGood },
      ],
      bad: [
        { says: 'a tea master must tell three others', test: (s) => s.counters.length === 4 && s.counters.every((c) => !c.tell || c.tell.to.length <= 3) },
        { says: 'They talk more than they make tea', from: 10, test: (s) => s.told * TELL > s.done * SERVE },
        { says: 'They talk more than they make tea', from: 6, share: 0.7, because: 'now and then nobody has just got a tea', test: (s) => s.counters.filter((c) => c.tell).length >= 2 },
      ],
    },
    book: {
      good: [
        { says: 'All tea masters change, one counter after the other.', from: 16, test: (s) => s.counters.every((c) => c.shifts >= 1) },
        { says: 'No count is lost', from: 14, test: (s) => allGood(s) && minds(s) === 0 },
      ],
      bad: [
        { says: 'Somebody took the book away.', from: 7.1, test: (s) => s.bookAway },
        { says: 'So everybody stands and waits, at every counter.', from: 17, test: (s) => s.waiting === s.people.length && s.counters.every((c) => c.at || c.line.length) },
      ],
    },
    card: {
      good: [
        { says: 'There is no book, and no tea master remembers anything.', test: (s) => !s.book.size && minds(s) === 0 },
        { says: 'Counter 2 closes', from: 6.1, share: 0.5, because: 'the counter opens again later', test: (s) => s.counters[1].closed },
        { says: 'No count is lost.', from: 14, test: allGood },
      ],
      bad: [
        { says: 'So Mani gets a free tea every time.', from: 12, test: (s) => s.copied >= Math.floor((s.time - 9) / 8) && who(s, 5).face === 'happy' },
        { says: 'Mani made copies of a full card.', test: (s) => who(s, 5).copier && who(s, 5).card === 2 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|users?|memory|data|database|apps?|website|load balancer|carts?|online|sessions?|tokens?|phones?(?! panna)|signed|restart\w*|copies to)\b/i,
    shop: /\b(shops?|teas?|tea masters?|counters?|cards?|stamps?|book|helper|kadai|kanaku?\w*|manasula|heads?)\b/i,
  },
}
