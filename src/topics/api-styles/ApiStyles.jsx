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
  const time = { label: labels.time, value: sim.averageTime ? `${sim.averageTime.toFixed(1)}s` : '–' }
  const done = { label: labels.done, value: sim.done }
  const [a, b] = sim.lanes
  if (!sim.homes.length) return a.codes ? [done, time] : [{ label: labels.full[skin], value: a.done }, { label: labels.codes[skin], value: b.done }]
  const trips = { label: labels.trips[skin], value: sim.tripsEach === null ? '–' : Math.round(sim.tripsEach * 10) / 10, bad: sim.tripsEach > 1 }
  const extra = { label: labels.extra, value: sim.extra, bad: sim.extra > 0 }
  if (!sim.same) return [done, trips, { label: labels.back[skin], value: sim.sentBack, bad: sim.sentBack > 0 }, time]
  // Somebody without a stamp or a code book gets nothing.
  if (sim.homes.some((h) => !h.stamp || (sim.style === 'codes' && !h.book))) return [done, { label: labels.lost, value: sim.lost, bad: sim.lost > 0 }, time]
  return [done, trips, extra, time]
}

export function ApiStyles() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('rest')
  return (
    <main className="lesson">
      <StepPlayer name="REST, GraphQL and gRPC" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  const act = (fn) => { change(fn); play() }
  const [home, , third] = sim.homes
  // Each way of asking has something that can break it.
  const switches = {
    sets: [['same', sim.same, (s, on) => s.set({ same: on })]],
    list: [
      ['long', third.long, (s, on) => s.setHome(2, { long: on })],
      ['limit', sim.limit, (s, on) => s.set({ limit: on })],
    ],
    codes: [['book', home.book, (s, on) => s.setHomes({ book: on })]],
  }[sim.style]
  const pick = (head, list, now, name, set) => (
    <fieldset>
      <legend>{head}</legend>
      <div className="seg four" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {list.map((k) => <button key={k} type="button" aria-pressed={now === k} onClick={() => act((s) => set(s, k))}>{name(k)}</button>)}
      </div>
    </fieldset>
  )
  return (
    <div className="try">
      {pick(labels.how[skin], ['sets', 'list', 'codes'], sim.style, (k) => labels.style[k][skin], (s, k) => s.set({ style: k }))}
      {pick(labels.what[skin], ['one', 'each', 'whole'], home.need, (k) => labels.need[k], (s, k) => s.set({ need: k }))}
      {switches.map(([key, on, set]) => (
        <label className="row" key={key}>
          <span>{labels[key][skin]}</span>
          <input type="checkbox" role="switch" checked={on} onChange={(e) => act((s) => set(s, e.target.checked))} />
        </label>
      ))}
    </div>
  )
}
