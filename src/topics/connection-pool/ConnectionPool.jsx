import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { scores } from './scores.js'
import { HOOKS, Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
export function ConnectionPool() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('own')
  return (
    <main className="lesson">
      <StepPlayer name="Connection pool" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={setType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  const slide = (key, value, min, max, set) => (
    <label className="slide">
      <span>{labels[key][skin]} <b>{value}</b></span>
      <input type="range" min={min} max={max} step={key === 'crowd' ? 2 : 1} value={value} onChange={(e) => change((s) => set(s, +e.target.value))} />
    </label>
  )
  return (
    <div className="try">
      {slide('crowd', Math.round(sim.rate * 10), 0, 24, (s, n) => s.setRate(n / 10))}
      <label className="row">
        <span>{labels.pool[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.pool} onChange={(e) => change((s) => s.setPool(e.target.checked))} />
      </label>
      {sim.pool && slide('size', sim.size, 1, HOOKS, (s, n) => s.setCount(n))}
      {sim.pool && <button type="button" className="wipe" onClick={() => { change((s) => s.forgetOne()); play() }}>{labels.forget[skin]}</button>}
    </div>
  )
}
