import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { MOST, Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const COIN = 10 // rupees
const HOUR = 100 // rupees for one artist or one server

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const scores = (sim, skin) => {
  const show = (key, value, bad) => ({ label: labels[key][skin], value, bad })
  // Where many are paid and have no work, show that. In the other pictures show what an hour costs.
  const nothing = sim.idleCoins > 0.4 * sim.coins && !sim.cfg.far
  return [
    show('served', sim.done),
    show('waiting', sim.waiting, sim.people.some((p) => p.phase === 'wait' && sim.sad(p))),
    show('lost', sim.lost, sim.lost > 0),
    sim.cfg.money === 'idle' ? show('idle', `₹${sim.idleCoins * COIN}`, nothing) : show('cost', `₹${sim.tables * HOUR}`),
  ]
}

export function AutoScaling() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('target')
  return (
    <main className="lesson">
      <StepPlayer name="Auto scaling" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={setType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

// A number with a minus and a plus button.
function Count({ id, label, value, min, max, set }) {
  return (
    <div className="row">
      <span id={id}>{label}</span>
      <div className="count" role="group" aria-labelledby={id}>
        <button type="button" aria-label={`${label} -1`} disabled={value <= min} onClick={() => set(value - 1)}>−</button>
        <output>{value}</output>
        <button type="button" aria-label={`${label} +1`} disabled={value >= max} onClick={() => set(value + 1)}>+</button>
      </div>
    </div>
  )
}

function Controls({ sim, change, skin }) {
  const { rule } = sim
  return (
    <div className="try">
      <label className="slide">
        <span>{labels.crowd[skin]} <b>{Math.round(sim.rate * 10)}</b></span>
        <input type="range" min="0" max="18" step="1" value={Math.round(sim.rate * 10)} onChange={(e) => change((s) => { s.rate = +e.target.value / 10 })} />
      </label>
      <button type="button" className="wipe" onClick={() => change((s) => s.sendBus())}>{labels.bus[skin]}</button>
      <label className="row">
        <span>{labels.rule[skin]}</span>
        <input type="checkbox" role="switch" checked={Boolean(rule)} onChange={(e) => change((s) => s.setRule(e.target.checked))} />
      </label>
      {!rule && <Count id="n-tables" label={labels.tables[skin]} value={sim.want} min={1} max={MOST} set={(n) => change((s) => s.setWant(n))} />}
      {rule && <Count id="n-min" label={labels.min[skin]} value={rule.min} min={1} max={3} set={(n) => change((s) => s.setMin(n))} />}
      {rule && <Count id="n-max" label={labels.max[skin]} value={rule.max} min={1} max={MOST} set={(n) => change((s) => s.setMax(n))} />}
      {rule && (
        <label className="row">
          <span>{labels.timer[skin]}</span>
          <input type="checkbox" role="switch" checked={Boolean(rule.timer)} onChange={(e) => change((s) => s.setTimer(e.target.checked))} />
        </label>
      )}
    </div>
  )
}
