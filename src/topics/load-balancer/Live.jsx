import { useRef, useState } from 'react'
import { ui } from '../../i18n.jsx'
import { Sim } from './sim.js'
import { moods } from './content.js'
import { Stage } from './Stage.jsx'

export const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function makeSim(cfg) {
  const sim = new Sim(cfg)
  // Without motion, start with people already in the picture.
  if (calm) for (let i = 0; i < 240; i++) sim.step(1 / 60)
  return sim
}

// Owns the per-frame updates so the text around it does not redraw 60 times a second.
export function Live({ sim, playing, skin, t, label, checks, onTap }) {
  const [, tick] = useState(0)
  const count = useRef(0)
  const onFrame = useRef(() => { if (++count.current % 12 === 0) tick((n) => n + 1) }).current
  const avg = sim.averageTime
  return (
    <>
      <Stage {...{ sim, playing, skin, checks, onTap, onFrame, label }} />
      {onTap && <p className={`mood ${['good', 'handled', 'catchingUp'].includes(sim.mood) ? 'ok' : 'bad'}`}>{t(moods[sim.mood])}</p>}
      <dl className="score">
        <div><dt>{t(ui.served)}</dt><dd>{sim.done}</dd></div>
        <div><dt>{t(ui.waiting)}</dt><dd>{sim.waiting}</dd></div>
        <div className={sim.lost ? 'bad' : ''}><dt>{t(ui.lost)}</dt><dd>{sim.lost}</dd></div>
        <div><dt>{t(ui.time)}</dt><dd>{avg ? `${avg.toFixed(1)}s` : '0s'}</dd></div>
      </dl>
    </>
  )
}
