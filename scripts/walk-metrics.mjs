import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import fs from 'node:fs'
const { s, url } = await start()
const b = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'],
})
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
const errors = []
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
try {
  await p.goto(url + '?qa=1')
  await p.waitForFunction(() => !!window.test)
  const data = await p.evaluate(async () => {
    w.go(0, [0, 1.65, 38.6, 0, 3, 0, 64])
    const points = [
      [0, 11],
      [5, 6],
      [5, -6],
      [0, -11],
      [0, -60],
      [0, -60],
      [0, -65],
      [0, 6],
      [5, 4],
      [5, -9],
      [0, -11],
      [0, -55],
      [0, 12],
      [5, 6],
      [5, -7],
      [0, -12],
      [0, -55],
      [0, -55],
      [0, 11],
      [4, 7],
      [4, -7],
      [0, -12],
      [0, -65],
      [0, 2],
    ]
    const frames = [],
      anchors = []
    const eye = view.camera
    let prev = performance.now(),
      start = prev,
      yaw = 0,
      pitch = 0.05,
      old = 0,
      z0 = 38.6
    await new Promise((ok, fail) => {
      function frame(now) {
        if (now - start > 200000) return fail(new Error('no exit at ' + w.id + ' ' + w.pos.toArray()))
        const ms = now - prev,
          dt = Math.min(0.05, Math.max(0.001, ms * 0.001))
        if (ms > 0) frames.push({ hall: old, z: z0, ms })
        prev = now
        if (!points.length) return ok()
        const id = w.id,
          [x, z] = points[0],
          dx = x - w.pos.x,
          dz = z - w.pos.z,
          d = Math.hypot(dx, dz)
        const advance = Math.min(dt * 5.5, d)
        if (d > 0.001) w.step((dx / d) * advance, (dz / d) * advance)
        if (d <= advance + 0.03 || w.id !== id) {
          points.shift()
          if (w.id !== id) anchors.push([w.id, frames.length])
        }
        const main = Math.abs(w.pos.z) < 20
        yaw += ((main && w.id === 2 ? -1.21 : 0) - yaw) * dt * 3
        pitch += ((main && w.id !== 5 ? 0.32 : 0.06) - pitch) * dt * 3
        eye.rotation.set(pitch, yaw, 0, 'YXZ')
        w.velocity.z = -5.5
        w.time += dt
        w.update(dt, false, true)
        view.render()
        old = w.id
        z0 = Math.round(w.pos.z * 10) / 10
        requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    })
    const summarize = (f) => {
      const descending = f.sort((a, b) => b.ms - a.ms)
      const duration = descending.reduce((t, x) => t + x.ms, 0) / 1000
      return {
        count: f.length,
        seconds: +duration.toFixed(2),
        fps: +(f.length / duration).toFixed(1),
        p95ms: +f[Math.floor(f.length * 0.05)].ms.toFixed(2),
        over50ms: f.filter((x) => x.ms > 50).length,
        worst: descending.slice(0, 3),
      }
    }
    return {
      size: [view.rt.width, view.rt.height],
      q: w.q,
      anchors,
      totals: summarize(frames),
      halls: Array.from({ length: 8 }, (_, i) => summarize(frames.filter((d) => d.hall === i))),
    }
  })
  fs.writeFileSync('docs/walk-metrics.json', JSON.stringify({ data, errors }, null, 2))
  console.log(data.totals, data.anchors, errors)
} finally {
  await b.close()
  s.close()
}
