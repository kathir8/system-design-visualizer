// For every step and every type: a sentence from the text, and the proof that the picture shows it.
// `npm run check` watches each scene for 90 seconds, three times. A claim that is not true all the time says why.
import { C, FAR, L, LONG, LOOK, MEMORY, N, NEAR, S, SIGNS } from './sim.js'

const share = (s) => s.hits / Math.max(1, s.hits + s.misses)
const has = (shop, page) => shop.copies.some((c) => c.page === page)
const open = (s) => s.shops.every((x) => x.there && x.open)
const homes = (s, town) => s.homes.filter((h) => s.living(h) && h.town === town)
const closedFor = (s) => (s.shops[1].open ? 0 : s.time - s.shops[1].closedAt)

export const claims = {
  viewWords: {
    shop: /\b(shops?|kadai|towns?|city|oor|oorukum|riders?|homes?|veedu|veetukum|papers?|rides?|door|board)\b/i,
    computer: /\b(servers?|requests?|origin|edge|users?|files?|network|DNS|website|data)\b/i,
  },
  steps: [
    [
      { says: 'A newspaper has only one shop', test: (s) => !s.shops.some((x) => x.there) },
      { says: 'somebody rides all the way to the city and back', test: (s) => s.orders.every((o) => !o.shop && o.long === NEAR + FAR) && s.cityWork >= s.done },
      { says: 'the road is long', from: 10, test: (s) => s.took.every((t) => t > 2 * (NEAR + FAR)) },
    ],
    [
      { says: 'every home wants the News', test: (s) => s.orders.every((o) => o.page === N) && s.each === 4 },
      { says: 'the riders stand on the road and wait', from: 10, test: (s) => s.waiting >= 4 },
      { says: 'the line is long too', from: 20, test: (s) => s.time2get > LONG },
    ],
    [
      { says: 'Its rider gets the News from the city once.', from: 6, test: (s) => s.cityWork === 3 && !s.trips.length },
      { says: 'The shop keeps it, and prints a copy for each home.', from: 6, test: (s) => s.shops.every((x) => has(x, N)) && s.orders.every((o) => o.shop.town === o.home.town) },
      { says: 'The way is short', from: 20, test: (s) => s.time2get < 2 },
    ],
    [
      { says: 'It has place for only three pages', test: (s) => s.shops.every((x) => x.copies.length <= 3) },
      { says: 'they must wait until the rider of the shop is back from the city', test: (s) => s.orders.every((o) => o.phase !== 'wait' || s.trips.some((t) => t.shop === o.shop && t.key === o.key)) },
      { says: 'The next one who wants this page gets it at once.', from: 20, test: (s) => s.brought.length > 5 && s.brought.every((b) => b.next || (b.next === null && s.time - b.at < 5)) },
    ],
    [
      { says: 'So the town shop never keeps a letter.', test: (s) => s.shops.every((x) => !has(x, L)) },
      { says: 'For each one, a rider goes to the city and back.', from: 12, test: (s) => s.trips.every((t) => t.page === L && t.order) && s.cityWork > s.time / 2 },
    ],
    [
      { says: 'So some homes get the old one.', from: 16, test: (s) => s.news.length >= 1 && s.news.every((c) => s.time - c.at < 7 || c.old >= 2) },
      { says: 'When its time is over, the shop throws the page away', test: (s) => s.shops.every((x) => x.copies.every((c) => s.time - c.at <= s.ttl)) },
      { says: 'For the next home that asks, it gets a new one.', test: (s) => s.trips.every((t) => s.orders.some((o) => o.phase === 'wait' && o.shop === t.shop && o.key === t.key)) && s.shops.every((x) => x.copies.every((c) => s.brought.some((b) => b.shop === x && b.page === c.page))) },
      { says: 'For the next home that asks, it gets a new one.', from: 20, test: (s) => s.cityWork >= 3 * Math.floor(s.time / 18) },
      { says: 'the number on it goes up', from: 16, test: (s) => s.latest[N] === s.news.length + 1 && s.latest[N] >= 2 },
    ],
    [
      { says: 'they ask for “News 2”', test: (s) => s.numbers && s.orders.every((o) => !o.key || o.key === `${N}-${o.want}`) && s.trips.every((t) => t.want === null || t.key === `${N}-${t.want}`) },
      { says: 'If the shop only has News 1, its rider gets the new one.', from: 20, test: (s) => s.cityWork + s.trips.length >= 3 * (s.latest[N] - 1) },
      { says: 'Nobody goes home with an old paper.', test: (s) => s.old === 0 },
    ],
    [
      { says: 'go home with nothing', from: 12, test: (s) => s.closings.length >= 1 && s.closings.every((c) => s.time - c.at < 2 || c.lost >= 1) },
      { says: 'Then the signs on the road show the way to the next town.', test: (s) => closedFor(s) < SIGNS + NEAR + LOOK + 0.1 || homes(s, 1).every((h) => !h.order?.shop || h.order.phase === 'back' || h.order.shop.town !== 1) },
      { says: 'but everybody gets a paper', from: 10, test: (s) => s.closings.every((c) => c.lost <= 3) },
    ],
    [
      { says: 'nobody rides to the city', test: (s) => !s.city.length && !s.trips.length && !s.cityWork },
      { says: 'Every home wants the News or the Sport page', test: (s) => s.orders.every((o) => [N, S].includes(o.page)) },
      { says: 'Every town shop has the pages already', test: (s) => s.shops.every((x) => has(x, N) && has(x, S)) },
    ],
  ],
  types: {
    pull: {
      good: [
        { says: 'after two trips from each town, nobody has to ride to the city', from: 16, test: (s) => s.cityWork === 6 && !s.trips.length },
        { says: 'gets a page when the first home asks for it', test: (s) => s.trips.every((t) => t.key && s.orders.some((o) => o.shop === t.shop && o.key === t.key)) },
      ],
      bad: [
        { says: 'When somebody asks for it again, it is already gone.', from: 5, test: (s) => share(s) < 0.1 },
        { says: 'almost everybody waits', from: 15, test: (s) => s.asked.filter(Boolean).length <= 2 },
        { says: 'a page may stay only 5 seconds', test: (s) => s.shops.every((x) => x.copies.every((c) => s.time - c.at <= 5)) },
      ],
    },
    push: {
      good: [
        { says: 'to every town before anybody asks', test: (s) => s.trips.every((t) => t.pushed) && (!s.orders.length || s.shops.every((x) => has(x, N) && has(x, S))) },
        { says: 'When there is a new News, the city sends it at once.', from: 14.1, test: (s) => s.sent === 6 + 3 * (s.latest[N] - 1) },
        { says: 'A few homes still get the old one', from: 19, test: (s) => s.news.every((c) => s.time - c.at < 5 || (c.old >= 1 && c.old <= 6)) },
      ],
      bad: [
        { says: 'These town shops only have what the city sends, and they do not ask.', from: 8, test: (s) => s.cityWork === 6 && !s.trips.length && s.shops.every((x) => !has(x, C)) },
        { says: 'everybody who wants the Cinema page goes home with nothing', from: 14, test: (s) => s.lost > (s.time - 5) / 5 && s.orders.every((o) => (o.page === C ? o.v === null : !['wait', 'shut'].includes(o.phase))) },
      ],
    },
    mid: {
      good: [
        { says: 'But only one of them rides on to the city.', test: (s) => s.trips.filter((t) => t.leg === 'city').length <= 1 && s.waiting <= 1 },
        { says: 'The others wait here and get the same page.', from: 12, test: (s) => s.cityWork <= s.time / 7 + 1 },
      ],
      bad: [
        { says: 'the bigger shop never has the page that a rider needs', test: (s) => s.midHits === 0 },
        { says: 'still ride on to the city', from: 10, test: (s) => s.midLooks - s.cityWork <= 4 && s.cityWork > s.time / 3 },
        { says: 'It is one more stop', test: (s) => s.city.every((t) => t.at === 'mid') },
        { says: 'every town wants other pages than its neighbours', test: (s) => s.orders.every((o) => !s.orders.some((x) => x.page === o.page && x.home.town !== o.home.town)) },
      ],
    },
    book: {
      good: [
        { says: 'the book names Shop 1 for the homes of Town 2', test: (s) => s.shops[1].open || homes(s, 1).every((h) => !h.order || h.order.phase === 'back' || h.order.shop.town === 0) },
        { says: 'nobody comes to its door', test: (s) => s.lost === 0 && s.orders.every((o) => o.phase !== 'shut') },
      ],
      bad: [
        { says: 'They ride to a closed door again and again', from: 16, test: (s) => s.closings.length >= 1 && s.closings.every((c) => s.time - c.at < 9 || c.lost >= 5) },
        { says: 'the homes of Town 2 still remember the old address', test: (s) => homes(s, 1).every((h) => h.book !== 1 || h.bookAt < 0 || s.time - h.bookAt <= MEMORY + 8) },
      ],
    },
    signs: {
      good: [
        { says: 'Only the riders who are there right now go home with nothing.', from: 12, test: (s) => s.closings.length >= 1 && s.closings.every((c) => s.time - c.at < 2 || (c.lost >= 1 && c.lost <= 3)) },
        { says: 'The next ones go to Shop 1.', test: (s) => closedFor(s) < SIGNS + NEAR + LOOK + 0.1 || homes(s, 1).every((h) => !h.order?.shop || h.order.phase === 'back' || h.order.shop.town === 0) },
      ],
      bad: [
        { says: 'two of three homes in Town 1 are led to Shop 2', test: (s) => homes(s, 0).every((h) => !h.order || (h.order.shop.town === 1) === (h.i > 0)) },
        { says: 'their own shop is open', test: open },
        { says: 'later than their neighbour', from: 8, test: (s) => homes(s, 0).every((h) => h.page === null || h.page.nothing || h.page.took > 5 || (h.page.took > 3) === (h.i > 0)) },
      ],
    },
  },
}
