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

const money = (skin, n) => (skin === 'shop' ? n : `₹${n * 10}`)
const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })
const scores = (sim, skin) => {
  const { asks, rule } = sim.cfg
  const reads = asks?.some((a) => a.do !== 'GIVE')
  return [
    { label: labels.done[skin], value: sim.done },
    sim.trying ? { label: labels.gaveUp[skin], value: sim.lost - sim.harmed } : sim.cfg.cut?.when === 'half' || rule ? { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 && !sim.slips } : null,
    sim.slips && !reads ? { label: labels.torn[skin], value: sim.torn } : null,
    reads ? { label: labels.wrong[skin], value: sim.wrong, bad: sim.wrong > 0 } : { label: labels.total[skin], value: money(skin, sim.total), bad: sim.off !== 0 },
    { label: labels.waiting, value: sim.waiting },
  ].filter(Boolean)
}

export function Transactions() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('dirty')
  return (
    <main className="lesson">
      <StepPlayer name="Transactions (ACID)" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  // The lights come back after a while, so look at the simulation again and again.
  const [, look] = useState(0)
  useEffect(() => { const id = setInterval(() => look((n) => n + 1), 250); return () => clearInterval(id) }, [])
  const onOff = (label, on, set, disabled) => (
    <div className="row">
      <span id={`t-${label}`}>{label}</span>
      <div className="seg" role="group" aria-labelledby={`t-${label}`}>
        {[false, true].map((v) => <button key={String(v)} type="button" aria-pressed={on === v} disabled={disabled} onClick={() => change((s) => set(s, v))}>{v ? labels.on : labels.off}</button>)}
      </div>
    </div>
  )
  return (
    <div className="try">
      <div className="row">
        <button type="button" className="send" style={{ flex: 1 }} disabled={sim.dark > 0} onClick={() => { change((s) => s.lightsOut()); play() }}>{labels.cut[skin]}</button>
        <button type="button" className="wipe" style={{ flex: 1, minHeight: 52 }} disabled={!sim.bad || sim.dark > 0} onClick={() => change((s) => s.newBook())}>{labels.fresh[skin]}</button>
      </div>
      {onOff(labels.slips[skin], sim.slips, (s, v) => s.setSlips(v))}
      {onOff(labels.locks[skin], sim.locks, (s, v) => s.setLocks(v), !sim.slips)}
      <label className="slide">
        <span>{labels.crowd[skin]} <b>{sim.rate.toFixed(1)} {labels.perSecond}</b></span>
        <input type="range" min="0.1" max="0.8" step="0.1" value={sim.rate} onChange={(e) => change((s) => s.setRate(+e.target.value))} />
      </label>
    </div>
  )
}
