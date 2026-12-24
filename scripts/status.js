// Writes the Status block in AGENTS.md from src/roadmap.js, so the two never disagree.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { allTopics, levels, topicName } from '../src/roadmap.js'

export const file = new URL('../AGENTS.md', import.meta.url)
const block = /<!-- status:start -->[\s\S]*<!-- status:end -->/

export function status() {
  const isDone = (t) => Boolean(t.path)
  const done = allTopics.filter(isDone).length
  const next = allTopics.find((t) => !isDone(t))
  const nextLevel = levels.findIndex((l) => l.topics.includes(next))
  return [
    '| Total topics | Completed | Pending |',
    '|---|---|---|',
    `| ${allTopics.length} | ${done} | ${allTopics.length - done} |`,
    '',
    next
      ? `**Next topic: ${topicName(next)}** (level ${nextLevel + 1}, ${levels[nextLevel].name})`
      : '**All topics are completed.**',
    '',
    ...levels.flatMap((l, i) => [
      `### Level ${i + 1}: ${l.name} (${l.topics.filter(isDone).length} of ${l.topics.length})`,
      '',
      ...l.topics.map((t) => `- [${isDone(t) ? 'x' : ' '}] ${topicName(t)}${t === next ? ' (next)' : ''}`),
      '',
    ]),
  ].join('\n').trimEnd()
}

export const withStatus = (text) =>
  text.replace(/\r\n/g, '\n').replace(block, () => `<!-- status:start -->\n${status()}\n<!-- status:end -->`)

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(file, withStatus(readFileSync(file, 'utf8')))
  console.log('AGENTS.md status updated')
}
