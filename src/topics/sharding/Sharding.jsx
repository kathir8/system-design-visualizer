import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { showTypes, Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { useLang } from '../../i18n.jsx'
import { Sim } from './sim.js'
import { labels, moods, quiz, recap, redBag, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const scores = (sim, skin) => [
  { label: labels.done[skin], value: sim.done },
  { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 },
  sim.cfg.room > 3 && (sim.trying || sim.cfg.shops < sim.cfg.room) ? { label: labels.moved[skin], value: sim.moved } : null,
  sim.shops.length > 1 && !(sim.cfg.room > 3) ? { label: labels.asks[skin], value: sim.asks.toFixed(1), bad: sim.asks > 1.05 } : null,
  { label: labels.waiting, value: sim.waiting },
].filter(Boolean)

export function Sharding() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('hash')
  return (
    <main className="lesson">
      <StepPlayer name="Sharding" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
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
  return (
    <div className="try">
      <div className="row">
        <span id="s-open">{labels.open[skin]}</span>
        <div className="seg" role="group" aria-labelledby="s-open">
          {sim.shops.slice(0, sim.count).map((s) => <button key={s.i} type="button" aria-label={`${labels.one[skin]} ${s.i + 1}`} aria-pressed={s.up} onClick={() => { change((x) => x.toggle(s.i)); play() }}>{s.i + 1}</button>)}
        </div>
      </div>
      <div className="row">
        <span id="s-many">{labels.many[skin]}</span>
        <div className="seg" role="group" aria-labelledby="s-many">
          {[3, 4].map((k) => <button key={k} type="button" aria-pressed={sim.count === k} onClick={() => { change((s) => s.setCount(k)); play() }}>{k}</button>)}
        </div>
      </div>
      <fieldset>
        <legend>{labels.how[skin]}</legend>
        <div className="seg">
          {['hash', 'range'].map((id) => { const a = allTypes.find((x) => x.id === id); return <button key={id} type="button" aria-pressed={sim.rule === id} onClick={() => { change((s) => s.setRule(id)); play() }}>{skin === 'shop' ? a.name : a.tech}</button> })}
        </div>
        <p className="hint"><b>Good when:</b> {t(type.when[skin])} <button type="button" onClick={() => { pickType(type.id); showTypes() }}>See its good and bad day</button></p>
      </fieldset>
      <label className="slide">
        <span>{labels.rate[skin]} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.2" max="2.4" step="0.1" value={sim.rate} onChange={(e) => change((s) => s.setRate(+e.target.value))} />
      </label>
      <button type="button" className="wipe" disabled={!sim.canLose().length} onClick={() => { change((s) => s.search()); play() }}>{labels.search[skin]}</button>
      <p className="hint">{t(redBag[skin])}</p>
    </div>
  )
}
