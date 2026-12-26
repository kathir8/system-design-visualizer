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
  const { cfg, shops } = sim
  const walks = { label: labels.walks[skin], value: sim.walks }
  const news = { label: labels.news, value: sim.heard }
  const late = { label: labels.late, value: sim.lateBy === null ? '–' : `${sim.lateBy.toFixed(1)}s`, bad: sim.lateBy > 8 }
  const noOk = { label: labels.noOk[skin], value: sim.noOk, bad: sim.noOk > 0 }
  const wrong = { label: labels.wrong[skin], value: skin === 'shop' ? sim.wrong : `₹${sim.wrong * 100}`, bad: sim.wrong > 0 }
  const asks = { label: labels.asks[skin], value: sim.asks }
  if (sim.how === 'poll') return [asks, { label: labels.empty[skin], value: sim.empty, bad: sim.empty > sim.done }, news, late]
  if (sim.ask) return [walks, { label: labels.yes[skin], value: sim.said.yes }, { label: labels.no[skin], value: sim.said.no }, { label: labels.left[skin], value: sim.lost, bad: sim.lost > 0 }]
  if (sim.thin) return [walks, asks, { label: labels.waiting[skin], value: shops[0].nail.length, bad: shops[0].nail.length > 2 }, wrong]
  if (sim.batch) return [walks, news, late]
  if ('open' in cfg) return [walks, news, wrong, { label: labels.lost, value: sim.lost, bad: sim.lost > 0 }]
  if (shops.some((s) => s.closes)) return [walks, { label: labels.shut[skin], value: sim.shut, bad: sim.shut > 0 }, news, { label: labels.lost, value: sim.lost }]
  if (sim.cheat) return [walks, news, { label: labels.fooled[skin], value: sim.fooled, bad: sim.fooled > 0 }, wrong]
  if (sim.deaf || shops.some((s) => s.work > 4)) return [walks, news, noOk, wrong]
  if (sim.changes) return [walks, news, wrong]
  return [walks, news, late]
}

export function Webhooks() {
  const [skin, setSkin] = useState('shop')
  const [typeId, pickType] = useState('full')
  return (
    <main className="lesson">
      <StepPlayer name="Webhooks" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin, pickType }} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={pickType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin, play }) {
  const act = (to) => { change((s) => s.set(to)); play() }
  const s = sim.shops[0]
  return (
    <div className="try">
      <fieldset>
        <legend>{labels.legend[skin]}</legend>
        {['marks', 'okFirst', 'numbers', 'again'].map((key) => (
          <label className="row" key={key}>
            <span>{labels[key][skin]}</span>
            <input type="checkbox" role="switch" checked={s[key]} onChange={(e) => act({ [key]: e.target.checked, open: s.open })} />
          </label>
        ))}
      </fieldset>
      <button type="button" className="wipe" onClick={() => act({ open: !s.open })}>{s.open ? labels.close[skin] : labels.open[skin]}</button>
    </div>
  )
}
