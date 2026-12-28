import { checkNotes } from '../../../scripts/checkNotes.js'
import { areas } from './notes.js'
import { allTypes } from './types.js'

checkNotes({ areas, allTypes, folder: import.meta.url })
