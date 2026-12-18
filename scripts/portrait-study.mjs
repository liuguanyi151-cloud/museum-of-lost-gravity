import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const { start } = await import(pathToFileURL(resolve(process.argv[3] || '.', 'serve.mjs')).href)
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
const folder = 'captures/critique/' + process.argv[2]
mkdirSync(folder, { recursive: true })
const { s, url } = await start()
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-gpu', '--use-angle=d3d11'],
})
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  await p.goto(url + '?qa=1')
  await p.waitForFunction(() => !!window.test)
  const imgs = await p.evaluate(() => {
    const imgs = []
    film.begin()
    for (let i = 0; i < 420; i++) {
      film.frame(84 + i / 30)
      w.update(1 / 30, true, true)
      if ([30, 180, 315, 359, 375, 390, 405, 419].includes(i)) {
        view.render()
        imgs.push(view.renderer.domElement.toDataURL('image/jpeg', 0.96))
      }
    }
    return imgs
  })
  if (errors.length) throw Error(errors[0])
  const parts = []
  for (const [i, b] of imgs.entries()) {
    const buf = Buffer.from(b.split(',')[1], 'base64')
    writeFileSync(folder + '/cut-' + i + '.jpg', buf)
    parts.push({
      input: await sharp(buf).resize(448, 252).toBuffer(),
      left: (i % 4) * 448,
      top: Math.floor(i / 4) * 252,
    })
  }
  await sharp({ create: { width: 1792, height: 504, channels: 3, background: '#000' } })
    .composite(parts)
    .jpeg({ quality: 94 })
    .toFile(folder + '/pass.jpg')
} finally {
  await browser.close()
  s.close()
}
