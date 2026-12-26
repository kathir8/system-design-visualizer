// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const busy = (s) => s.staff.filter((w) => w.slip)
const quick = (s) => s.waitTime === null || s.waitTime < 4
const alone = (s) => { const ids = [...busy(s).map((w) => w.slip.id)]; return new Set(ids).size === ids.length }
const newest = (s) => s.ready.filter((r, k, all) => all.findIndex((x) => x.who === r.who) === k) // what each customer has now

export const claims = {
  steps: [
    [
      { says: 'waits until the photo is ready', from: 2, share: 0.75, because: 'between two photos the counter takes the next order', test: (s) => Boolean(s.desk?.waits) && s.staff[0].slip },
      { says: 'the line is long', from: 20, test: (s) => s.line.length >= 3 },
      { says: 'some people give up and go home', from: 20, test: (s) => s.gaveUp >= 1 },
    ],
    [
      { says: 'puts it in the tray, and says, “Come later.”', from: 4, test: (s) => s.count >= 1 && s.lost === 0 && quick(s) },
      { says: 'a worker takes one slip after the other', from: 10, test: (s) => s.done >= 1 && busy(s).length <= 1 },
      { says: 'The waiting line is called a message queue.', from: 2, share: 0.4, because: 'the worker is quick, and sometimes nothing has to wait', test: (s) => s.waiting > 0 },
    ],
    [
      { says: 'Selvi still takes each order quickly', test: quick },
      { says: 'the slips in the tray get more and more', from: 13, test: (s) => s.peak >= 5 },
      { says: 'The worker prints at the same speed as before.', from: 4, test: (s) => busy(s).length <= 1 && s.done <= s.time / 3.3 },
      { says: 'After the rush, the tray gets empty again.', from: 5, share: 0.2, because: 'then the next rush comes', test: (s) => s.waiting === 0 },
    ],
    [
      { says: 'nobody prints', from: 9, share: 0.25, because: 'the worker comes back after the meal', test: (s) => s.shut && busy(s).length === 0 && s.waiting > 0 },
      { says: 'Selvi still takes orders', test: quick },
      { says: 'No order is lost.', test: (s) => s.lost === 0 && s.done + s.tray.length + busy(s).length === s.count },
    ],
    [
      { says: 'the tray gets fuller', from: 16, test: (s) => s.peak >= 5 },
      { says: 'All three take from the same tray', from: 20, share: 0.75, because: 'sometimes the tray is empty, and somebody waits', test: (s) => busy(s).length === 3 },
      { says: 'each slip goes to only one of them', test: alone },
      { says: 'Now the tray gets empty.', from: 20, share: 0.4, because: 'the three need some time for all the old slips', test: (s) => s.waiting <= 1 },
    ],
    [
      { says: 'a worker takes the slip out of the tray', test: (s) => busy(s).every((w) => !s.tray.includes(w.slip)) },
      { says: 'Now the slip is gone too', from: 9, test: (s) => s.gone.length >= 1 && s.gone.every((g) => !s.tray.some((x) => x.id === g.id) && !s.ready.some((x) => x.id === g.id)) },
      { says: 'The customer gets nothing.', from: 9, test: (s) => s.lost === s.gone.length && s.lost >= 1 },
    ],
    [
      { says: 'the slip stays in the tray, with a clip on it', test: (s) => busy(s).every((w) => s.tray.includes(w.slip) && w.slip.clip) },
      { says: 'the clip comes off after a short time', from: 11, test: (s) => s.saved >= 1 },
      { says: 'the slip gets printed after all', from: 20, test: (s) => s.lost === 0 && s.count - s.done <= 5 },
    ],
    [
      { says: 'The worker tries, and puts it back.', from: 6, share: 0.2, because: 'most slips are good', test: (s) => s.tray.some((x) => x.tries > 0) },
      { says: 'after three tries, it goes into the other box', from: 20, test: (s) => s.odd.length >= 1 && s.odd.every((x) => x.bad && x.tries === 3) },
      { says: 'steal time from the good slips', from: 20, test: (s) => s.done >= 2 && s.ready.every((r) => !s.odd.some((x) => x.id === r.id)) },
    ],
    [
      { says: 'Many parents come at the same time.', from: 14, test: (s) => s.came >= 8 && s.peak >= 3 },
      { says: 'nobody stands in a long line', test: (s) => s.line.length <= 3 && quick(s) },
      { says: 'The photos come a little later', from: 9, test: (s) => s.done >= 1 && s.done <= s.count && s.lost === 0 },
    ],
  ],
  types: {
    plain: {
      good: [
        { says: 'Three workers print at the same time', from: 5, share: 0.4, because: 'between two groups of customers some of them rest', test: (s) => busy(s).length === 3 },
        { says: 'No slip waits long.', test: (s) => s.oldest() < 5 },
      ],
      bad: [
        { says: 'Then the old slip is ready last, and the customer gets 10.', from: 12, test: (s) => s.wrong >= 1 },
        { says: 'Worker 2 is quick, and is ready with 20 first.', from: 12, test: (s) => s.staff[1].did >= 1 && s.staff[1].speed < 1 && s.staff[0].speed > 2 },
        { says: 'the booking says 10', from: 12, share: 0.6, because: 'between the two, the new number is there for a moment', test: (s) => newest(s).length > 0 && newest(s)[0].part === 1 && newest(s)[0].old },
      ],
    },
    strict: {
      good: [
        { says: 'the second slip must wait until the first one is ready', test: (s) => busy(s).length <= 1 },
        { says: 'each customer gets the right number', from: 16, test: (s) => s.wrong === 0 && newest(s).some((r) => r.part === 2) && newest(s).slice(1).every((r) => r.part === 2) },
      ],
      bad: [
        { says: 'all small slips behind it must wait', from: 8, share: 0.4, because: 'later the small ones have their turn', test: (s) => s.waiting >= 1 && busy(s).some((w) => w.slip.work > 10) },
        { says: 'The other worker is free, but may not take the next slip.', from: 8, share: 0.5, because: 'after the big slip nothing has to wait for some time', test: (s) => s.waiting >= 1 && s.staff.some((w) => w.at === 'idle') },
      ],
    },
    first: {
      good: [
        { says: 'It goes before the slips that are already waiting', from: 12, test: (s) => s.started.some((x) => x.urgent && x.over) },
        { says: 'the photo is ready in time', test: (s) => s.oldest((x) => x.urgent) < 4.5 },
      ],
      bad: [
        { says: 'The worker only prints slips with a red corner.', test: (s) => s.staff[0].slip === null || s.staff[0].slip.urgent },
        { says: 'their turn does not come', from: 20, test: (s) => s.oldest((x) => !x.urgent) > 10 },
      ],
    },
    later: {
      good: [
        { says: 'The worker may take it only when the clock is empty and the photo is dry.', test: (s) => busy(s).every((w) => w.slip.due <= s.time) },
        { says: 'Then the work starts at once.', from: 12, test: (s) => s.started.length > 0 && s.started.every((x) => x.late < 0.6) },
      ],
      bad: [
        { says: 'Today all slips have the same time on the clock.', test: (s) => s.tray.every((x) => Math.abs(x.due / 20 - Math.round(x.due / 20)) < 1e-6) },
        { says: 'there is only one worker', test: (s) => s.staff.length === 1 },
        { says: 'The last one starts late.', from: 20, share: 0.8, because: 'the first ones start in time', test: (s) => Math.max(0, ...s.started.map((x) => x.late), s.time - Math.min(s.time, ...s.tray.filter((x) => !x.clip).map((x) => x.due))) > 5 },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|apps?|requests?|messages?|queues?|programs?|screens?|websites?|web|internet|tickets?|bookings?|seats?|ack|acknowledgement|locks?|mails?|data)\b/i,
    shop: /\b(shops?|photos?|counters?|trays?|slips?|clips?|print|prints|printed|customers?|box|Selvi|kadai)\b/i,
  },
}
