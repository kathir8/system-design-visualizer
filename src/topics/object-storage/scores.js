import { labels, moods } from './content.js'

// The live numbers under the picture. A red one means trouble now, so it is never beside a green message.
export function scores(sim, skin) {
  const { cfg, place } = sim
  const calm = cfg.trying && moods[sim.mood].ok
  const show = (key, value, bad) => ({ label: labels[key][skin], value, bad: Boolean(bad && !calm) })
  const done = () => show('done', sim.done)
  const lost = () => show('lost', sim.lost, sim.lost > 0)
  const waiting = () => show('waiting', sim.waiting, sim.longest >= 5)
  const lines = () => show('lines', sim.lines.length)
  const free = () => show('free', Math.max(0, sim.places - sim.items.length), sim.items.length >= sim.places)

  if (cfg.trying) {
    const eaten = place !== 'store' && sim.eaten > 0
    return [done(), waiting(), lost(), eaten ? show('gone', sim.eaten, true) : place === 'store' ? show('saved', sim.items.length) : free()]
  }
  if (cfg.show) return [show('list', sim.show.length), show('opened', sim.opened)]
  if (cfg.long) return [show('dots', sim.dotsWaiting, sim.dotsWaiting > 3), show('moved', sim.long.moved)]
  if (cfg.rule && !cfg.still) return [show('months', sim.month + 1), show('saved', sim.items.length), show('month', Math.round(sim.thisMonth))]
  if (cfg.rule) return [show('copies', sim.done), lost()]
  if (cfg.cellar) return [show('copies', sim.done), lost(), show('late', sim.tooLate, sim.tooLate > 0)]
  if (cfg.month) {
    const hot = sim.items[0].level === 0
    return [
      cfg.years ? show('years', sim.month / 12 + 1) : show('months', sim.month + 1),
      show('copies', sim.done), show('paid', sim.coins, sim.coins > sim.mark && !hot),
      ...(hot ? [] : [show('front', sim.mark)]),
    ]
  }
  if (cfg.scene === 'hall') return [show('copies', sim.copied), show('saved', sim.items.length), show('shelves', sim.shelves), lost()]
  if (place === 'book') return [done(), show('pages', sim.items.length), waiting()]
  if (place === 'block') return [done(), show('boxes', sim.boxOpen ? 1 : 0), waiting(), lost()]
  if (cfg.deep) return [done(), show('opened', sim.opened), waiting(), lost()]
  if (cfg.bigger) return [show('saved', sim.items.length), free(), waiting(), lost()]
  if (cfg.versions) return [done(), lines(), show('whole', sim.items.reduce((n, x) => n + x.v - 1, 0)), waiting()]
  if (cfg.copies) return [done(), show('saved', sim.items.length), waiting(), lost()]
  if (cfg.slipsAt) return [done(), show('helpers', sim.atHome), waiting(), lost()]
  if (cfg.shelf && !cfg.files) return [done(), lines(), show('shelves', sim.shelves), waiting()]
  return [done(), lines(), waiting(), lost()]
}
