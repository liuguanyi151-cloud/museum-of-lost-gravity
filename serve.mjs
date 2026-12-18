import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const dir = fileURLToPath(new URL('./dist/', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
}
export function start(port = 0) {
  const s = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost')
      const file = resolve(dir, '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)))
      if (!file.startsWith(resolve(dir) + sep)) throw Error()
      const data = await readFile(file)
      res.writeHead(200, {
        'Content-Type': types[extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      })
      res.end(data)
    } catch {
      res.writeHead(404)
      res.end()
    }
  })
  return new Promise((ok, fail) => {
    s.on('error', (e) => (e.code === 'EADDRINUSE' && port ? s.listen(0, '127.0.0.1') : fail(e)))
    s.listen(port, '127.0.0.1', () => ok({ s, url: 'http://127.0.0.1:' + s.address().port + '/' }))
  })
}
// Keep the same browser origin and local discovery record on repeated launches.
async function openMuseum(port) {
  const url = 'http://127.0.0.1:' + port + '/'
  try {
    const reply = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(550) })
    if (reply.ok && (await reply.text()) === (await readFile(resolve(dir, 'index.html'), 'utf8'))) {
      return { url, reused: true }
    }
  } catch {
    // No current listener. Start our loopback server.
  }
  return start(port)
}
if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { url, reused } = await openMuseum(Number(process.env.MLG_PORT || 4182))
  console.log('Museum of Lost Gravity   ' + url + (reused ? '    Already running' : '    Ctrl+C to close'))
  if (process.platform === 'win32' && !process.argv.includes('--no-open'))
    spawn('explorer.exe', [url], { windowsHide: true })
}
