import { ui, useLang } from './i18n.jsx'

export function Recap({ recap }) {
  const { t } = useLang()
  return (
    <section className="remember" id="remember">
      <h2>{ui.toRecap}</h2>
      <p className="one-line">{t(recap.line)}</p>
      <dl>
        {recap.points.map((p) => <div key={p.head} className={p.tone}><dt>{p.head}</dt><dd>{t(p.body)}</dd></div>)}
      </dl>
    </section>
  )
}
