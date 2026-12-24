import { createContext, useContext, useEffect, useState } from 'react'

// Tanglish is only for explanations ({ en, ta }). Headings, buttons and labels are plain English strings.
const Lang = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') === 'ta' ? 'ta' : 'en' } catch { return 'en' }
  })
  useEffect(() => {
    try { localStorage.setItem('lang', lang) } catch { /* private mode: just don't remember */ }
  }, [lang])
  return <Lang.Provider value={{ lang, setLang, t: (words) => (typeof words === 'string' ? words : words[lang]) }}>{children}</Lang.Provider>
}

export const useLang = () => useContext(Lang)

// Always English.
export const ui = {
  step: 'Step',
  of: 'of',
  next: 'Next',
  back: 'Back',
  tryIt: 'Try it yourself',
  toRecap: 'What to remember',
  pause: 'Pause',
  play: 'Play',
  replay: 'Restart',
  shop: 'Shop',
  computer: 'Computer',
  inShop: 'In the shop',
  inComputer: 'In the computer',
  served: 'Served',
  waiting: 'Waiting',
  lost: 'Lost',
  time: 'Time each',
  customers: 'Crowd',
  perSecond: 'each second',
  counters: 'Counters',
  helper: 'Helper at the door',
  rule: 'How the helper sends people',
  turn: 'Turn by turn',
  shortest: 'Shortest line',
  quiz: 'Check yourself',
  right: 'Correct.',
  wrong: 'Not quite.',
  roadTitle: 'System design, from zero to advanced',
  roadIntro: 'Each topic is a story you can watch, break and fix. No hard words first.',
}
