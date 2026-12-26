// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const [one, two] = [0, 1]
const wrong = (s, i) => s.shops[i].board - s.shops[i].truth
const right = (s) => s.shops.every((x) => x.board === x.truth)
const onlyHelpers = (s) => s.asks === 0 && s.empty === 0 // nobody from a shop walks
const quick = (s) => s.lateBy !== null && s.lateBy < 3.5
const told = (s) => s.shops.every((x) => x.board > 0)

export const claims = {
  steps: [
    [
      { says: 'somebody from each shop walks to the market office, again and again', from: 18, test: (s) => s.asks >= 9 && s.walks === 0 },
      { says: 'Most answers are “Not yet”', from: 15, test: (s) => s.empty > (s.asks - 3) / 2 },
      { says: 'its boxes stand in the sun until the shop asks again', from: 5, share: 0.4, because: 'between two lorries the place is empty', test: (s) => s.shops.some((x) => x.news.length) },
    ],
    [
      { says: 'a helper from the office takes a note and knocks at that shop', from: 1.6, share: 0.8, because: 'between two lorries the helpers rest', test: (s) => s.shops.some((x) => x.helper.at !== 'office') },
      { says: 'The shop says “OK”', from: 6, test: (s) => s.noOk === 0 && s.done >= 1 },
      { says: 'Nobody walks for nothing any more.', test: onlyHelpers },
      { says: 'the payment server sends a request to that address', from: 12, test: (s) => told(s) && s.walks <= s.came },
    ],
    [
      { says: 'goes back without an “OK”', from: 8, test: (s) => s.noOk >= 1 && s.shops.every((x) => x.helper.got !== 'ok') },
      { says: 'the same boxes are on the board again and again', from: 17, test: (s) => wrong(s, one) > 0 && s.twice > 0 },
      { says: 'the same payment is in the list again and again', from: 20, test: (s) => wrong(s, one) > 0 && wrong(s, two) > 0 },
    ],
    [
      { says: 'say “OK” at once', test: (s) => s.noOk === 0 && s.shops.every((x) => x.helper.at !== 'door' || x.helper.left < 0.7) },
      { says: 'put the note on a nail', from: 8, share: 0.5, because: 'after a rush the shops finish the work, and the nail is empty', test: (s) => s.shops.some((x) => x.nail.length > 0) },
      { says: 'one note after the other', from: 11, test: (s) => s.shops.every((x) => !x.job || x.job.news.length === 1) && s.done >= 1 },
      { says: 'The boxes are on the board only once.', test: (s) => s.twice === 0 && right(s) },
    ],
    [
      { says: 'Shop 2 closes for some time.', from: 3.1, share: 0.3, because: 'later it opens again', test: (s) => !s.shops[two].open && s.shops[two].news.length > 0 },
      { says: 'The helper stands at a closed door and goes back.', from: 8, test: (s) => s.shut >= 1 },
      { says: 'After each closed door, the rest is longer.', from: 19.5, test: (s) => s.shops[two].rests.length >= 2 && s.shops[two].rests.every((r, i, all) => !i || all[i - 1].id !== r.id || r.long > all[i - 1].long + 2) },
      { says: 'the office keeps the note', test: (s) => s.lost === 0 && s.shops.every((x) => !x.forgotten) },
      { says: 'When the shop opens, all its news still comes.', from: 20, share: 0.4, because: 'the newest news is still on its way, and the shop closes again later', test: (s) => s.shops[two].open && s.shops[two].news.length <= 1 && s.shops[two].board > 0 && s.shops[two].board === s.shops[two].truth },
    ],
    [
      { says: 'Sometimes the helper does not hear the “OK”', from: 7, test: (s) => s.noOk >= 1 && s.shut === 0 },
      { says: 'Shop 1 writes the same boxes on its board once more, and that is wrong', from: 13, test: (s) => wrong(s, one) > 0 },
      { says: 'It says “OK” and writes nothing.', from: 15, test: (s) => s.known >= 1 && wrong(s, two) === 0 },
    ],
    [
      { says: 'Here a cheat brings fake notes', from: 6, share: 0.7, because: 'the cheat rests between two tries', test: (s) => s.shops.some((x) => x.cheat.at !== 'away') },
      { says: 'Shop 1 believes them, and its board is wrong', from: 9, test: (s) => wrong(s, one) > 0 && s.fooled > 0 },
      { says: 'Shop 2 looks for the mark, and sends the cheat away', from: 9, test: (s) => s.caught > 0 && wrong(s, two) === 0 },
    ],
    [
      { says: 'lorries come all day', from: 3, test: (s) => Math.min(...s.shops.map((x) => x.since)) < 3.2 },
      { says: 'No shop walks to the office to ask.', test: onlyHelpers },
      { says: 'Each shop hears only its own news.', from: 12, test: (s) => told(s) && right(s) && s.lost === 0 },
    ],
  ],
  types: {
    full: {
      good: [
        { says: 'The helper walks once for each note, and the shop never has to walk.', test: (s) => s.walks <= s.came && s.asks === 0 && s.noOk === 0 },
        { says: 'The board stays right.', test: right },
        { says: 'Lorries come one after the other today.', from: 10, test: (s) => s.done >= s.time / 4.1 - 2 && quick(s) },
      ],
      bad: [
        { says: 'one bad box is thrown away', from: 3, test: (s) => s.shops[one].news.every((n) => n.changed || s.time - n.at < 1.2) && s.came > 0 },
        { says: 'there are too many boxes on its board', from: 7, test: (s) => s.wrong > 0 },
        { says: 'the message is already written, and it still says ₹200', test: (s) => s.shops[one].helper.news.every((n) => n.sent === 2) },
      ],
    },
    thin: {
      good: [
        { says: 'somebody from the shop walks to the office and asks', from: 6, test: (s) => s.asks >= 1 && s.asks <= s.walks },
        { says: 'the board is right', test: right },
        { says: 'one bad box is thrown away', from: 3, test: (s) => s.shops[one].news.every((n) => n.changed || s.time - n.at < 1.2) && s.came > 0 },
      ],
      bad: [
        { says: 'For each note, somebody from the shop must also walk to the office.', from: 8, test: (s) => s.asks >= s.done && s.asks >= 1 },
        { says: 'the notes on the nail grow and grow', from: 20, share: 0.9, because: 'at first the shop still takes the last one off now and then', test: (s) => s.shops[one].nail.length >= 1 + Math.floor(s.time / 40) },
      ],
    },
    batch: {
      good: [
        { says: 'the helper brings all of them together', from: 6, share: 0.35, because: 'then the helper walks back, and waits for new notes', test: (s) => s.shops[one].helper.news.length >= 5 },
        { says: 'A few walks are enough for a lot of news.', from: 12, test: (s) => s.done >= s.walks * 3 && s.done >= 6 },
      ],
      bad: [
        { says: 'So the boxes stand in the sun', from: 1.3, share: 0.7, because: 'the helper takes the notes of all of them from time to time', test: (s) => s.shops[one].news.some((n) => !n.known && !n.taken) },
        { says: 'their notes lie in the office for a long time', from: 18, test: (s) => s.lateBy > 8 },
      ],
    },
    ask: {
      good: [
        { says: 'The shop says yes or no at once, so no lorry waits long.', from: 8, test: (s) => s.lost === 0 && s.lateBy < 4.5 },
        { says: 'The lorry waits at the gate for the answer.', from: 1.3, share: 0.6, because: 'after the answer it goes', test: (s) => s.shops[one].news.length > 0 },
      ],
      bad: [
        { says: 'goes back without an answer', from: 13, test: (s) => s.noOk >= 1 },
        { says: 'Then the lorry drives away, and the shop gets nothing.', from: 9, test: (s) => s.lost >= 1 && s.lost >= s.done && s.shops[one].drove >= s.lost + s.done - 1 && s.shops[one].board < s.came },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|apps?|requests?|messages?|payments?|paid|programs?|screens?|websites?|web|internet|browsers?|webhooks?|signature|event|data|HTTP)\b/i,
    shop: /\b(shops?|office|lorry|lorries|helpers?|boxes|box|board|notes?|knocks?|doors?|nail|cheat|market|kadai|yemaathukaarar)\b/i,
  },
}
