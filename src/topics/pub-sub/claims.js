// For each picture: a sentence from its text, and the proof that the picture shows it.
// `share` is how much of the time it must be true, and `because` says why it is not all the time.
const home = (s, n) => s.homes[n - 1]
const at = (s, n) => s.trips.filter((x) => x.home === n - 1)
const has = (s, n, page) => home(s, n).got.some((p) => p.id === page.id)
const only = (h, test) => h.got.every(test)
const quick = (s) => s.late === null || s.late < 4.5
// All copies of one page leave the shop at the same time.
const together = (s) => { const go = s.trips.filter((x) => x.at === 'ride' && !x.box); return go.every((x) => go.every((y) => y.page !== x.page || y.t === x.t)) }

export const claims = {
  steps: [
    [
      { says: 'Anbu walks from home to home', test: (s) => s.trips.length === 0 && s.writers[0].at !== 'bring' },
      { says: 'Anbu must wait there', from: 1, share: 0.2, because: 'the other homes open quickly', test: (s) => s.writers[0].at === 'give' && s.writers[0].stop === 1 },
      { says: 'the last home gets the page very late', from: 15, test: (s) => s.late > 10 },
      { says: 'It tells one after the other', test: (s) => home(s, 1).count >= home(s, 2).count && home(s, 2).count >= home(s, 3).count && home(s, 3).count >= home(s, 4).count },
    ],
    [
      { says: 'gives one page to the shop, and does not walk any more', test: (s) => !['walk', 'give', 'knock', 'home'].includes(s.writers[0].at) },
      { says: 'makes a copy for each home on the list', from: 6, test: (s) => s.homes.every((h) => h.count === home(s, 1).count) && home(s, 1).count >= 1 },
      { says: 'sends all of them at the same time', test: (s) => together(s) && quick(s) },
    ],
    [
      { says: 'its copy waits there', from: 4, share: 0.6, because: 'between two pages nothing has to wait', test: (s) => at(s, 2).some((x) => x.at === 'door') },
      { says: 'the other homes read already', test: (s) => at(s, 2).every((x) => x.at !== 'door' || x.left > 3.95 || [1, 3, 4].every((n) => has(s, n, x.page))) },
      { says: 'Anbu does not wait either', from: 5, test: (s) => s.count >= Math.floor((s.time - 2.6) / 6) + 1 },
    ],
    [
      { says: 'the shop puts it on the list', from: 6, share: 0.6, because: 'after some time everything starts again without home 3', test: (s) => home(s, 3).on },
      { says: 'gets every new page, but not the old ones', from: 12, test: (s) => home(s, 3).count >= 1 && home(s, 3).count < home(s, 1).count && !home(s, 3).got.some((p) => p.id === 1) },
      { says: 'goes off the list', from: 17, share: 0.3, because: 'before and after that, home 2 is on the list', test: (s) => !home(s, 2).on && !at(s, 2).some((x) => x.at === 'ride' && x.t < 0.1) },
      { says: 'Anbu does the same work as before', from: 5, test: (s) => s.count >= Math.floor((s.time - 2.6) / 6) + 1 },
    ],
    [
      { says: 'the shop has two shelves now', test: (s) => new Set(s.writers.map((w) => w.topic)).size === 2 },
      { says: 'Home 1 wants both', from: 13, test: (s) => ['cricket', 'cooking'].every((t) => home(s, 1).got.some((p) => p.topic === t)) },
      { says: 'home 4 wants only cooking', test: (s) => only(home(s, 4), (p) => p.topic === 'cooking') && only(home(s, 2), (p) => p.topic === 'cricket') && only(home(s, 3), (p) => p.topic === 'cricket') },
      { says: 'Nobody gets a page they did not ask for.', test: (s) => s.unwanted === 0 },
    ],
    [
      { says: 'nobody is there', from: 7, share: 0.35, because: 'after some time the people are back', test: (s) => !home(s, 2).open },
      { says: 'This shop does not keep copies.', test: (s) => s.waiting === 0 },
      { says: 'the copy is lost', from: 14, test: (s) => home(s, 2).missed >= 1 && s.lost === home(s, 2).missed },
      { says: 'never the ones they missed', from: 14, test: (s) => home(s, 2).count < home(s, 1).count },
    ],
    [
      { says: 'its copies wait in its box', from: 13, share: 0.2, because: 'when the people are back, the box gets empty', test: (s) => home(s, 2).box.length >= 1 && s.waiting === home(s, 2).box.length },
      { says: 'the oldest one first', test: (s) => home(s, 2).got.every((p, k, all) => !k || p.id < all[k - 1].id) },
      { says: 'No copy is lost.', test: (s) => s.lost === 0 },
    ],
    [
      { says: 'Each of these homes gets its own copy.', from: 6, test: (s) => s.homes.every((h) => h.i === 3 || h.count >= 1) },
      { says: 'nothing comes there', test: (s) => home(s, 4).count === 0 && at(s, 4).length === 0 },
      { says: 'sends the news only once', test: (s) => new Set(s.trips.map((x) => x.page.id)).size <= 1 },
    ],
  ],
  types: {
    all: {
      good: [
        { says: 'sends a copy to every home', from: 6, test: (s) => together(s) && s.homes.every((h) => h.count >= 1) },
        { says: 'All of them read it.', test: (s) => s.unwanted === 0 && s.lost === 0 },
      ],
      bad: [
        { says: 'every home gets everything', test: (s) => s.homes.every((h) => h.count === home(s, 1).count) },
        { says: 'half of the copies are unwanted', from: 8, test: (s) => s.unwanted / s.done >= 0.4 && s.unwanted / s.done <= 0.6 },
      ],
    },
    topic: {
      good: [
        { says: 'every copy is wanted, and no pile grows', test: (s) => s.unwanted === 0 && s.lost === 0 },
        { says: 'each home chooses a shelf', from: 8, test: (s) => s.homes.every((h) => h.count >= 1 && only(h, (p) => p.topic === (h.i < 2 ? 'cricket' : 'cooking'))) },
      ],
      bad: [
        { says: 'home 1 gets all of them', test: (s) => home(s, 1).count === home(s, 2).count },
        { says: 'most of its copies are unwanted', from: 14, test: (s) => home(s, 1).unwanted / home(s, 1).count > 0.5 && s.homes.slice(1).every((h) => h.unwanted === 0) },
      ],
    },
    pattern: {
      good: [
        { says: 'the shop opens a new Kolkata shelf', from: 12, test: (s) => s.writers[1].opened },
        { says: 'Homes 1 and 4 get these pages too', from: 18, test: (s) => [1, 4].every((n) => home(s, n).got.some((p) => p.topic === 'cricket.kolkata')) && [2, 3].every((n) => only(home(s, n), (p) => p.topic === 'cricket.chennai')) },
      ],
      bad: [
        { says: 'they get every advert, and never wanted one', from: 14, test: (s) => home(s, 1).unwanted >= 1 && home(s, 1).unwanted === home(s, 4).unwanted && home(s, 1).got.some((p) => p.topic === 'cricket.adverts') },
        { says: 'Homes 2 and 3 asked only for the Chennai shelf, and have no trouble.', test: (s) => home(s, 2).unwanted + home(s, 3).unwanted === 0 },
      ],
    },
    read: {
      good: [
        { says: 'home 1 gets only C pages, and home 2 gets only M pages', from: 12, test: (s) => home(s, 1).count >= 1 && home(s, 2).count >= 1 && only(home(s, 1), (p) => p.team === 'C') && only(home(s, 2), (p) => p.team === 'M') },
        { says: 'No copy is unwanted.', test: (s) => s.unwanted === 0 && s.desk.length <= 1 },
      ],
      bad: [
        { says: 'the pages wait on the shelf', from: 14, test: (s) => s.desk.length >= 2 },
        { says: 'all homes get them late', from: 14, test: (s) => s.late > 6.5 },
      ],
    },
    live: {
      good: [
        { says: 'a copy is lost', from: 14, test: (s) => home(s, 2).missed >= 1 && s.lost === home(s, 2).missed },
        { says: 'The next page has the newest score', from: 6, test: (s) => home(s, 1).got[0].id >= s.count - 2 && s.waiting === 0 },
      ],
      bad: [
        { says: 'nobody is in home 3, and the copy is lost', from: 6, test: (s) => home(s, 3).missed >= 1 && s.lost === home(s, 3).missed },
        { says: 'nobody tells them', test: (s) => s.waiting === 0 && home(s, 3).count === 0 },
      ],
    },
    keep: {
      good: [
        { says: 'its copy waits in its box', from: 3, share: 0.25, because: 'when the people are back, the box is empty again', test: (s) => home(s, 3).box.length >= 1 },
        { says: 'The people come back, and get it.', from: 11, test: (s) => s.lost === 0 && home(s, 3).count >= 1 && home(s, 1).count - home(s, 3).count <= 1 },
      ],
      bad: [
        { says: 'soon it is full', from: 17, share: 0.25, because: 'when the people are back, the box gets empty', test: (s) => home(s, 2).box.length === 4 },
        { says: 'the oldest one is thrown out, and is lost', from: 20, test: (s) => s.full >= 1 && s.lost === s.full },
      ],
    },
  },
  viewWords: {
    computer: /\b(servers?|apps?|brokers?|messages?|services?|topics?|subscribers?|subscriptions?|subscribe|publishers?|programs?|websites?|phones?|down|network|Mail|Stock|Bill|data)\b/,
    shop: /\b(homes?|pages?|doors?|shelf|shelves|writers?|readers?|box|boxes|Anbu|Meena|Ravi|kadai|kadaila|kadaiku|veedu|veetuku|veetla)\b/i,
  },
}
