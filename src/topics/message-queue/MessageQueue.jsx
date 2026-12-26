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
  const tray = { label: labels.tray[skin], value: sim.waiting }
  const wait = { label: labels.wait[skin], value: seconds(sim.waitTime), bad: sim.waitTime > 8 }
  const ready = { label: labels.ready[skin], value: sim.done }
  const lost = { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 }
  const odd = { label: labels.odd[skin], value: sim.odd.length }
  if (!sim.queue) return [{ label: labels.line[skin], value: sim.line.length, bad: sim.line.length > 3 }, wait, ready, { label: labels.gaveUp, value: sim.gaveUp, bad: sim.gaveUp > 0 }]
  if (sim.rate) return [tray, ready, lost, odd]
  if (cfg.bad) return [tray, ready, odd]
  if (sim.pair) return [ready, { label: labels.wrong, value: sim.wrong, bad: sim.wrong > 0 }]
  if (sim.dry || sim.opens) {
    const late = sim.started.length ? sim.started.at(-1).late : null
    return [tray, { ...ready, label: labels.checked[skin] }, { label: labels.late[skin], value: seconds(late), bad: late > 5 }]
  }
  if (sim.order !== 'line') return [tray, { label: labels.oldest[skin], value: seconds(sim.oldest()), bad: sim.oldest() > 12 }, ready]
  if (cfg.leaves || cfg.closed) return [tray, ready, lost]
  return [tray, wait, ready]
}

export function MessageQueue() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('plain')
  return (
    <main className="lesson">
      <StepPlayer name="Message queue" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  const act = (fn) => { change(fn); play() }
  const switches = [['keep', labels.keep], ['box', labels.box]]
  return (
    <div className="try">
      <label className="slide">
        <span>{labels.rate[skin]} <b>{sim.rate}</b></span>
        <input type="range" min="4" max="30" step="2" value={sim.rate} onChange={(e) => { const rate = +e.target.value; act((s) => s.set({ rate })) }} />
      </label>
      <div className="row">
        <span id="n-workers">{labels.workers}</span>
        <div className="count" role="group" aria-labelledby="n-workers">
          <button type="button" aria-label={`${labels.workers} -1`} disabled={sim.workers <= 0} onClick={() => act((s) => s.set({ workers: s.workers - 1 }))}>−</button>
          <output>{sim.workers}</output>
          <button type="button" aria-label={`${labels.workers} +1`} disabled={sim.workers >= 3} onClick={() => act((s) => s.set({ workers: s.workers + 1 }))}>+</button>
        </div>
      </div>
      {switches.map(([key, text]) => (
        <label className="row" key={key}>
          <span>{text[skin]}</span>
          <input type="checkbox" role="switch" checked={sim[key]} onChange={(e) => { const on = e.target.checked; act((s) => s.set({ [key]: on })) }} />
        </label>
      ))}
      <button type="button" className="wipe" disabled={!sim.workers || sim.armed} onClick={() => act((s) => s.sendHome())}>{labels.home[skin]}</button>
      <button type="button" className="wipe" onClick={() => act((s) => s.addBad())}>{labels.bad[skin]}</button>
    </div>
  )
}
