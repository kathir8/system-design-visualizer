import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { PARTS, Sim } from './sim.js'
import { labels, moods, partNames, quiz, recap, steps, tryIt } from './content.js'
import { typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const time = (sim) => (sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–')
const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
// "Try it yourself" counts every finished visit once: the full page, only a part of it, or no page.
const scores = (sim, skin) => sim.tryIt ? [
  { label: labels.visitsFull, value: sim.done },
  { label: labels.visitsPart, value: sim.partly, bad: sim.partly > 0 },
  { label: labels.visitsNone, value: sim.lost, bad: sim.lost > 0 },
  { label: labels.time, value: time(sim) },
] : [
  { label: sim.talk ? labels.answered : labels.opened[skin], value: sim.done },
  { label: labels.waiting, value: sim.waiting },
  sim.wantsOwn ? { label: labels.wrong, value: sim.wrong, bad: sim.wrong > 0 } : { label: labels.lost, value: sim.lost, bad: sim.lost > 0 },
  { label: labels.time, value: time(sim) },
]

export function Website() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('ready')
  return (
    <main className="lesson">
      <StepPlayer name="What is a website" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin }) {
  const stepper = (id, label, value, min, max, set) => (
    <div className="row">
      <span id={id}>{label}</span>
      <div className="count" role="group" aria-labelledby={id}>
        <button aria-label={`${label}: less`} disabled={sim[value] <= min} onClick={() => change((s) => set(s, -1))}>−</button>
        <output>{value === 'price' ? `₹${sim.price}` : sim.homes}</output>
        <button aria-label={`${label}: more`} disabled={sim[value] >= max} onClick={() => change((s) => set(s, 1))}>+</button>
      </div>
    </div>
  )
  return (
    <div className="try">
      {stepper('n-homes', labels.visitors[skin], 'homes', 1, 4, (s, d) => s.setVisitors(s.homes + d))}
      {stepper('n-price', labels.price, 'price', 5, 95, (s, d) => { s.price += 5 * d })}
      <label className="row">
        <span>{labels.on[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.on} onChange={(e) => change((s) => (e.target.checked ? s.turnOn() : s.turnOff()))} />
      </label>
      <fieldset>
        <legend>{labels.parts}</legend>
        <div className="seg four">
          {PARTS.map((p) => (
            <button key={p} type="button" aria-pressed={!sim.missing.has(p)} onClick={() => change((s) => { if (!s.missing.delete(p)) s.missing.add(p) })}>
              {partNames[p][skin === 'shop' ? 'name' : 'tech']}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
