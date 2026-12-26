// GitHub Actions uses this. It runs `npm run check` for one part of the topics, and then shows
// every problem as a note on the run, so that it can be read without logging in to GitHub.
//   node scripts/ci-check.js 1 4     the first of four parts
import { spawn } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { openTopics } from './topicRules.js'

// Every fourth topic goes to the same part, so that each part gets about the same work.
export const partOf = (paths, part, parts) => paths.filter((_, i) => i % parts === part - 1)

// The output of check.js, cut into one text for each topic that has a problem.
export function failures(output) {
  const found = new Map()
  let where = 'whole project', open = false
  for (const line of output.split(/\r?\n/)) {
    const topic = line.match(/^(\S+) \(version \w+\)$/)
    if (topic) { where = topic[1]; open = false }
    else if (/^(NOT OK|OK {4}) {2}/.test(line)) open = line.startsWith('NOT OK')
    else if (!/^ {10}/.test(line)) open = false
    if (open) found.set(where, [...(found.get(where) ?? []), line.trim()])
  }
  return [...found].map(([name, lines]) => ({ name, text: lines.join('\n') }))
}

// GitHub shows at most 10 notes for one step, so the last note holds everything that is left.
export function notes(list, most = 10) {
  if (list.length <= most) return list
  const rest = list.slice(most - 1)
  return [...list.slice(0, most - 1), { name: rest.map((f) => f.name).join(', '), text: rest.map((f) => `${f.name}\n${f.text}`).join('\n') }]
}

const safe = (s) => s.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')
export const note = ({ name, text }) => `::error title=${safe(name).replace(/:/g, '%3A').replace(/,/g, '%2C')}::${safe(text)}`

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [part, parts] = process.argv.slice(2).map(Number)
  if (!(part >= 1 && part <= parts)) throw new Error('Say which part, for example: node scripts/ci-check.js 1 4')
  const paths = partOf(openTopics.map((t) => t.path), part, parts)
  if (!paths.length) process.exit(0) // without a name, check.js would check every topic
  const check = spawn(process.execPath, [fileURLToPath(new URL('check.js', import.meta.url)), ...paths], { stdio: ['ignore', 'pipe', 'pipe'] })
  let output = ''
  for (const stream of [check.stdout, check.stderr]) stream.setEncoding('utf8').on('data', (text) => { output += text; process.stdout.write(text) })
  check.on('close', (code) => {
    const bad = failures(output)
    // The check stopped before it could say what is wrong.
    if (code && !bad.length) bad.push({ name: 'the check stopped', text: output.trim().split('\n').slice(-15).join('\n') })
    notes(bad).forEach((n) => console.log(note(n)))
    if (process.env.GITHUB_STEP_SUMMARY) {
      const list = bad.map((f) => `### ${f.name}\n\n\`\`\`\n${f.text}\n\`\`\`\n`).join('\n') || 'Everything passes.\n'
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Checked: ${paths.join(', ')}\n\n${list}`)
    }
    process.exit(code ?? 1)
  })
}
