// What the words of each scene say, and the proof that the picture shows it.
// `says` is copied from the English text. `test` must be true from `from` seconds until the end.
// A claim that is not true all the time has a `share` and says why in `because`.
// `s.log` holds what happened in this round, `s.clock` is the time in this round.
const at = (s, what) => s.log.filter((l) => l.what === what)
const served = (s) => s.lost === 0
const tables = (s) => s.tables
const free = (s) => s.slots.filter((t) => t?.phase === 'open' && !t.guest).length
const busy = (s, i) => Boolean(s.slots[i]?.guest)
// Every phone call came when the line was too long for the rule, and every new table after a ride.
const callsByRule = (s) => at(s, 'call').every((l) => l.line / l.for > 2)
const opensAfterCall = (s) => at(s, 'open').every((o) => at(s, 'call').some((c) => c.i === o.i && o.at - c.at >= (s.cfg.ride ?? 5) - 0.1))
const noScooter = (s) => !s.riders.length && s.coming === 0
// Everybody who has a coin time was paid together with all the others.
const paidTogether = (s) => {
  const coins = at(s, 'coin')
  return coins.every((c) => coins.filter((d) => d.at === c.at).length === s.tables)
}
const lateOnes = (s) => s.slots.map((t, i) => ({ t, i })).filter(({ t, i }) => t?.phase === 'open' && at(s, 'open').some((l) => l.i === i))
const lostBefore = (s, time) => at(s, 'lost').every((l) => l.at < time)
const lastOpen = (s) => Math.max(...at(s, 'open').map((l) => l.at))
const goneEarly = (s) => at(s, 'sit').every((l) => !at(s, 'home').some((h) => h.i === l.i && l.at > h.at && !at(s, 'call').some((c) => c.i === l.i && c.at > h.at && c.at < l.at)))

// The line really grows from second `from` to second `to`: it is longer than `span` seconds before, all the time,
// and at the end at least `by` more wait than at the start.
const grows = (s, from, to, by, span = 6) => {
  const seen = s.lengths.slice(Math.floor(from), Math.floor(to) + 1)
  return seen.every((n, k) => k < span || n > seen[k - span]) && (s.clock < to + 1 || seen.at(-1) - seen[0] >= by)
}
const longest = (s) => Math.max(...s.lengths)

export const claims = {
  steps: [
    [
      { says: 'today she calls five artists', test: (s) => tables(s) === 5 && noScooter(s) },
      { says: 'Most artists have nothing to do', test: (s) => free(s) >= 3 && served(s) && s.waiting === 0 },
      { says: 'Rani must pay all five', from: 3, test: (s) => paidTogether(s) && at(s, 'coin').length >= 5 },
    ],
    [
      { says: 'Rani calls only one artist', test: (s) => tables(s) === 1 && noScooter(s) },
      { says: 'The line gets long', from: 12, test: (s) => s.waiting >= 6 && busy(s, 0) && grows(s, 2, 14, 6) },
      { says: 'some people give up and leave', from: 16, test: (s) => s.lost > 0 && s.time - s.lostAt < 4 },
    ],
    [
      { says: 'When more than two people wait for each artist, she phones one more.', test: (s) => callsByRule(s) && (s.clock < 14 || at(s, 'call').length >= 1) },
      { says: 'The new artist comes by scooter and opens a table.', test: (s) => opensAfterCall(s) && (s.clock < 40 || tables(s) === 4) },
      { says: 'the line never gets very long', test: (s) => served(s) && s.waiting <= 3 * tables(s) + 5 && longest(s) <= 8 && !at(s, 'home').length && s.people.every((p) => !s.sad(p)) },
    ],
    [
      { says: 'Rani phones more artists right away.', test: (s) => s.clock < 6 || at(s, 'call')[0].at - at(s, 'group')[0].at < 2 },
      { says: 'they are still on the road, and only one table is open', test: (s) => s.clock >= s.first('open') || tables(s) === 1 && (s.clock < 9 || s.coming === 4) },
      { says: 'Some people do not want to wait and leave.', test: (s) => lostBefore(s, s.first('open')) && (s.clock < 12.2 || at(s, 'lost').length >= 4) },
      { says: 'When the artists are here, the line gets short again.', test: (s) => s.clock < 17 || tables(s) === 5 && s.waiting <= 3 && longest(s) >= 10 },
    ],
    [
      { says: 'When nobody waits, Rani lets one artist go home, then the next.', test: (s) => at(s, 'home').every((h) => h.line === 0) && s.slots.filter((t) => t?.phase === 'closing').length <= 1 && (s.clock < 20 || tables(s) === 1) },
      { says: 'An artist first finishes the hand on her table, and no new person sits down there.', test: (s) => goneEarly(s) && (s.clock < 4 || at(s, 'done').some((d) => at(s, 'home')[0].i === d.i && d.at > at(s, 'home')[0].at)) },
      { says: 'nobody leaves with half a pattern', test: (s) => served(s) && s.people.every((p) => p.phase !== 'go' || p.left <= 0) },
    ],
    [
      { says: 'First Rani sends artists home in the break. Then the next bus comes, and she must call them back.', test: (s) => s.part !== 1 || s.clock < 31 || at(s, 'home').length === 4 && at(s, 'call').length === 4 },
      { says: 'she gets a sand timer and turns it when nobody waits', test: (s) => (s.part === 1) === !s.timer && (!s.sand || (s.waiting === 0 && s.sand < s.timer)) && (s.part !== 2 || s.waiting > 0 || s.sand > 0 || s.coming > 0) },
      { says: 'the next bus comes before the sand is through, and the same artists are still here', test: (s) => served(s) && (s.part !== 2 || (tables(s) === 3 && noScooter(s) && at(s, 'home').every((h) => h.at < s.cfg.timerFrom))) },
    ],
    [
      { says: 'at least 1, at most 5', test: (s) => tables(s) >= 1 && tables(s) + s.coming <= 5 },
      { says: 'nobody comes, but one artist is there for the first person', test: (s) => s.clock > 5 ? at(s, 'walk').length < 1 || at(s, 'walk')[0].waited < 0.1 : tables(s) === 1 && !s.people.length },
      { says: 'All five tables are full, and the line still grows.', test: (s) => at(s, 'open').length < 4 || tables(s) === 5 && s.slots.every((t) => t.guest || s.waiting === 0 || s.line[0].phase === 'come') && lastOpen(s) < 22 && grows(s, lastOpen(s), 46, 10) },
      { says: 'some people leave', test: (s) => at(s, 'lost').every((l) => l.at > lastOpen(s) && at(s, 'open').length === 4) && (s.clock < 38 || at(s, 'lost').length >= 1) },
    ],
    [
      { says: 'only Rani’s grandmother can make more, one cone at a time', from: 8, test: (s) => s.cones.for !== null && s.slots.filter((t) => t?.cone === 'bring').length <= 1 },
      { says: 'the rule calls more artists', from: 20, test: (s) => callsByRule(s) && tables(s) === 5 },
      { says: 'now most of them wait for the grandmother', from: 20, share: 0.97, because: 'for a moment one artist draws and the next guest still walks to her table', test: (s) => s.slots.filter((t) => t?.cone === 'want').length >= 3 },
      { says: 'The line stays long, and some people leave.', from: 20, test: (s) => s.waiting >= 6 && s.lost > 0 },
      // Five tables serve no more people than two.
      { says: 'The line stays long', from: 20, test: (s) => { const done = at(s, 'done').map((d) => d.at); const two = done.filter((d) => d > 3 && d < 13).length; return done.filter((d) => d > s.clock - 10).length <= two + 1 } },
    ],
    [
      { says: 'In the morning few people come, and one artist is enough.', test: (s) => s.clock > 16 || (tables(s) === 1 && s.waiting <= 1) },
      { says: 'one artist after another comes by scooter', test: (s) => opensAfterCall(s) && callsByRule(s) && (s.clock < 38 || s.clock > 47 || tables(s) === 4) },
      { says: 'Late at night the street is empty, and one artist is left.', test: (s) => s.clock < 58 || (tables(s) === 1 && s.waiting <= 1) },
      { says: 'Nobody had to wait very long', test: (s) => served(s) && s.people.every((p) => !s.sad(p)) },
    ],
  ],
  types: {
    target: {
      good: [
        { says: 'one artist after another comes', test: (s) => callsByRule(s) && opensAfterCall(s) && (s.clock < 40 || s.clock > 46 || tables(s) >= 3) },
        { says: 'one after another goes home', test: (s) => s.clock < 56 || (at(s, 'home').length >= 2 && tables(s) === 1) },
        { says: 'The line stays short all evening.', test: (s) => served(s) && s.waiting <= 3 * tables(s) + 3 && s.people.every((p) => !s.sad(p)) },
      ],
      bad: [
        { says: 'she did not see it coming', test: (s) => at(s, 'call').every((c) => c.at > at(s, 'group')[0].at) },
        { says: 'She phones now, but the artists need time to come.', test: (s) => opensAfterCall(s) && (s.clock < 6.5 || at(s, 'call').length >= 1) },
        { says: 'Some people leave.', test: (s) => lostBefore(s, s.first('open')) && (s.clock < 13 || at(s, 'lost').length >= 3) },
      ],
    },
    steps: {
      good: [
        { says: 'More than 3 people in line: call one artist.', test: (s) => s.clock < 5 || (at(s, 'call')[0].line > 3 && at(s, 'call')[0].line <= 8 && (s.clock > 17 || at(s, 'call').length === 1)) },
        { says: 'Then a big group comes, and she calls three together.', test: (s) => s.clock < 21 || (at(s, 'call').length === 4 && at(s, 'call')[1].line > 8 && at(s, 'call')[3].at - at(s, 'call')[1].at < 1.5) },
        { says: 'Nobody waits very long.', test: (s) => served(s) && s.people.every((p) => !s.sad(p)) },
      ],
      bad: [
        { says: 'they all want one tiny flower', test: (s) => s.people.every((p) => p.kind === 'kid' && p.need < 0.5) },
        { says: 'more than 8 are in line, so the list says three more artists', test: (s) => s.clock < 5.5 || (at(s, 'call').length === 3 && at(s, 'call')[0].line > 8) },
        { says: 'When they arrive, the line is already gone.', test: (s) => at(s, 'open').length === 0 || (s.line.length === 0 && served(s)) },
        { says: 'They have nothing to do, and Rani must pay them.', test: (s) => lateOnes(s).every(({ t }) => t.served === 0 && !t.guest) && (s.clock < 15.5 || at(s, 'coin').filter((c) => c.i >= 2 && c.idle).length >= 3) },
      ],
    },
    clock: {
      good: [
        { says: 'at 7:50 three more artists come, before anybody stands in line', test: (s) => at(s, 'call').every((c) => c.line === 0 && c.at < 7) && (s.clock < 7 || at(s, 'call').length === 3) },
        { says: 'At 8 the crowd comes, and all four tables are ready.', test: (s) => lastOpen(s) < at(s, 'group').concat({ at: 99 })[0].at && (s.clock < 14 || s.clock > 38 || tables(s) === 4) && served(s) },
        { says: 'At 9 the three go home.', test: (s) => at(s, 'home').every((h) => h.at >= 38) && (s.clock < 42 || tables(s) === 1) },
      ],
      bad: [
        { says: 'only one artist is there, and some people leave', test: (s) => s.clock > 24 || (tables(s) === 1 && s.coming === 0 && (s.clock < 13.8 || at(s, 'lost').length >= 5)) },
        { says: 'At 7:50 the three artists come as always.', test: (s) => at(s, 'call').every((c) => c.at >= 24) && (s.clock < 26 || at(s, 'call').length === 3) },
        { says: 'Now the street is empty, and Rani must pay them for nothing.', test: (s) => s.clock < 24 || (s.people.length === 0 && lateOnes(s).every(({ t }) => t.served === 0) && (s.clock < 33 || at(s, 'coin').filter((c) => c.i > 0 && c.idle).length >= 3)) },
      ],
    },
    predict: {
      good: [
        { says: 'the artists come a little before 7', test: (s) => at(s, 'call').every((c) => c.at < 6) && lastOpen(s) < 13 },
        { says: 'they are ready when the crowd comes', test: (s) => served(s) && at(s, 'open').every((o) => o.at < at(s, 'group').concat({ at: 99 })[0].at) && (s.clock < 13 || tables(s) === 4) && s.people.every((p) => !s.sad(p)) },
      ],
      bad: [
        { says: 'today it rains hard, and nearly everybody stays at home', test: (s) => s.cfg.rain && s.people.length <= 1 },
        { says: 'Most artists have nothing to do, and Rani must pay them.', test: (s) => s.clock < 13 || (free(s) >= 3 && at(s, 'coin').filter((c) => c.idle).length >= 4) },
      ],
    },
    zero: {
      good: [
        { says: 'no artist sits there, and she pays nobody', test: (s) => s.clock > 8 || (tables(s) === 0 && s.coming === 0 && at(s, 'coin').length === 0) },
        { says: 'press the bell, and it rings on Rani’s phone. She sends one artist by scooter', test: (s) => s.first('ring') <= s.first('call') && (s.clock < 11 || at(s, 'call').length === 1) && tables(s) + s.coming <= 1 },
        { says: 'who draws on all five hands and goes home', test: (s) => s.clock < 30 || (at(s, 'done').length === 5 && tables(s) === 0) },
        { says: 'The friends had time to wait.', test: (s) => served(s) && s.people.every((p) => !s.sad(p)) },
      ],
      bad: [
        { says: 'people come one by one, with a long break between them', test: (s) => s.people.filter((p) => p.phase !== 'go' && p.phase !== 'lost').length <= 1 },
        { says: 'In each break the artist goes home.', test: (s) => [17, 35, 53].every((t) => s.clock < t || at(s, 'left').length >= (t - 17) / 18 + 1) },
        { says: 'Each one waits for the whole ride.', test: (s) => at(s, 'walk').every((w) => w.waited >= 5 && at(s, 'open').some((o) => Math.abs(o.at - w.at) < 0.1)) },
        { says: 'Some people do not like that and leave.', test: (s) => at(s, 'lost').every((l) => !at(s, 'open').some((o) => Math.abs(o.at - l.at) < 0.5)) && (s.clock < 25 || at(s, 'lost').length === 1) },
      ],
    },
    out: {
      good: [
        { says: 'two more artists come and put their tables beside the first two', test: (s) => callsByRule(s) && (s.clock < 24 || tables(s) === 4) },
        { says: 'The first two go on drawing all the time.', from: 0.5, test: (s) => s.clock < 0.5 || (busy(s, 0) && busy(s, 1)) },
        { says: 'the line stays short', test: (s) => served(s) && s.waiting <= 3 * tables(s) + 3 && s.people.every((p) => !s.sad(p)) },
      ],
      bad: [
        { says: 'The only artist works without a break, so the rule calls one more.', test: (s) => s.clock < 7 || (at(s, 'call').length === 1 && busy(s, 0) === s.clock < at(s, 'done').concat({ at: 99 })[0].at) },
        { says: 'The new one has nothing to do', test: (s) => !s.slots[1] || (s.slots[1].served === 0 && !s.slots[1].guest) },
        { says: 'the bride waits just as long', test: (s) => at(s, 'sit').length <= 1 && s.people.every((p) => p.phase !== 'sit' || Math.abs(p.need - p.left - (s.clock - p.sat)) < 0.05) },
      ],
    },
    up: {
      good: [
        { says: 'Rani puts a bigger table there, with places for three', test: (s) => tables(s) === 1 && (s.clock < 17 || s.arms === 3) },
        { says: 'Each bride is ready much sooner.', test: (s) => { const [first, ...more] = at(s, 'done').map((d) => d.took); return served(s) && more.every((m) => m < first / 2) && (s.clock < 22 || more.length > 0) } },
      ],
      bad: [
        { says: 'she must close the table while she changes it. Nobody can sit down', test: (s) => tables(s) === 1 && (s.slots[0].phase !== 'changing' || !s.slots[0].guest) && (s.clock < 12 || at(s, 'change').length === 1) },
        { says: 'the line grows, and some people leave', test: (s) => at(s, 'lost').every((l) => l.at > s.first('change')) && grows(s, s.first('change'), 16, 4) && (s.clock < 20 || at(s, 'lost').length >= 2) },
      ],
    },
    room: {
      good: [
        { says: 'one more artist comes, but she finds no place. So Rani opens the next room', test: (s) => s.slots.slice(4).every((t) => !t) && (s.clock < 27 || at(s, 'door').length === 1) && (s.room.state !== 'opening' || s.slots[3]?.phase === 'door') },
        { says: 'the artist puts her table there', test: (s) => !s.slots[3] || s.slots[3].phase === 'ride' || s.slots[3].phase === 'door' || s.room.state === 'open' },
        { says: 'When the crowd is gone, Rani closes that room', test: (s) => served(s) && (s.clock < 50 || (tables(s) === 3 && s.room.state === 'closed')) },
      ],
      bad: [
        { says: 'she must stand and wait until the room is clean', test: (s) => s.room.state !== 'opening' || (s.slots[3].phase === 'door' && !s.slots[3].guest) },
        { says: 'That takes longer than her way to the shop.', test: (s) => s.clock < 31 || s.first('roomOpen') - s.first('door') > s.first('door') - s.first('call') + 1 },
        { says: 'The line grows, and some people leave.', test: (s) => at(s, 'lost').every((l) => l.at > s.first('call')) && grows(s, 8, 24, 8) && (s.clock < 29 || at(s, 'lost').length >= 2) },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|requests?|load balancer|apps?|websites?|auto scaling|cooldown|cores?|copy|copies|machines?)\b/i,
    shop: /\b(artists?|Rani|henna|marudhani|tables?|scooters?|sand timer|rooms?|bride|kadai|bell)\b/i,
  },
}
