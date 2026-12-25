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
  // Each picture shows the number that tells its story.
  const third = sim.store === 'copies' ? { label: labels.wrong, value: sim.wrong, bad: sim.wrong > 0 }
    : sim.says === 'rules' ? { label: labels.refused[skin], value: sim.refused, bad: sim.refused > 0 }
    : sim.store === 'head' || sim.trying ? { label: labels.lost, value: sim.lost, bad: sim.lost > 0 }
    : { label: labels.looks[skin], value: sim.averageLooks ? sim.averageLooks.toFixed(1).replace('.0', '') : '–' }
  return [
    { label: labels.asked[skin], value: sim.asked },
    { label: labels.done[skin], value: sim.done },
    third,
    { label: labels.time, value: seconds(sim.averageTime) },
  ]
}

export function Database() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('relational')
  return (
    <main className="lesson">
      <StepPlayer name="What is a database" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Choice({ name, options, value, pick }) {
  return (
    <fieldset>
      <legend>{name}</legend>
      <div className="seg">
        {options.map(([v, text]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => pick(v)}>{text}</button>)}
      </div>
    </fieldset>
  )
}

function Controls({ sim, change, skin, play }) {
  const numbers = (list) => list.map((n) => [n, n])
  return (
    <div className="try">
      <Choice name={labels.store} options={Object.entries(labels.stores).map(([k, v]) => [k, v[skin]])} value={sim.store} pick={(v) => change((s) => s.setStore(v))} />
      <Choice name={labels.lines} options={numbers([5, 20])} value={sim.known.length} pick={(n) => change((s) => s.setLines(n))} />
      <Choice name={labels.rate[skin]} options={numbers([4, 12, 25])} value={sim.perMinute} pick={(n) => change((s) => s.setPerMinute(n))} />
      <button type="button" className="wipe" onClick={() => { play?.(); change((s) => s.sleep()) }}>{labels.night[skin]}</button>
    </div>
  )
}
