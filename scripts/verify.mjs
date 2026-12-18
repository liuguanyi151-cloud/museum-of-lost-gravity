import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import { writeFileSync, mkdirSync } from 'node:fs'
import sharp from 'sharp'
import assert from 'node:assert/strict'
const names = ['entrance', 'silver', 'ocean', 'staircase', 'liquid', 'rain', 'sculpture', 'universe', 'secret']
const route = () => {
  let out = [],
    { w } = window
  w.go(0, [0, 1.65, 38.6, 0, 2, 0, 60])
  const at = () => [w.id, ...w.pos.toArray().map((x) => +x.toFixed(2))]
  function walk(x, z, name = '') {
    let room = w.id
    for (let j = 0; j < 2400; j++) {
      let u = x - w.pos.x,
        v = z - w.pos.z,
        r = Math.hypot(u, v)
      if (r <= 0.064) break
      let before = w.pos.clone()
      w.step((0.058 * u) / r, (0.058 * v) / r)
      if (w.id !== room) {
        out.push(['door', ...at()])
        return true
      }
      if (w.pos.distanceTo(before) < 1e-6 || j === 2399) {
        out.push(['hit', name, ...at(), 'aim', x, z])
        return false
      }
    }
    return true
  }
  walk(8, 35, 'wall')
  walk(0, 32)
  walk(0, 10)
  walk(5, 6)
  walk(5, -6)
  walk(0, -15)
  walk(0, -55)
  walk(0, -55)
  walk(0, -65)
  if (w.id !== 3) return out
  walk(0, 3)
  walk(0, 0)
  out.push(['base', ...at()])
  for (let j = 1; j <= 120; j++)
    if (!walk(-7 + 7 * Math.cos((j * Math.PI) / 72), -7 * Math.sin((j * Math.PI) / 72), 'stair')) break
  out.push(['return', ...at()])
  walk(0, 4)
  walk(5, 4)
  walk(5, -9)
  walk(0, -11)
  walk(0, -55)
  if (w.id !== 4) return out
  walk(0, 12)
  walk(5, 6)
  walk(5, -7)
  walk(0, -12)
  walk(0, -55)
  walk(0, -55)
  walk(0, 11)
  walk(4, 7)
  walk(4, -7)
  walk(0, -12)
  walk(0, -55)
  if (w.id !== 7) return out
  walk(0, 4)
  out.push(['ring', ...at()])
  walk(0, 80)
  walk(0, -12)
  walk(4, -7)
  walk(4, 7)
  walk(0, 12)
  walk(0, 55)
  walk(0, 55)
  walk(0, -12)
  walk(5, -6)
  walk(5, 7)
  walk(0, 12)
  walk(0, 55)
  walk(0, -11)
  walk(5, -9)
  walk(5, 5)
  walk(0, 8)
  walk(0, 55)
  walk(0, 55)
  walk(0, 55)
  walk(0, 12)
  out.push(['end', ...at()])
  return out
}
const { s, url } = await start()
const report = { sessions: [], errors: [] }
const save = () => writeFileSync('docs/results.json', JSON.stringify(report, null, 2))
try {
  for (const executablePath of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ]) {
    const edge = executablePath.endsWith('msedge.exe')
    const browser = await chromium.launch({
      executablePath,
      headless: true,
      args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'],
    })
    try {
      const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
      page.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('GL_INVALID')) report.errors.push(m.text())
      })
      page.on('requestfailed', (r) => report.errors.push(r.url()))
      page.on('response', (r) => {
        if (r.status() >= 400) report.errors.push(r.url())
      })
      page.on('pageerror', (e) => report.errors.push(e.message))
      await page.goto(url + '?qa=1')
      await page.waitForFunction(() => !!window.w)
      const session = {
        executablePath,
        version: browser.version(),
        gpu: await page.evaluate(() => {
          const g = view.renderer.getContext()
          return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
        }),
        sizes: [],
        metrics: [],
        cycles: [],
      }
      report.sessions.push(session)
      for (const [width, height] of [
        [1280, 720],
        [1920, 1080],
        [2560, 1440],
        [3440, 1440],
      ]) {
        await page.setViewportSize({ width, height })
        await page.waitForTimeout(140)
        const fit = await page.evaluate(() => {
          tick(0)
          return [...document.querySelectorAll('#home button, header,footer,section,h1')].every((e) => {
            const r = e.getBoundingClientRect()
            return (
              r.x >= 0 && r.y >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && r.height > 0
            )
          })
        })
        assert(fit)
        session.sizes.push({ width, height, fit })
        if (!edge) {
          mkdirSync('captures/validation', {recursive:true})
          await page.screenshot({ path: 'captures/validation/home' + width + '.jpg', quality: 93 })
        }
      }
      await page.setViewportSize({ width: 1920, height: 1080 })
      await page.waitForTimeout(150)
      session.route = await page.evaluate(route)
      assert.equal(session.route.filter((r) => r[0] === 'door').length, 14)
      assert.equal(session.route.filter((r) => r[0] === 'hit').length, 1)
      console.log(session.gpu)
      for (let i = 0; i < names.length; i++) {
        const result = await page.evaluate(async (id) => {
          window.test(id, 1)
          const n = window.w.time
          const samples = []
          let last = performance.now(),
            start = last
          await new Promise((ok) => {
            function frame(now) {
              const dt = Math.max(0.001, (now - last) / 1000)
              last = now
              if (now - start > 500) samples.push(dt)
              w.time = n + (now - start) / 1000
              w.update(Math.min(0.06, dt), false, true)
              view.render()
              if (now - start < 2400) requestAnimationFrame(frame)
              else ok()
            }
            requestAnimationFrame(frame)
          })
          const info = view.renderer.info
          return {
            fps: +(samples.length / samples.reduce((a, b) => a + b, 0)).toFixed(1),
            samples: samples.length,
            p95ms: +(samples.sort((a, b) => a - b)[Math.floor(samples.length * 0.95)] * 1000).toFixed(2),
            calls: info.render.calls,
            triangles: info.render.triangles,
            width: view.renderer.domElement.width,
          }
        }, i)
        console.log(names[i], result.fps, result.calls)
        session.metrics.push({ hall: names[i], ...result })
        save()
      }
      if (!edge) {
        for (let i = 0; i < 4; i++) {
          await page.setViewportSize({ width: 1280, height: 720 })
          const mem = await page.evaluate(async () => {
            for (let i = 7; i >= 0; i--) {
              window.test(i, 1)
              await new Promise(requestAnimationFrame)
            }
            return { ...view.renderer.info.memory, programs: view.renderer.info.programs.length }
          })
          session.cycles.push(mem)
          save()
        }
      }
    } finally {
      await browser.close()
    }
  }
} finally {
  s.close()
  save()
}
assert.equal(report.errors.length, 0)
