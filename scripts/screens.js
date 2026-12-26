// Opens a topic in a real browser and checks it on every screen size, in both languages and both views.
// It also saves a picture of every scene beside its words, for the person or AI who reviews the topic.
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { scenes } from './topicRules.js'

const SIZES = [[320, 640], [360, 740], [768, 1024], [740, 360], [1366, 768], [1920, 1080]]
const MOMENTS = [0, 6.4, 13.3, 27.7, 45.5, 70.6] // seconds after the start; 0 is the very first picture

const openBrowser = async () => {
  // Claude cloud has Chrome in another place, and says where in CHROME_PATH.
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH })
  for (const channel of ['chrome', 'msedge']) {
    try { return await chromium.launch({ channel }) } catch { /* try the next one */ }
  }
  throw new Error('The screen check needs Chrome or Edge on this computer.')
}

// Only a few pages at the same time, so the computer stays usable and nothing times out.
const PAGES = 6
let free = PAGES
const waiting = []
async function withPage(browser, [width, height], work) {
  if (free > 0) free--
  else await new Promise((r) => waiting.push(r))
  const page = await browser.newPage({ viewport: { width, height } })
  try {
    return await work(page)
  } finally {
    await page.close()
    if (waiting.length) waiting.shift()()
    else free++
  }
}

export async function withSite(work) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  // Its own cache folder, so it never disturbs a running `npm run dev`.
  const server = await createServer({ root, cacheDir: 'node_modules/.vite-check', logLevel: 'error', server: { port: 0, host: '127.0.0.1', hmr: false, watch: null } })
  await server.listen()
  const browser = await openBrowser()
  try {
    const url = server.resolvedUrls.local[0]
    // The first visit prepares every file. After it, all pages open quickly.
    await withPage(browser, [1366, 768], async (page) => {
      await page.goto(url)
      await page.waitForSelector('.bar')
      await page.evaluate(() => Promise.all([import('/@id/react'), import('/@id/react-dom'), import('/@id/react-dom/client')]))
    })
    return await work(browser, url)
  } finally {
    await browser.close()
    await server.close()
  }
}

// Runs inside the page: presses every button that changes words or pictures.
const walk = async () => {
  const all = (s) => [...document.querySelectorAll(s)]
  const rest = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))
  const press = async (b) => { b.click(); await rest() }
  const bad = new Set()
  let looks = 0
  const look = (where) => {
    looks++
    const say = (text) => bad.add(`${where}: ${text}`)
    if (document.documentElement.scrollWidth > innerWidth) say('something runs off the side')
    for (const b of all('button')) if (b.scrollWidth > b.clientWidth + 1) say(`the button "${b.innerText}" is cut`)
    if (/undefined|NaN|\[object/.test(document.body.innerText)) say('the page shows undefined, NaN or [object')
    if (Math.round(document.querySelector('.bar').getBoundingClientRect().height) !== 60) say('the header is not 60px high')
    if (Math.round(document.querySelector('.bar').getBoundingClientRect().top) !== 0) say('the header is not on top')
    for (const svg of all('.stage > svg')) {
      const box = svg.getBoundingClientRect()
      for (const t of svg.querySelectorAll('text')) {
        const r = t.getBoundingClientRect()
        if (r.width && (r.left < box.left - 2 || r.right > box.right + 2 || r.top < box.top - 2 || r.bottom > box.bottom + 2)) say(`"${t.textContent}" is cut at the edge of the picture`)
      }
    }
  }
  const langs = all('.bar .seg button')
  for (const lang of langs) {
    await press(lang)
    for (const skin of [0, 1]) {
      const dots = all('.dots button')
      for (let i = 0; i < dots.length; i++) {
        await press(dots[i])
        await press(all('.picture-top .seg')[0].children[skin])
        look(`${lang.innerText}, view ${skin + 1}, ${i === dots.length - 1 ? 'try it' : `step ${i + 1}`}`)
      }
      for (const type of all('.type-list button')) {
        await press(type)
        for (const day of all('.days button')) {
          await press(day)
          look(`${lang.innerText}, view ${skin + 1}, ${type.querySelector('b').innerText}, ${day.innerText}`)
        }
      }
    }
    for (const area of all('.areas button')) {
      await press(area)
      for (let v = 0; v < Math.max(1, all('.variants button').length); v++) {
        if (all('.variants button')[v]) await press(all('.variants button')[v])
        for (let k = 0; k < all('.editor .seg button').length; k++) {
          await press(all('.editor .seg button')[k])
          look(`${lang.innerText}, code ${area.innerText.split('\n')[0]} ${k + 1}`)
        }
      }
    }
  }
  const heads = all('main h1, main h2, main .talk b, main dt, main .days button').map((h) => h.innerText)
  return { bad: [...bad], looks, heads }
}

export async function checkScreens(browser, url, path) {
  const results = await Promise.all(SIZES.map(([width, height]) => withPage(browser, [width, height], async (page) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(`error on the page: ${e.message}`))
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`error in the console: ${m.text()}`) })
    await page.goto(`${url}#/${path}`)
    await page.waitForSelector('.dots button')
    const { bad, looks, heads } = await page.evaluate(walk)
    for (const h of ['In the shop', 'In the computer', 'What to remember', 'See it in code', 'Check yourself']) {
      // The first two may use another place, such as "In the library".
      if (!/^In the /.test(h) && !heads.some((x) => x.toLowerCase() === h.toLowerCase())) bad.push(`the heading "${h}" is missing`)
    }
    return { looks, bad: [...bad, ...errors].map((b) => `${width}x${height}: ${b}`) }
  })))
  return { looks: results.reduce((n, r) => n + r.looks, 0), bad: results.flatMap((r) => r.bad) }
}

// Runs inside the page: draws one scene at several moments, wide and tall, in both views, with its words.
const drawScene = async ({ path, scene, moments }) => {
  const { default: React } = await import('/@id/react')
  const client = await import('/@id/react-dom/client')
  const { createRoot } = client.default ?? client
  const dom = await import('/@id/react-dom')
  const { flushSync } = dom.default ?? dom
  const { Stage } = await import(`/src/topics/${path}/Stage.jsx`)
  const { Sim } = await import(`/src/topics/${path}/sim.js`)
  document.body.innerHTML = '<main style="padding:12px;max-width:none"><h2></h2><div class="say-all"></div><div class="grid"></div></main>'
  document.querySelector('h2').textContent = `${scene.id}: ${scene.title}`
  const words = document.querySelector('.say-all')
  for (const skin of scene.shop ? ['shop', 'computer'] : ['intro']) for (const lang of ['en', 'ta']) {
    const p = document.createElement('p')
    p.textContent = `${skin} ${lang}: ${scene[skin][lang]}`
    p.style.cssText = 'margin:2px 0;font-size:15px'
    words.append(p)
  }
  const cut = new Set()
  const known = new Set() // each cut name is told once, with the first moment
  // No name may be cut at the edge of the picture.
  const checkEdges = (holder, where, at) => {
    const edge = holder.querySelector('svg').getBoundingClientRect()
    for (const t of holder.querySelectorAll('svg text')) {
      const r = t.getBoundingClientRect()
      if (r.width && (r.left < edge.left - 1 || r.right > edge.right + 1 || r.top < edge.top - 1 || r.bottom > edge.bottom + 1)) {
        const name = `${where} ${t.textContent}`
        if (!known.has(name)) cut.add(`${where}, after ${at.toFixed(1)}s: "${t.textContent}" is cut at the edge of the picture`)
        known.add(name)
      }
    }
  }
  const grid = document.querySelector('.grid')
  grid.style.cssText = `display:grid;grid-template-columns:repeat(${moments.length / 2},1fr);gap:8px;margin-top:8px`
  for (const [skin, tall] of [['shop', false], ['computer', false], ['shop', true], ['computer', true]]) {
    const sim = new Sim(scene.sim)
    let now = 0
    const film = document.createElement('div')
    film.className = 'stage'
    film.style.cssText = `position:absolute;top:0;left:-3000px;display:block;width:${tall ? 380 : 860}px;height:auto`
    document.body.append(film)
    const place = `${scene.id}, ${skin}${tall ? ', phone' : ''}`
    const root = createRoot(film)
    const draw = () => flushSync(() => root.render(React.createElement(Stage, { sim, playing: false, skin, step: scene, tall })))
    for (const at of tall ? moments.slice(1, 1 + moments.length / 2) : moments) {
      for (; now < at * 60; now++) {
        sim.step(1 / 60)
        // The last two seconds are drawn as a film, because a picture can depend on the one before it.
        if (now > at * 60 - 120 && now % 4 === 0) draw()
        // Names move, so a few saved moments are not enough: look at the edges four times in every second.
        if (now % 15 === 0) { draw(); checkEdges(film, place, now / 60) }
      }
      draw()
      const box = document.createElement('div')
      box.innerHTML = `<b style="font-size:13px">${skin}, ${tall ? 'phone, ' : ''}after ${at}s</b><div class="picture"><div class="stage" style="position:static;height:auto"></div></div>`
      grid.append(box)
      const holder = box.querySelector('.stage')
      holder.innerHTML = film.innerHTML // keep this moment, the simulation moves on
      checkEdges(holder, place, at)
      // One name may not lie on another. The box of a text is higher than its letters, so it is made smaller first.
      const names = [...holder.querySelectorAll('svg text')].map((t) => ({ text: t.textContent, r: t.getBoundingClientRect() })).filter((t) => t.r.width)
      names.forEach((a, i) => names.slice(i + 1).forEach((b) => {
        const wide = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left)
        const high = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) - Math.min(a.r.height, b.r.height) * 0.4
        if (wide > 2 && high > 1) cut.add(`${place}, after ${at}s: "${a.text}" lies on "${b.text}"`)
      }))
    }
    root.unmount()
    film.remove()
  }
  return [...cut]
}

export async function savePictures(browser, url, path) {
  const folder = fileURLToPath(new URL(`../check-pictures/${path}/`, import.meta.url))
  rmSync(folder, { recursive: true, force: true })
  mkdirSync(folder, { recursive: true })
  const list = (await scenes(path)).map(({ id, title, sim, checks, shop, computer }) => ({ id, title, sim, checks, shop, computer }))
  const { tryIt } = await import(`../src/topics/${path}/content.js`)
  list.push({ id: 'try it', ...tryIt })
  const queue = [...list]
  const bad = []
  await Promise.all([1, 2].map(() => withPage(browser, [1500, 900], async (page) => {
    for (let scene = queue.shift(); scene; scene = queue.shift()) {
      await page.goto(`${url}?scene=${encodeURIComponent(scene.id)}`)
      await page.waitForSelector('.bar')
      bad.push(...await page.evaluate(drawScene, { path, scene, moments: MOMENTS }))
      await page.screenshot({ path: `${folder}${scene.id.replace(' ', '-')}.png`, fullPage: true })
    }
  })))
  // The whole page, on a laptop and on a phone, in Tanglish.
  await Promise.all([['page-laptop', 1366, 768], ['page-phone', 360, 740]].map(([name, width, height]) => withPage(browser, [width, height], async (page) => {
    await page.goto(`${url}#/${path}`)
    await page.waitForSelector('.dots button')
    await page.evaluate(() => { document.querySelectorAll('.bar .seg button')[1].click(); [...document.querySelectorAll('.dots button')].at(-1).click() })
    await page.waitForTimeout(6000)
    await page.screenshot({ path: `${folder}${name}.png`, fullPage: true })
  })))
  return { folder: `check-pictures/${path}`, count: list.length + 2, bad: [...new Set(bad)] }
}
