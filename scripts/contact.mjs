import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import fs from 'node:fs'
import sharp from 'sharp'
const [edition = 'final', which = '012345678', kind = 'all', size = '1440', project = 'local'] =
  process.argv.slice(2)
const base = 'review',
  root = base + '/' + edition
fs.mkdirSync(root, { recursive: true })
const { s, url } = await start()
const b = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'],
})
const width = Number(size)
const page = await b.newPage({ viewport: { width, height: (width * 9) / 16 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => {
  if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text())
})
export async function sheet(list, n, w, file) {
  const h = (w * 9) / 16
  const items = await Promise.all(
    list.map(async (name, j) => ({
      input: await sharp(root + '/' + name + '.jpg')
        .resize(w, h)
        .toBuffer(),
      left: (j % n) * w,
      top: Math.floor(j / n) * h,
    })),
  )
  await sharp({
    create: { width: n * w, height: h * Math.ceil(list.length / n), channels: 3, background: '#222' },
  })
    .composite(items)
    .jpeg({ quality: 93 })
    .toFile(root + '/' + file + '.jpg')
}
const other = [
  [
    [1.05, 1.65, 36, 0, 2, 0],
    [2.6, 0.52, 1, 0, 5, 0],
    [-9, 1.65, -10, 0, 6, 0],
    [15, 1.65, 12, 19, 0.1, 12],
    [2, 1.65, 2, -9, 30, 6],
    [6, 1.65, -16, 0, 2, -22],
    [0.9, 1.65, -28, -1, 2, -39],
  ],
  [
    [1, 1.65, 19, 0, 3, 0],
    [0.6, 1.65, 2, 1, 7, -3],
    [5, 1.65, -15, 0, 5, 0],
    [18, 1.65, -18, 21, 0.2, -23],
    [-6, 1.65, -4, 1, 22, 2],
    [-4, 1.65, -18, 2, 2, -25],
    [-1, 1.65, -34, 1, 2, -46],
  ],
  [
    [0, 1.65, 32, 1, 4, 0],
    [2.6, 0.6, -3, 6, 2, 1],
    [-8, 1.65, -26, 1, 6, 5],
    [-12, 1.65, 24, -17, 0.4, 22],
    [-1, 1.65, 16, 1, 34, 3],
    [0, 1.65, -29, 1, 2, -38],
    [0.5, 1.65, -43, 0, 2, -54],
  ],
  [
    [-4, 1.65, 17, 1, 6, -5],
    [1, 1.65, 2, 0, 16, -1],
    [6, 1.65, -13, -4, 7, 1],
    [16, 1.65, 14, 19, 1, 13],
    [0, 1.65, 4, 1, 22, 6],
    [-2, 1.65, -19, 1, 2, -27],
    [1, 1.65, -33, 0, 2, -46],
  ],
  [
    [1, 1.65, 18, 0, 4, 0],
    [2.5, 0.6, 4, 1, 10, 1],
    [-9, 1.65, -10, 0, 9, 0],
    [12, 1.65, 10, 16, 0.2, 10],
    [2, 1.65, 4, 0, 24, 0],
    [6, 1.65, -16, 0, 2, -24],
    [0.5, 1.65, -29, 0, 2, -40],
  ],
  [
    [2, 1.65, 16, 0, 3, -2],
    [-3, 0.55, 1, 1, 3, 4],
    [3, 1.65, -17, 0, 5, 0],
    [6, 1.65, -3, 9, 0.4, -4],
    [0, 1.65, 3, 4, 21, 2],
    [2, 1.65, -17, 0, 2, -25],
    [0.5, 1.65, -32, 0, 2, -47],
  ],
  [
    [2, 1.65, 18, 0, 4, 0],
    [0.4, 1.1, 4, 0, 10, 0],
    [4, 1.65, -10, 0, 7, 0],
    [10, 1.65, -8, 13, 1, -7],
    [-4, 1.65, 6, -9, 30, 13],
    [6, 1.65, -17, 0, 2, -26],
    [0.5, 1.65, -44, 0, 2, -66],
  ],
  [
    [0, 1.65, 32, 1, 4, 0],
    [6, 0.62, 3, 3, 1, 0],
    [-11, 6, 7, -1, 13, 0],
    [18, 1.65, 29, 22, 0.2, 30],
    [0, 4, 18, 3, 55, 3],
    [4, 1.65, 32, 0, 2, 41],
    [1, 1.65, 58, 0, 2, 42],
  ],
  [
    [1, 1.65, 3, 0, 1, 0],
    [0.3, 0.25, 0.54, 0, 1.4, 0],
    [0.4, 1.65, -1, 0, 1.4, 0],
    [-6, 1.65, -5, -12, 0.2, -12],
    [0.6, 1.65, 1.2, 1, 10, 1],
    [0.5, 1.65, 1.5, 0, 0.5, 0],
    [0.3, 0.38, 1, 0, 0.2, 0],
  ],
]
const manifest = base + '/lenses.json',
  cams = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest)) : {}
const save = (f, data) => fs.writeFileSync(root + '/' + f + '.jpg', Buffer.from(data.split(',')[1], 'base64'))
try {
  for (const i of Array.from(which, Number)) {
    await page.goto((project === 'local' ? url : project) + '?qa=1&study=' + edition)
    await page.waitForFunction(() => !!window.test)
    if (!i) await page.screenshot({ path: root + '/home.jpg', quality: 96 })
    if (!cams[i])
      cams[i] = [...(await page.evaluate((i) => w.get(i).exhibit.shots, i)), ...other[i].map((a) => a.concat(63))]
    const list = []
    const ids = kind === 'all' ? Array.from({ length: 12 }, (_, j) => j) : kind.split(',').map(Number)
    for (const j of ids) {
      const data = await page.evaluate(([i, a]) => window.test(i, a, 8), [i, cams[i][j]])
      save(i + '-' + j, data)
      list.push(i + '-' + j)
    }
    if (errors.length) throw Error(errors[0])
    await sheet(list, Math.min(3, list.length), 400, 'room' + i)
    console.log(edition, i)
  }
  if (!fs.existsSync(manifest)) fs.writeFileSync(manifest, JSON.stringify(cams))
} finally {
  await b.close()
  s.close()
}
