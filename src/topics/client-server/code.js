import { loadCode } from '../../loadCode.js'
import { areas } from './notes.js'

// The samples are real files in ./samples, so they can be run and checked.
const files = import.meta.glob('./samples/*', { query: '?raw', import: 'default', eager: true })

export const code = loadCode({ start: 'frontend', areas, files })
