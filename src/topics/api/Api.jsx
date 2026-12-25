import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const seconds = (n) => (n ? `${n.toFixed(1)}s` : '–')
const scores = (sim, skin) => {
  // In "Try it yourself" the old count is not red any more after the learner has fixed it.
  const fine = sim.trying && moods[sim.mood].ok
  if (sim.kind === 'many') return [
    { label: labels.here, value: `${sim.here} of 3` },
    { label: labels.trips[skin], value: sim.trips },
    { label: labels.all, value: seconds(sim.averageTime) },
  ]
  if (sim.kind === 'room') return [
    { label: labels.found, value: sim.done },
    { label: labels.lost, value: sim.lost, bad: sim.lost > 0 },
    { label: labels.mixed[skin], value: `${sim.mixed} of 6`, bad: sim.mixed > 0 },
  ]
  return [
    { label: labels.asked[skin], value: sim.asked },
    { label: labels.done, value: sim.done },
    { label: labels.refused[skin], value: sim.refused, bad: sim.refused > 0 && !fine },
    { label: labels.time, value: seconds(sim.averageTime) },
  ]
}

export function Api() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('open')
  return (
    <main className="lesson">
      <StepPlayer name="What is an API" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin }) {
  const { pin, old } = sim.board
  const { know } = sim
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.inside[skin]}</legend>
        <div className="seg">
          {Object.entries(labels.who).map(([who, name]) => (
            <button key={who} type="button" aria-pressed={sim.inside === who} onClick={() => change((s) => s.setInside(who))}>{name[skin]}</button>
          ))}
        </div>
      </fieldset>
      <label className="row">
        <span>{labels.pin[skin]}</span>
        <input type="checkbox" role="switch" checked={pin} onChange={(e) => change((s) => s.setPin(e.target.checked))} />
      </label>
      {/* There is an old line to keep only after the board has changed. */}
      <fieldset disabled={!pin}>
        <label className="row">
          <span>{labels.old[skin]}</span>
          <input type="checkbox" role="switch" checked={old} onChange={(e) => change((s) => s.setOld(e.target.checked))} />
        </label>
      </fieldset>
      <div className="row">
        <span id="n-know">{labels.know[skin]}</span>
        <div className="count" role="group" aria-labelledby="n-know">
          <button type="button" aria-label={`${labels.know[skin]}: less`} disabled={know <= 0} onClick={() => change((s) => s.setKnow(know - 1))}>−</button>
          <output>{know}</output>
          <button type="button" aria-label={`${labels.know[skin]}: more`} disabled={know >= sim.callers.length} onClick={() => change((s) => s.setKnow(know + 1))}>+</button>
        </div>
      </div>
    </div>
  )
}
