import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { COUNTERS, Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })

const scores = (sim, skin) => {
  const lost = { label: labels.lost[skin], value: sim.lost, bad: sim.lost > 0 }
  return [
    { label: labels.done[skin], value: sim.done },
    { label: labels.free[skin], value: sim.free },
    sim.people.some((p) => p.copier) ? { label: labels.copied[skin], value: sim.copied, bad: sim.copied > 0 } : lost,
    sim.keep === 'copy' ? { label: labels.told[skin], value: sim.told } : { label: labels.waiting, value: sim.waiting, bad: sim.waiting > 3 },
  ]
}

export function Sessions() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('head')
  return (
    <main className="lesson">
      <StepPlayer name="Stateless servers and sessions" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={setType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, pickType }) {
  const staying = sim.counters.filter((c) => !c.going)
  const count = (n) => change((s) => s.setCounters(n))
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.keep[skin]}</legend>
        <div className="seg four">
          {allTypes.map((t) => <button key={t.id} type="button" aria-pressed={sim.keep === t.id} onClick={() => { change((s) => s.setKeep(t.id)); pickType?.(t.id) }}>{skin === 'shop' ? t.name : t.tech}</button>)}
        </div>
      </fieldset>
      <div className="row">
        <span id="n-counters">{labels.counters[skin]}</span>
        <div className="count" role="group" aria-labelledby="n-counters">
          <button type="button" aria-label={`${labels.counters[skin]}: less`} disabled={staying.length <= 1} onClick={() => count(staying.length - 1)}>−</button>
          <output>{staying.length}</output>
          <button type="button" aria-label={`${labels.counters[skin]}: more`} disabled={staying.length >= COUNTERS} onClick={() => count(staying.length + 1)}>+</button>
        </div>
      </div>
      <div className="row">
        <span id="n-close">{labels.close[skin]}</span>
        <div className="seg" role="group" aria-labelledby="n-close">
          {staying.map((c) => <button key={c.place} type="button" aria-label={`${labels.counter[skin]} ${c.place + 1}`} aria-pressed={c.closed} onClick={() => change((s) => s.setBroken(c, !c.closed))}>{c.place + 1}</button>)}
        </div>
      </div>
      <button type="button" className="wipe" onClick={() => change((s) => s.swapAll())}>{labels.swap[skin]}</button>
      {sim.keep === 'book' && (
        <label className="row">
          <span>{labels.book[skin]}</span>
          <input type="checkbox" role="switch" checked={sim.bookAway} onChange={(e) => change((s) => s.setBook(e.target.checked))} />
        </label>
      )}
    </div>
  )
}
