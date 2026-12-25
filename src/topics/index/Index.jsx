import { useEffect, useState } from 'react'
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
const scores = (sim, skin) => {
  const { asks, patience, compare } = sim.cfg
  const writes = asks?.some((a) => ['NEW', 'REPRICE'].includes(a.do)) || sim.question === 'SWAP'
  return [
    { label: labels.answered[skin], value: sim.done },
    patience ? { label: labels.left[skin], value: sim.lost, bad: sim.lost > 0 && !(sim.trying && moods[sim.mood].ok) } : null,
    { label: labels.waiting, value: sim.waiting },
    writes ? { label: labels.writes, value: sim.wrote || '–' } : { label: labels.looks, value: sim.looks || '–', bad: compare && sim.looks > 20 },
    patience ? null : { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' },
  ].filter(Boolean)
}

export function Index() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('sorted')
  return (
    <main className="lesson">
      <StepPlayer name="Index" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  // A notebook is ready only after a while, so look at the simulation again and again.
  const [, look] = useState(0)
  useEffect(() => { const id = setInterval(() => look((n) => n + 1), 250); return () => clearInterval(id) }, [])
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.want[skin]}</legend>
        <div className="seg">
          {Object.entries(labels.questions).map(([id, text]) => <button key={id} type="button" aria-pressed={sim.question === id} onClick={() => change((s) => s.setQuestion(id))}>{text[skin] ?? text}</button>)}
        </div>
      </fieldset>
      <div className="row">
        <span id="n-lists">{labels.notebooks[skin]}</span>
        <div className="seg" role="group" aria-labelledby="n-lists">
          {Object.entries(labels.books).map(([id, text]) => {
            const on = sim.has(id) || sim.making === id
            return <button key={id} type="button" aria-pressed={on} disabled={Boolean(sim.making)} onClick={() => { change((s) => s.setNotebook(id, !on)); play() }}>{text}</button>
          })}
        </div>
      </div>
      <label className="slide">
        <span>{labels.crowd[skin]} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.1" max="1.5" step="0.1" value={sim.rate} onChange={(e) => change((s) => s.setRate(+e.target.value))} />
      </label>
    </div>
  )
}
