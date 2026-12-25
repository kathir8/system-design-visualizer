import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { FAR, LONG, MOST, PEOPLE, Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { typeGroups, typesIntro } from './types.js'
import { megabytes, Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const seconds = (n) => (n ? `${n.toFixed(1)}s` : '–')
const time = (label, n, limit = LONG) => ({ label, value: seconds(n), bad: n > limit })

const scores = (sim, skin) => {
  const waiting = { label: labels.waiting, value: sim.waiting, bad: sim.waiting > 3 }
  if (sim.show === 'tail') return [
    time(labels.average, sim.averageTime),
    time(labels.slowest, sim.slowest?.seconds),
    { label: labels.done[skin], value: sim.rate() },
    waiting,
  ]
  if (sim.show === 'two') return [
    time(labels.one[skin], sim.averageOf(0)),
    { label: labels.oneDone[skin], value: sim.rate(0) },
    time(labels.many[skin], sim.averageOf(1), Infinity), // nobody minds
    { label: labels.manyDone[skin], value: sim.rate(1) },
  ]
  if (sim.show === 'count') return [
    { label: labels.bundles[skin], value: sim.bundles },
    { label: labels.pieces[skin], value: skin === 'shop' ? sim.rate() : megabytes(sim) },
    { label: labels.busy[skin], value: `${sim.busy} of ${sim.stations.length}` },
    waiting,
  ]
  return [
    time(labels.time[skin], sim.averageTime, sim.homes[0].patience), // red only when the faces are sad
    { label: sim.early ? labels.early : labels.done[skin], value: sim.rate() },
    { label: labels.busy[skin], value: `${sim.busy} of ${sim.stations.length}` },
    waiting,
  ]
}

export function Latency() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('road')
  return (
    <main className="lesson">
      <StepPlayer name="Latency and throughput" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

const Choice = ({ legend, options, value, pick }) => (
  <fieldset>
    <legend>{legend}</legend>
    <div className="seg">
      {options.map(([id, name]) => <button key={String(id)} type="button" aria-pressed={value === id} onClick={() => value !== id && pick(id)}>{name}</button>)}
    </div>
  </fieldset>
)

function Controls({ sim, change, skin }) {
  const { people, send } = sim
  return (
    <div className="try">
      <label className="slide">
        <span>{labels[sim.clothes === 'silk' ? 'sendSilk' : 'send'][skin]}<b>{send}</b></span>
        <input type="range" min="3" max={MOST} step="3" value={send} onChange={(e) => change((s) => s.setSend(Number(e.target.value)))} />
      </label>
      <div className="row">
        <span id="n-people">{labels.people[skin]}</span>
        <div className="count" role="group" aria-labelledby="n-people">
          <button type="button" aria-label={`${labels.people[skin]}: less`} disabled={people <= 1} onClick={() => change((s) => s.setPeople(people - 1))}>−</button>
          <output>{people}</output>
          <button type="button" aria-label={`${labels.people[skin]}: more`} disabled={people >= PEOPLE} onClick={() => change((s) => s.setPeople(people + 1))}>+</button>
        </div>
      </div>
      <Choice legend={labels.where[skin]} value={sim.travel === FAR} pick={(far) => change((s) => s.setFar(far))} options={[[false, labels.near], [true, labels.far]]} />
      <Choice legend={labels.what[skin]} value={sim.clothes} pick={(kind) => change((s) => s.setClothes(kind))} options={[['cotton', labels.cotton[skin]], ['silk', labels.silk[skin]]]} />
    </div>
  )
}
