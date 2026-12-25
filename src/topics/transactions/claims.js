// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { NAMES, TOGETHER } from './sim.js'

const tasks = (s) => s.workers.map((w) => w.task).filter(Boolean)
const gifts = (s) => tasks(s).filter((t) => t.ask.do === 'GIVE' && !t.torn)
const both = (s) => gifts(s).length === 2
const waits = (s) => s.workers.some((w) => w.task?.waits)
const arunWaits = (s) => !s.workers[0].task?.waits // only the second one ever waits
const needs = (t) => [t.ask.from, t.ask.to]
const share = (a, b) => needs(a).some((n) => needs(b).includes(n))
const whole = (s) => s.missing === 0 && NAMES.every((n) => s.book[n].coins >= 0)
const pair = (s) => s.book.Ravi.coins + s.book.Meena.coins
const lasts = (s) => s.workers.map((w) => w.last).filter(Boolean)
const sad = (s) => s.jobs.filter((j) => j.phase === 'sad')
const some = (n, at) => ({ from: at, test: n })
// Every stamped slip has changed two numbers in the book, or still lies in the box, or is just being copied.
const kept = (s) => NAMES.reduce((n, x) => n + s.book[x].version - 1, 0) === 2 * (s.kept - s.box.length - tasks(s).filter((t) => t.stamped).length)
// Nobody writes a line for a number that another one has already on an open slip.
const alone = (s) => { const [a, b] = gifts(s); return !a || !b || !a.lines.some((l) => b.lines.some((k) => k.name === l.name)) }
const rest = 'there is a little rest between two visits'

export const claims = {
  steps: [
    [
      { says: 'All together there are still 60 coins.', test: (s) => s.half || whole(s) },
      { says: 'one goes down, and the other goes up', share: 0.4, because: 'later somebody gives the coins back', test: (s) => Math.min(...NAMES.map((n) => s.book[n].coins)) < 10 && Math.max(...NAMES.map((n) => s.book[n].coins)) > 10 },
      { says: 'So Selvi changes two numbers', test: (s) => tasks(s).every((t) => t.plan.filter((p) => p.kind === 'book').length === 2) },
    ],
    [
      { says: 'Just then the lights go out.', test: (s) => !s.dark || (s.missing > 0 && s.lost === s.cuts) },
      { says: 'The other family never gets the coins.', test: (s) => s.half || sad(s).every((j) => s.missing >= j.ask.n) },
      { says: 'They are lost from the book.', share: 0.5, because: 'each round starts with a new book', test: (s) => s.missing > 0 },
    ],
    [
      { says: 'Only a slip with a stamp goes into the book.', test: (s) => whole(s) && tasks(s).every((t) => t.stamped || t.torn || t.lines.every((l) => s.book[l.name].coins === l.old)) },
      { says: 'the slip is torn up', test: (s) => s.torn === s.cuts },
      { says: 'If the lights go out before the stamp', ...some((s) => s.cuts > 0, 20) },
      { says: 'Selvi writes a new slip', test: (s) => s.lost === 0 },
    ],
    [
      { says: 'no family may go below zero', test: whole },
      { says: 'Selvi looks at the rule and tears the slip up', test: (s) => s.torn === s.lost },
      { says: 'Devi goes home with nothing done', test: (s) => sad(s).every((j) => j.ask.from === 'Devi' && j.ask.n === 14) },
      { says: 'A transaction that breaks the rule fails', ...some((s) => s.torn > 0, 14) },
    ],
    [
      { says: 'Selvi and Arun both read the same old number.', share: 0.2, because: 'they come in pairs, with a little rest', test: (s) => { const [a, b] = gifts(s); return Boolean(b) && NAMES.some((n) => a.seen[n] !== undefined && a.seen[n] === b.seen[n] && a.ask.from === n && b.ask.from === n) } },
      { says: 'Soon the book has more coins than there really are.', from: 8, share: 0.75, because: 'each round starts with a new book', test: (s) => s.missing < 0 },
      { says: 'the second wipes out the first', test: (s) => s.missing <= 0 && !waits(s) },
    ],
    [
      { says: 'Arun waits until Selvi is finished', test: (s) => alone(s) && arunWaits(s) },
      { says: 'Another one that needs the same row waits.', share: 0.12, because: 'only every second pair needs the same number', test: waits },
      { says: 'When they need different numbers, nobody waits.', test: (s) => { const [a, b] = gifts(s); return !waits(s) || !b || share(a, b) } },
      { says: 'Not one coin is wrong.', test: whole },
    ],
    [
      { says: 'Now the lights go out before the book is changed.', test: (s) => !s.dark || s.box.length === 1 },
      { says: 'If the server stops now', ...some((s) => s.cuts > 0, 20) },
      { says: 'the slip goes into an iron box', test: (s) => s.kept >= s.box.length && kept(s) },
      { says: 'Nothing is forgotten.', test: (s) => kept(s) && whole(s) && s.lost === 0 && s.torn === 0 },
    ],
    [
      { says: 'there are always 60 coins in the book', test: (s) => whole(s) && s.lost === 0 && kept(s) },
      { says: 'Each payment takes money from one account and adds it to another.', test: (s) => gifts(s).every((t) => t.lines.length < 2 || t.lines[0].now - t.lines[0].old === t.lines[1].old - t.lines[1].now) },
      { says: 'the whole street comes', from: 6, share: 0.95, because: 'now and then a few go home at the same time', test: (s) => s.jobs.length >= 3 },
      { says: 'once in a while the lights go out', ...some((s) => s.cuts > 0, 20) },
      { says: 'Selvi and Arun work together', share: 0.4, because: 'sometimes one is free, or it is dark', test: both },
    ],
  ],
  types: {
    dirty: {
      good: [
        { says: 'Arun does not wait for the stamp', test: (s) => !waits(s) },
        { says: 'The answer is nearly right', test: (s) => s.wrong === 0 && lasts(s).every((l) => Math.abs(l.value - l.right) <= 5) },
        { says: 'it also reads changes that are not finished', test: (s) => lasts(s).every((l) => l.open > 0) },
        { says: 'also looks at slips that are not finished', share: 0.08, because: 'the look at the slip is only a part of each count', test: (s) => { const t = tasks(s).find((x) => x.ask.do === 'COUNT'); return Boolean(t && s.onSlip(t, t.plan[t.at].name)?.open) } },
      ],
      bad: [
        { says: 'Arun reads it and tells someone: “Meena has 24.”', test: (s) => lasts(s).every((l) => l.value === 24 && l.wrong && l.open === 1) },
        { says: 'The slip has no stamp yet, but Arun reads it', share: 0.06, because: 'the look takes only a short moment in each visit', test: (s) => { const t = tasks(s).find((x) => x.ask.do === 'ASK'); return Boolean(t && s.onSlip(t, 'Meena')?.open && t.at === 0) } },
        { says: 'Then the slip is torn up', test: (s) => s.torn === s.lost && sad(s).every((j) => j.ask.from === 'Ravi') },
        { says: 'Meena never had 24.', test: (s) => s.book.Meena.coins === 10 },
        { says: 'another request reads the new number', ...some((s) => s.wrong > 0, 8) },
      ],
    },
    committed: {
      good: [
        { says: 'So Arun says: “Meena has 10.”', test: (s) => s.wrong === 0 && lasts(s).every((l) => l.value === 10 && l.open === 0) },
        { says: 'The slip is torn up, Ravi goes home with nothing done', test: (s) => s.torn === s.lost && sad(s).every((j) => j.ask.from === 'Ravi') },
        { says: 'The first one fails and is rolled back', ...some((s) => s.torn > 0, 8) },
      ],
      bad: [
        { says: 'the sum is wrong', test: (s) => lasts(s).every((l) => l.wrong) },
        { says: 'a slip gets its stamp, and coins move', test: (s) => whole(s) && s.torn === 0 },
        { says: 'Every number was right when it was read', ...some((s) => s.wrong > 0, 10) },
      ],
    },
    photo: {
      good: [
        { says: 'So the sum is always right for the moment of the photo.', test: (s) => s.wrong === 0 && tasks(s).every((t) => !t.photo || NAMES.reduce((n, x) => n + t.photo[x], 0) === 60) },
        { says: 'Selvi can go on working in the book, and the photo does not change.', share: 0.15, because: 'the gift is only one part of each count', test: (s) => tasks(s).some((t) => t.photo && t.ask.do === 'COUNT' && NAMES.some((n) => t.photo[n] !== s.book[n].coins)) },
      ],
      bad: [
        { says: 'Now only 8 are left.', share: 0.3, because: 'then they get their coins back', test: (s) => pair(s) === 8 },
        { says: 'They change two different numbers, so nobody notices.', test: (s) => s.torn === 0 && !waits(s) && whole(s) },
      ],
    },
    serial: {
      good: [
        { says: 'This time Arun waits until Selvi is finished', test: (s) => arunWaits(s) && pair(s) >= TOGETHER },
        { says: 'Now it would break the rule. The slip is torn up', test: (s) => s.torn === s.lost && sad(s).every((j) => j.ask.from === 'Meena') },
        { says: 'it fails and is rolled back', ...some((s) => s.torn > 0, 12) },
      ],
      bad: [
        { says: 'the second person at the book must always wait for the first one', test: (s) => !both(s) || waits(s) || gifts(s).some((t) => t.stamped || t.at === 0) },
        { says: 'The line gets long.', share: 0.4, because: 'each round starts with an empty line', test: (s) => s.waiting >= 3 },
      ],
    },
    lock: {
      good: [
        { says: 'The other one waits for a short time and then goes on.', share: 0.2, because: rest, test: waits },
        { says: 'No slip has to be written twice.', test: (s) => s.torn === 0 && whole(s) },
      ],
      bad: [
        { says: 'Both stand still.', share: 0.2, because: 'then one slip is torn up, and they go on', test: (s) => s.workers.every((w) => w.task?.waits) },
        { says: 'After a while Arun tears up the slip and starts again', test: (s) => !s.workers[0].task?.torn && s.lost === 0 && whole(s) },
        { says: 'This is a deadlock.', ...some((s) => s.knots > 0, 9) },
      ],
    },
    version: {
      good: [
        { says: 'Nobody waits for the other.', test: (s) => !waits(s) && s.torn === 0 && whole(s) },
        { says: 'Everybody starts at once.', share: 0.4, because: rest, test: both },
        { says: 'Just before the stamp, they look once more', share: 0.35, because: 'this is only the last part of each slip', test: (s) => tasks(s).some((t) => s.second(t)) },
      ],
      bad: [
        { says: 'The slip is torn up, and Arun begins again.', test: (s) => !s.workers[0].task?.torn && s.lost === 0 && whole(s) },
        { says: 'looks once more, and the number has changed', test: (s) => tasks(s).every((t) => !t.torn || (t.why.kind === 'changed' && s.book.Meena.coins === t.why.now && t.why.was !== t.why.now)) },
        { says: 'The first slip was work for nothing.', ...some((s) => s.torn > 0, 8) },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|databases?|tables?|rows?|accounts?|transactions?|commit(s|ted)?|rollback|rolled back|snapshots?|versions?|apps?|websites?|backup|disk|₹\d+)\b/i,
    shop: /\b(Selvi|Arun|slips?|stamp(s|ed)?|coins?|books?|padlocks?|lights?|famil(y|ies)|iron box|gifts?|photos?|kadai|kudumbam|kudumbathuku|poottu|petti|people come)\b/i,
  },
}
