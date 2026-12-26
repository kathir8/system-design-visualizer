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
const seconds = (n) => (n === null ? '–' : `${n.toFixed(1)}s`)

// Each scene shows the numbers its text talks about.
function scores(sim, skin) {
  const { cfg } = sim
  const phones = ['paper', 'score'].includes(sim.writers[0].topic)
  const made = { label: labels.made[skin], value: sim.count }
  const late = { label: (phones ? labels.latePhone : labels.late)[skin], value: seconds(sim.late), bad: sim.late > 6 }
  const done = { label: labels.done[skin], value: sim.done }
  const lost = { label: labels.lost, value: sim.lost, bad: sim.lost > 0 }
  const kept = { label: labels.kept[skin], value: sim.waiting }
  const unwanted = { label: labels.unwanted, value: sim.unwanted, bad: sim.unwanted > 0 }
  if (sim.rate) return [done, sim.shop ? kept : late, unwanted, lost]
  if (sim.check) return [{ label: labels.desk[skin], value: sim.desk.length, bad: sim.desk.length > 1 }, late, unwanted]
  if (cfg.away) return sim.keep ? [done, kept, lost] : [made, done, lost]
  if (cfg.lists) return [made, { label: labels.listed[skin], value: sim.homes.filter((h) => h.on).length }, done]
  if (sim.how === 'all' || sim.writers.length > 1 || cfg.likes) return [made, done, unwanted]
  return [made, done, late]
}

export function PubSub() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('all')
  return (
    <main className="lesson">
      <StepPlayer name="Publish and subscribe" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  const act = (fn) => { change(fn); play() }
  const switches = [
    ['shut', sim.homes[1].shut, (s, on) => s.leave(1, on)],
    ['keep', sim.keep, (s, on) => s.set({ keep: on }), !sim.shop],
    ['topics', sim.how === 'topic', (s, on) => s.set({ how: on ? 'topic' : 'all' }), !sim.shop],
    ['middle', sim.shop, (s, on) => s.set({ shop: on })],
  ]
  return (
    <div className="try">
      <label className="slide">
        <span>{labels.rate[skin]} <b>{sim.rate}</b></span>
        <input type="range" min="8" max="32" step="4" value={sim.rate} disabled={!sim.shop} onChange={(e) => { const rate = +e.target.value; act((s) => s.set({ rate })) }} />
      </label>
      {switches.map(([key, on, turn, off]) => (
        <label className="row" key={key}>
          <span>{labels[key][skin]}</span>
          <input type="checkbox" role="switch" checked={on} disabled={off} onChange={(e) => { const next = e.target.checked; act((s) => turn(s, next)) }} />
        </label>
      ))}
    </div>
  )
}
