import { areas } from './notes.js'

// The samples are real files in ./samples, so they can be run and checked.
const files = import.meta.glob('./samples/*', { query: '?raw', import: 'default', eager: true })

const withText = (s) => ({ ...s, text: files[`./samples/${s.file}`].replace(/\r/g, '').trimEnd() })

export const code = {
  start: 'devops',
  areas: areas.map((area) => ({
    ...area,
    samples: area.samples.map((s) => (s.variants ? { ...s, variants: s.variants.map(withText) } : withText(s))),
  })),
}
