import { chromium } from 'playwright'
import { start } from '../serve.mjs'
import { readFileSync,writeFileSync, mkdirSync } from 'node:fs'
import sharp from 'sharp'
const names = ['entrance', 'silver', 'ocean', 'staircase', 'liquid', 'rain', 'sculpture', 'universe', 'secret']
const base=JSON.parse(readFileSync('review/lenses.json','utf8'))
// Negative numbers below are seconds on the actual cinematic timeline.
// Hold lens, eye and time independent of the audit's uncurated fixed angles.
const plan = [
 [0,[14,1.2,13.5,-3,7,0,66],[-6,1.15,9,0,5.55,0,59],[-5.5,7,4,0,5.5,0,48],4],
 [[-4,1.33,22.1,0,6.68,0,61],[9,4.1,19.8,0,6.3,0,53],[-5.3,2.4,8,-1,6.9,0,63],3,4],
 [0,1,[-5.3,1.42,12.3,12,8,5,51],[2,8.3,11,10,9.91,7,44],4],
 [0,[7,8,16.5,-4,12,-2,70],2,3,[4,14,11,-4,13.1,-7,66]],
 [0,1,[-4.47,1.74,9.48,.6,7.36,1,65],3,4],
 [0,[0,1.12,5.7,0,1.2,-13,49],-75,[-2.4,.27,1.1,-2,.17,-1,32],4],
 [0,1,[-4.6,5,8.7,.38,9,1,59],[-3.18,11.41,6,.21,11.89,1.74,41],[-12,3.2,14,.7,10,0,63]],
 [0,1,[6.1,5.6,15.13,-2,13,0,68],[10,5,4,10.3,5,0,59],4],
 [[-1.02,1.25,2.3,0,.82,.1,49],[.24,1.26,1.39,0,1.38,0,30],-136.6,3,[.36,.42,.7,-.15,1.67,0,74]]
]
const list=plan.map((row,i)=>row.map(a=>typeof a==='number'&&a>=0?base[i][a]:a))
const { s, url } = await start()
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-gpu', '--ignore-gpu-blocklist'],
})
const out=process.argv[2]||'captures'
const width=Number(process.argv[3]||2560)
mkdirSync(out+'/sheets', { recursive: true })
writeFileSync(out+'/selection.json',JSON.stringify(list))
const errors=[]
try {
  const page = await browser.newPage({ viewport: { width, height: width*9/16 } })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.goto(url + '?qa=1')
  await page.waitForFunction(() => !!window.test)
  const plates = ['entry', 'hero', 'response', 'detail', 'architecture']
  for (const [i, name] of names.entries()) {
    const path = out+'/' + name
    mkdirSync(path, { recursive: true })
    for (let j = 0; j < 5; j++) {
      const lens=list[i][j]
      const data = await page.evaluate(([i,a])=>{
        if(typeof a==='number'){
          window.view.hasEdit=false
          return window.movie(-a)
        }
        return window.test(i,a,8)
      }, [i, lens])
      if(errors.length)throw Error(errors[0])
      const b = Buffer.from(data.split(',')[1], 'base64')
      writeFileSync(path + '/' + plates[j] + '.jpg', b)
    }
    console.log('captured', name)
  }
  for (const [n, start] of [0, 3, 6].entries()) {
    const items = []
    for (let y = 0; y < 3; y++)
      for (let x = 0; x < 5; x++) {
        items.push({
          input: await sharp(out+'/' + names[start + y] + '/' + plates[x] + '.jpg')
            .resize(336, 189)
            .toBuffer(),
          left: 336 * x,
          top: 189 * y,
        })
      }
    await sharp({ create: { width: 1680, height: 567, channels: 3, background: 'black' } })
      .composite(items)
      .jpeg({ quality: 93 })
      .toFile(out+'/sheets/plates' + n + '.jpg')
  }
} finally {
  await browser.close()
  s.close()
}
