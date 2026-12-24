import { useMemo, useState } from 'react'
import { ui, useLang } from './i18n.jsx'
import { calm, Live, makeSim } from './Live.jsx'

const facts = [['gain', 'What you gain'], ['cost', 'What it costs'], ['when', 'Choose it when'], ['real', 'In real life']]

export const showTypes = () => document.getElementById('types').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })

// Each type is a small story with a good day and a bad day, so its strong and
// weak sides are seen before they are named. All words follow the Shop / Computer view.
// Every topic with more than one type uses this. The topic gives:
//   intro     { title, text } on why more than one type exists
//   groups    [{ title, types: [{ id, name, tech, good, bad, gain, cost, when, real }] }]
//             good and bad are { sim, shop, computer }, the other four are { shop, computer }
//   id, pick  the open type, kept by the topic page because the code section follows it too
//   Sim, Stage, scores, skin, setSkin   the same as for StepPlayer
export function Types({ intro, groups, id, pick, Sim, Stage, scores, skin, setSkin }) {
  const { t } = useLang()
  const [day, setDay] = useState('good')
  const [round, setRound] = useState(0)
  const [playing, setPlaying] = useState(!calm)
  const type = groups.flatMap((g) => g.types).find((a) => a.id === id)
  const sim = useMemo(() => makeSim(Sim, type[day].sim), [type, day, round])
  const start = (fn) => { fn(); setPlaying(!calm) }

  return (
    <section className="types" id="types">
      <h2>{intro.title}</h2>
      <p className="types-intro">{t(intro.text)}</p>
      <div className="type-groups">
        {groups.map((g) => (
          <div key={g.title} role="group" aria-label={g.title}>
            <h3>{g.title}</h3>
            <div className="type-list">
              {g.types.map((a) => (
                <button key={a.id} aria-pressed={a.id === id} onClick={() => start(() => { pick(a.id); setDay('good') })}>
                  <b>{a.name}</b><span>{a.tech}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="play">
        <div className="picture">
          <div className="picture-top">
            <div className="seg days" role="group" aria-label="Good day or bad day">
              <button aria-pressed={day === 'good'} onClick={() => start(() => setDay('good'))}>A good day</button>
              <button aria-pressed={day === 'bad'} onClick={() => start(() => setDay('bad'))}>A bad day</button>
            </div>
            <div className="controls">
              <button onClick={() => setSkin(skin === 'shop' ? 'computer' : 'shop')}>{skin === 'shop' ? 'See as computer' : 'See as shop'}</button>
              <button onClick={() => setPlaying((p) => !p)}>{playing ? ui.pause : ui.play}</button>
              <button onClick={() => { setRound((n) => n + 1); setPlaying(true) }}>{ui.replay}</button>
            </div>
          </div>
          <Live key={`${id}-${day}-${round}`} {...{ sim, playing, skin, Stage, scores }} step={{ title: `${type.name}, ${day} day` }} />
        </div>
        <div className="type-story">
          <div aria-live="polite">
            <h3>{skin === 'shop' ? type.name : type.tech}</h3>
            <p className="type-day">{t(type[day][skin])}</p>
          </div>
          <dl>
            {facts.map(([key, head]) => <div key={key} className={key}><dt>{head}</dt><dd>{t(type[key][skin])}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}
