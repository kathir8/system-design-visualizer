import { useState } from 'react'
import { ui, useLang } from './i18n.jsx'

export function Quiz({ quiz }) {
  const { t } = useLang()
  const [picked, setPicked] = useState({})
  return (
    <section className="quiz">
      <h2>{ui.quiz}</h2>
      <ol>
        {quiz.map((item, i) => {
          const mine = picked[i]
          return (
            <li key={i}>
              <h3>{item.q}</h3>
              {item.options.map((o, k) => (
                <button key={k} aria-pressed={mine === k} className={mine === k ? (k === item.right ? 'yes' : 'no') : ''}
                  onClick={() => setPicked((old) => ({ ...old, [i]: k }))}>{o}</button>
              ))}
              <p role="status">{mine !== undefined && <><b>{mine === item.right ? ui.right : ui.wrong}</b> {t(item.why)}</>}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
