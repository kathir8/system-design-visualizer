// Shared: chooses the live message of "Try it yourself", so that it is true, can be read, and does not switch back and forth.
//
// A simulation gives `truths`: the messages that are true now, the best one first. Then:
//   - a message stands only as long as it is true
//   - a new one must be true for at least READ seconds, and without a click for STEADY seconds, if there is one like that.
//     A copy of the simulation runs ahead and shows it
//   - while the old message is still true, a better one comes only if it stays the better one for STEADY seconds
//   - a click may bring another message at once
// `newsMessages` of a simulation names messages about something that happens only once. They need no STEADY seconds.
// Every simulation that uses this must move without chance, and may not keep a function that changes the simulation itself.
export const READ = 4
const STEADY = 15.1
const AGAIN = STEADY // the message before this one does not come back sooner, as long as this one is true
const SPARE = 0.5 // the copy never goes exactly like the picture, because the frames are not equally long
const STEP = 1 / 30

// A copy of everything, down to the last person. Settings and functions are shared.
export function twin(sim) {
  const seen = new Map()
  const copy = (x) => {
    if (typeof x !== 'object' || x === null) return x
    if (seen.has(x)) return seen.get(x)
    const keep = (y) => { seen.set(x, y); return y }
    if (Array.isArray(x)) { const y = keep([]); for (let i = 0; i < x.length; i++) y[i] = copy(x[i]); return y }
    if (x instanceof Map) { const y = keep(new Map()); for (const [k, v] of x) y.set(copy(k), copy(v)); return y }
    if (x instanceof Set) { const y = keep(new Set()); for (const v of x) y.add(copy(v)); return y }
    const y = keep(Object.create(Object.getPrototypeOf(x)))
    for (const k of Object.keys(x)) y[k] = k === 'cfg' ? x[k] : copy(x[k])
    return y
  }
  const other = copy({ ...sim, message: null, log: null })
  return Object.assign(Object.create(Object.getPrototypeOf(sim)), other, { log: [], isTwin: true })
}

// How many seconds each of these messages stays true. With `than`, only as long as it is also better than that one.
function lasting(sim, ids, seconds, than) {
  const next = twin(sim)
  const left = new Map(ids.map((id) => [id, seconds]))
  const open = new Set(ids)
  for (let t = STEP; t < seconds && open.size; t += STEP) {
    next.step(STEP)
    const now = next.truths
    for (const id of open) {
      const at = now.indexOf(id)
      if (at >= 0 && !(than && now.includes(than) && now.indexOf(than) < at)) continue
      left.set(id, t)
      open.delete(id)
    }
  }
  return left
}

// The best message that stays for so many seconds. If none stays so long, the one that stays longest.
// `before` is the message that was there a moment ago. It comes back only if no other one can be read.
function choose(sim, now, seconds, before) {
  if (now.length === 1) return now[0]
  const left = lasting(sim, now, seconds)
  const others = now.filter((id) => id !== before && left.get(id) >= READ + SPARE)
  const from = others.length ? others : now
  return from.find((id) => left.get(id) >= seconds) ?? from.reduce((a, b) => (left.get(b) > left.get(a) ? b : a))
}

// Call this after every step, and with `click` after every change by the learner.
export function watch(sim, click = false) {
  if (sim.isTwin) return
  const m = sim.message
  const now = sim.truths
  const say = (id) => { if (id !== m?.id) sim.message = { id, since: sim.time, look: 0, before: click ? null : m?.id } }
  if (!m || click) return say(choose(sim, now, READ + SPARE))
  if (!now.includes(m.id)) return say(choose(sim, now, sim.newsMessages?.includes(now[0]) ? READ + SPARE : STEADY, sim.time - m.since < AGAIN ? m.before : null))
  if (now[0] === m.id || sim.time - m.since < (now[0] === m.before ? AGAIN : READ + SPARE) || sim.time < m.look) return
  m.look = sim.time + 2
  const best = now[0]
  const need = sim.newsMessages?.includes(best) ? READ + SPARE : STEADY
  if (lasting(sim, [best], need, m.id).get(best) >= need) say(best)
}
