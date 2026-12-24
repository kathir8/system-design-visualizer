// The gate. A topic is done only when this says so.
//   npm run check -- cache          checks one topic
//   npm run check                   checks every open topic
//   npm run check -- cache --draw   only draws the pictures for the reviewer
import { execFile } from 'node:child_process'
import { rmSync } from 'node:fs'
import { promisify } from 'node:util'
import { problems, openTopics, reviewProblems, version } from './topicRules.js'
import { checkScreens, savePictures, withSite } from './screens.js'

const run = promisify(execFile)
const args = process.argv.slice(2)
const wanted = args.filter((a) => !a.startsWith('--'))
const unknown = wanted.filter((p) => !openTopics.some((t) => t.path === p))
if (unknown.length) {
  console.error(`Not open in src/roadmap.js: ${unknown.join(', ')}`)
  process.exit(1)
}
const paths = wanted.length ? wanted : openTopics.map((t) => t.path)
let failed = false
const report = (say, name, bad, good) => {
  say(`${bad.length ? 'NOT OK' : 'OK    '}  ${name}${bad.length ? '' : `: ${good}`}`)
  bad.slice(0, 40).forEach((b) => say(`          - ${b}`))
  if (bad.length > 40) say(`          ... and ${bad.length - 40} more`)
  failed ||= bad.length > 0
}
const command = (file, list) => run(process.execPath, [file, ...list], { maxBuffer: 1e8 })
  .then(() => [], (e) => [(e.stdout + e.stderr).split('\n').filter((l) => /✖|Error/.test(l)).slice(0, 12).join('\n            ') || e.message])

const drawOnly = args.includes('--draw')

async function project() {
  // Its own folder, so that two checks at the same time do not disturb each other.
  const out = `node_modules/.check-build-${process.pid}`
  const [tests, build] = await Promise.all([command('--test', []), command('node_modules/vite/bin/vite.js', ['build', '--outDir', out, '--emptyOutDir'])])
  rmSync(out, { recursive: true, force: true })
  report(console.log, 'all tests', tests, 'pass')
  report(console.log, 'build', build, 'works')
}

// Each topic keeps its lines until it is finished, so the topics do not mix on the screen.
async function topic(browser, url, path) {
  const lines = [`\n${path} (version ${version(path)})`]
  const say = (line) => lines.push(line)
  const pictures = savePictures(browser, url, path)
  if (!drawOnly) {
    const screens = checkScreens(browser, url, path)
    report(say, 'rules, and pictures that match their words', await problems(path), 'every one is followed')
    const { looks, bad } = await screens
    report(say, 'screens', bad, `${looks} looks, 6 sizes, 2 languages, 2 views`)
  }
  const { folder, count, bad } = await pictures
  report(say, 'words inside the pictures', bad, 'none is cut, none lies on another')
  say(`        ${count} pictures for the reviewer are in ${folder}`)
  if (!drawOnly) report(say, 'review by a separate checker', await reviewProblems(path), 'every scene is OK')
  console.log(lines.join('\n'))
}

if (!drawOnly) await project()
await withSite(async (browser, url) => {
  const queue = [...paths]
  // Two topics at a time, so the computer stays usable.
  await Promise.all([1, 2].map(async () => { for (let p = queue.shift(); p; p = queue.shift()) await topic(browser, url, p) }))
})
if (drawOnly) console.log('\nThe pictures are ready. This did not check if the topic is done.')
else console.log(failed ? '\nNOT DONE. Fix everything above and run this again.' : '\nDONE. Everything passes.')
process.exit(failed ? 1 : 0)
