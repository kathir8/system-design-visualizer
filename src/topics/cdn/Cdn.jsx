import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { LONG, Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })

const scores = (sim, skin) => {
  const last = {
    city: { label: labels.city[skin], value: sim.cityWork },
    waiting: { label: labels.waiting[skin], value: sim.waiting, bad: sim.waiting > 4 },
    old: { label: labels.old[skin], value: sim.old, bad: sim.old > 0 },
    lost: { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 },
  }
  return [
    { label: labels.done[skin], value: sim.done },
    { label: labels.time, value: `${sim.time2get.toFixed(1)}s`, bad: sim.time2get > LONG },
    sim.shops.some((s) => s.there) ? { label: labels.near[skin], value: `${sim.near}%` } : sim.show === 'city' ? last.waiting : last.city,
    last[sim.show],
  ]
}

export function Cdn() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('pull')
  return (
    <main className="lesson">
      <StepPlayer name="CDN" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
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
      <fieldset>
        <legend>{labels.shops[skin]}</legend>
        <div className="seg">
          {sim.shops.map(({ town, there }) => <button key={town} type="button" aria-pressed={there} onClick={() => change((s) => s.setShop(town, !there))}>{labels.town[skin]} {town + 1}</button>)}
        </div>
      </fieldset>
      <label className="row">
        <span>{labels.crowd[skin]}</span>
        <input type="checkbox" role="switch" checked={Boolean(sim.crowd)} onChange={(e) => change((s) => s.setCrowd(e.target.checked))} />
      </label>
      <button type="button" className="wipe" onClick={() => change((s) => s.clickChange())}>{labels.change[skin]}</button>
      <fieldset>
        <legend>{labels.ttl[skin]}</legend>
        <div className="seg">
          {labels.keeps.map(([n, text]) => <button key={n} type="button" aria-pressed={sim.ttl === n} onClick={() => change((s) => s.setTtl(n))}>{text}</button>)}
        </div>
      </fieldset>
      <label className="row">
        <span>{labels.numbers[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.numbers} onChange={(e) => change((s) => s.setNumbers(e.target.checked))} />
      </label>
    </div>
  )
}
