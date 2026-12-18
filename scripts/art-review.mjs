import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const initial = !existsSync('captures/critique/baseline/0-0.jpg')
const [
  edition = initial ? 'baseline' : 'recheck',
  which = '012345678',
  compare = initial ? edition : 'baseline',
] = process.argv.slice(2)
const root = 'captures/critique',
  folder = root + '/' + edition
mkdirSync(folder, { recursive: true })
const { s, url } = await start()
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'],
})
const errors = [],
  views = {},
  file = root + '/cameras.json',
  saved = existsSync(file) ? JSON.parse(readFileSync(file)) : {}
const key = (i, j) => i + '-' + j + '.jpg'
async function sheet(list, cols, w, path) {
  const h = Math.round(w * 0.5625)
  const parts = await Promise.all(
    list.map(async (f, k) => ({
      input: await sharp(root + '/' + f)
        .resize(w, h)
        .toBuffer(),
      left: (k % cols) * w,
      top: Math.floor(k / cols) * h,
    })),
  )
  await sharp({
    create: { width: w * cols, height: h * Math.ceil(list.length / cols), channels: 3, background: '#161514' },
  })
    .composite(parts)
    .jpeg({ quality: 92 })
    .toFile(folder + '/' + path + '.jpg')
}
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  page.on('console', (m) => {
    if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  for (const i of Array.from(which, Number)) {
    await page.goto(url + '?qa=1')
    await page.waitForFunction(() => !!window.test)
    if (!i) await page.screenshot({ path: folder + '/home.jpg', quality: 95 })
    views[i] = saved[i] ?? (await page.evaluate((i) => w.get(i).exhibit.shots, i))
    for (let j = 0; j < 5; j++) {
      const b = await page.evaluate(([i, a]) => window.test(i, a, 8), [i, views[i][j]])
      writeFileSync(folder + '/' + key(i, j), Buffer.from(b.split(',')[1], 'base64'))
    }
    // Measure the change in projection at the same camera during a timed gesture.
    const strip = await page.evaluate(
      ([i, shots]) => {
        const a = shots[[2, 1, 1, 1, 2, 2, 2, 2, 2][i]],
          photos = []
        w.go(i, a)
        w.time = 8
        w.update(0, false, true)
        for (let f = 0; f <= 126; f++) {
          w.time = (i === 4 ? 15 : 8) + f / 30
          w.click = f === 8
          w.held = f >= 8 && f < 83
          w.idle = f / 30
          w.update(1 / 30, false, true)
          if ([0, 30, 74, 126].includes(f)) {
            view.render()
            photos.push(view.renderer.domElement.toDataURL('image/jpeg', 0.96))
          }
        }
        return photos
      },
      [i, views[i]],
    )
    strip.forEach((str, j) =>
      writeFileSync(folder + '/' + key(i, j + 5), Buffer.from(str.split(',')[1], 'base64')),
    )
    if (errors.length) throw Error(errors[0])
    if (edition !== compare) {
      await sheet(
        [0, 1, 2, 3, 4, 7].flatMap((j) => [compare, edition].map((set) => set + '/' + key(i, j))),
        4,
        448,
        'match' + i,
      )
    }
    console.log(edition, i)
  }
  if (!existsSync(file)) writeFileSync(file, JSON.stringify(views, null, 2))
  for (let i = 0; i < which.length; i += 3) {
    const ids = Array.from(which.slice(i, i + 3))
    for (const [label, n, w] of [
      ['views', 5, 320],
      ['time', 4, 280],
    ]) {
      await sheet(
        ids.flatMap((id) =>
          Array.from({ length: n }, (_, j) => edition + '/' + key(id, j + (n === 4 ? 5 : 0))),
        ),
        n,
        w,
        label + i,
      )
    }
  }
  assert.equal(errors.length, 0)
} finally {
  await browser.close()
  s.close()
}
