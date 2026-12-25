// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const back = (s) => s.back.workers.some((w) => w.busy) || s.back.queue.length > 0
const calm = (s) => s.lost === 0 && s.wrong === 0
const quick = (s, most) => s.averageTime !== null && s.averageTime < most
const served = (s, most) => s.seats.every((x) => x.phase !== 'wait' || s.time - x.since < most) // nobody sits there for long
const said = (s, what) => s.seats.filter((x) => x.answer?.what === what)

export const claims = {
  steps: [
    [
      { says: 'While they are away, the others just sit.', test: (s) => s.trips.length === 0 && s.looks === 0 && s.seats.every((x) => ['empty', 'sit', 'wait', 'got', 'no', 'leave'].includes(x.phase)) },
      { says: 'While they are away, the others just sit.', from: 3, share: 0.8, because: 'now and then a new customer has just come', test: (s) => s.seats.filter((x) => x.phase === 'wait' && x.i !== s.solo.seat).length >= 1 },
      { says: 'Some give up and leave.', from: 12, test: (s) => s.lost > 0 },
    ],
    [
      { says: 'each customer gets a salesperson', test: (s) => !s.solo && s.seats.length === 3 },
      { says: 'Everyone gets a box, and nobody gives up.', from: 6, test: (s) => calm(s) && s.done > 0 && quick(s, 5) && served(s, 6) },
      { says: 'A small basket on a rope runs between them.', from: 3, share: 0.6, because: 'the basket rests while a box is handed over', test: (s) => s.trips.length > 0 },
    ],
    [
      { says: 'The basket does not move. The back room is not even asked.', test: (s) => s.trips.length === 0 && s.asked === 0 && !back(s) },
      { says: 'shows it at once', from: 3, test: (s) => quick(s, 1) && s.looks > 0 },
    ],
    [
      { says: 'Only the back room knows.', test: (s) => s.asked === 0 || s.done <= s.asked },
      { says: 'the box comes back', from: 6, test: (s) => calm(s) && s.done > 0 && quick(s, 5) },
      { says: 'While you wait, you can still look at other colours.', from: 5, test: (s) => s.looksWhileWaiting >= Math.floor(s.done / 2) && s.looksWhileWaiting > 0 },
    ],
    [
      { says: 'Only a complete slip goes into the basket, so no trip is wasted.', test: (s) => s.trips.every((r) => r.size !== null) && said(s, 'size').length === 0 && calm(s) },
      { says: 'forgets to say the size', from: 6, test: (s) => s.caught > 0 && s.seats.every((x) => x.phase !== 'fix' || x.i === 1) },
      { says: 'asks', share: 0.15, because: 'the question takes less than two seconds of each visit', test: (s) => s.seats[1].phase === 'fix' },
    ],
    [
      { says: 'The back room does not trust the slip.', test: (s) => s.wrong === 0 && s.lost === 0 && s.seats[2].box !== true },
      { says: 'It looks into its own book and says no.', from: 9, test: (s) => s.refused > 0 && said(s, 'unpaid').every((x) => x.i === 2) },
      { says: 'and says no', share: 0.2, because: 'the answer is read in less than two seconds, then a new customer comes', test: (s) => s.seats[2].phase === 'no' },
    ],
    [
      { says: 'The front is still open, and you can still look at every colour.', test: (s) => s.front.on },
      { says: 'the basket comes back empty', from: 11, test: (s) => s.lost > 0 },
      { says: 'The light goes out in the back room for some time.', share: 0.4, because: 'the light comes back later', test: (s) => !s.back.on && s.looksWhileWaiting > 0 },
      { says: 'you go home with nothing', test: (s) => s.back.on || s.trips.every((r) => ['go', 'back'].includes(r.phase)) },
    ],
    [
      { says: 'There are many fronts, but one back room sends all the boxes.', test: (s) => new Set(s.kinds).size === 3 && s.seats.length === 4 && s.back.workers.length === 1 && s.helpers.length === 0 && calm(s) },
      { says: 'one back room sends all the boxes', from: 6, test: (s) => s.done > 0 && quick(s, 6) && served(s, 8) },
    ],
  ],
  types: {
    together: {
      good: [
        { says: 'changes the sign in front and the shelf behind at the same moment', test: (s) => s.front.model === s.back.model },
        { says: 'whoever asks for it gets it', from: 6, test: (s) => calm(s) && s.done > 0 && quick(s, 5) },
        { says: 'When a new shoe comes', from: 10, test: (s) => s.customers > 0 && s.time > 8 },
      ],
      bad: [
        { says: 'the whole shop must close', share: 0.25, because: 'it opens again after the painting', test: (s) => !s.front.on && !s.back.on && s.trips.length === 0 },
        { says: 'everyone who comes gets nothing', from: 9, test: (s) => s.lost > 0 },
        { says: 'it is all one room', test: (s) => s.front.on === s.back.on },
      ],
    },
    separate: {
      good: [
        { says: 'Everyone still gets a box.', from: 6, test: (s) => calm(s) && s.done > 0 && quick(s, 5) },
        { says: 'The front gets a new colour, and the back room goes on working.', from: 7, test: (s) => s.front.look > 0 && s.back.on && s.back.form === 1 && s.front.form === 1 },
      ],
      bad: [
        { says: 'the back cannot read it', from: 12, test: (s) => s.lost > 0 },
        { says: 'The front still sends the old one', share: 0.4, because: 'later the front has the new slip too', test: (s) => s.front.form < s.back.form },
        { says: 'until the front has the new slip too', test: (s) => s.front.form === s.back.form || said(s, 'box').every((x) => x.phase !== 'wait') },
      ],
    },
    helper: {
      good: [
        { says: 'each kind has a helper of its own at the wall', test: (s) => s.helpers.length === 2 && s.trips.every((r) => r.helper === (r.seat < 2 ? 0 : 1)) },
        { says: 'packs just what these customers need', from: 8, test: (s) => calm(s) && s.done > 0 && quick(s, 8) },
      ],
      bad: [
        { says: 'schools get the old price', from: 13, test: (s) => s.wrong > 0 },
        { says: 'Nobody told the helper for schools.', share: 0.45, because: 'in the end somebody remembers', test: (s) => s.helpers[0].price === s.back.price && s.helpers[1].price !== s.back.price },
        { says: 'the helper for families hears it at once', test: (s) => s.helpers[0].price === s.back.price && said(s, 'box').every((x) => !x.answer.old || x.i >= 2) },
      ],
    },
    rented: {
      good: [
        { says: 'everyone gets a box quickly', from: 5, test: (s) => calm(s) && s.done > 0 && quick(s, 4) && s.back.queue.length <= 1 },
        { says: 'a big store that other shops use too', from: 2, share: 0.9, because: 'their baskets come one after the other', test: (s) => s.trips.some((r) => r.seat < 0) },
      ],
      bad: [
        { says: 'The rented store does not do that', from: 9, test: (s) => s.lost > 0 && s.done > s.lost },
        { says: 'One customer in three wants a name on the shoe.', test: (s) => s.seats.every((x) => !x.wish || x.wish.print === (x.who % 3 === 1)) },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|phones?|laptops?|tablets?|apps?|requests?|backends?|frontends?|programs?|screens?|websites?|internet|projects?|databases?)\b/i,
    shop: /\b(seats?|baskets?|ropes?|salespersons?|salesperson|back room|wall|slips?|helpers?|stalls?|vans?|koodai|kayiru|suvar|kadai|store room)\b/i,
  },
}
