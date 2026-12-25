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

// Each scene shows the numbers its text talks about.
function scores(sim, skin) {
  const lost = { label: labels.lost, value: sim.lost, bad: sim.lost > 0 }
  const wrong = { label: labels.wrong, value: sim.wrong, bad: sim.wrong > 0 }
  const refused = { label: labels.refused, value: sim.refused, bad: sim.refused > 0 }
  const trips = { label: labels.trips[skin], value: sim.asked }
  const time = { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' }
  if (sim.small) return [{ label: labels.looks, value: sim.looks }, trips, time]
  const first = [{ label: labels.done[skin], value: sim.done }, trips]
  if (sim.book) return [...first, sim.habits.includes('forgets') ? { ...lost, value: sim.lost + sim.refused } : refused, wrong]
  if (sim.habits.includes('forgets')) return [...first, { label: labels.caught, value: sim.caught }, time]
  return [...first, sim.priced ? wrong : lost, time]
}

export function FrontendBackend() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('together')
  return (
    <main className="lesson">
      <StepPlayer name="Frontend and backend" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin }) {
  const solo = Boolean(sim.solo)
  const switches = [
    ['frontCheck', sim.frontCheck, (s, on) => s.setFrontCheck(on)],
    ['backCheck', sim.backCheck, (s, on) => s.setBackCheck(on)],
    ['backOn', sim.back.on, (s, on) => s.setBack(on)],
  ]
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.who}</legend>
        <div className="seg">
          {['split', 'alone'].map((k) => (
            <button key={k} type="button" aria-pressed={solo === (k === 'alone')} onClick={() => change((s) => s.setSolo(k === 'alone'))}>{k === 'split' ? labels.split : labels.alone[skin]}</button>
          ))}
        </div>
      </fieldset>
      {/* With one person there is no front and no back, so there is nothing to switch. */}
      {!solo && switches.map(([key, on, set]) => (
        <label className="row" key={key}>
          <span>{labels[key][skin]}</span>
          <input type="checkbox" role="switch" checked={on} onChange={(e) => change((s) => set(s, e.target.checked))} />
        </label>
      ))}
    </div>
  )
}
