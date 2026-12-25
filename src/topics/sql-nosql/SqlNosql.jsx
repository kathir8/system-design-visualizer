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
  const time = { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' }
  const waiting = { label: labels.waiting, value: sim.waiting }
  const looks = { label: labels.looks, value: sim.looks || '–' }
  const { change, crowd } = sim.cfg
  if (change) return [
    { label: labels.fixed[skin], value: `${sim.corrected} of ${sim.kind === 'tables' ? 1 : 3}`, bad: sim.changed && sim.corrected < (sim.kind === 'tables' ? 1 : 3) },
    { label: labels.right, value: sim.done },
    { label: labels.wrong, value: sim.wrong, bad: sim.wrong > 0 },
    looks,
  ]
  if (sim.columns.length === 2 && !sim.buses.length || sim.columns.includes('boat') && !crowd) return [{ label: labels.saved, value: sim.done }, waiting, { label: labels.empty[skin], value: sim.empty, bad: sim.empty > 0 }, time]
  if (sim.buses[0]?.left !== undefined) return [{ label: labels.answered, value: sim.done }, { label: labels.refused[skin], value: sim.refused }, looks, time]
  if (crowd?.patience) return [{ label: labels.answered, value: sim.done }, { label: labels.left[skin], value: sim.lost, bad: sim.lost > 0 && !(sim.trying && moods[sim.mood].ok) }, waiting, looks]
  return [{ label: labels.answered, value: sim.done }, waiting, looks, time]
}

export function SqlNosql() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('relational')
  return (
    <main className="lesson">
      <StepPlayer name="SQL and NoSQL" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  // The button below changes by itself when the new trip is written, so look at the simulation again and again.
  const [, look] = useState(0)
  useEffect(() => { const id = setInterval(() => look((n) => n + 1), 250); return () => clearInterval(id) }, [])
  const next = sim.nextExtra
  const Choice = ({ name, options, value, pick }) => (
    <fieldset>
      <legend>{name}</legend>
      <div className="seg">
        {options.map(([id, text]) => <button key={id} type="button" aria-pressed={value === id} onClick={() => change((s) => pick(s, id))}>{text}</button>)}
      </div>
    </fieldset>
  )
  return (
    <div className="try">
      {Choice({ name: labels.keep[skin], options: Object.entries(labels.stores).map(([id, n]) => [id, n[skin]]), value: sim.kind, pick: (s, id) => s.setKind(id) })}
      {Choice({ name: labels.ask[skin], options: Object.entries(labels.questions), value: sim.question, pick: (s, id) => s.setQuestion(id) })}
      <label className="slide">
        <span>{labels.crowd[skin]} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.2" max="3" step="0.2" value={sim.rate} onChange={(e) => change((s) => s.setRate(+e.target.value))} />
      </label>
      {/* Only complete envelopes can be shared out, so the linked lists stay at one desk. */}
      {sim.kind === 'envelopes' && <div className="row">
        <span id="n-desks">{labels.desks[skin]}</span>
        <div className="seg" role="group" aria-labelledby="n-desks">
          {[1, 3].map((n) => <button key={n} type="button" aria-pressed={sim.desks.length === n} onClick={() => change((s) => { if (s.desks.length !== n) s.setDesks(n) })}>{n}</button>)}
        </div>
      </div>}
      <button type="button" className="wipe" disabled={!next || sim.bringing} onClick={() => { change((s) => s.bring()); play() }}>
        {next ? `${labels.bring[skin]} ${labels.extras[next]}` : labels.noMore[skin]}
      </button>
    </div>
  )
}
