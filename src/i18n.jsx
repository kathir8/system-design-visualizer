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

// Words every page shares. Always English. Words of one topic stay in its content.js.
export const ui = {
  step: 'Step',
  of: 'of',
  next: 'Next',
  back: 'Back',
  tryIt: 'Try it yourself',
  toTypes: 'See all the types',
  toRecap: 'What to remember',
  pause: 'Pause',
  play: 'Play',
  replay: 'Restart',
  shop: 'Shop',
  computer: 'Computer',
  inShop: 'In the shop',
  inComputer: 'In the computer',
  quiz: 'Check yourself',
  right: 'Correct.',
  wrong: 'Not quite.',
  roadTitle: 'System design, from zero to advanced',
  roadIntro: 'Each topic is a story you can watch, break and fix. No hard words first.',
}
