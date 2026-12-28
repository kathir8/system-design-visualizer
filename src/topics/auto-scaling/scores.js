import { labels } from './content.js'
import { OK } from './sim.js'

const COIN = 10 // rupees
const HOUR = 100 // rupees for one artist, or for one server with one core

// The live numbers under the picture. A red one means trouble now, so it is never beside a green message.
export function scores(sim, skin) {
  const { cfg } = sim
  const trying = cfg.hand5
  const calm = trying && OK.has(sim.mood)
  const show = (key, value, bad) => ({ label: labels[key][skin], value, bad: Boolean(bad && !calm) })
  // Where many are paid and have no work, show that. In the other pictures show what an hour costs.
  const nothing = trying ? ['idle', 'idleMin'].includes(sim.mood) : sim.idleCoins > 0.4 * sim.coins && !cfg.far
  return [
    show('served', sim.done),
    show('waiting', sim.waiting, sim.people.some((p) => p.phase === 'wait' && sim.sad(p))),
    show('lost', sim.lost, sim.lost > 0),
    cfg.money === 'idle' ? show('idle', `₹${sim.idleCoins * COIN}`, nothing) : show('cost', `₹${sim.paid * HOUR}`),
  ]
}
