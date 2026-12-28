import { useEffect, useRef, useState } from 'react'
import { useLang } from './i18n.jsx'

export const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function makeSim(Sim, cfg) {
  const sim = new Sim(cfg)
  // Without motion, start with the picture already busy.
  if (calm) for (let i = 0; i < 240; i++) sim.step(1 / 60)
  return sim
}

// The picture with its message and numbers. It updates often, so the text around it does not have to.
export function Live({ sim, playing, skin, step, Stage, scores, mood, change }) {
  const { t } = useLang()
  const [, tick] = useState(0)
  const count = useRef(0)
  const onFrame = useRef(() => { if (++count.current % 12 === 0) tick((n) => n + 1) }).current
  const now = mood?.(sim, skin)
  return (
    <>
      <Film {...{ sim, playing, skin, step, Stage, change, onFrame }} />
      {now && <p className={`mood ${now.ok ? 'ok' : 'bad'}`}>{t(now)}</p>}
      <dl className="score">
        {scores(sim, skin).map((s) => <div key={s.label} className={s.bad ? 'bad' : ''}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
      </dl>
    </>
  )
}

// Up to this page width styles.css shows the layout for phones, with the tall picture.
const PHONE = 620

export function usePhone() {
  const [phone, setPhone] = useState(() => window.innerWidth <= PHONE)
  useEffect(() => {
    const look = () => setPhone(window.innerWidth <= PHONE)
    window.addEventListener('resize', look)
    return () => window.removeEventListener('resize', look)
  }, [])
  return phone
}

// Moves the simulation forward and draws it again on every frame.
function Film({ sim, playing, skin, step, Stage, change, onFrame }) {
  const holder = useRef(null)
  const [tall, setTall] = useState(() => window.innerWidth <= PHONE)
  const [onScreen, setOnScreen] = useState(true)
  const [, redraw] = useState(0)

  useEffect(() => {
    const size = new ResizeObserver(([e]) => setTall(e.contentRect.width < 520 || window.innerWidth <= PHONE))
    // Rest while scrolled away, so two pictures on one page stay light.
    const view = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting))
    size.observe(holder.current)
    view.observe(holder.current)
    return () => { size.disconnect(); view.disconnect() }
  }, [])

  useEffect(() => {
    if (!playing || !onScreen) return
    let last = performance.now()
    let id = requestAnimationFrame(function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      // The first frame can carry a time from just before the start. Time must never go backwards.
      if (dt > 0) sim.step(dt)
      redraw((n) => n + 1)
      onFrame()
      id = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(id)
  }, [sim, playing, onScreen, onFrame])

  return <div className="stage" ref={holder}><Stage {...{ sim, playing, skin, step, tall, change }} /></div>
}
