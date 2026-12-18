import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const root = resolve('captures/critique')
const url = pathToFileURL(root + '/index.html').href
const b = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await b.newPage({ viewport: { width: 1440, height: 905 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('requestfailed', (r) => errors.push(r.url()))
  await page.goto(url + '#6-3')
  await page.screenshot({ path: root + '/gallery.jpg', quality: 95, fullPage: true })
  let count = 0
  for (let i = 0; i < 9; i++) {
    await page.click('[data-hall="' + i + '"]')
    const n = i === 6 ? 17 : [3, 8].includes(i) ? 13 : 9
    for (let j = 0; j < n; j++) {
      const dims = await page.evaluate(async (j) => {
        document.querySelector('[data-index="' + j + '"]').click()
        return await Promise.all(
          [...document.querySelectorAll('#plate img')].map(async (img) => {
            await img.decode()
            return [img.naturalWidth, img.naturalHeight]
          }),
        )
      }, j)
      const expected = i === 6 && j >= 9 ? [1920, 1080] : [1600, 900]
      assert.deepEqual(dims, [expected, expected])
      count++
    }
  }
  for (const mode of ['pair', 'end', 'start', 'wipe']) {
    await page.click('[data-mode="' + mode + '"]')
    assert(await page.locator('#plate.' + mode).isVisible())
  }
  for (const width of [1280, 1920, 2560, 3440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
  assert.deepEqual(errors, [])
  console.log(count, 'pairs decoded')
} finally {
  await b.close()
}
async function sheet(filename, shots, cols, width) {
  const height = (width * 9) / 16,
    gap = 8,
    parts = []
  for (const [i, [room, frame]] of shots.entries()) {
    for (const [k, version] of ['baseline', 'final'].entries()) {
      const input = await sharp(root + '/' + version + '/' + room + '-' + frame + '.jpg')
        .resize(width, height)
        .toBuffer()
      parts.push({
        input,
        left: (i % cols) * (width * 2 + gap) + k * width,
        top: Math.floor(i / cols) * (height + gap),
      })
    }
  }
  await sharp({
    create: {
      width: cols * (width * 2 + gap) - gap,
      height: Math.ceil(shots.length / cols) * (height + gap) - gap,
      channels: 3,
      background: '#181818',
    },
  })
    .composite(parts)
    .jpeg({ quality: 94 })
    .toFile(root + '/' + filename + '.jpg')
}
await sheet(
  'overview',
  Array.from({ length: 9 }, (_, i) => [i, 1]),
  3,
  512,
)
await sheet(
  'details',
  [
    [0, 4],
    [1, 1],
    [2, 1],
    [3, 10],
    [4, 7],
    [5, 7],
    [6, 3],
    [7, 1],
    [8, 12],
  ],
  3,
  512,
)
await sheet(
  'selection',
  [
    [0, 4],
    [4, 1],
    [3, 10],
    [6, 3],
  ],
  2,
  480,
)
