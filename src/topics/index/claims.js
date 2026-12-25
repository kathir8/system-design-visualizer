// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { FULL, drawerOf } from './sim.js'

const at = (s, what) => (s.desk && (!what || s.desk.ask.do === what) ? s.desk : null)
const plan = (s, what, ok) => { const j = at(s, what); return !j || ok(j.plan, j.ask, j) }
const shelf = (p) => p.filter((x) => x.place.startsWith('b:'))
const walks = (n) => (p) => p.length === n && p.every((x) => x.walk)
const right = (s, what, fits) => { // the last answer has every book that fits, and no other
  const j = s.last
  if (!j?.reply || (what && j.ask.do !== what)) return true
  return j.reply.titles.slice().sort().join() === s.books.filter((b) => fits(b, j.ask)).map((b) => b.title).sort().join()
}
const byTitle = (b, a) => b.title === a.title
const byWriter = (b, a) => b.writer === a.writer
const ordered = (list) => list.every((x, i) => !i || list[i - 1] <= x)
const lines = (s, id) => s.pages(id).flatMap((p) => p.lines)
const direct = (p) => p.length === 3 && p[0].front && p[1].found && p[2].place === `b:${p[1].found}`
const calm = 'between two people there is a little rest'

export const claims = {
  steps: [
    [
      { says: 'There are only five', test: (s) => s.books.length === 5 && !s.notebooks.length },
      { says: 'Nila looks at all five each time', test: (s) => plan(s, 'TITLE', walks(5)) && right(s, 'TITLE', byTitle) },
      { says: 'That takes only a moment.', test: (s) => s.waiting <= 1 && s.lost === 0 && (s.averageTime ?? 0) < 3.2 },
    ],
    [
      { says: 'Nila must look at all twenty', test: (s) => plan(s, 'TITLE', walks(20)) && right(s, 'TITLE', byTitle) },
      { says: 'The line gets long', from: 14, test: (s) => s.waiting >= 3 },
      { says: 'some people give up and leave', from: 18, test: (s) => s.lost > 0 },
    ],
    [
      { says: 'It has every title in ABC order', from: 7, test: (s) => lines(s, 'titles').length === 20 && ordered(lines(s, 'titles').map((l) => l.title)) && !ordered(s.books.map((b) => b.title)) },
      { says: 'goes straight to that place', test: (s) => plan(s, 'TITLE', direct) && right(s, 'TITLE', byTitle) },
      { says: 'The line is gone.', from: 13, test: (s) => s.waiting <= 1 && s.lost === 0 },
    ],
    [
      { says: 'That makes three looks', test: (s) => plan(s, 'TITLE', direct) && right(s, 'TITLE', byTitle) },
      { says: 'Nila opens only that page', test: (s) => plan(s, 'TITLE', (p) => { const page = s.pages('titles')[+p[0].place.split(':')[2]]; return page.lines.some((l) => p[1].place === `l:titles:${l.id}`) }) },
      { says: 'Now watch it slowly.', share: 0.5, because: calm, test: (s) => Boolean(at(s)) },
    ],
    [
      { says: 'Nila looks at all twenty again', test: (s) => s.has('writers') || plan(s, 'WRITER', walks(20)) },
      { says: 'Then Nila writes a second notebook', from: 0, share: 0.45, because: 'each round starts with one notebook', test: (s) => s.has('writers') || s.making === 'writers' },
      { says: 'After that, it is quick again.', test: (s) => !s.has('writers') || plan(s, 'WRITER', (p) => p.length <= 5 || walks(20)(p)) && right(s, 'WRITER', byWriter) },
      { says: 'the database reads the whole table', share: 0.25, because: 'the second index comes, and there is rest between two requests', test: (s) => Boolean(at(s, 'WRITER')?.plan[0].walk) },
    ],
    [
      { says: 'That is three places for one book', test: (s) => plan(s, 'NEW', (p) => p.length === 3 && p.every((x) => x.pen) && p[0].place.startsWith('b:') && p[1].place.startsWith('new:titles') && p[2].place.startsWith('x:writers')) },
      { says: 'must write it in both notebooks too', test: (s) => Boolean(at(s, 'NEW')) || lines(s, 'titles').length === s.books.length && s.boxes('writers').flatMap((b) => b.places).length === s.books.length },
      { says: 'the next people wait', share: 0.35, because: 'the line starts while a new book is written', test: (s) => Boolean(at(s, 'NEW')) && s.waiting >= 1 },
    ],
    [
      { says: 'Fourteen of the twenty are story books', test: (s) => s.books.length === 20 && s.books.filter((b) => b.kind === 'Story').length === 14 },
      { says: 'that makes 28 looks', test: (s) => plan(s, 'KIND', (p) => (s.answers ? walks(20)(p) : p.length === 28)) && right(s, 'KIND', (b) => b.kind === 'Story') },
      { says: 'for the next people, the notebook stays closed', test: (s) => !s.answers || plan(s, 'KIND', (p) => p.every((x) => x.place.startsWith('b:'))) },
    ],
    [
      { says: 'One of the two notebooks always shows the way', test: (s) => plan(s, null, (p) => p.length <= 5 && !p[0].walk) && right(s, 'TITLE', byTitle) && right(s, 'WRITER', byWriter) },
      { says: 'The whole town comes to Nila.', from: 8, test: (s) => s.jobs.length >= 5 },
      { says: 'the line stays short', test: (s) => s.waiting <= 2 && s.lost === 0 },
    ],
  ],
  types: {
    sorted: {
      good: [
        { says: 'All the lines that fit stand one after the other.', test: (s) => plan(s, 'PRICES', (p) => { const all = lines(s, 'prices').map((l) => `l:prices:${l.id}`); const seen = p.filter((x) => x.place.startsWith('l:')).map((x) => all.indexOf(x.place)); return seen.every((n, i) => !i || n === seen[i - 1] + 1) }) },
        { says: 'just reads on until ₹60', test: (s) => right(s, 'PRICES', (b, a) => b.price >= a.from && b.price <= a.to) && plan(s, 'PRICES', (p) => p.length <= 7) },
      ],
      bad: [
        { says: 'Nila looks at all twenty books on the shelf', test: (s) => plan(s, 'ENDS', walks(20)) && right(s, 'ENDS', (b, a) => b.title.endsWith(a.end)) },
        { says: 'it does not help', share: 0.75, because: calm, test: (s) => Boolean(at(s, 'ENDS')?.plan[0].walk) },
      ],
    },
    hash: {
      good: [
        { says: 'Nila opens only that one', test: (s) => plan(s, 'TITLE', (p, a) => p.length === 2 && p[0].place === `d:${drawerOf(a.title)}`) && right(s, 'TITLE', byTitle) },
        { says: 'the rule always gives the same drawer', test: (s) => s.boxes('drawers').every((d) => d.books.every((b) => drawerOf(b.title) === d.name)) && s.waiting <= 1 },
      ],
      bad: [
        { says: 'the drawers stay closed, and Nila looks at all twenty books', test: (s) => plan(s, 'FROM', walks(20)) && right(s, 'FROM', (b, a) => b.title[0] >= a.from && b.title[0] <= a.to) },
        { says: 'the database reads all twenty rows', share: 0.75, because: calm, test: (s) => Boolean(at(s, 'FROM')?.plan[0].walk) },
      ],
    },
    words: {
      good: [
        { says: 'Nila takes only those books', test: (s) => plan(s, 'WORD', (p, a) => p[0].place === `x:words:${a.word}` && shelf(p).length === p.length - 1 && p.length <= 6) && right(s, 'WORD', (b, a) => b.words.includes(a.word)) },
        { says: 'One look at the list', share: 0.4, because: calm, test: (s) => at(s, 'WORD')?.plan.filter((x) => x.place.startsWith('x:')).length === 1 },
      ],
      bad: [
        { says: 'That is six places for one book', test: (s) => plan(s, 'NEW', (p) => p.length === 6 && p.every((x) => x.pen) && p.filter((x) => x.place.startsWith('x:words')).length === 5) },
        { says: 'the next people wait', share: 0.3, because: 'the line starts while a new book is written', test: (s) => Boolean(at(s, 'NEW')) && s.waiting >= 1 },
      ],
    },
    clustered: {
      good: [
        { says: 'the books themselves stand in ABC order', test: (s) => ordered(s.racks.flatMap((r) => r.books.map((b) => b.title))) && !s.notebooks.length },
        { says: 'Nila goes to that rack, and they stand side by side', test: (s) => plan(s, 'FROM', (p, a) => { const r = s.racks[+p[0].place.split(':')[2]].books.map((b) => b.title); const seen = p.slice(1).map((x) => r.indexOf(x.place.slice(2))); return seen.every((n, i) => n === seen[0] + i) && seen.length === r.filter((t) => t[0] >= a.from && t[0] <= a.to).length }) },
      ],
      bad: [
        { says: 'Nila moves half of the books to an empty rack', test: (s) => plan(s, 'NEW', (p) => p.filter((x) => x.moving).length === FULL / 2) },
        { says: 'Only then is there space', test: (s) => s.racks.every((r) => r.books.length <= FULL && ordered(r.books.map((b) => b.title))) },
        { says: 'It must stand between Lamp and Moon', test: (s) => { const all = [...s.racks].filter((r) => r.from).sort((a, b) => (a.from < b.from ? -1 : 1)).flatMap((r) => r.books.map((b) => b.title)); return !all.includes('Leaf') || (all[all.indexOf('Leaf') - 1] === 'Lamp' && all[all.indexOf('Leaf') + 1] === 'Moon') } },
        { says: 'the next people wait', share: 0.18, because: 'after the move, the others are helped quickly', test: (s) => Boolean(at(s, 'NEW')) && s.waiting >= 1 },
      ],
    },
    composite: {
      good: [
        { says: 'the lines that fit are right on top', test: (s) => plan(s, 'PAIR', (p, a) => { const page = s.pages('pairs').find((x) => x.name === a.writer).lines.map((l) => `l:pairs:${l.id}`); return p.filter((x) => x.place.startsWith('l:')).every((x, i) => page[i] === x.place) }) },
        { says: 'on it the prices in order', test: (s) => s.pages('pairs').every((p) => ordered(p.lines.map((l) => l.price))) && right(s, 'PAIR', (b, a) => b.writer === a.writer && b.price <= a.to) },
      ],
      bad: [
        { says: 'Nila looks at all twenty books', test: (s) => plan(s, 'PRICES', walks(20)) && right(s, 'PRICES', (b, a) => b.price <= a.to) },
        { says: 'the cheap books are on different pages', test: (s) => s.pages('pairs').filter((p) => p.lines[0].price <= 50).length >= 3 },
        { says: 'the database reads all twenty rows', share: 0.75, because: calm, test: (s) => Boolean(at(s, 'PRICES')?.plan[0].walk) },
      ],
    },
    covering: {
      good: [
        { says: 'Nila does not go to the shelf at all', test: (s) => plan(s, 'COST', (p) => p.length === 2 && !shelf(p).length) },
        { says: 'the answer is already there', test: (s) => !s.last?.reply || s.last.reply.price === s.books.find((b) => b.title === s.last.ask.title).price },
      ],
      bad: [
        { says: 'Each new price must be written in two places', test: (s) => plan(s, 'REPRICE', (p) => p.length === 2 && p.every((x) => x.pen) && shelf(p).length === 1) },
        { says: 'the prices change all day', share: 0.4, because: 'others only ask for a price', test: (s) => Boolean(at(s, 'REPRICE')) },
        { says: 'the others wait longer', share: 0.2, because: 'the line starts while a price is written', test: (s) => Boolean(at(s, 'REPRICE')) && s.waiting >= 1 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|databases?|tables?|rows?|columns?|index(es)?|entry|entries|buckets?|apps?|websites?|sites?|values?|hash|query|queries|disk)\b/i,
    shop: /\b(Nila|notebooks?|shop|shel(f|ves)|racks?|drawers?|kadai|people|person|vandhavangaluku)\b/i,
  },
}
