import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { showTypes, Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { useLang } from '../../i18n.jsx'
import { Sim } from './sim.js'
import { countHint, labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const scores = (sim, skin) => [
  { label: labels.done[skin], value: sim.done },
  { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 },
  { label: labels.called[skin], value: sim.called },
  { label: labels.waiting, value: sim.waiting },
]

export function ConsistentHashing() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('many')
  return (
    <main className="lesson">
      <StepPlayer name="Consistent hashing" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play, pickType }) {
  const { t } = useLang()
  const type = allTypes.find((a) => a.id === sim.rule)
  const does = (work) => () => { change(work); play() }
  return (
    <div className="try">
      <div className="row">
        <span id="c-open">{labels.open[skin]}</span>
        <div className="seg" role="group" aria-labelledby="c-open">
          {sim.booths.map((b) => <button key={b.i} type="button" aria-label={`${labels.one[skin]} ${b.i + 1}`} aria-pressed={b.up} onClick={does((s) => s.toggle(b.i))}>{b.i + 1}</button>)}
        </div>
      </div>
      <fieldset>
        <legend>{labels.how[skin]}</legend>
        <div className="seg four">
          {['count', 'ring', 'many'].map((id) => { const a = allTypes.find((x) => x.id === id); return <button key={id} type="button" aria-pressed={sim.rule === id} onClick={does((s) => s.setRule(id))}>{!a ? labels.count[skin] : skin === 'shop' ? a.name : a.tech}</button> })}
        </div>
        {type
          ? <p className="hint"><b>Good when:</b> {t(type.when[skin])} <button type="button" onClick={() => { pickType(type.id); showTypes() }}>See its good and bad day</button></p>
          : <p className="hint">{t(countHint[skin])}</p>}
      </fieldset>
      <label className="row">
        <span>{labels.hot[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.hot === 5} onChange={(e) => { const on = e.target.checked; change((s) => s.setHot(on ? 5 : 0)); play() }} />
      </label>
      <label className="slide">
        <span>{labels.rate[skin]} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.4" max="5" step="0.1" value={sim.rate} onChange={(e) => change((s) => s.setRate(+e.target.value))} />
      </label>
    </div>
  )
}
