import { areas } from './notes.js'

// The samples are real files in ./samples, so they can be run and checked.
const files = import.meta.glob('./samples/*', { query: '?raw', import: 'default', eager: true })

export const code = {
  start: 'devops',
  areas: areas.map((area) => ({
    ...area,
    samples: area.samples.map((s) => ({ ...s, text: files[`./samples/${s.file}`].replace(/\r/g, '').trimEnd() })),
  })),
}
