import { useMemo, useRef, useState } from 'react'
import { ui, useLang } from '../../i18n.jsx'
import { Sim } from './sim.js'
import { moods, quiz, recap, steps, tryText, trySim } from './content.js'
import { Stage } from './Stage.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { code } from './code.js'

const LAST = steps.length // the index after the last story step is "Try it"
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function makeSim(cfg) {
  const sim = new Sim(cfg)
  // Without motion, start with people already in the picture.
  if (calm) for (let i = 0; i < 240; i++) sim.step(1 / 60)
  return sim
}

export function LoadBalancer() {
  const { t } = useLang()
  const [at, setAt] = useState(0)
  const [round, setRound] = useState(0)
  const [playing, setPlaying] = useState(!calm)
  const [skin, setSkin] = useState('shop')
  const [, refresh] = useState(0)
  const top = useRef(null)
  const trying = at === LAST
  const step = steps[at]
  const sim = useMemo(() => makeSim(trying ? trySim : steps[at].sim), [at, round])

  const go = (n) => {
    setAt(n)
    setPlaying(!calm)
    if (top.current.getBoundingClientRect().top < 60) top.current.scrollIntoView({ block: 'start' })
  }
  const change = (fn) => { fn(sim); refresh((n) => n + 1) }
  const tapServer = (i) => change((s) => (s.servers[i].up ? s.crash(i) : s.recover(i)))
  const title = t(trying ? tryText.title : step.title)

  return (
    <main className="lesson">
      <div className="lesson-head" ref={top}>
        <h1>Load balancer</h1>
        <nav className="dots" aria-label={t(ui.step)}>
          {[...steps, tryText].map((s, i) => (
            <button key={i} className={i < at ? 'past' : ''} aria-current={i === at ? 'step' : undefined}
              aria-label={i === LAST ? t(ui.tryIt) : `${t(ui.step)} ${i + 1}: ${t(s.title)}`} onClick={() => go(i)}>
              {i === LAST ? t(ui.tryIt) : i + 1}
            </button>
          ))}
        </nav>
      </div>

      <div className={trying ? 'play trying' : 'play story'}>
        <section className="picture">
          <div className="picture-top">
            <div className="seg" role="group">
              <button aria-pressed={skin === 'shop'} onClick={() => setSkin('shop')}>{t(ui.shop)}</button>
              <button aria-pressed={skin === 'computer'} onClick={() => setSkin('computer')}>{t(ui.computer)}</button>
            </div>
            <div className="controls">
              <button onClick={() => setPlaying((p) => !p)}>{t(playing ? ui.pause : ui.play)}</button>
              <button onClick={() => { setRound((n) => n + 1); setPlaying(true) }}>{t(ui.replay)}</button>
            </div>
          </div>
          <Live key={`${at}-${round}`} sim={sim} playing={playing} skin={skin} t={t} label={title}
            checks={trying ? sim.lb : step.checks} onTap={trying ? tapServer : undefined} />
        </section>

        <section className="talk">
          <div aria-live="polite">
            <h2>{title}</h2>
            {trying ? <p className="try-intro">{t(tryText.intro)}</p> : (
              ['shop', 'computer'].map((k) => (
                <button key={k} className="say" aria-pressed={skin === k} onClick={() => setSkin(k)}>
                  <b>{t(k === 'shop' ? ui.inShop : ui.inComputer)}</b>
                  <span>{t(step[k])}</span>
                </button>
              ))
            )}
          </div>
          {trying && <TryPanel sim={sim} change={change} t={t} />}
          <div className="move">
            <button onClick={() => go(at - 1)} disabled={at === 0}>{t(ui.back)}</button>
            {trying
              ? <button className="main" onClick={() => document.getElementById('remember').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })}>{t(ui.toRecap)}</button>
              : <button className="main" onClick={() => go(at + 1)}>{t(at === LAST - 1 ? ui.tryIt : ui.next)}</button>}
          </div>
        </section>
      </div>

      <Recap t={t} />
      <CodeSamples code={code} />
      <Quiz t={t} />
    </main>
  )
}

// Owns the per-frame updates so the text around it does not redraw 60 times a second.
function Live({ sim, playing, skin, t, label, checks, onTap }) {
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

function TryPanel({ sim, change, t }) {
  return (
    <div className="try">
      <label className="slide">
        <span>{t(ui.customers)} <b>{sim.rate.toFixed(1)} {t(ui.perSecond)}</b></span>
        <input type="range" min="0.4" max="6" step="0.2" value={sim.rate} onChange={(e) => change((s) => { s.rate = +e.target.value; s.untilNext = Math.min(s.untilNext, 1 / s.rate) })} />
      </label>
      <div className="row">
        <span id="n-counters">{t(ui.counters)}</span>
        <div className="count" role="group" aria-labelledby="n-counters">
          <button aria-label={`${t(ui.counters)} -1`} disabled={sim.servers.length <= 1} onClick={() => change((s) => s.setServerCount(s.servers.length - 1))}>−</button>
          <output>{sim.servers.length}</output>
          <button aria-label={`${t(ui.counters)} +1`} disabled={sim.servers.length >= 5} onClick={() => change((s) => s.setServerCount(s.servers.length + 1))}>+</button>
        </div>
      </div>
      <label className="row">
        <span>{t(ui.helper)}</span>
        <input type="checkbox" role="switch" checked={sim.lb} onChange={(e) => change((s) => { s.lb = e.target.checked; s.requests = s.requests.filter((r) => r.phase === 'wait' || r.phase === 'serve') })} />
      </label>
      <fieldset disabled={!sim.lb}>
        <legend>{t(ui.rule)}</legend>
        <div className="seg">
          {['turn', 'shortest'].map((a) => <button key={a} aria-pressed={sim.algo === a} onClick={() => change((s) => { s.algo = a })}>{t(ui[a])}</button>)}
        </div>
      </fieldset>
    </div>
  )
}

function Recap({ t }) {
  return (
    <section className="remember" id="remember">
      <h2>{t(ui.toRecap)}</h2>
      <p className="one-line">{t(recap.line)}</p>
      <dl>
        {recap.points.map((p) => <div key={p.head}><dt>{t(p.head)}</dt><dd>{t(p.body)}</dd></div>)}
      </dl>
    </section>
  )
}

function Quiz({ t }) {
  const [picked, setPicked] = useState({})
  return (
    <section className="quiz">
      <h2>{t(ui.quiz)}</h2>
      <ol>
        {quiz.map((item, i) => {
          const mine = picked[i]
          return (
            <li key={i}>
              <h3>{t(item.q)}</h3>
              {item.options.map((o, k) => (
                <button key={k} aria-pressed={mine === k} className={mine === k ? (k === item.right ? 'yes' : 'no') : ''}
                  onClick={() => setPicked((old) => ({ ...old, [i]: k }))}>{t(o)}</button>
              ))}
              <p role="status">{mine !== undefined && <><b>{t(mine === item.right ? ui.right : ui.wrong)}</b> {t(item.why)}</>}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
