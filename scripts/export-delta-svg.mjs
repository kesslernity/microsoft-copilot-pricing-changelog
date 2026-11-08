// Drive the delta viewer's own "Export SVG" button and capture what it emits.
//   node export-delta-svg.mjs <delta.html> <out.svg>
import { chromium } from '/Users/mathieukessler/Desktop/kesslernity/ai-learning-app/node_modules/playwright/index.mjs'
import path from 'node:path'
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const [artifact, outSvg] = process.argv.slice(2)
const browser = await chromium.launch({ headless: true, executablePath: CHROME })
const ctx = await browser.newContext({ viewport: { width: 1500, height: 1200 }, acceptDownloads: true })
const page = await ctx.newPage()
await page.goto(pathToFileURL(path.resolve(artifact)).href, { waitUntil: 'load' })
await page.waitForTimeout(1800)
const btn = await page.$('#export-svg')
if (!btn) { console.log('NO export-svg button'); await browser.close(); process.exit(2) }
const [download] = await Promise.all([
  page.waitForEvent('download', { timeout: 15000 }).catch((e) => { console.log('no download event:', e.message); return null }),
  btn.click(),
])
if (download) {
  await download.saveAs(path.resolve(outSvg))
  console.log('downloaded', download.suggestedFilename(), '->', outSvg, fs.statSync(outSvg).size, 'bytes')
} else {
  console.log('button clicked, no download fired')
}
await browser.close()
