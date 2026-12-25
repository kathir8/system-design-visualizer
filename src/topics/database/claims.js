// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
import { FAMILY, LIVES } from './sim.js'

const asks = (s, what) => s.people.filter((p) => p.ask.do === what)
const answers = (s, what) => asks(s, what).filter((p) => p.reply)
const calm = (s) => s.queue.length <= 1
const long = (s) => s.queue.length >= 3
const full = (o) => o.name && o.dress && typeof o.size === 'number'
const desk = (s) => s.desks[0]
const onePen = (s) => { const pens = s.desks.filter((d) => d.who && d.stage === 'write' && d.pen).map((d) => d.pen); return new Set(pens).size === pens.length }
const seen = (s) => new Set(s.desks.flatMap((d) => (d.who ? d.looks.slice(0, d.at + 1) : [])))

export const claims = {
  steps: [
    [
      { says: 'In the night the tailor forgets everything.', test: (s) => s.batch === 0 || s.lines.length === 0 },
      { says: 'Next day people ask for their dress, and go home with nothing.', from: 19, test: (s) => s.lost >= 3 && answers(s, 'find').every((p) => !p.reply.ok) },
      { says: 'keeps it all in the head', test: (s) => answers(s, 'give').every((p) => s.batch > 0 || s.lines.some((o) => o.no === p.ask.no)) },
    ],
    [
      { says: 'Nothing is forgotten any more.', test: (s) => s.lost === 0 && s.lines.length === 8 },
      { says: 'the tailor looks at slip after slip', from: 20, share: 0.97, because: 'now and then the right slips are on top', test: (s) => s.averageLooks > 2 },
      { says: 'The line gets long.', from: 18, share: 0.97, because: 'the line moves when one person is done', test: long },
    ],
    [
      { says: 'You say your number, and the tailor goes straight to that line.', test: (s) => s.looked.every((n) => n === 1) && answers(s, 'find').every((p) => p.reply.ok) },
      { says: 'Every order is one line with its own number.', test: (s) => new Set(s.lines.map((o) => o.no)).size === s.lines.length && calm(s) },
    ],
    [
      { says: 'picks only the lines that fit', test: (s) => !desk(s).who || desk(s).hits.every((h) => { const o = s.lines.find((l) => `line:${l.no}` === h); return o[desk(s).who.ask.by] === desk(s).who.ask.value }) },
      { says: 'The tailor goes down the page', test: (s) => !desk(s).who || desk(s).looks.length === 8 },
      { says: 'The others stay where they are.', test: (s) => s.lines.length === 8 && answers(s, 'ask').every((p) => p.reply.lines > 0 && p.reply.lines < 8) },
    ],
    [
      { says: 'so he is sent away', from: 8, test: (s) => s.refused > 0 && answers(s, 'add').every((p) => p.reply.ok === Boolean(p.ask.name && typeof p.ask.size === 'number')) },
      { says: 'So every line in the register is complete.', test: (s) => s.lines.every(full) },
      { says: 'They come again with the right words.', from: 17, test: (s) => ['Ravi', 'Anu'].every((name) => s.lines.some((o) => o.no > 5 && o.name === name)) },
    ],
    [
      { says: 'So nothing gets lost.', test: (s) => s.lines.every((o) => o.many === 1 + (s.changes[o.no] ?? 0)) },
      { says: 'only one of them can change a line at a time', test: onePen },
      { says: 'The other one waits', share: 0.2, because: 'the rest of the time they come, talk, write and go', test: (s) => s.desks.some((d) => d.who && d.stage === 'pen') },
      { says: 'come at the same moment', test: (s) => s.people.length < 2 || (s.people[0].began === s.people[1].began && s.people[0].ask.no === s.people[1].ask.no) },
    ],
    [
      { says: 'every finished line is still there', test: (s) => s.confirmed.every((no) => s.lines.some((o) => o.no === no)) },
      { says: 'The line that was only half written does not count.', test: (s) => s.lines.length === s.confirmed.length && s.lines.every(full) },
      { says: 'the light goes out', from: 12, test: (s) => s.nights > 0 && (s.dark === 0 || s.desks.some((d) => d.crossed)) },
      { says: 'the tailor writes it from the start', from: 19, test: (s) => s.rewritten.length >= s.nights - 1 && s.rewritten.length > 0 && s.rewritten.every((r) => r.seconds > s.write - 0.05 && s.confirmed.includes(r.no)) },
      { says: 'The person says the order again', test: (s) => s.desks.every((d) => !d.again || d.stage !== 'talk' || !s.lines.some((o) => o.no === d.no)) },
    ],
    [
      { says: 'Everyone gets an answer in a short time.', from: 6, test: (s) => s.lost + s.refused === 0 && s.done > 0 && s.averageTime < 6.5 },
      { says: 'The line is long, but it moves fast.', from: 9, test: (s) => s.queue.length >= 3 && s.averageTime < 6.5 },
      { says: 'the whole street wants new clothes', from: 9, test: (s) => s.people.filter((p) => p.phase !== 'out').length >= 6 },
      { says: 'all go to the same register', test: (s) => s.looking.every((id) => s.lines.some((o) => `line:${o.no}` === id)) && answers(s, 'add').every((p) => s.lines.some((o) => o.no === p.reply.no && o.name === p.ask.name)) && answers(s, 'newest').every((p) => p.reply.newest.no <= s.lines.length && p.reply.newest.no > s.lines.length - 5 && p.reply.newest.name === s.lines.find((o) => o.no === p.reply.newest.no).name) },
    ],
  ],
  types: {
    relational: {
      good: [
        { says: 'There are two pages: one for orders, one for people.', from: 5, test: (s) => calm(s) && s.averageTime < 5.5 },
        { says: 'The street of Meena is written only once.', test: (s) => s.lines.every((o) => o.street === undefined) && s.lines.filter((o) => o.name === 'Meena').length === 2 },
        { says: 'all her dresses go to the new street', from: 12, test: (s) => s.wrong === 0 && s.done > 0 && answers(s, 'where').every((p) => p.reply.ok) },
      ],
      bad: [
        { says: 'So the tailor first draws a new column for everyone, and the line waits.', from: 10, share: 0.4, because: 'between two wishes the tailor also answers people', test: (s) => desk(s).who && desk(s).stage === 'draw' && s.queue.length > 0 },
        { says: 'Most boxes in it stay empty.', test: (s) => s.columns.every((c) => s.page.filter((o) => o.extra === c).length <= 1) },
      ],
    },
    document: {
      good: [
        { says: 'Each new order goes in at once.', from: 5, test: (s) => s.lost + s.refused === 0 && calm(s) && s.averageTime < 6 && !s.desks[0].draw },
        { says: 'some have no extra note', test: (s) => { const kinds = new Set(s.lines.slice(-6).map((o) => o.extra)); return kinds.has(null) && kinds.size >= 3 } },
      ],
      bad: [
        { says: 'that dress goes to the wrong street', from: 12, test: (s) => s.wrong > 0 },
        { says: 'until somebody corrects every folder', test: (s) => answers(s, 'repair').every(() => s.lines.filter((o) => o.name === 'Meena').every((o) => o.street === s.streetOf.Meena)) },
        { says: 'The tailor corrects only one folder.', test: (s) => answers(s, 'move').every(() => new Set(s.lines.filter((o) => o.name === 'Meena').map((o) => o.street)).size === 2) },
      ],
    },
    keyvalue: {
      good: [
        { says: 'Nobody looks into the other bags.', test: (s) => s.looked.every((n) => n === 1) },
        { says: 'Then a helper brings the next finished dress, and it hangs there.', test: (s) => s.hooks.filter((b) => b.gone).length <= 1 && answers(s, 'hang').every((p) => { const b = s.hooks[p.ask.hook - 1]; return b.colour === p.ask.colour && b.dress === p.ask.dress }) },
        { says: 'It takes only a moment.', from: 4, test: (s) => s.averageTime < 4 && calm(s) },
      ],
      bad: [
        { says: 'So the tailor opens bag after bag', from: 20, share: 0.95, because: 'now and then the right bag is one of the first', test: (s) => s.averageLooks > 2.5 },
        { says: 'the line gets long', from: 20, share: 0.95, because: 'the line moves when one person is done', test: long },
      ],
    },
    widecolumn: {
      good: [
        { says: 'Four people can give their orders at the same time', from: 6, share: 0.5, because: 'the rest of the time the last four go and the next four come', test: (s) => s.desks.every((d) => d.who) },
        { says: 'nobody waits long', from: 5, test: (s) => s.desks.every((d) => s.queue.filter((p) => p.desk === d.i).length <= 1) && s.averageTime < 6.5 },
        { says: 'So many people come', from: 3, share: 0.5, because: 'between two groups the next four are still outside', test: (s) => s.people.length >= 6 },
        { says: 'each street has its own notebook', test: (s) => s.notes.every((n, k) => n.every((o) => LIVES[k].includes(o.name))) && answers(s, 'note').every((p) => s.notes[p.ask.street].some((o) => o.no === p.ask.no)) },
      ],
      bad: [
        { says: 'a helper reads all four notebooks', test: (s) => !desk(s).who || desk(s).looks.length === s.notes.flat().length },
        { says: 'the next people wait', from: 14, test: (s) => s.queue.length >= 1 },
      ],
    },
    graph: {
      good: [
        { says: 'The other family is not even looked at.', test: (s) => { if (!desk(s).who) return true; const mine = new Set([...seen(s)].map((x) => x.slice(7))); const first = desk(s).who.ask.name; const five = ['Meena', 'Ravi', 'Latha', 'Anu', 'Kumar']; return [...mine].every((p) => five.includes(p) === five.includes(first)) } },
        { says: 'It is a wedding, and a whole family wants the same colour.', from: 9, test: (s) => calm(s) && s.averageTime < 7.5 },
        { says: 'follows the strings', test: (s) => { const l = desk(s).who ? desk(s).looks.map((x) => x.slice(7)) : []; return l.every((p, i) => i === 0 || FAMILY.strings.some(([a, b]) => (a === p && l.indexOf(b) < i && l.includes(b)) || (b === p && l.indexOf(a) < i && l.includes(a)))) } },
      ],
      bad: [
        { says: 'The tailor must go to every person on the wall.', test: (s) => !desk(s).who || desk(s).looks.length === Object.keys(FAMILY.people).length },
        { says: 'the next people wait', from: 14, test: (s) => s.queue.length >= 1 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|apps?|requests?|databases?|tables?|rows?|programs?|memory|files?|disk|query|SQL|machines?|documents?|fields?|values?|keys?|restart)\b/,
    shop: /\b(tailors?|register|slips?|notebooks?|folders?|tokens?|hooks?|bags?|strings?|kayiru|kayira|theru\w*|helpers?|raathiri|lines? of the page)\b/i,
  },
}
