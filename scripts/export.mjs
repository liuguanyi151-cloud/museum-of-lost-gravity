import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { score } from './score.mjs'
const frames = process.argv.includes('--frames')
const exe = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync)
const { s, url } = await start()
const browser = await chromium.launch({
  executablePath: exe,
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
const failures = []
page.on('pageerror', (e) => failures.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error') failures.push(m.text())
})
mkdirSync('captures/frames', { recursive: true })
const audio = 'captures/frames/score.wav'
writeFileSync(audio, score())
const path = 'node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const args = [
  '-y',
  '-loglevel',
  'error',
  '-f',
  'image2pipe',
  '-framerate',
  '30',
  '-vcodec',
  'mjpeg',
  '-i',
  'pipe:0',
  '-i',
  audio,
  '-c:v',
  'libx264',
  '-preset',
  'veryfast',
  '-crf',
  '16',
  '-pix_fmt',
  'yuv420p',
  '-c:a',
  'aac',
  '-b:a',
  '192k',
  '-movflags',
  '+faststart',
  'captures/Museum-of-Lost-Gravity.mp4',
]
const ff = frames
  ? null
  : spawn(existsSync(path) ? path : 'ffmpeg', args, {
      stdio: ['pipe', 'inherit', 'inherit'],
      windowsHide: true,
    })
try {
  await page.goto(url + '?qa=1')
  await page.waitForFunction(() => !!window.movie)
  for (let i = 0; i < 4200; i++) {
    const b = Buffer.from((await page.evaluate((i) => window.movie(i / 30), i)).split(',')[1], 'base64')
    if (failures.length) throw Error(failures[0])
    if (frames) writeFileSync('captures/frames/' + String(i).padStart(5, '0') + '.jpg', b)
    else if (!ff.stdin.write(b)) await once(ff.stdin, 'drain')
    if (i % 120 === 0) console.log(i, '/ 4200', new Date().toISOString())
  }
} finally {
  if (ff) {
    ff.stdin.end()
    const [status] = await once(ff, 'exit')
    if (status) process.exitCode = status
  }
  await browser.close()
  s.close()
}
