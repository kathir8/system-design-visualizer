import { useEffect, useState } from 'react'
import { useLang } from './i18n.jsx'
import { paint } from './paint.js'

// `type` is the type picked elsewhere on the page. Samples with one file per type open on it.
export function CodeSamples({ code, type }) {
  const { t } = useLang()
  const [areaId, setArea] = useState(code.start)
  const [chosen, setChosen] = useState({})
  const [copied, setCopied] = useState('')
  const [variantId, setVariant] = useState(type)
  useEffect(() => setVariant(type), [type])
  const area = code.areas.find((a) => a.id === areaId)
  const language = area.samples[chosen[areaId] ?? 0]
  const variants = language.variants
  const sample = variants ? variants.find((v) => v.id === variantId) ?? variants[0] : language
  const lines = sample.text.split('\n')
  const badge = new Map(sample.notes.map((n, i) => [lines.findIndex((l) => l.includes(n.line)), i + 1]))

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sample.text)
      setCopied(sample.file)
    } catch {
      setCopied('failed')
    }
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <section className="code" id="code">
      <h2>See it in code</h2>
      <div className="areas" role="group" aria-label="Where it is used">
        {code.areas.map((a) => (
          <button key={a.id} aria-pressed={a.id === areaId} onClick={() => setArea(a.id)}>
            <b>{a.name}</b><span>{a.use}</span>
          </button>
        ))}
      </div>
      <p className="area-about">{t(area.about)}</p>
      {variants && (
        <div className="variants" role="group" aria-label="Which type?">
          <h3>Which type?</h3>
          <div>
            {variants.map((v) => <button key={v.id} aria-pressed={v === sample} onClick={() => setVariant(v.id)}>{v.name}</button>)}
          </div>
        </div>
      )}
      <div className="code-grid">
        <div className="editor">
          <div className="editor-top">
            <div className="seg" role="group" aria-label="Code language">
              {area.samples.map((s) => (
                <button key={s.name} aria-pressed={s === language} onClick={() => setChosen({ ...chosen, [areaId]: area.samples.indexOf(s) })}>{s.name}</button>
              ))}
            </div>
            <button className="copy" onClick={copy}>{copied === sample.file ? 'Copied' : copied ? 'Not copied' : 'Copy'}</button>
          </div>
          <pre key={sample.file} tabIndex={0} aria-label={`${language.name} code${variants ? `, ${sample.name}` : ''}`}><code>
            {lines.map((l, i) => (
              <span key={i} className={badge.has(i) ? 'ln noted' : 'ln'}>
                <i aria-hidden="true">{badge.get(i) ?? ''}</i>{paint(l, language.comment).map(([kind, p], k) => (kind ? <span key={k} className={`c-${kind}`}>{p}</span> : p))}{'\n'}
              </span>
            ))}
          </code></pre>
        </div>
        <ol className="notes">
          {sample.notes.map((n, i) => <li key={n.line}><i aria-hidden="true">{i + 1}</i><p>{t(n)}</p></li>)}
        </ol>
      </div>
    </section>
  )
}
