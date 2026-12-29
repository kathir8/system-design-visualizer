// The live messages of "Try it yourself": many days with clicks on everything, at any moment.
// Each message must be true all the time that it stands, stay long enough to be read, and not switch back and forth.
const READ = 4 // seconds. Only a click, or something new in the picture, may end a message sooner
const AGAIN = 15 // a message that went away by itself does not come back before this. `apart` can say another time

export const dice = (seed) => (n) => Math.floor(((seed = (seed * 48271) % 2147483647) / 2147483647) * n)

// clicks: [(sim, roll) => ...], roll(n) is a number from 0 to n - 1
// facts:  { id: (sim) => is it true in the picture now? }, for every message
// news:   messages about something that happens in the picture at this moment. They may come in between
// during: messages about something that goes on for a moment. When it is over, its message must go
// settle: a change so many seconds after a click still belongs to the click
// tell:   more words about the moment of a mistake
function problems({ Sim, settings, moods, clicks, facts, news = [], during = [], apart = AGAIN, settle = 0.1, rounds = 60, seed = 13, each, tell = () => '' }) {
  const bad = new Map()
  const note = (key, more) => { if (!bad.has(key)) bad.set(key, `${key} (${more()})`) }
  for (const id of Object.keys(moods)) if (!facts[id]) note(`nothing says when "${id}" is true`, () => 'write it in the test')
  for (let round = 1; round <= rounds; round++) {
    const roll = dice(round * 7919 + seed)
    const frame = [1 / 60, 1 / 60, 1 / 144, 1 / 30][round % 4]
    const s = new Sim(settings)
    let time = 0
    let clicked = 0
    let wrong = 0
    let log = [{ id: s.mood, at: 0 }] // the messages since the last click
    const look = () => {
      const { id, at } = log.at(-1)
      const where = () => `round ${round}, second ${time.toFixed(1)}${tell(s)}`
      wrong = facts[s.mood]?.(s) ? 0 : wrong + frame
      if (wrong > 0.1) note(`"${s.mood}" is not true`, where)
      if (s.mood === id) return
      if (time - clicked < settle) log = []
      else {
        if (time - at < READ - 0.05 && !news.includes(s.mood) && !during.includes(id)) note(`"${id}" goes away for "${s.mood}" too soon`, () => `${where()}: after ${(time - at).toFixed(1)} s`)
        const before = log.slice(0, -1).findLast((m) => m.id === s.mood)
        const between = before ? log.slice(log.indexOf(before) + 1) : []
        if (before && !news.includes(s.mood) && time - between[0].at < apart && !between.every((m) => news.includes(m.id))) note(`"${s.mood}" comes back after "${id}"`, where)
      }
      wrong = 0
      log.push({ id: s.mood, at: time })
    }
    const last = 5 + roll(4)
    for (let c = 0; c <= last; c++) {
      const seconds = c === last ? 60 : [0.5, 2, 5, 10, 20, 40, 60][roll(7)] * (0.5 + roll(100) / 100)
      for (let t = 0; t < seconds; t += frame) { s.step(frame); time += frame; look(); each?.(s, round) }
      if (c === last) break
      clicks[roll(clicks.length)](s, roll)
      clicked = time
      log = log.slice(-1)
      wrong = 0
      look()
    }
  }
  return [...bad.values()]
}

// Gives back what is wrong, one line for each kind of mistake. The random numbers are fixed, so each test run is the same.
export function messageProblems(what) {
  const chance = Math.random
  const next = dice((what.seed ?? 13) + 4711)
  Math.random = () => next(1e6) / 1e6
  try { return problems(what) } finally { Math.random = chance }
}
