// For every step and every type: a sentence from the text, and the proof that the picture shows it.
// `npm run check` watches each scene for 90 seconds, three times. A claim that is not true all the time says why.
import { INSIDE, LINE } from './sim.js'

const PRINTING = 0
const PHOTOS = 2
const GAMES = 2

const lines = (s) => s.books.flat()
const mine = (s) => s.orders.filter((o) => o.who.kind === 'student')
const walking = ['out', 'line', 'buy', 'back']
const nobodyWalks = (s) => mine(s).every((o) => o.helped) // the students stay on their side
const rightRoom = (s) => s.orders.every((o) => !['queue', 'work'].includes(o.phase) || s.kindAt(o.place) === o.need)
const oneAtDesk = (s) => s.orders.filter((o) => o.phase === 'desk').length <= 1
const throughDesk = (s) => s.book.length === s.rooms.reduce((n, r) => n + r.sent, 0) // written down at the desk, then sent in
const roadClosed = (s) => s.orders.every((o) => !['hand', 'yard', 'give', 'look', 'out', 'line', 'back', 'take', 'home'].includes(o.phase) || s.isClosed(o))
const openInside = (s) => s.orders.every((o) => !['in', 'queue', 'work', 'ret'].includes(o.phase) || !s.isClosed(o))
const made = (s) => s.rooms.map((r) => r.made)
const sent = (s) => s.rooms.map((r) => r.sent)
const spread = (list) => Math.max(...list) - Math.min(...list)
const served = (s) => s.lost === 0 && s.orders.every((o) => !o.failed)
const empty = (s) => s.keeper === null

export const claims = {
  viewWords: {
    shop: /\b(shops?|kadai|rooms?|hostel|desk|helpers?|boxe?s?|slips?|roads?|doors?|kadhavu\w*|Mani|Selvi|Latha|Guru)\b/i,
    computer: /\b(servers?|requests?|prox(y|ies)|websites?|phones?|network|internet|HTTPS|address(es)?|apps?)\b/i,
  },
  steps: [
    [
      { says: 'each of them walks to a shop across the road', test: (s) => !s.helper && s.orders.every((o) => !o.helped) },
      { says: 'Every shop writes the room number and the thing in its book.', test: (s) => lines(s).every((l) => l.room >= 1 && l.thing) && lines(s).length === s.done + s.orders.filter((o) => o.phase === 'back').length },
      { says: 'Soon every shop knows what each room buys.', from: 15, test: (s) => s.books.every((b) => new Set(b.map((l) => l.room)).size === 3) },
    ],
    [
      { says: 'He walks to the shop and brings the thing back.', test: (s) => nobodyWalks(s) && s.orders.filter((o) => walking.includes(o.phase)).length <= 1 && s.orders.every((o) => !walking.includes(o.phase) || o === s.carrying) },
      { says: 'The shops write only “Mani” in their books.', test: (s) => lines(s).every((l) => l.by === 'mani') && s.walks - lines(s).length <= 1 },
      { says: 'No shop knows which room asked.', test: (s) => s.roomLines === 0 && s.lost === 0 },
    ],
    [
      { says: 'no game shop', test: (s) => s.books[GAMES].length === 0 && s.orders.every((o) => o.need !== GAMES || !walking.includes(o.phase)) },
      { says: 'A slip for the game shop goes back, and that student gets nothing.', from: 10, test: (s) => s.lost >= 1 && s.orders.every((o) => o.failed === (o.no && o.need === GAMES)) },
      { says: 'All other slips go out as before.', from: 15, test: (s) => s.done > s.lost && s.askers.every((a) => !a.has || a.has.got === (a.has.need !== GAMES)) },
    ],
    [
      { says: 'Each room has its own door to the road.', test: (s) => !s.desk && s.rooms.length === 3 },
      { says: 'Today printing and binding changed places.', test: (s) => s.kindAt(0) === 1 && s.kindAt(1) === 0 && s.kindAt(2) === 2 },
      { says: 'still go to the old doors', test: (s) => s.orders.every((o) => o.place === o.need) },
      { says: 'many go home with nothing', from: 10, test: (s) => s.lost > s.done && made(s)[0] + made(s)[1] === 0 && s.askers.every((a) => !a.has || a.has.got === (a.has.need === PHOTOS)) },
    ],
    [
      { says: 'She takes every order and sends it to the right room.', test: (s) => rightRoom(s) && oneAtDesk(s) && throughDesk(s) },
      { says: 'The rooms change places again.', from: 8, test: (s) => s.time - s.movedAt < 13 },
      { says: 'They tell only Selvi, and she changes her list.', test: (s) => s.list.every((place, kind) => s.at[kind] === place) },
      { says: 'Nobody outside notices, and everyone gets their work.', test: served },
    ],
    [
      { says: 'So every order comes in a locked box.', test: roadClosed },
      { says: 'opens every box at her desk', test: (s) => s.orders.every((o) => o.phase !== 'desk' || o.t < 0.5 || !s.isClosed(o)) && oneAtDesk(s) },
      { says: 'The rooms get an open slip and only do their work.', test: (s) => openInside(s) && rightRoom(s) && s.orders.every((o) => o.phase !== 'work' || o.need4 === 1.3) },
      { says: 'The finished work goes out in a locked box again.', test: (s) => served(s) && s.orders.every((o) => !o.got || o.phase !== 'back' || s.isClosed(o)) },
    ],
    [
      { says: 'Follow one locked box.', test: (s) => s.orders.length <= 1 && roadClosed(s) },
      { says: 'A student gives it to Mani, and Mani gives it to Selvi.', test: (s) => nobodyWalks(s) && s.orders.every((o) => !walking.includes(o.phase) || s.carrying === o) && throughDesk(s) },
      { says: 'the shop never sees which student asked', from: 8, test: (s) => s.book.length > 0 && s.book.every((l) => l.room === null && l.by === 'mani') },
      { says: 'Selvi works for the shop, so Mani never sees which room did the work.', test: (s) => openInside(s) && rightRoom(s) && s.orders.every((o) => !['in', 'queue', 'work', 'ret'].includes(o.phase) || o.helped) },
    ],
    [
      { says: 'nobody can reach them without her', test: (s) => !empty(s) || s.orders.every((o) => !INSIDE.includes(o.phase) || o.phase === 'drop') },
      { says: 'so people go home with nothing', from: 8, test: (s) => s.lost >= 3 && s.orders.every((o) => !o.failed || ['drop', 'back', 'home'].includes(o.phase)) },
      { says: 'Then her friend Latha sits down at the desk, and the orders move again.', test: (s) => s.keeper !== 'latha' || s.time - s.round < 14.5 || s.orders.every((o) => !o.failed) },
      { says: 'When Selvi is back, Latha rests.', test: (s) => (s.keeper === 'selvi') === (s.time - s.round < 3 || s.time - s.round >= 20) || s.time < 0.1 },
    ],
    [
      { says: 'many more people come from the town', test: (s) => s.askers.length > 10 && s.orders.length <= s.askers.length },
      { says: 'Everyone goes to the same desk.', test: (s) => rightRoom(s) && oneAtDesk(s) && throughDesk(s) && roadClosed(s) },
      { says: 'all three rooms are busy', from: 10, share: 0.9, because: 'a room is empty for the moment between one slip and the next', test: (s) => s.rooms.every((r) => r.busy) },
      { says: 'nobody goes home without their work', test: served },
    ],
  ],
  types: {
    named: {
      good: [
        { says: 'so she may use the game shop', from: 5, test: (s) => s.books[GAMES].length >= 1 && s.orders.every((o) => o.need !== GAMES || o.who.i === 0 || !walking.includes(o.phase)) },
        { says: 'When Bala asks for the game shop, he gets nothing.', from: 8, test: (s) => s.lost >= 1 && s.orders.every((o) => o.failed === (o.no && o.who.i === 1 && o.need === GAMES)) },
        { says: 'All other slips go out, and those students get their things.', from: 15, test: (s) => s.done >= 2 && s.askers.every((a) => !a.has || a.has.got === !(a.i === 1 && a.has.need === GAMES)) },
      ],
      bad: [
        { says: 'He walks out to the shops himself, also to the game shop.', from: 12, test: (s) => s.books[GAMES].length >= 1 && s.books[GAMES].every((l) => l.room === 4) && mine(s).every((o) => o.helped === (o.who.i !== 3)) },
        { says: 'The shops write his room number in their books.', from: 12, test: (s) => s.roomLines >= 1 && lines(s).every((l) => l.room === 4 || l.by === 'mani') },
      ],
    },
    gate: {
      good: [
        { says: 'He stops every student, takes the slip and goes for them.', test: (s) => nobodyWalks(s) && lines(s).every((l) => l.by === 'gate' && l.room === null) },
        { says: 'Mani goes for him too', from: 20, test: (s) => s.lost === 0 && s.askers[3].k + (s.askers[3].order ? 1 : 0) >= 1 },
      ],
      bad: [
        { says: 'today every slip is in a locked box, and only the shop name is written outside', test: (s) => s.orders.every((o) => o.phase === 'buy' || s.isClosed(o)) },
        { says: 'Mani cannot see what is inside.', test: (s) => s.lost === 0 && s.orders.every((o) => !o.no) },
        { says: 'So he brings chips into the hostel', from: 15, test: (s) => s.books[0].some((l) => l.thing === 'chips') && s.done >= 2 },
      ],
    },
    closed: {
      good: [
        { says: 'Mani carries the box and never opens it.', test: (s) => nobodyWalks(s) && s.orders.every((o) => o.phase === 'buy' || s.isClosed(o)) },
        { says: 'The shop opens it and sends a locked box back.', test: (s) => s.lost === 0 && s.orders.every((o) => (o.phase === 'buy') === !s.isClosed(o)) },
      ],
      bad: [
        { says: 'all three students want the same exam paper', test: (s) => s.orders.every((o) => o.thing === 'paper') && lines(s).every((l) => l.thing === 'paper') },
        { says: 'He walks again and again for the same paper.', from: 15, test: (s) => s.walks >= 2 && s.walks >= s.time / 6 && s.walks - lines(s).length <= 1 && s.done <= s.walks },
      ],
    },
    open: {
      good: [
        { says: 'Anu only wants to see a price list. She sends Guru.', test: (s) => s.orders.every((o) => o.who.i === 0 && o.helped && o.thing === 'list') },
        { says: 'He tells the shop nothing about her, and he brings the list.', from: 8, test: (s) => lines(s).length >= 1 && lines(s).every((l) => l.by === 'guru' && l.room === null) && s.lost === 0 },
      ],
      bad: [
        { says: 'He reads every slip and writes it in his own book', test: (s) => s.notes.length === s.walks && s.notes.every((n) => n.room >= 1) },
        { says: 'The book gets full.', from: 20, test: (s) => s.notes.length >= 4 },
        { says: 'an ad paper into every thing he brings', test: (s) => s.orders.every((o) => !o.got || o.ad) && s.askers.every((a) => !a.has || a.has.ad) },
      ],
    },
    rooms: {
      good: [
        { says: 'Blue orders go to printing, yellow to binding and pink to photos.', test: (s) => rightRoom(s) && throughDesk(s) },
        { says: 'Selvi adds one line to her list, and the green orders go there.', from: 12, test: (s) => s.list.length === 4 && s.rooms.length === 4 && sent(s)[3] >= 1 },
        { says: 'The door to the road stays the same.', test: (s) => served(s) && s.desk && s.orders.every((o) => o.need < s.list.length && s.list.length <= s.rooms.length) },
      ],
      bad: [
        { says: 'Her list is old.', test: (s) => s.list[0] === s.at[1] && s.list[1] === s.at[0] },
        { says: 'She sends the blue and yellow orders to the wrong room', test: (s) => s.orders.every((o) => !['queue', 'work'].includes(o.phase) || (s.kindAt(o.place) === o.need) === (o.need === PHOTOS)) },
        { says: 'Only the pink ones are fine.', from: 10, test: (s) => s.lost > s.done && made(s)[0] + made(s)[1] === 0 && made(s)[PHOTOS] >= 1 },
      ],
    },
    share: {
      good: [
        { says: 'Selvi sends the orders to the rooms in turn, one, two, three.', test: (s) => spread(sent(s)) <= 1 && oneAtDesk(s) },
        { says: 'nobody waits long', test: (s) => s.waiting <= 1 && served(s) },
        { says: 'No room has too much work', test: (s) => [0, 1, 2].every((p) => s.load(p) <= 1) },
      ],
      bad: [
        { says: 'only one person can reach in at a time', test: (s) => s.rooms.every((r, i) => s.cup === i || !r.busy || r.busy.done === 0 || r.busy.done >= 2) },
        { says: 'every room waits at the cupboard', from: 15, share: 0.8, because: 'for a moment after a room is done, its next slip is still on the way', test: (s) => s.rooms.some((r, i) => r.busy && r.busy.done === 0 && s.cup !== i) },
        { says: 'The line at the desk grows', from: 20, test: (s) => s.waiting >= 3 && s.waiting <= LINE },
        { says: 'some people leave', from: 20, test: (s) => s.time < 40 || s.lost >= 2 },
      ],
    },
    copies: {
      good: [
        { says: 'After the first one, Selvi keeps a pile of copies at her desk', from: 8, test: (s) => s.pile.length === 1 && s.done > 1 },
        { says: 'The rooms have almost nothing to do.', from: 8, test: (s) => sent(s)[PRINTING] === 1 && s.rooms.every((r) => !r.busy) },
        { says: 'gives them out at once', test: (s) => s.orders.every((o) => !o.copied || !['in', 'queue', 'work'].includes(o.phase)) },
      ],
      bad: [
        { says: 'everybody wants a print of their own photo, and no two are the same', test: (s) => s.orders.every((o) => o.need === PHOTOS && o.photo === o.id) && new Set(s.pile).size === s.pile.length },
        { says: 'Selvi looks through her pile each time and finds nothing.', test: (s) => s.orders.every((o) => !o.copied && !s.pile.includes(o.photo) || ['pack', 'back'].includes(o.phase)) },
        { says: 'Every order still has to go to a room.', test: (s) => throughDesk(s) && s.done <= made(s)[PHOTOS] },
      ],
    },
    lock: {
      good: [
        { says: 'Every order comes in a locked box', test: roadClosed },
        { says: 'Selvi changes the one lock at her desk.', from: 8, test: (s) => s.locks >= 1 && s.desk && openInside(s) },
        { says: 'The three rooms go on working and notice nothing.', from: 5, share: 0.97, because: 'between two slips, all rooms can be empty for a blink', test: (s) => s.rooms.some((r) => r.busy) && served(s) },
      ],
      bad: [
        { says: 'Behind the desk every slip is open.', test: (s) => openInside(s) && roadClosed(s) },
        { says: 'he reads every slip that goes past him', test: (s) => s.read === s.orders.filter((o) => o.phase === 'in' && o.seen).length + sent(s).reduce((a, b) => a + b, 0) - s.orders.filter((o) => o.phase === 'in').length },
      ],
    },
  },
}
