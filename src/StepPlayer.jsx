import { useEffect, useMemo, useRef, useState } from 'react'
import { ui, useLang } from './i18n.jsx'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Step buttons, the moving picture with its explanation, and "Try it yourself" as the last step.
// Every topic uses this. The topic gives:
//   name      the heading
//   steps     [{ sim, title, shop, computer }], where `sim` is the settings for that step
//   tryIt     { sim, title, intro } for the last step
//   Sim       the simulation class, with step(seconds)
//   Stage     draws the simulation as an <svg>
//   Controls  the sliders and buttons of "Try it yourself"
//   scores    (sim) => [{ label, value, bad }], the numbers under the picture
//   mood      (sim) => ({ ok, en, ta }), the live message in "Try it yourself"
// Stage and Controls change the simulation with change((sim) => ...). Stage gets `change` only in "Try it yourself".
export function StepPlayer({ name, steps, tryIt, Sim, Stage, Controls, scores, mood }) {
  const { t } = useLang()
  const last = steps.length // the index after the last story step is "Try it"
  const [at, setAt] = useState(0)
  const [round, setRound] = useState(0)
  const [playing, setPlaying] = useState(!calm)
  const [skin, setSkin] = useState('shop')
  const [, refresh] = useState(0)
  const top = useRef(null)
  const trying = at === last
  const step = trying ? tryIt : steps[at]
  const sim = useMemo(() => {
    const s = new Sim(step.sim)
    // Without motion, start with the picture already busy.
    if (calm) for (let i = 0; i < 240; i++) s.step(1 / 60)
    return s
  }, [at, round])

  const go = (n) => {
    setAt(n)
    setPlaying(!calm)
    if (top.current.getBoundingClientRect().top < 60) top.current.scrollIntoView({ block: 'start' })
  }
  const change = (fn) => { fn(sim); refresh((n) => n + 1) }

  return (
    <>
      <div className="lesson-head" ref={top}>
        <h1>{name}</h1>
        <nav className="dots" aria-label={ui.step}>
          {[...steps, tryIt].map((s, i) => (
            <button key={i} className={i < at ? 'past' : ''} aria-current={i === at ? 'step' : undefined}
              aria-label={i === last ? ui.tryIt : `${ui.step} ${i + 1}: ${s.title}`} onClick={() => go(i)}>
              {i === last ? ui.tryIt : i + 1}
            </button>
          ))}
        </nav>
      </div>

      <div className={trying ? 'play trying' : 'play story'}>
        <section className="picture">
          <div className="picture-top">
            <div className="seg" role="group">
              <button aria-pressed={skin === 'shop'} onClick={() => setSkin('shop')}>{ui.shop}</button>
              <button aria-pressed={skin === 'computer'} onClick={() => setSkin('computer')}>{ui.computer}</button>
            </div>
            <div className="controls">
              <button onClick={() => setPlaying((p) => !p)}>{playing ? ui.pause : ui.play}</button>
              <button onClick={() => { setRound((n) => n + 1); setPlaying(true) }}>{ui.replay}</button>
            </div>
          </div>
          <Live key={`${at}-${round}`} {...{ sim, playing, skin, step, Stage, scores }}
            mood={trying ? mood : undefined} change={trying ? change : undefined} />
        </section>

        <section className="talk">
          <div aria-live="polite">
            <h2>{step.title}</h2>
            {trying ? <p className="try-intro">{t(tryIt.intro)}</p> : (
              ['shop', 'computer'].map((k) => (
                <button key={k} className="say" aria-pressed={skin === k} onClick={() => setSkin(k)}>
                  <b>{k === 'shop' ? ui.inShop : ui.inComputer}</b>
                  <span>{t(step[k])}</span>
                </button>
              ))
            )}
          </div>
          {trying && <Controls sim={sim} change={change} />}
          <div className="move">
            <button onClick={() => go(at - 1)} disabled={at === 0}>{ui.back}</button>
            {trying
              ? <button className="main" onClick={() => document.getElementById('remember').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })}>{ui.toRecap}</button>
              : <button className="main" onClick={() => go(at + 1)}>{at === last - 1 ? ui.tryIt : ui.next}</button>}
          </div>
        </section>
      </div>
    </>
  )
}

// The picture with its message and numbers. It updates often, so the text around it does not have to.
function Live({ sim, playing, skin, step, Stage, scores, mood, change }) {
  const { t } = useLang()
  const [, tick] = useState(0)
  const count = useRef(0)
  const onFrame = useRef(() => { if (++count.current % 12 === 0) tick((n) => n + 1) }).current
  const now = mood?.(sim)
  return (
    <>
      <Film {...{ sim, playing, skin, step, Stage, change, onFrame }} />
      {now && <p className={`mood ${now.ok ? 'ok' : 'bad'}`}>{t(now)}</p>}
      <dl className="score">
        {scores(sim).map((s) => <div key={s.label} className={s.bad ? 'bad' : ''}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
      </dl>
    </>
  )
}

// Moves the simulation forward and draws it again on every frame.
function Film({ sim, playing, skin, step, Stage, change, onFrame }) {
  const holder = useRef(null)
  const [tall, setTall] = useState(() => window.innerWidth < 620)
  const [, redraw] = useState(0)

  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setTall(e.contentRect.width < 520))
    watch.observe(holder.current)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let id = requestAnimationFrame(function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      sim.step(dt)
      redraw((n) => n + 1)
      onFrame()
      id = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(id)
  }, [sim, playing, onFrame])

  return <div className="stage" ref={holder}><Stage {...{ sim, playing, skin, step, tall, change }} /></div>
}
