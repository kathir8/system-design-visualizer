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
  const asks = sim.homes.some((h) => h.how === 'once' || h.how === 'poll')
  const talks = sim.homes.some((h) => h.wish)
  const calls = { label: labels.calls[skin], value: sim.calls }
  const empty = { label: labels.empty[skin], value: sim.empty, bad: sim.empty > sim.done * 2 }
  const news = { label: labels.news, value: sim.done, bad: sim.done === 0 && sim.time > 15 }
  const late = { label: labels.late, value: sim.lateBy === null ? '–' : `${sim.lateBy.toFixed(1)}s`, bad: sim.lateBy > 5 }
  const wishes = { label: labels.wishes[skin], value: sim.wishes }
  if (sim.homes[0].how === 'once') return [calls, empty, { label: labels.repaired[skin], value: sim.repaired }, news]
  if (asks) return [calls, empty, news, talks ? wishes : late]
  if (sim.lines < sim.homes.length) return [calls, news, ...(talks ? [wishes] : [late]), { label: labels.busy[skin], value: sim.busyTones, bad: sim.busyTones > 0 }]
  if (sim.cut) return [calls, news, { label: labels.lost, value: sim.lost, bad: sim.lost > 0 }, late]
  return talks ? [calls, news, wishes, late] : [calls, news, late]
}

export function PollingWebSockets() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('poll')
  return (
    <main className="lesson">
      <StepPlayer name="Polling and WebSockets" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  const act = (to) => { change((s) => s.set(to)); play() }
  const { how } = sim
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.how[skin]}</legend>
        <div className="seg four">
          {Object.keys(labels.ways).map((k) => <button key={k} type="button" aria-pressed={how === k} onClick={() => act({ how: k })}>{labels.ways[k][skin]}</button>)}
        </div>
      </fieldset>
      {how === 'poll' ? (
        <fieldset>
          <legend>{labels.often[skin]}</legend>
          <div className="seg four" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {[0.5, 3, 9].map((k) => <button key={k} type="button" aria-pressed={sim.every === k} onClick={() => act({ every: k })}>{labels.every[k]}</button>)}
          </div>
        </fieldset>
      ) : [
        ['wish', sim.wish > 0, (on) => ({ wish: on ? 4 : 0 })],
        ['lines', sim.lines === 2, (on) => ({ lines: on ? 2 : 99 })],
      ].map(([key, on, to]) => (
        <label className="row" key={key}>
          <span>{labels[key][skin]}</span>
          <input type="checkbox" role="switch" checked={on} onChange={(e) => act(to(e.target.checked))} />
        </label>
      ))}
    </div>
  )
}
