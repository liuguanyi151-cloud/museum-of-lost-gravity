import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import fs from 'node:fs'
import sharp from 'sharp'
const dir = 'review/' + (process.argv[2] || 'rushes')
fs.mkdirSync(dir, { recursive: true })
const { s, url } = await start()
const b = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'],
})
const page = await b.newPage({ viewport: { width: 896, height: 504 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
try {
  await page.goto(url + '?qa=1')
  await page.waitForFunction(() => !!window.movie)
  for (let i = 0; i < 10; i++) {
    const cells = []
    const skip =
      i === 9
        ? [0.2, 1.15, 3, 5.9, 6.9, 7.62, 8.46, 11.8]
        : i === 8
          ? [0.2, 2.2, 4, 6, 9, 11.8, 12.6, 15.9]
          : [0.2, 1.5, 3.5, 5, 7, 9, 11, 13.85]
    for (const [k, v] of skip.entries()) {
      const data = await page.evaluate((t) => window.movie(t), (i === 9 ? 128 : 14 * i) + v)
      const raw = Buffer.from(data.split(',')[1], 'base64')
      fs.writeFileSync(dir + '/' + i + '-' + k + '.jpg', raw)
      cells.push({
        input: await sharp(raw).resize(288, 162).toBuffer(),
        top: 162 * Math.floor(k / 4),
        left: 288 * (k % 4),
      })
    }
    await sharp({ create: { width: 1152, height: 324, channels: 3, background: '#000' } })
      .composite(cells)
      .jpeg({ quality: 92 })
      .toFile(dir + '/room' + i + '.jpg')
    console.log(i)
  }
  if (errors.length) throw Error(errors[0])
} finally {
  await b.close()
  s.close()
}
