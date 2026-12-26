// Shows the result of the newest check on GitHub, without logging in.
//   npm run github
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const REPO = 'https://api.github.com/repos/kathir8/system-design-visualizer/'
// curl is on every computer that we use, and it also works behind the network of Claude cloud.
const get = (path) => JSON.parse(execFileSync('curl', ['-sS', '--max-time', '30', REPO + path], { encoding: 'utf8', maxBuffer: 1e8 }))

// `ask` reads one address of GitHub, so that a test can give its own answers.
export function result(ask) {
  const answer = ask('actions/workflows/check.yml/runs?branch=main&per_page=1')
  if (!answer.workflow_runs) return { ok: false, text: `GitHub gave no result: ${answer.message ?? 'unknown answer'}` }
  const run = answer.workflow_runs[0]
  if (!run) return { ok: false, text: 'There is no check on GitHub yet.' }
  const about = `${run.head_sha.slice(0, 7)}, ${run.created_at}`
  if (run.status !== 'completed') return { ok: true, text: `STILL RUNNING (${about}). Look again later.` }
  if (run.conclusion === 'success') return { ok: true, text: `PASS (${about}). Every topic passes on GitHub.` }
  const lines = [`${run.conclusion.toUpperCase()} (${about})`]
  for (const job of ask(`actions/runs/${run.id}/jobs`).jobs.filter((j) => j.conclusion !== 'success')) {
    lines.push(`${job.name}: ${job.conclusion}`)
    for (const note of ask(`check-runs/${job.id}/annotations`)) {
      if (note.annotation_level === 'failure') lines.push(`  ${note.title || 'message'}: ${note.message}`)
    }
  }
  return { ok: false, text: lines.join('\n') }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { ok, text } = result(get)
  console.log(text)
  process.exitCode = ok ? 0 : 1
}
