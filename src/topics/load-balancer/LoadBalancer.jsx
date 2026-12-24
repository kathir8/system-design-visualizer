import { StepPlayer } from '../../StepPlayer.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim) => moods[sim.mood]
const scores = (sim) => [
  { label: labels.served, value: sim.done },
  { label: labels.waiting, value: sim.waiting },
  { label: labels.lost, value: sim.lost, bad: sim.lost > 0 },
  { label: labels.time, value: `${sim.averageTime?.toFixed(1) ?? 0}s` },
]

export function LoadBalancer() {
  return (
    <main className="lesson">
      <StepPlayer name="Load balancer" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood }} />
      <Recap recap={recap} />
      <CodeSamples code={code} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change }) {
  return (
    <div className="try">
      <label className="slide">
        <span>{labels.customers} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.4" max="6" step="0.2" value={sim.rate} onChange={(e) => change((s) => { s.rate = +e.target.value; s.untilNext = Math.min(s.untilNext, 1 / s.rate) })} />
      </label>
      <div className="row">
        <span id="n-counters">{labels.counters}</span>
        <div className="count" role="group" aria-labelledby="n-counters">
          <button aria-label={`${labels.counters} -1`} disabled={sim.servers.length <= 1} onClick={() => change((s) => s.setServerCount(s.servers.length - 1))}>−</button>
          <output>{sim.servers.length}</output>
          <button aria-label={`${labels.counters} +1`} disabled={sim.servers.length >= 5} onClick={() => change((s) => s.setServerCount(s.servers.length + 1))}>+</button>
        </div>
      </div>
      <div className="row">
        <span id="n-slow">{labels.slow}</span>
        <div className="seg" role="group" aria-labelledby="n-slow">
          {sim.servers.map(({ speed }, i) => <button key={i} aria-label={`${labels.counter} ${i + 1}`} aria-pressed={speed < 1} onClick={() => change((s) => s.setSlow(i, speed === 1))}>{i + 1}</button>)}
        </div>
      </div>
      <label className="row">
        <span>{labels.helper}</span>
        <input type="checkbox" role="switch" checked={sim.lb} onChange={(e) => change((s) => { s.lb = e.target.checked; s.requests = s.requests.filter((r) => r.phase === 'wait' || r.phase === 'serve') })} />
      </label>
      <fieldset disabled={!sim.lb}>
        <legend>{labels.rule}</legend>
        <div className="seg">
          {['turn', 'shortest'].map((a) => <button key={a} aria-pressed={sim.algo === a} onClick={() => change((s) => { s.algo = a })}>{labels[a]}</button>)}
        </div>
      </fieldset>
    </div>
  )
}
