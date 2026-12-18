// Supplemental fixed lenses for the moments outside the range of the handheld studies.
// Pass a directory containing serve.mjs and dist/ to compare a previous production build.
import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
const [tag = 'final', source = '.'] = process.argv.slice(2)
const { start } = await import(pathToFileURL(resolve(source, 'serve.mjs')).href)
const root = 'captures/critique/' + tag
mkdirSync(root, { recursive: true })
const { s, url } = await start()
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-gpu', '--use-angle=d3d11'],
})
const errors = []
try {
  const p = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  const parts = []
  for (const id of [3, 8]) {
    await p.goto(url + '?qa=1')
    await p.waitForFunction(() => !!window.test)
    const images = await p.evaluate((id) => {
      const out = [],
        stairs = id === 3
      const pose = stairs ? [3.8, 8.5, -6, 0, 10.9, -16, 27] : [0.16, 1.08, 2.16, 0, 0.72, 0, 44]
      w.go(id, pose)
      for (let n = 0; n <= 72; n++) {
        w.click = !stairs && n === 1
        w.time = 8 + n / 30
        if (stairs) {
          // Pass the visitor's motion to the shadow double while pinning the lens.
          w.pos.x = 2.18 + n * 0.046
          w.velocity.x = 1.38
        }
        w.update(1 / 30, false, true)
        if ([0, 23, 45, 72].includes(n)) {
          if (stairs) view.camera.position.x = pose[0]
          view.render()
          out.push(view.renderer.domElement.toDataURL('image/jpeg', 0.97))
        }
      }
      return out
    }, id)
    for (const [j, b] of images.entries()) {
      const buf = Buffer.from(b.split(',')[1], 'base64')
      writeFileSync(root + '/' + id + '-' + (9 + j) + '.jpg', buf)
      parts.push({
        input: await sharp(buf).resize(400, 225).toBuffer(),
        left: j * 400,
        top: id === 3 ? 0 : 225,
      })
    }
  }
  if (errors.length) throw Error(errors[0])
  await sharp({ create: { width: 1600, height: 450, channels: 3, background: '#000' } })
    .composite(parts)
    .jpeg({ quality: 95 })
    .toFile(root + '/studies.jpg')
  console.log('Study completed', tag)
} finally {
  await browser.close()
  s.close()
}
