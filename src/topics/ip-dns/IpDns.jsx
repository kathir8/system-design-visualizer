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
const scores = (sim, skin) => [
  { label: labels.done, value: sim.done },
  { label: labels.lost, value: sim.lost, bad: sim.lost > 0 },
  sim.desk ? { label: labels.calls[skin], value: sim.calls } : { label: labels.waiting, value: sim.trips.length },
  { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' },
]

export function IpDns() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('public')
  return (
    <main className="lesson">
      <StepPlayer name="IP address and DNS" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

const Choice = ({ head, options, value, pick }) => (
  <fieldset>
    <legend>{head}</legend>
    <div className="seg">
      {options.map(([key, name]) => <button key={key} type="button" aria-pressed={value === key} onClick={() => pick(key)}>{name}</button>)}
    </div>
  </fieldset>
)

function Controls({ sim, change, skin }) {
  const n = sim.homes.length
  const name = labels.homes[skin]
  const at = sim.doors.findIndex((d) => d.shop === 'cakes')
  const place = (no) => (skin === 'shop' ? `Door ${no}` : `203.0.113.${no}`)
  return (
    <div className="try">
      <div className="row">
        <span id="n-homes">{name}</span>
        <div className="count" role="group" aria-labelledby="n-homes">
          <button aria-label={`${name}: less`} disabled={n <= 1} onClick={() => change((s) => s.setHomes(n - 1))}>−</button>
          <output>{n}</output>
          <button aria-label={`${name}: more`} disabled={n >= 4} onClick={() => change((s) => s.setHomes(n + 1))}>+</button>
        </div>
      </div>
      <Choice head={labels.where[skin]} value={at} options={sim.doors.map((d, j) => [j, place(d.no)])} pick={(j) => change((s) => s.tryMove(j))} />
      <Choice head={labels.how[skin]} value={sim.by} options={[['name', labels.name], ['number', labels.number]]} pick={(by) => change((s) => s.setBy(by))} />
      <label className="row">
        <span>{labels.on[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.desk.on} onChange={(e) => change((s) => s.turnDesk(e.target.checked))} />
      </label>
      <button type="button" className="wipe" onClick={() => change((s) => s.wipe())}>{labels.wipe[skin]}</button>
    </div>
  )
}
