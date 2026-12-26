import { useState } from 'react'
import { StepPlayer } from '../../StepPlayer.jsx'
import { Types } from '../../Types.jsx'
import { Recap } from '../../Recap.jsx'
import { CodeSamples } from '../../CodeSamples.jsx'
import { Quiz } from '../../Quiz.jsx'
import { Sim } from './sim.js'
import { labels, moods, quiz, recap, steps, tryIt } from './content.js'
import { allTypes, typeGroups, typesIntro } from './types.js'
import { Stage } from './Stage.jsx'
import { code } from './code.js'

const mood = (sim, skin) => ({ ok: moods[sim.mood].ok, ...moods[sim.mood][skin] })

// Two numbers are the same in every picture. The other two belong to its idea.
const scores = (sim, skin) => {
  const show = (key, value, bad) => ({ label: labels[key][skin], value, bad })
  const { cfg } = sim
  const seen = show('seen', sim.roomLines, sim.roomLines > 0)
  const doors = show('doors', sim.desk ? 1 : 3, !sim.desk)
  const keys = show('keys', sim.desk ? 1 : 3, !sim.desk)
  const own = () => {
    if (cfg.scene === 'shops') {
      if (cfg.notes) return [seen, show('notes', sim.notes.length, sim.notes.length > 0)]
      if (sim.helper) return [seen, show(sim.helper === 'guru' ? 'walksGuru' : 'walks', sim.walks)]
      return [seen, show('knowAll', sim.knowAll, sim.knowAll > 0)]
    }
    if (cfg.town || cfg.file) {
      if (cfg.thief) return [doors, show('read', sim.read, sim.read > 0)]
      if (cfg.copies) return [doors, show('worked', sim.madeAll)]
      if (cfg.lock || (cfg.box && cfg.students && !cfg.forward)) return [doors, keys]
      return [doors, show('waiting', sim.waiting, sim.waiting > 3)]
    }
    return [seen, keys]
  }
  return [show('done', sim.done), show('lost', sim.lost, sim.lost > 0), ...own()]
}

export function Proxy() {
  const [skin, setSkin] = useState('shop')
  const [typeId, setType] = useState('named')
  return (
    <main className="lesson">
      <StepPlayer name="Proxy and reverse proxy" {...{ steps, tryIt, Sim, Stage, Controls, scores, mood, skin, setSkin }} pickType={setType} />
      <Types intro={typesIntro} groups={typeGroups} id={typeId} pick={setType} {...{ Sim, Stage, scores, skin, setSkin }} />
      <Recap recap={recap} />
      <CodeSamples code={code} type={typeId} />
      <Quiz quiz={quiz} />
    </main>
  )
}

function Controls({ sim, change, skin }) {
  return (
    <div className="try">
      <label className="row">
        <span>{labels.helper[skin]}</span>
        <input type="checkbox" role="switch" checked={Boolean(sim.helper)} onChange={(e) => change((s) => s.setHelper(e.target.checked))} />
      </label>
      <label className="row">
        <span>{labels.desk[skin]}</span>
        <input type="checkbox" role="switch" checked={sim.desk} onChange={(e) => change((s) => s.setDesk(e.target.checked))} />
      </label>
      <button type="button" className="wipe" onClick={() => change((s) => s.swap())}>{labels.swap[skin]}</button>
    </div>
  )
}
