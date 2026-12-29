import { useMemo, useRef, useState } from 'react'
import { ui, useLang } from './i18n.jsx'
import { calm, Live, makeSim, usePhone } from './Live.jsx'
import { showTypes } from './Types.jsx'

const Sign = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>

// Step buttons, the moving picture with its explanation, and "Try it yourself" as the last step.
// Every topic uses this. The topic gives:
//   name      the heading
//   steps     [{ sim, title, shop, computer }], where `sim` is the settings for that step
//   tryIt     { sim, title, shop, computer } for the last step
//   Sim       the simulation class, with step(seconds)
//   Stage     draws the simulation as an <svg>
//   Controls  the sliders and buttons of "Try it yourself". It can call play() when the picture has to move
//   scores    (sim, skin) => [{ label, value, bad }], the numbers under the picture
//   skin, setSkin   'shop' or 'computer', kept by the topic page because the types section follows it too
//   pickType  (id) => opens a type in the types section. Leave it out if the topic has no types
//   mood      (sim, skin) => ({ ok, en, ta }), the live message in "Try it yourself"
// Stage and Controls change the simulation with change((sim) => ...). Stage gets `change` only in "Try it yourself".
export function StepPlayer({ name, steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }) {
  const { t } = useLang()
  const last = steps.length // the index after the last story step is "Try it"
  const [at, setAt] = useState(0)
  const [round, setRound] = useState(0)
  const [playing, setPlaying] = useState(!calm)
  const [, refresh] = useState(0)
  const top = useRef(null)
  const trying = at === last
  const phone = usePhone()
  const step = trying ? tryIt : steps[at]
  const sim = useMemo(() => makeSim(Sim, step.sim), [at, round])

  const go = (n) => {
    setAt(n)
    setPlaying(!calm)
    if (top.current.getBoundingClientRect().top < 60) top.current.scrollIntoView({ block: 'start' })
  }
  // On a phone, Pause and Restart of a story step stand in the bar of the "Next" button. So they never lie on the picture and take no room from it.
  const inBar = phone && !trying
  const controls = (
    <div className="controls">
      <button onClick={() => setPlaying((p) => !p)}>{inBar && <Sign d={playing ? 'M8 5v14M16 5v14' : 'M7 5l12 7-12 7z'} />}{playing ? ui.pause : ui.play}</button>
      <button onClick={() => { setRound((n) => n + 1); setPlaying(true) }}>{inBar && <Sign d="M18 8a7 7 0 1 0 1 6M19 3v6h-6" />}{ui.replay}</button>
    </div>
  )
  const change = (fn) => { fn(sim); refresh((n) => n + 1) }

  return (
    <>
      <div className="lesson-head" ref={top}>
        <h1>{name}</h1>
        <nav className="dots" aria-label={ui.step}>
          {[...steps, tryIt].map((s, i) => (
            <button key={i} className={i < at ? 'past' : ''} aria-current={i === at ? 'step' : undefined}
              aria-label={i === last ? ui.tryIt : `${ui.step} ${i + 1}: ${s.title}`} onClick={() => go(i)}>
              {i === last ? <>Try it<span> yourself</span></> : i + 1}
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
            {!inBar && controls}
          </div>
          <Live key={`${at}-${round}`} {...{ sim, playing, skin, step, Stage, scores }}
            mood={trying ? mood : undefined} change={trying ? change : undefined} />
        </section>

        <section className="talk">
          <div aria-live="polite">
            <h2>{step.title}</h2>
            {trying ? <p className="try-intro">{t(tryIt[skin])}</p> : (
              ['shop', 'computer'].map((k) => (
                <button key={k} className="say" aria-pressed={skin === k} onClick={() => setSkin(k)}>
                  <b>{k === 'shop' ? ui.inShop : ui.inComputer}</b>
                  <span>{t(step[k])}</span>
                </button>
              ))
            )}
          </div>
          {trying && <Controls {...{ sim, change, skin, pickType }} play={() => setPlaying(true)} />}
          <div className="move">
            <button onClick={() => go(at - 1)} disabled={at === 0}>{ui.back}</button>
            {inBar && controls}
            {trying && pickType ? <button className="main" onClick={showTypes}>{ui.toTypes}</button> : trying
              ? <button className="main" onClick={() => document.getElementById('remember').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })}>{ui.toRecap}</button>
              : <button className="main" onClick={() => go(at + 1)}>{at === last - 1 ? ui.tryIt : ui.next}</button>}
          </div>
        </section>
      </div>
    </>
  )
}
