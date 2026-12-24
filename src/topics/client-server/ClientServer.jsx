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
  { label: labels.done[skin], value: sim.done },
  { label: labels.waiting, value: sim.waiting },
  sim.cheater >= 0 ? { label: labels.refused, value: sim.refused, bad: sim.refused > 0 } : { label: labels.lost, value: sim.lost, bad: sim.lost > 0 },
  { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' },
]

export function ClientServer() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('two')
  return (
    <main className="lesson">
      <StepPlayer name="Client and server" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin }) {
  const n = sim.clients.length
  const name = labels.clients[skin]
  return (
    <div className="try">
      <div className="row">
        <span id="n-clients">{name}</span>
        <div className="count" role="group" aria-labelledby="n-clients">
          <button aria-label={`${name}: less`} disabled={n <= 1} onClick={() => change((s) => s.setClients(n - 1))}>−</button>
          <output>{n}</output>
          <button aria-label={`${name}: more`} disabled={n >= 5} onClick={() => change((s) => s.setClients(n + 1))}>+</button>
        </div>
      </div>
      <label className="row">
        <span>{labels.on[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.nodes[0].on} onChange={(e) => change((s) => (e.target.checked ? s.turnOn() : s.turnOff()))} />
      </label>
      <label className="row">
        <span>{labels.cheat[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.cheater === 0} onChange={(e) => change((s) => s.setCheater(e.target.checked))} />
      </label>
      <fieldset>
        <legend>{labels.who[skin]}</legend>
        <div className="seg">
          {['server', 'alone'].map((k) => (
            <button key={k} type="button" aria-pressed={sim.alone === (k === 'alone')} onClick={() => change((s) => s.setAlone(k === 'alone'))}>{labels[k][skin]}</button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
