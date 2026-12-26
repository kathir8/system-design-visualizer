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

const WAITS = { no: 'async', one: 'semi', all: 'sync' }
const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const scores = (sim, skin) => {
  const { write, crash, pair, who } = sim.cfg
  const danger = sim.trying || crash || (pair && who === 'all')
  return [
    write ? { label: labels.saved, value: sim.acks } : { label: labels.done[skin], value: sim.done },
    { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 },
    danger ? { label: labels.gone, value: sim.gone, bad: sim.gone > 0 } : null,
    write ? { label: labels.old, value: sim.old, bad: sim.old > 0 } : null,
    { label: labels.waiting, value: sim.waiting },
  ].filter(Boolean)
}

export function Replication() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('async')
  return (
    <main className="lesson">
      <StepPlayer name="Replication" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play, pickType }) {
  const { t } = useLang()
  const type = allTypes.find((a) => a.id === WAITS[sim.wait])
  const slide = (label, value, max, set) => (
    <label className="slide">
      <span>{label} <b>{value.toFixed(1)} {labels.perSecond}</b></span>
      <input type="range" min="0.1" max={max} step="0.1" value={value} onChange={(e) => change((s) => set(s, +e.target.value))} />
    </label>
  )
  return (
    <div className="try">
      <div className="row">
        <span id="r-open">{labels.open[skin]}</span>
        <div className="seg" role="group" aria-labelledby="r-open">
          {[1, 0, 2].map((i) => <button key={i} type="button" aria-label={`${labels.one[skin]} ${i + 1}`} aria-pressed={sim.shops[i].up} onClick={() => { change((s) => s.toggle(i)); play() }}>{i + 1}</button>)}
        </div>
      </div>
      <fieldset>
        <legend>{labels.when[skin]}</legend>
        <div className="seg four" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(128px, 1fr))' }}>
          {Object.entries(WAITS).map(([w, id]) => { const a = allTypes.find((x) => x.id === id); return <button key={w} type="button" aria-pressed={sim.wait === w} onClick={() => change((s) => s.setWait(w))}>{skin === 'shop' ? a.name : a.tech}</button> })}
        </div>
        <p className="hint"><b>Good when:</b> {t(type.when[skin])} <button type="button" onClick={() => { pickType(type.id); showTypes() }}>See its good and bad day</button></p>
      </fieldset>
      {slide(labels.read[skin], sim.read, 2, (s, v) => s.setRead(v))}
      {slide(labels.write[skin], sim.write, 0.6, (s, v) => s.setWrite(v))}
    </div>
  )
}
