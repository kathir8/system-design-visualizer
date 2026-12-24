import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { showTypes, Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { useLang } from '../../i18n.jsx'
import { Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const scores = (sim) => [
  { label: labels.served, value: sim.done },
  { label: labels.waiting, value: sim.waiting },
  { label: labels.lost, value: sim.lost, bad: sim.lost > 0 },
  { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' },
]

export function LoadBalancer() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('turn')
  return (
    <main className="lesson">
      <StepPlayer name="Load balancer" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, pickType }) {
  const { t } = useLang()
  const type = allTypes.find((a) => a.id === sim.algo)
  // "Strong counter" needs a strong counter to make sense, so Counter 1 becomes one.
  const choose = (id) => change((s) => { s.algo = id; s.makeStrong(0, id === 'weighted') })
  return (
    <div className="try">
      <label className="slide">
        <span>{labels.customers[skin]} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.4" max="6" step="0.2" value={sim.rate} onChange={(e) => change((s) => { s.rate = +e.target.value; s.untilNext = Math.min(s.untilNext, 1 / s.rate) })} />
      </label>
      <div className="row">
        <span id="n-counters">{labels.counters[skin]}</span>
        <div className="count" role="group" aria-labelledby="n-counters">
          <button aria-label={`${labels.counters[skin]} -1`} disabled={sim.servers.length <= 1} onClick={() => change((s) => s.setServerCount(s.servers.length - 1))}>−</button>
          <output>{sim.servers.length}</output>
          <button aria-label={`${labels.counters[skin]} +1`} disabled={sim.servers.length >= 5} onClick={() => change((s) => s.setServerCount(s.servers.length + 1))}>+</button>
        </div>
      </div>
      <div className="row">
        <span id="n-slow">{labels.slow[skin]}</span>
        <div className="seg" role="group" aria-labelledby="n-slow">
          {sim.servers.map(({ speed }, i) => <button key={i} aria-label={`${labels.counter[skin]} ${i + 1}`} aria-pressed={speed < 1} onClick={() => change((s) => s.setSlow(i, speed >= 1))}>{i + 1}</button>)}
        </div>
      </div>
      <label className="row">
        <span>{labels.helper[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.lb} onChange={(e) => change((s) => { s.lb = e.target.checked; s.requests = s.requests.filter((r) => r.phase === 'wait' || r.phase === 'serve') })} />
      </label>
      <fieldset disabled={!sim.lb}>
        <legend>{labels.rule[skin]}</legend>
        <div className="seg four">
          {allTypes.slice(0, 4).map((a) => <button key={a.id} type="button" aria-pressed={sim.algo === a.id} onClick={() => choose(a.id)}>{skin === 'shop' ? a.name : a.tech}</button>)}
        </div>
        <p className="hint"><b>Good when:</b> {t(type.when[skin])} <button type="button" onClick={() => { pickType(type.id); showTypes() }}>See its good and bad day</button></p>
      </fieldset>
    </div>
  )
}
