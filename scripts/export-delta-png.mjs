#!/usr/bin/env node
// export-delta-png.mjs: chrome-free raster of a rendered architecture delta.
//
//   node scripts/export-delta-png.mjs <delta.html> <out.png> [cssWidth] [scale]
//
// Why it looks like this:
//
// The delta artifact is a standalone HTML file of roughly 2 MB, so it is a
// download and never an inline page. The README needs a raster, and the raster
// has to be free of the viewer's own furniture.
//
// The artifact's print stylesheet already does that work: under print media it
// hides .proof-tools (the Before / Delta / After switch, the legend and the
// export buttons), hides .review-strip (the change stepper), hides every
// .canvas except the delta one, and forces every same-state element back to
// full opacity. So the cheapest correct export is to emulate print media and
// screenshot, rather than to hide elements by hand and hope the list is
// complete.
//
// It drives system Chrome through Playwright's chromium launcher with an
// explicit executablePath. The bundled Playwright chromium is not used: that
// cache is version-mismatched on this machine and launch fails.

import path from 'node:path'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'

const CHROME = process.env.CHROME_PATH
  || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const [artifact, outPng, cssWidth = '1200', scale = '2'] = process.argv.slice(2)

if (!artifact || !outPng || artifact === '--help' || artifact === '-h') {
  console.log('Usage: node scripts/export-delta-png.mjs <delta.html> <out.png> [cssWidth] [scale]')
  process.exit(artifact ? 0 : 1)
}
if (!fs.existsSync(artifact)) {
  console.error(`export-delta-png: no artifact at ${artifact}`)
  process.exit(1)
}
if (!fs.existsSync(CHROME)) {
  console.error([
    `export-delta-png: no Chrome at ${CHROME}`,
    'Set CHROME_PATH, or pass --no-png to scripts/snapshot.mjs on a machine without a browser.',
  ].join('\n'))
  process.exit(1)
}

// Playwright is a developer dependency of the export step only, not of the
// repository, so it is resolved at run time and reported honestly when absent.
async function loadChromium() {
  const candidates = [
    process.env.PLAYWRIGHT_MODULE,
    'playwright',
    'playwright-core',
  ].filter(Boolean)
  for (const candidate of candidates) {
    try {
      const mod = await import(candidate)
      if (mod.chromium) return mod.chromium
    } catch { /* try the next one */ }
  }
  console.error([
    'export-delta-png: Playwright is not resolvable.',
    '',
    'It drives system Chrome, so only the library is needed, not its browser download:',
    '',
    '  npm install --no-save playwright-core',
    '',
    'or point at an existing install:',
    '',
    '  PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/export-delta-png.mjs ...',
    '',
    'Or pass --no-png to scripts/snapshot.mjs and keep the committed image.',
  ].join('\n'))
  process.exit(1)
}

const chromium = await loadChromium()
const width = Number(cssWidth)
const dpr = Number(scale)

const browser = await chromium.launch({ headless: true, executablePath: CHROME })
const context = await browser.newContext({
  viewport: { width, height: 1200 },
  deviceScaleFactor: dpr,
})
const page = await context.newPage()

const url = pathToFileURL(path.resolve(artifact))
await page.goto(url.href, { waitUntil: 'load' })
await page.waitForSelector('.canvas[data-view="delta"]', { timeout: 20000 })
await page.waitForTimeout(1200)

// Print media is what removes the viewer chrome. Do it before measuring: the
// hidden toolbar and stepper change the layout above the figure.
await page.emulateMedia({ media: 'print' })
await page.waitForTimeout(600)

// The viewer's own headline ("See what changed before you merge.") is the
// tool's boilerplate, not this map's content, and it renders as a very low
// contrast watermark that reads as a rendering fault at thumbnail size. The
// eyebrow, the "<base> to <head>" subtitle and the add/remove/change counters
// all stay, because those are the figure's own caption.
await page.addStyleTag({ content: '.proof-head h1 { display: none !important; }' })
await page.waitForTimeout(300)

const measure = () => page.evaluate(() => {
  const head = document.querySelector('.proof-head')
  const canvas = document.querySelector('.canvas[data-view="delta"]')
  if (!canvas) return null
  const boxes = [head, canvas].filter(Boolean).map((el) => el.getBoundingClientRect())
  const pad = 20
  const left = Math.min(...boxes.map((b) => b.left))
  const right = Math.max(...boxes.map((b) => b.right))
  const top = boxes[0].top + window.scrollY
  const bottom = boxes.at(-1).bottom + window.scrollY
  return {
    x: Math.max(0, left - pad),
    y: Math.max(0, top - pad),
    width: right - left + pad * 2,
    height: bottom - top + pad * 2,
  }
})

let box = await measure()
if (!box) {
  console.error('export-delta-png: the artifact has no .canvas[data-view="delta"]. Is this a delta, or a plain diagram?')
  await browser.close()
  process.exit(1)
}

// A clip taller than the viewport is not reliably captured, so grow the
// viewport to the measured figure and re-measure inside the new layout.
await page.setViewportSize({ width, height: Math.ceil(box.height) + 80 })
await page.waitForTimeout(400)
box = await measure()

await page.screenshot({ path: outPng, clip: box })
await browser.close()

const bytes = fs.statSync(outPng).size
console.log(`  ok    ${outPng}: ${bytes.toLocaleString('en-GB')} bytes, clip ${Math.round(box.width)}x${Math.round(box.height)} css px at ${dpr}x`)
