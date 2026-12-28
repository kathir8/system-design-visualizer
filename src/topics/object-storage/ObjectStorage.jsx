import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types, showTypes } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { scores } from './scores.js'
import { Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
export function ObjectStorage() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('block')
  return (
    <main className="lesson">
      <StepPlayer name="File and object storage" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={setType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

// Which type each place belongs to.
const TYPE = { cupboard: 'block', cabinet: 'file', store: 'object' }

function Controls({ sim, change, skin, pickType }) {
  const type = allTypes.find((t) => t.id === TYPE[sim.place])
  const slide = (key, value, max, set) => (
    <label className="slide">
      <span>{labels[key][skin]} <b>{value}</b></span>
      <input type="range" min="0" max={max} step="1" value={value} onChange={(e) => change((s) => set(s, +e.target.value))} />
    </label>
  )
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.place[skin]}</legend>
        <div className="seg four">
          {Object.entries(labels.places).map(([id, name]) => <button key={id} type="button" aria-pressed={sim.place === id} onClick={() => change((s) => s.setPlace(id))}>{name[skin]}</button>)}
        </div>
        <p className="hint"><b>{skin === 'shop' ? type.name : type.tech}</b> <button type="button" onClick={() => { pickType(type.id); showTypes() }}>See its good and bad day</button></p>
      </fieldset>
      {slide('people', Math.round(sim.rate * 10), 8, (s, n) => s.setRate(n / 10))}
      {slide('fresh', Math.round(sim.fresh * 10), 3, (s, n) => s.setFresh(n / 10))}
      {sim.place === 'store' && (
        <label className="row">
          <span>{labels.slips[skin]}</span>
          <input type="checkbox" role="switch" checked={sim.slips} onChange={(e) => change((s) => s.setSlips(e.target.checked))} />
        </label>
      )}
      <button type="button" className="wipe" onClick={() => change((s) => s.mice())}>{labels.mice[skin]}</button>
    </div>
  )
}
