import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { CROWD, FEW, LONG, MOST, Sim, TANKS, TAPS } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const seconds = (n) => `${n.toFixed(1)}s`

const scores = (sim, skin) => {
  const waiting = { label: labels.waiting, value: sim.waiting, bad: sim.waiting > CROWD }
  const taps = { label: labels.taps[skin], value: `${sim.used} of ${sim.taps}` }
  if (sim.book) return [
    { label: labels.day, value: sim.day },
    { label: labels.first[skin], value: sim.done - sim.twice },
    { label: labels.twice[skin], value: sim.twice, bad: sim.twice > 0 },
    { label: labels.refused[skin], value: sim.refused },
  ]
  if (sim.drum) {
    const drum = sim.people.find((p) => p.kind === 'drum' && p.phase !== 'go')
    return [{ label: labels.drum[skin], value: drum ? `${Math.ceil(drum.left)}s` : '–' }, { label: labels.small[skin], value: sim.rate('pot') }, taps, waiting]
  }
  if (sim.route === 'job') return [{ label: labels.small[skin], value: sim.rate('pot') }, { label: labels.tubs[skin], value: sim.rate('tub') }, taps, waiting]
  return [
    { label: labels.time, value: seconds(sim.waitTime), bad: sim.waitTime > LONG },
    { label: labels.done[skin], value: sim.rate() },
    taps,
    waiting,
  ]
}

export function Scaling() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('up')
  return (
    <main className="lesson">
      <StepPlayer name="Bigger machine or more machines" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Count({ id, label, value, least, most, pick }) {
  return (
    <div className="row">
      <span id={id}>{label}</span>
      <div className="count" role="group" aria-labelledby={id}>
        <button type="button" aria-label={`${label}: less`} disabled={value <= least} onClick={() => pick(value - 1)}>−</button>
        <output>{value}</output>
        <button type="button" aria-label={`${label}: more`} disabled={value >= most} onClick={() => pick(value + 1)}>+</button>
      </div>
    </div>
  )
}

function Controls({ sim, change, skin }) {
  return (
    <div className="try">
      <label className="slide">
        <span>{labels.send[skin]}<b>{sim.send}</b></span>
        <input type="range" min={FEW} max={MOST} step="4" value={sim.send} onChange={(e) => change((s) => s.setSend(Number(e.target.value)))} />
      </label>
      <Count id="n-size" label={labels.size[skin]} value={sim.size} least={1} most={TAPS} pick={(n) => change((s) => s.setSize(n))} />
      <Count id="n-tanks" label={labels.tanks[skin]} value={sim.staying.length} least={1} most={TANKS} pick={(n) => change((s) => s.setCount(n))} />
      <div className="row">
        <span id="n-close">{labels.close[skin]}</span>
        <div className="seg" role="group" aria-labelledby="n-close">
          {sim.staying.map((t) => <button key={t.place} type="button" aria-label={`${labels.tank[skin]} ${t.place + 1}`} aria-pressed={t.closed === 'broken'} onClick={() => change((s) => s.setBroken(t, t.closed !== 'broken'))}>{t.place + 1}</button>)}
        </div>
      </div>
    </div>
  )
}
