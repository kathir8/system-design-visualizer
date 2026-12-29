// For every step and every type: a sentence from the text, and the proof that the picture shows it.
// `npm run check` watches each scene for 90 seconds, three times. A claim that is not true all the time says why.
import { C, E, G, H, M, P, T } from './sim.js'

const has = (s, paper) => Boolean(s.onTray(paper))
const share = (s) => s.hits / Math.max(1, s.hits + s.misses)
const inShop = (s) => s.helpers.every((h) => !['out', 'desk', 'back'].includes(h.phase))
const oldNow = (s, paper) => has(s, paper) && s.isOld(s.onTray(paper))

export const claims = {
  viewWords: {
    shop: /\b(shop|kadai|tray|office|helpers?|students?|teachers?|papers?|walks?|nadai|nadakuranga|keeper)\b/i,
    computer: /\b(server|requests?|cache|database|app|memory|users?|data)\b/i,
  },
  steps: [
    [
      { says: 'For each student a helper walks there and back', test: (s) => !s.tray.length && !s.hits && s.walks >= s.done },
      { says: 'the line gets long', from: 20, test: (s) => s.waiting >= 5 },
    ],
    [
      { says: 'Most students want the same few papers.', test: (s) => s.people.every((p) => [T, M, P].includes(p.paper)) },
      { says: 'The next student who wants this paper gets it from the tray.', from: 20, test: (s) => share(s) > 0.6 && s.time2get < 4 },
      { says: 'nobody has to walk any more', from: 18, test: inShop },
    ],
    [
      { says: 'The tray has only three places', test: (s) => s.size === 3 && s.tray.length <= 3 },
      { says: 'When it is not there, a helper must walk', from: 5, test: (s) => s.walks === s.misses && s.walks > 0 },
      { says: 'More than half of the papers are found on the tray.', from: 20, test: (s) => share(s) > 0.5 },
    ],
    [
      { says: 'So one copy must go.', from: 20, test: (s) => s.tray.length <= 3 && s.dropped > 0 },
      { says: 'The one that nobody wanted for the longest time.', from: 5, test: (s) => s.gone.every((g) => g.why === 'full' && s.tray.every((e) => e.put >= g.at || e.used >= g.used)) },
      { says: 'The Timetable and Maths are wanted again and again, so they stay on the tray.', from: 12, test: (s) => has(s, T) && has(s, M) },
    ],
    [
      { says: 'The new one is in the office, but nobody tells the shop.', from: 9, test: (s) => s.office[T] > s.onTray(T).v },
      { says: 'The old copy is still on the tray.', from: 9, test: (s) => oldNow(s, T) },
      { says: 'the students are served fast', from: 18, test: (s) => s.time2get < 3.5 },
      { says: 'they go home with a wrong exam date', from: 14, test: (s) => s.old > (s.time - 14) / 5 },
    ],
    [
      { says: 'When its time is over, the copy is thrown away', test: (s) => s.tray.every((e) => s.time - e.put <= s.ttl) },
      // One walk for each student who did not find the paper, and a new copy only when a helper is back for that student.
      { says: 'For the next student who wants it, a helper walks to get a new one.', test: (s) => s.walks === s.misses && s.helpers.every((h) => !['out', 'desk', 'back'].includes(h.phase) || h.line[0]?.paper === h.p.paper) && s.tray.every((e) => e.put !== s.time || s.helpers.some((h) => h.phase === 'print' && h.from === null && h.p.paper === e.paper)) },
      { says: 'For the next student who wants it, a helper walks to get a new one.', from: 20, test: (s) => s.walks >= 3 + Math.floor((s.time - 10) / 12) },
      { says: 'some students still get an old paper', from: 20, test: (s) => s.old >= Math.max(1, Math.floor(s.time / 30)) },
      { says: 'but only for a short time', test: (s) => s.tray.every((e) => !s.isOld(e) || s.time - s.changed[e.paper] < s.ttl) },
    ],
    [
      { says: 'The shop throws this copy away.', test: (s) => s.tray.every((e) => !s.isOld(e) || s.time - s.changed[e.paper] < 0.1) },
      { says: 'Nobody goes home with an old one.', test: (s) => s.old === 0 },
      { says: 'gets the new paper', from: 16, test: (s) => s.latest[T] >= 2 && s.people.every((p) => p.v === null || !p.old) },
    ],
    [
      { says: 'a crowd wants the same Timetable', test: (s) => s.every < 1 && s.people.filter((p) => p.paper === T).length >= s.people.length / 2 - 1 },
      { says: 'almost every copy comes from the tray', from: 5, test: (s) => s.found >= 90 },
      { says: 'the line stays short', test: (s) => s.waiting <= 4 && !s.people.some((p) => s.sad(p)) },
    ],
  ],
  types: {
    aside: {
      good: [
        { says: 'If the paper is missing, the same helper walks and puts a copy there.', from: 3, test: (s) => !s.keeper && s.walks === s.misses + s.redone + s.written + s.helpers.filter((h) => h.p?.writes && ['out', 'desk'].includes(h.phase)).length },
        { says: 'the old copy is thrown away at once', test: (s) => s.tray.every((e) => !s.isOld(e)) },
        { says: 'Nobody gets an old one.', test: (s) => s.old === 0 },
      ],
      bad: [
        { says: 'Everybody wants the Timetable.', test: (s) => s.people.every((p) => p.paper === T) },
        { says: 'all three walk for the same paper', from: 20, share: 0.12, because: 'they walk only when the copy is gone, and stay in the shop while it is there', test: (s) => s.running(T) === 3 },
        { says: 'When the time of its copy is over', from: 20, test: (s) => s.walks >= 2.4 * Math.floor((s.time - 5) / 11) },
      ],
    },
    read: {
      good: [
        { says: 'only the keeper walks', test: inShop },
        { says: 'one time for all who wait', from: 10, test: (s) => s.walks <= s.time / 9 + 1 },
        { says: 'Everybody wants the Timetable.', test: (s) => s.people.every((p) => p.paper === T) },
      ],
      bad: [
        { says: 'The office is open and the helpers are free.', from: 12, test: (s) => !s.desk.length && inShop(s) },
        { says: 'nobody gets a paper any more', from: 20, test: (s) => s.keeperAway && s.helpers.every((h) => h.phase === 'hold') },
        { says: 'Everybody waits.', from: 20, test: (s) => s.people.every((p) => p.phase !== 'go') },
      ],
    },
    around: {
      good: [
        { says: 'A helper takes each one only to the office.', test: (s) => [E, H, C, G].every((p) => !has(s, p)) },
        { says: 'the tray keeps its two places for the Timetable and Maths', from: 12, test: (s) => has(s, T) && has(s, M) },
      ],
      bad: [
        { says: 'it goes only to the office', from: 20, test: (s) => s.office[T] >= 2 && s.written >= 1 },
        { says: 'students get an old paper', from: 20, test: (s) => s.old >= Math.max(1, Math.floor(s.time / 25)) },
        { says: 'until the time of that copy is over', test: (s) => s.tray.every((e) => s.time - e.put <= s.ttl) },
      ],
    },
    through: {
      good: [
        { says: 'at the same time a copy goes on the tray', test: (s) => s.tray.every((e) => !s.isOld(e)) },
        { says: 'The next student gets the new one from the tray, without a walk.', from: 15, test: (s) => has(s, T) && s.old === 0 && s.walks <= s.written + s.misses + 1 && s.helpers.every((h) => !h.p || h.p.writes || !['out', 'desk', 'back'].includes(h.phase)) },
      ],
      bad: [
        { says: 'Many teachers bring papers that no student wants today.', test: (s) => s.people.every((p) => p.writes === ![T, M].includes(p.paper)) },
        { says: 'pushes the Timetable or Maths out', from: 20, test: (s) => s.dropped >= 2 },
        { says: 'and then again for students', from: 20, test: (s) => s.misses > (s.time - 10) / 9 },
      ],
    },
    behind: {
      good: [
        { says: 'the teacher can go at once', test: (s) => s.helpers.every((h) => !h.p?.writes || !['out', 'desk', 'back'].includes(h.phase)) },
        { says: 'many changes in one walk', from: 20, test: (s) => s.written > 2 * (s.walks - s.misses) },
      ],
      bad: [
        { says: 'They are lost', from: 18, test: (s) => s.spills >= Math.floor((s.time - 13) / 15) && s.lost >= s.spills },
        { says: 'Some new papers were only there', from: 5, test: (s) => s.lost >= s.spills && s.tray.every((e) => !e.dirty || e.v > s.office[e.paper]) },
      ],
    },
    lru: {
      good: [
        { says: 'The tray follows quickly.', from: 20, test: (s) => share(s) > 0.6 },
        { says: 'and the others are gone', from: 5, test: (s) => (s.time > 38 && s.time < 56 ? has(s, P) && has(s, E) && !has(s, T) && !has(s, M) : s.time > 27 || (!has(s, P) && !has(s, E))) },
      ],
      bad: [
        { says: 'one student after the other wants a different paper', from: 20, test: (s) => new Set(s.people.map((p) => p.paper)).size >= Math.min(2, s.people.length) },
        { says: 'Almost nothing is found on the tray.', test: (s) => s.found <= 15 },
      ],
    },
    lfu: {
      good: [
        { says: 'so they stay, and each time only the third place changes', test: (s) => has(s, T) && has(s, M) },
        { says: 'The Timetable and Maths have high numbers', from: 1, test: (s) => s.tray.every((e) => [T, M].includes(e.paper) || e.uses < s.onTray(T).uses) },
      ],
      bad: [
        { says: 'so they stay on the tray and take two places', test: (s) => has(s, T) && has(s, M) },
        { says: 'Today nobody wants them.', test: (s) => s.people.every((p) => ![T, M].includes(p.paper)) },
        { says: 'it is pushed out again and again', from: 20, test: (s) => s.dropped >= (s.time - 12) / 3.6 },
      ],
    },
  },
}
