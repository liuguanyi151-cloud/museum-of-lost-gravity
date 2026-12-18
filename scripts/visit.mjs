import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import fs from 'node:fs'
import sharp from 'sharp'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import assert from 'node:assert/strict'
const tag = process.argv[2] || 'final',
  folder = 'review/' + tag
fs.mkdirSync(folder, { recursive: true })
const { s, url } = await start()
const b = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'],
})
const p = await b.newPage({ viewport: { width: 960, height: 540 } })
const errors = [],
  steps = []
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
const ff = spawn(
  'node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',
  [
    '-loglevel',
    'error',
    '-y',
    '-framerate',
    '10',
    '-f',
    'image2pipe',
    '-vcodec',
    'mjpeg',
    '-i',
    'pipe:0',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '18',
    '-pix_fmt',
    'yuv420p',
    folder + '/walk.mp4',
  ],
  { stdio: ['pipe', 'inherit', 'inherit'], windowsHide: true },
)
const done = once(ff, 'close')
let frame = 0
const flush = async (data) => {
  for (const [jpg, id, xyz] of data) {
    const buf = Buffer.from(jpg.split(',')[1], 'base64')
    steps.push({ frame, id, xyz })
    if (frame % 10 === 0) fs.writeFileSync(folder + '/step' + frame / 10 + '.jpg', buf)
    if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain')
    frame++
  }
}
async function record(type, count) {
  await flush(
    await p.evaluate(
      ([type, n]) => {
        const out = []
        for (let i = 0; i < n; i++) {
          if (type === 'tick') {
            for (let j = 0; j < 3; j++) tick(1 / 30)
          } else if (!window.stride()) break
          out.push([
            view.renderer.domElement.toDataURL('image/jpeg', 0.93),
            w.id,
            w.pos.toArray().map((x) => +x.toFixed(2)),
          ])
        }
        return out
      },
      [type, count],
    ),
  )
}
async function contact(keys, n, name, w = 240) {
  const h = (w * 9) / 16
  const mats = await Promise.all(
    keys.map(async (f, i) => ({
      input: await sharp(folder + '/' + f + '.jpg')
        .resize(w, h)
        .toBuffer(),
      left: (i % n) * w,
      top: Math.floor(i / n) * h,
    })),
  )
  await sharp({
    create: { width: n * w, height: h * Math.ceil(keys.length / n), channels: 3, background: '#111' },
  })
    .composite(mats)
    .jpeg({ quality: 94 })
    .toFile(folder + '/' + name + '.jpg')
}
try {
  await p.goto(url + '?qa=1')
  await p.waitForFunction(() => !!window.test)
  await p.click('#enter')
  await record('tick', 25)
  await p.keyboard.down('w')
  await record('tick', 20)
  await p.keyboard.up('w')
  await p.evaluate(() => {
    const route = [
      [0, 10],
      [5, 6],
      [5, -6],
      [0, -15],
      [0, -66],
      [0, 11, 3.7],
      [0, -66],
      [2.05, 14, 1.3],
      [1.6, -8],
      [0, -23],
      [0, -67],
      [0, 0],
      ...Array.from({ length: 120 }, (_, i) => [
        -7 + 7 * Math.cos(((i + 1) * Math.PI) / 72),
        -7 * Math.sin(((i + 1) * Math.PI) / 72),
      ]),
      [0, 4],
      [5, 4],
      [5, -9],
      [0, -11],
      [0, -59],
      [0, 12],
      [5, 6, 2.9],
      [5, -7],
      [0, -12],
      [0, -58],
      [1, 4, 3.35],
      [0, -58],
      [0, 11],
      [4, 5, 3],
      [4, -7],
      [0, -12],
      [0, -64],
      [0, -0.18],
    ]
    let waiting = 0,
      az = 0,
      el = 0.04
    const camera = view.camera
    window.stride = () => {
      if (!route.length) return false
      for (let j = 0; j < 3; j++) {
        if (!route.length) break
        const [x, z, dwell] = route[0],
          id = w.id,
          dx = x - w.pos.x,
          dz = z - w.pos.z,
          l = Math.hypot(dx, dz)
        const moving = l > 0.12
        const speed = 3.1
        w.velocity.set(moving ? (speed * dx) / l : 0, 0, moving ? (speed * dz) / l : 0)
        if (moving) {
          w.step(w.velocity.x / 30, w.velocity.z / 30)
          w.idle = 0
        } else {
          w.idle += 1 / 30
          waiting += 1 / 30
        }
        const close = Math.abs(w.pos.z) < 16
        let heading = Math.atan2(-dx, -dz),
          pitch = 0.025
        if (close) {
          if (id === 2) {
            heading = -1.31
            pitch = 0.36
          } else if (id === 3) {
            pitch = w.pos.x < -1 ? 0.19 : 0.27
          } else if (id === 5) {
            heading = -0.03
            pitch = 0.06
          } else if (id === 7) {
            heading = 0
            pitch = 0.42
          } else if (w.pos.z > -2) {
            heading = Math.atan2(w.pos.x, Math.max(w.pos.z, 1))
            pitch = id === 6 ? 0.69 : 0.43
          }
        }
        az += Math.atan2(Math.sin(heading - az), Math.cos(heading - az)) * 0.084
        el += (pitch - el) * 0.081
        camera.rotation.set(el, az, 0, 'YXZ')
        w.held = !!dwell && !moving && waiting < dwell - 0.68
        w.click = w.held && waiting < 0.04
        w.time += 1 / 30
        w.update(1 / 30, false, false)
        if ((!moving && waiting >= (dwell || 0)) || w.id !== id) {
          route.shift()
          waiting = 0
        }
      }
      view.render()
      return true
    }
  })
  for (let j = 0; j < 70; j++) {
    const prev = frame
    await record('walk', 42)
    console.log(frame, steps.at(-1).id, steps.at(-1).xyz)
    if (frame === prev) break
  }
  console.log('marks', await p.evaluate(() => [...w.marks]))
  assert.equal(await p.evaluate(() => w.marks.size), 7)
  await record('tick', 163)
  await p.keyboard.down('w')
  await record('tick', 53)
  await p.keyboard.up('w')
  await p.keyboard.press('e')
  await record('tick', 18)
  assert.equal(await p.evaluate(() => w.id), 8)
  await p.keyboard.down('w')
  await record('tick', 10)
  await p.keyboard.up('w')
  await p.keyboard.press('e')
  await record('tick', 43)
  assert(await p.evaluate(() => w.final))
  await p.keyboard.press('e')
  await record('tick', 18)
  assert.equal(await p.evaluate(() => w.id), 0)
  fs.writeFileSync(folder + '/journey.json', JSON.stringify(steps))
  for (let i = 0; i < 9; i++) {
    const ids = steps.filter((st) => st.id === i && st.frame % 10 === 0)
    await contact(
      Array.from({ length: 8 }, (_, k) => 'step' + ids[Math.floor((k * ids.length) / 8)].frame / 10),
      4,
      'walk' + i,
    )
  }
  await p.reload()
  await p.waitForFunction(() => !!window.movie)
  await p.click('#cinema')
  const cuts = []
  for (let i = 0; i < 35; i++) {
    const jpg = await p.evaluate(() => {
      for (let j = 0; j < 40; j++) tick(0.1)
      return view.renderer.domElement.toDataURL('image/jpeg', 0.94)
    })
    cuts.push('take' + i)
    fs.writeFileSync(folder + '/take' + i + '.jpg', Buffer.from(jpg.split(',')[1], 'base64'))
  }
  await contact(cuts, 4, 'tour')
  assert.deepEqual(errors, [])
} finally {
  ff.stdin.end()
  await done
  await b.close()
  s.close()
}
