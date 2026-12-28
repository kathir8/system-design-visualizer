// What the words of each scene say, and the proof that the picture shows it.
// `says` is copied from the English text. `test` must be true from `from` seconds until the end.
// `s.log` holds what happened in this round, and `s.clock` is the time in this round.
import { FEE, RENT } from './sim.js'

const at = (s, what) => s.log.filter((l) => l.what === what)
const served = (s) => s.lost === 0
const by = (s, time, ok) => s.clock < time || ok
const got = (s, kind = 'copy') => at(s, 'serve').filter((l) => l.kind === kind)
const fails = (s, why) => at(s, 'fail').filter((l) => l.why === why)
// Something grows: it never gets smaller, and there is more of it at each of these moments [second, how many].
const grows = (now, s, list) => list.every(([time, n]) => by(s, time, now >= n))
// The line is longer than `span` seconds before, all the time, and at the end at least `more` longer than at the start.
const lineGrows = (s, from, to, more, span = 8) => {
  const seen = s.lengths.slice(from, to + 1)
  return seen.every((n, k) => k < span || n > seen[k - span]) && by(s, to + 1, seen.at(-1) - seen[0] >= more)
}
const ownPlaces = (s) => new Set(s.items.map((x) => `${x.shelf}/${x.cell}`)).size === s.items.length
const opOf = (s) => s.windows.filter(Boolean)
const stage = (op) => op.stages[op.i][0]
const jobs = (s) => s.rooms.map((r) => r.job).filter(Boolean)
const doing = (s) => jobs(s).map((j) => j.steps[j.i]?.n)
const month = (s) => at(s, 'month')
const allLevel = (s, level) => s.items.length > 0 && s.items.every((x) => x.level === level)
// Each copy came right at the window, and nobody waited in a line.
const atOnce = (s) => got(s).every((l) => l.wait < 8) && s.people.every((p) => p.phase !== 'window' || !p.asks || p.got || s.windows[p.window])

export const claims = {
  steps: [
    [
      { says: 'Leela glues each one into her register', test: (s) => s.items.length === at(s, 'keep').length && s.items.length === s.lines.length && by(s, 8, s.items.length > 0) && served(s) },
      { says: 'The register gets thicker every day.', test: (s) => grows(s.items.length, s, [[5, 1], [12, 2], [20, 4], [28, 6], [34, 7]]) && s.items.length === at(s, 'keep').length },
      { says: 'he must wait, because Leela is still busy with a big painting', test: (s) => got(s, 'ask').every((l) => l.wait - 1 > 1.2) && by(s, 9, got(s, 'ask').length >= 1) && s.longest <= 4 },
    ],
    [
      { says: 'each helper looks only in the cupboard of that room', test: (s) => got(s).every((l) => l.from === l.room) && !s.hatch },
      { says: 'The register knows the boat, but it is not in this cupboard.', test: (s) => at(s, 'fail').every((l) => l.why === 'other' && l.known) && by(s, 10, at(s, 'fail').some((l) => l.room === 1)) },
      { says: 'Some people get a copy, others go home with nothing.', test: (s) => by(s, 11, got(s).length >= 1 && s.lost >= 1) && by(s, 22, got(s).length >= 3 && s.lost >= 3) && s.longest <= 2 },
    ],
    [
      { says: 'Leela puts one big cabinet between the two rooms, and both helpers use it.', test: (s) => s.place === 'cabinet' && by(s, 18, new Set(got(s).map((l) => l.room)).size === 2) },
      { says: 'A helper opens Class 3, then Mala, and there is the boat.', test: (s) => got(s).length <= at(s, 'look').length && by(s, 11, at(s, 'look')[0]?.cls === 5) && s.items.filter((x) => x.pic === 5).length <= 1 },
      { says: 'Everybody gets a copy.', test: (s) => served(s) && s.people.every((p) => !p.failed) && by(s, 18, got(s).length >= 3) },
    ],
    [
      { says: 'One day the cabinet is full.', test: (s) => s.items.length <= s.cap && by(s, 15, s.items.length >= 12) },
      { says: 'Some leave with their painting still in the hand.', test: (s) => at(s, 'fail').every((l) => l.why === 'full' && l.hand) && s.people.every((p) => !p.failed || p.hand) && by(s, 15, s.lost >= 2) },
      { says: 'the helpers move every painting into it', test: (s) => s.items.length === 9 + at(s, 'keep').length - 9 && (!s.busyMoving || s.items.length === 12) && by(s, 24, s.cap === 18) },
      { says: 'Soon that one is full too, and again some leave.', test: (s) => by(s, 37, s.items.length === 18 && at(s, 'fail').some((l) => l.at > 25)) },
    ],
    [
      { says: 'The workers put it where there is place, and write the place in their own list.', test: (s) => ownPlaces(s) && s.items.every((x) => x.listed || opOf(s).some((op) => op.item === x)) && s.freePlaces >= 1 },
      { says: 'They add a new shelf when they need one.', test: (s) => at(s, 'shelf').every((l) => l.free <= 1) && grows(s.shelves, s, [[12, 2], [18, 3], [30, 4]]) },
      { says: 'Later a helper only says “boat-17” and gets a copy.', test: (s) => served(s) && got(s).every((l) => l.id >= 16) && by(s, 24, got(s).some((l) => l.id === 17)) },
      { says: 'The register keeps the name.', test: (s) => s.items.every((x) => s.lines.includes(x.id)) },
    ],
    [
      { says: 'the helper hands in the whole painting again, also as boat-17', test: (s) => s.items.length === 3 && at(s, 'again').every((l) => l.id === 17 && l.whole) && by(s, 14, at(s, 'again').length === 1) },
      { says: 'Now everybody who asks for boat-17 gets the new one.', test: (s) => served(s) && got(s).every((l) => l.id === 17 && l.sun && l.v === 2) && by(s, 32, got(s).length === 3) },
      { says: 'so the old boat stands behind it', test: (s) => { const boat = s.items.find((x) => x.id === 17); return boat.v === 1 || (boat.v === 2 && boat.before === 1) } },
    ],
    [
      { says: 'Now the helper only writes a slip', test: (s) => s.clock % 40 < 17 || doing(s).every((n) => n === 'slip') },
      { says: 'With it you walk to the storehouse yourself, and the helper is free at once.', test: (s) => s.people.every((p) => !['lane', 'window'].includes(p.phase) || p.slip) && by(s, 17, s.atHome === 2) && by(s, 25, got(s).filter((l) => l.slip).length >= 3) },
      { says: 'There is also a slip for bringing a new painting.', test: (s) => by(s, 24, got(s, 'save').some((l) => l.slip)) },
      { says: 'The workers say no, and Ravi must first get a new one.', test: (s) => served(s) && got(s).every((l) => !l.old) && by(s, 24, at(s, 'refuse').length === 1) && by(s, 34, got(s).some((l) => l.refused)) },
    ],
    [
      { says: 'Every painting is copied for all three, and only then the workers say “Done”.', test: (s) => opOf(s).every((op) => op.kind !== 'put' || stage(op) !== 'done' || op.item.copies.every(Boolean)) && by(s, 12, got(s, 'save').length >= 2) },
      { says: 'everybody still gets a copy, from the other two', test: (s) => served(s) && (!s.empty || opOf(s).every((op) => op.kind === 'get' && op.from !== 1)) && by(s, 24, got(s).filter((l) => l.at > 12).length >= 4) },
      { says: 'Soon Building 2 has every painting again.', test: (s) => by(s, 30, !s.empty && s.items.every((x) => x.copies.every(Boolean))) && (s.clock < 12.1 || s.clock > 20 || s.items.every((x) => !x.copies[1])) },
    ],
    [
      { says: 'The storehouse has many windows, so nobody waits long.', test: (s) => served(s) && s.people.every((p) => p.wait < 5) && s.longest <= 3 },
      { says: 'New paintings come in all day, and there is always place.', test: (s) => s.freePlaces >= 1 && ownPlaces(s) && grows(s.items.length, s, [[10, 8], [20, 11], [30, 14]]) },
      { says: 'each one is still only one short line', test: (s) => new Set(s.lines).size === s.lines.length && s.items.every((x) => s.lines.includes(x.id)) },
    ],
  ],
  types: {
    block: {
      good: [
        { says: 'the helper opens only that one box', test: (s) => s.rooms.filter((r) => r.job?.steps[r.job.i]?.box !== undefined).length <= 1 && !s.rooms[1].job },
        { says: 'each change takes only a moment', test: (s) => served(s) && got(s).every((l) => l.stood < 1.1) && s.longest <= 2 && by(s, 10, s.done >= 4) },
      ],
      bad: [
        { says: 'the helper of Room 2 must ask the helper of Room 1', test: (s) => jobs(s).filter((j) => j === s.rooms[1].job).every((j) => j.steps.every((x) => x.box === undefined)) && by(s, 12, at(s, 'for2').length >= 2) && got(s).filter((l) => l.room === 1).length <= at(s, 'for2').length },
        { says: 'now Room 1 does the work for both rooms', test: (s) => s.clock < 9 || s.clock - s.idleAt < 0.4 },
        { says: 'the lines grow, and some give up and leave', test: (s) => lineGrows(s, 1, 12, 5, 5) && by(s, 26, fails(s, 'line').some((l) => l.room === 0) && fails(s, 'line').some((l) => l.room === 1)) },
      ],
    },
    file: {
      good: [
        { says: 'A little later the helper of Room 2 opens the same list and sees the new line.', test: (s) => at(s, 'line').every((l, i) => l.room === i % 2 && l.seen === l.all - 1) && by(s, 12, s.show.length >= 3) },
        { says: 'opens it, adds one line, and puts it back', test: (s) => jobs(s).length <= 1 && s.show.length === 1 + at(s, 'line').length && grows(s.show.length, s, [[6, 2], [12, 3], [24, 5], [36, 7]]) },
      ],
      bad: [
        { says: 'The helpers must open all three each time', test: (s) => at(s, 'look').every((l) => l.things === 3) && got(s).length <= at(s, 'look').length && by(s, 10, got(s).length >= 2) },
        { says: 'there is only this one cabinet', test: (s) => s.clock < 4 || s.user !== null || s.clock - s.freeAt < 0.6 },
        { says: 'The line grows, and some people give up and leave.', test: (s) => lineGrows(s, 1, 16, 4, 8) && by(s, 26, fails(s, 'line').length >= 2) },
      ],
    },
    object: {
      good: [
        { says: 'When the shelves are full, the workers add one more.', test: (s) => at(s, 'shelf').every((l) => l.free <= 1) && s.freePlaces >= 1 && grows(s.shelves, s, [[10, 2], [24, 3], [34, 4]]) },
        { says: 'gets a copy after one short look', test: (s) => got(s).length >= Math.floor(s.clock / 4) - 2 && opOf(s).every((op) => op.kind !== 'get' || op.stages.filter(([n]) => n === 'list').length === 1) },
        { says: 'Nobody is sent away.', test: served },
      ],
      bad: [
        { says: 'puts the dot on it, and hands in the whole picture again', test: (s) => s.long.moved === s.long.dots - 6 && s.long.moved === at(s, 'dot').length && by(s, 5, s.long.moved >= 1) },
        { says: 'there are more and more of them', test: (s) => { const w = at(s, 'dot').map((l) => l.waiting); return w.every((n, i) => i < 2 || n > w[i - 2]) && by(s, 30, w.at(-1) >= 9) } },
      ],
    },
    hot: {
      good: [
        { says: 'everybody wants a copy', test: (s) => served(s) && atOnce(s) && by(s, 5, s.people.length >= 2) && by(s, 20, s.done >= 14) },
        { says: 'taking from it costs nearly nothing', test: (s) => allLevel(s, 0) && s.fee === 0 && s.paper === s.done },
        { says: 'The rent for this shelf is high', test: (s) => month(s).every((m) => m.coins === m.mark) && RENT[0] > RENT[1] && RENT[1] > RENT[2] && by(s, 8, s.rent >= 36) },
      ],
      bad: [
        { says: 'nobody asks for them', test: (s) => s.people.length === 0 && s.done === 0 },
        { says: 'Month after month, Leela pays the high rent for every one of them', test: (s) => month(s).every((m) => m.coins === RENT[0] * s.items.length) && grows(s.rent, s, [[3, 18], [10, 72], [20, 144], [28, 198]]) },
      ],
    },
    cool: {
      good: [
        { says: 'Only now and then somebody wants a copy.', test: (s) => s.people.length <= 1 && served(s) && atOnce(s) && by(s, 20, s.done >= 2) },
        { says: 'Leela pays a small fee for it', test: (s) => allLevel(s, 1) && s.fee === FEE[1] * s.done },
        { says: 'Together this is much less than the rent of the front shelf.', test: (s) => s.clock < 3.6 || s.coins < 0.6 * s.mark },
      ],
      bad: [
        { says: 'Everybody gets a copy at once.', test: (s) => served(s) && atOnce(s) && got(s).every((l) => l.id === 23) && by(s, 12, s.done >= 4) },
        { says: 'Leela pays the fee for every single copy', test: (s) => s.fee === FEE[1] * s.done && allLevel(s, 1) },
        { says: 'Soon she has paid more than the front shelf would cost.', test: (s) => by(s, 18, s.coins > s.mark) },
      ],
    },
    cold: {
      good: [
        { says: 'Nobody comes for them, and nothing moves there.', test: (s) => s.people.length === 0 && allLevel(s, 2) && !s.trip },
        { says: 'The rent is nearly nothing.', test: (s) => month(s).every((m) => m.coins * 20 < m.mark) && by(s, 4, s.rent > 0) },
      ],
      bad: [
        { says: 'The worker must first go down, find the box and bring it up.', test: (s) => at(s, 'late').every((l) => !l.stillThere) && by(s, 12, at(s, 'late').length >= 1) },
        { says: 'the children go home with nothing', test: (s) => s.done === 0 && at(s, 'fail').every((l) => l.why === 'cellar') && by(s, 12, s.lost >= 2) },
      ],
    },
    rule: {
      good: [
        { says: 'New paintings start on the front shelf.', test: (s) => s.items.every((x) => (x.age === 0) === (x.level === 0)) && s.items.filter((x) => x.level === 0).length === 1 },
        { says: 'the workers bring them down, one shelf after the other', test: (s) => at(s, 'move').every((l) => l.to === l.from + 1) && by(s, 8, at(s, 'move').some((l) => l.to === 2)) },
        { says: 'Leela does nothing, and the rent stays low.', test: (s) => s.people.length === 0 && month(s).every((m) => m.coins >= 14 && m.coins < 17) && by(s, 36, s.items.length >= 33 && month(s).at(-1).mark >= 90) },
      ],
      bad: [
        { says: 'many families want paintings that are two years old', test: (s) => s.items.filter((x) => x.level === 2).every((x) => x.age >= 24) && by(s, 14, fails(s, 'cellar').length > got(s).length) },
        { says: 'Those families go home with nothing.', test: (s) => at(s, 'fail').every((l) => l.why === 'cellar') && by(s, 8, s.lost >= 1) },
        { says: 'Only people who want a new painting get a copy.', test: (s) => got(s).every((l) => l.level === 0) && by(s, 14, got(s).length >= 2) },
      ],
    },
  },
  viewWords: {
    computer: /\b(photos?|servers?|requests?|databases?|disks?|drives?|links?|phones?|storage|apps?|files?|blocks?|data cent(re|er)s?|keys?|network|archive|bucket)\b/i,
    shop: /\b(paintings?|padam|padatha|rooms?|helpers?|Leela|registers?|cupboards?|cabinets?|storehouse|godown|mice|eli|slips?|shelf|shelves|cellar|drawers?|rent|vaadagai|coins?|kadai)\b/i,
  },
}
