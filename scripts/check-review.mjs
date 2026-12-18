import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
const review = new URL('../review/index.html', import.meta.url)
const stats = { protocol: review.protocol, angles: 0, images: 0, photos: 0, clips: [], sizes: [], errors }
try {
  await page.goto(review.href)
  const all = new Set()
  for (let i = 0; i < 9; i++) {
    await page.locator('#rooms button').nth(i).click()
    await page.waitForFunction(
      (i) => document.querySelector('#rooms').children[i].classList.contains('current'),
      i,
    )
    const srcs = await page.evaluate(async () => {
      const images = [...document.images]
      await Promise.all(
        images.map((img) => {
          img.loading = 'eager'
          return img.decode()
        }),
      )
      return images.map((img) => img.src)
    })
    srcs.forEach((a) => all.add(a))
    assert.equal(await page.locator('#scores .score').count(), 11)
    stats.photos += await page
      .locator('#plates img')
      .evaluateAll((xs) => xs.filter((img) => img.naturalWidth === 2560 && img.naturalHeight === 1440).length)
    for (let j = 0; j < 12; j++) {
      await page
        .locator('#thumbs button')
        .nth(j)
        .evaluate((el) => el.click())
      await page.waitForFunction(
        (s) => document.querySelector('#old img').src.endsWith(s),
        '/source/' + i + '-' + j + '.jpg',
      )
      const pair = await page.evaluate(async () => {
        const a = [...document.querySelectorAll('#stage img')]
        await Promise.all(a.map((img) => img.decode()))
        return a.map((e) => [e.src, e.naturalWidth, e.naturalHeight])
      })
      assert.deepEqual(pair[0].slice(1), pair[1].slice(1))
      assert.ok(pair[1][0].endsWith('/final/' + i + '-' + j + '.jpg'))
      pair.forEach((p) => all.add(p[0]))
      stats.angles++
    }
    for (let k = 0; k < 3; k++) {
      await page.locator('#motion button').nth(k).click()
      await page.waitForFunction(() => document.querySelector('video')?.readyState >= 2)
      stats.clips.push(await page.locator('video').evaluate((v) => [v.duration, v.currentTime, v.videoWidth]))
      await page.locator('#exit').click()
      await page.waitForFunction(() => !document.querySelector('#media video'))
    }
  }
  stats.images = all.size
  for (const mode of ['single', 'twins', 'wipe']) {
    await page.locator('[data-mode="' + mode + '"]').click()
    assert(await page.locator('#stage.' + mode).count())
  }
  await page.click('#archive')
  await page.keyboard.press('ArrowRight')
  await page.locator('#media img').evaluate((img) => img.decode())
  assert.match(await page.textContent('#count'), /42 \/ 45/)
  await page.keyboard.press('Escape')
  for (const width of [390, 1280, 1920, 3440]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 })
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    stats.sizes.push({ width, scrollWidth })
    assert(scrollWidth <= width)
  }
  assert.equal(stats.photos, 45)
  assert.deepEqual(errors, [])
  console.log({ angles: stats.angles, images: stats.images, clips: stats.clips.length, sizes: stats.sizes })
} finally {
  writeFileSync('docs/review-check.json', JSON.stringify(stats, null, 2))
  await browser.close()
}
