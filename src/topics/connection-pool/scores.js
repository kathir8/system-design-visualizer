import { labels, moods } from './content.js'

// The live numbers under the picture. A red one means trouble now, so it is never beside a green message.
export function scores(sim, skin) {
  const { cfg } = sim
  const calm = cfg.trying && moods[sim.mood].ok
  const show = (key, value, bad) => ({ label: labels[key][skin], value, bad: Boolean(bad && !calm) })
  const served = show('served', sim.done)
  const waiting = show('waiting', sim.waiting, sim.people.some((p) => p.phase !== 'lost' && sim.sad(p)))
  const lost = show('lost', sim.lost, sim.lost > 0)
  const tied = show('tied', sim.tied)
  const ropes = show('ropes', sim.goodRopes().length)

  if (cfg.trying) return [served, waiting, lost, sim.lostRopes ? show('forgotten', sim.lostRopes, true) : sim.pool ? ropes : tied]
  if (cfg.single) return [served, tied]
  if (cfg.fresh) return [served, lost, tied]
  if (cfg.keepsNote) return [show('right', sim.right), show('wrong', sim.wrong, sim.wrong > 0), waiting]
  if (cfg.thinks) return [served, show('thinking', sim.people.filter((p) => p.state === 'think').length), waiting, lost]
  if (cfg.shops > 1 && !cfg.stand) return [served, waiting, lost, show('each', sim.lines.map((_, i) => sim.up.filter((r) => r.shop === i && !r.gone).length).join('+'))]
  if (cfg.happens?.some((e) => e[1] === 'rule')) return [served, waiting, lost, show('forgotten', sim.lostRopes, sim.lostRopes > 0)]
  if (cfg.show === 'count' || cfg.show === 'clock') return [served, waiting, lost, tied]
  return [served, waiting, lost, ropes]
}
