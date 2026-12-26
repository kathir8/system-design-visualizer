import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { PLACES, Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })

const scores = (sim, skin) => {
  const last = {
    walks: { label: labels.walks[skin], value: sim.walks },
    old: { label: labels.old[skin], value: sim.old, bad: sim.old > 0 },
    lost: { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 },
    waiting: { label: labels.waiting, value: sim.waiting, bad: sim.waiting > 4 },
  }
  return [
    { label: labels.done[skin], value: sim.done },
    { label: labels.time, value: `${sim.time2get.toFixed(1)}s`, bad: sim.time2get > 8 },
    sim.places ? { label: labels.found[skin], value: `${sim.found}%` } : last.walks,
    last[sim.show],
  ]
}

export function Cache() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('aside')
  return (
    <main className="lesson">
      <StepPlayer name="Cache" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={setType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin }) {
  return (
    <div className="try">
      <div className="row">
        <span id="n-places">{labels.size[skin]}</span>
        <div className="count" role="group" aria-labelledby="n-places">
          <button type="button" aria-label={`${labels.size[skin]}: less`} disabled={sim.size <= 0} onClick={() => change((s) => s.setSize(s.size - 1))}>−</button>
          <output>{sim.size}</output>
          <button type="button" aria-label={`${labels.size[skin]}: more`} disabled={sim.size >= PLACES} onClick={() => change((s) => s.setSize(s.size + 1))}>+</button>
        </div>
      </div>
      <button type="button" className="wipe" onClick={() => change((s) => s.clickChange())}>{labels.change}</button>
      <fieldset>
        <legend>{labels.ttl[skin]}</legend>
        <div className="seg">
          {labels.keeps.map(([n, text]) => <button key={n} type="button" aria-pressed={sim.ttl === n} onClick={() => change((s) => s.setTtl(n))}>{text}</button>)}
        </div>
      </fieldset>
      <label className="row">
        <span>{labels.call[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.call} onChange={(e) => change((s) => s.setCall(e.target.checked))} />
      </label>
      <button type="button" className="wipe" disabled={!sim.size} onClick={() => change((s) => s.clickEmpty())}>{labels.empty[skin]}</button>
    </div>
  )
}
