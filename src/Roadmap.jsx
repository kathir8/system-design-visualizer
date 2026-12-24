import { levels, topicName } from './roadmap.js'
import { ui, useLang } from './i18n.jsx'

export function Roadmap() {
  const { t } = useLang()
  return (
    <main className="road">
      <h1>{t(ui.roadTitle)}</h1>
      <p className="road-intro">{t(ui.roadIntro)}</p>
      <ol className="levels">
        {levels.map((level) => (
          <li key={level.name} className="level">
            <div>
              <h2>{t(level.name)}</h2>
              <p>{t(level.about)}</p>
            </div>
            <ul>
              {level.topics.map((topic) => (
                <li key={topicName(topic)}>
                  {topic.path
                    ? <a href={`#/${topic.path}`}>{topicName(topic)}</a>
                    : <span>{topicName(topic)}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  )
}
