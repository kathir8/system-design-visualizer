import { useEffect, useRef, useState } from 'react'
import { calm } from '../../Live.jsx'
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
const seconds = (n) => (n ? `${n.toFixed(1)}s` : '–')
const scores = (sim, skin) => (sim.things ? [
  { label: labels.here[skin], value: `${sim.here} of ${sim.count}` },
  { label: labels.waiting, value: sim.waiting },
  { label: labels.all, value: seconds(sim.averageTime) },
] : [
  { label: sim.talk ? labels.spoken : labels.sent[skin], value: sim.sent },
  { label: labels.done, value: sim.done },
  sim.lost ? { label: labels.lost, value: sim.lost, bad: true } : { label: labels.refused, value: sim.refused, bad: sim.refused > 0 },
  { label: labels.time, value: seconds(sim.averageTime) },
])

export function Http() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('get')
  return (
    <main className="lesson">
      <StepPlayer name="Request and response (HTTP)" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

const HEADER = 60

function Controls({ sim, change, skin, play }) {
  const here = useRef(null)
  const part = (name) => here.current.closest('.play').querySelector(name).getBoundingClientRect()
  const { do: what, no, name } = sim.draft
  const edit = (now) => change((s) => s.edit(now))

  // The picture moves on its own, so look for the reply, and open the controls again when it is there.
  useEffect(() => {
    if (!sim.away) return
    const id = setInterval(() => {
      const stage = part('.stage')
      // The picture rests while it is scrolled away. The learner still gets the reply.
      if (stage.bottom < HEADER || stage.top > window.innerHeight) change((s) => s.finish())
      else if (!sim.away) change(() => {})
    }, 150)
    return () => clearInterval(id)
  }, [sim, sim.away])

  const send = () => {
    if (sim.away) return
    // On a phone the picture is above the button. Show it with its message, so the learner sees what happens.
    if (part('.stage').top < HEADER || part('.mood').bottom > window.innerHeight) here.current.closest('.play').querySelector('.mood').scrollIntoView({ block: 'end' })
    // Without motion there is no way to watch, so the reply comes at once.
    change((s) => { s.send(); if (calm) s.finish() })
    if (!calm) play()
  }
  return (
    <div className="try" ref={here}>
      {/* While the slip is on its way it cannot be changed. */}
      <fieldset disabled={sim.away} className="try">
        <div>
          <p id="which-word">{labels.what[skin]}</p>
          <div className="seg four" role="group" aria-labelledby="which-word">
            {Object.entries(labels.word).map(([k, word]) => <button key={k} type="button" aria-pressed={what === k} onClick={() => edit({ do: k })}>{word[skin]}</button>)}
          </div>
        </div>
        <div className="row">
          <span id="which-no">{labels.number}</span>
          <div className="count" role="group" aria-labelledby="which-no">
            <button type="button" aria-label="Order number: less" disabled={what === 'NEW' || no <= 1} onClick={() => edit({ no: no - 1 })}>−</button>
            <output>{what === 'NEW' ? '–' : no}</output>
            <button type="button" aria-label="Order number: more" disabled={what === 'NEW' || no >= sim.highest} onClick={() => edit({ no: no + 1 })}>+</button>
          </div>
        </div>
        <label className="row">
          <span>{labels.name[skin]}</span>
          <input type="checkbox" role="switch" checked={name} onChange={(e) => edit({ name: e.target.checked })} />
        </label>
        <label className="row">
          <span>{labels.trouble[skin]}</span>
          <input type="checkbox" role="switch" checked={sim.trouble} onChange={(e) => edit({ trouble: e.target.checked })} />
        </label>
      </fieldset>
      <button type="button" className="send" aria-disabled={sim.away} onClick={send}>{labels.send[skin]}</button>
    </div>
  )
}
