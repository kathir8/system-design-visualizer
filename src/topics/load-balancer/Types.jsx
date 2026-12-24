import { useMemo, useState } from 'react'
import { ui, useLang } from '../../i18n.jsx'
import { calm, Live, makeSim } from './Live.jsx'
import { allTypes, typeGroups, typesIntro } from './types.js'

const facts = [['gain', 'What you gain'], ['cost', 'What it costs'], ['when', 'Choose it when'], ['real', 'In real life']]

// Each type is a small story with a good day and a bad day, so its strong and
// weak sides are seen before they are named. All words follow the Shop / Computer view.
export function Types({ id, pick, skin, setSkin }) {
  const { t } = useLang()
  const [day, setDay] = useState('good')
  const [round, setRound] = useState(0)
  const [playing, setPlaying] = useState(!calm)
  const type = allTypes.find((a) => a.id === id)
  const sim = useMemo(() => makeSim(type[day].sim), [type, day, round])
  const start = (fn) => { fn(); setPlaying(!calm) }

  return (
    <section className="types" id="types">
      <h2>{typesIntro.title}</h2>
      <p className="types-intro">{t(typesIntro.text)}</p>
      <div className="type-groups">
        {typeGroups.map((g) => (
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
          <Live key={`${id}-${day}-${round}`} sim={sim} playing={playing} skin={skin} t={t} label={`${type.name}, ${day} day`} />
        </div>
        <div className="type-story">
          <div aria-live="polite">
            <h3>{skin === 'shop' ? type.name : type.tech}</h3>
            <p className="type-day">{t(type[day][skin])}</p>
          </div>
          <dl>
            {facts.map(([key, head]) => <div key={key} className={key}><dt>{head}</dt><dd>{t(type[key][skin])}</dd></div>)}
          </dl>
          {skin === 'computer' && <p className="setting">In NGINX: <code>{type.setting}</code></p>}
        </div>
      </div>
    </section>
  )
}
