import { prepareModels } from './atelier'
import * as T from 'three'
import { World, clamp, smooth } from './world'
import { art, rooms } from './art'
import { Optics } from './render'
import { Sound } from './sound'
import { Film, duration } from './film'
import { $, inp, index, show, val, notice, map } from './ui'
import type { Shot } from './core'
const view = new Optics(),
  audio = new Sound(),
  w = new World(view, audio),
  film = new Film(w)
const cam = view.camera,
  canvas = view.renderer.domElement,
  keys = new Set<string>()
cam.rotation.order = 'YXZ'
type Mode = 'home' | 'walk' | 'intro' | 'photo' | 'film' | 'cross' | 'dive'
let mode: Mode = 'home',
  menu = '',
  hidden = false,
  debug = false,
  drag = false,
  qa = false
let since = 0,
  yaw = 0,
  pitch = 0,
  auto = 1,
  previous = performance.now(),
  avg = 60,
  frames = 0,
  stamp = 0,
  then = 0
let oldId = -1,
  titleLeft = 0,
  help = 0,
  interact = false,
  from = 0,
  follow = -1
const seen = new Set<number>(),
  backup = new T.Vector3(),
  angle = new T.Euler()
const movement = new T.Vector3(),
  origin = new T.Vector3()
const enabled = (id: string) => inp(id).checked
const uiIds = ['quality', 'dynamic', 'sens', 'fov', 'comfort', 'bob', 'master', 'air', 'score']
const prefs = JSON.parse(localStorage.mlgSettings || '{}')
for (const id of uiIds) {
  const el = inp(id),
    key = el.type === 'checkbox' ? 'checked' : 'value'
  if (prefs[id] != null) {
    ;(el as any)[key] = prefs[id]
    el.dispatchEvent(new Event('input'))
  }
  el.addEventListener('input', () => {
    prefs[id] = el[key]
    localStorage.mlgSettings = JSON.stringify(prefs)
  })
}
w.q = index('quality')
prepareModels(w.q)
function size() {
  let width = innerWidth,
    height = innerHeight
  const photo = mode === 'photo'
  if (photo) {
    const ratio = [16 / 9, 21 / 9, 9 / 16, 4 / 5, 1][index('format')]
    width = Math.min(width, height * ratio)
    height = width / ratio
  }
  for (const el of [canvas, $('grid')]) {
    el.style.width = width + 'px'
    el.style.height = height + 'px'
  }
  const scale = art.scale[w.q] * Math.min(devicePixelRatio, 1.6) * (photo ? 1 : auto)
  const scaleMax = Math.min(scale, 4096 / Math.max(width, height))
  view.size(width * scaleMax, height * scaleMax, w.q)
}
window.addEventListener('resize', size)
function guides() {
  const grid = $('grid'),
    lines = [[], [33.333, 66.667], [50], [38.2, 61.8]][index('guides')]
  grid.innerHTML = lines
    .map(
      (n) =>
        '<i style="height:1px;width:100%;top:' +
        n +
        '%"></i><i style="height:100%;width:1px;left:' +
        n +
        '%"></i>',
    )
    .join('')
}
$('format').onchange = size
$('guides').onchange = guides
$('quality').onchange = () => {
  const id = w.id
  w.clear()
  w.q = index('quality')
  prepareModels(w.q)
  w.select(id)
  w.update(0, false, true)
  auto = 1
  size()
}
$('dynamic').onchange = () => {
  auto = 1
  size()
}
function full() {
  ;(document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen()
  ).catch(() => notice('当前浏览器无法全屏'))
}
$('full').onclick = $('screen').onclick = full
$('audio').onclick = () => {
  audio.start()
  audio.muted = !audio.muted
  $('audio').classList.toggle('off', audio.muted)
}
function reset() {
  follow = -1
  keys.clear()
  interact = drag = w.click = w.held = false
  w.velocity.setScalar(0)
}
function lock() {
  if (mode !== 'walk' && mode !== 'intro' && mode !== 'dive' && mode !== 'cross') return
  if (!document.pointerLockElement)
    canvas.requestPointerLock()?.catch(() => {
      if (!document.pointerLockElement) notice('点击画面锁定鼠标，或按住拖动观察')
    })
}
function ui() {
  const panel = !!menu,
    walk = mode === 'walk'
  $('home').classList.toggle('away', mode !== 'home')
  show('hud', walk && !panel && !hidden)
  show('shade', panel)
  show('options', menu !== 'map')
  show('map', menu === 'map')
  show('quit', mode !== 'home')
  $('back').textContent = mode === 'home' ? '返回首页' : '继续探索　/　RESUME'
  $('optTitle').innerHTML = mode === 'home' ? 'SETTINGS <small>设置</small>' : 'PAUSED <small>暂停</small>'
  show('photo', mode === 'photo' && !hidden)
  show('grid', mode === 'photo' && !hidden)
  show('tour', mode === 'film' && !hidden)
  show('skip', mode === 'cross' && !hidden)
  show('debug', debug && !hidden)
  $('play').textContent = film.paused ? '▷　继续' : 'Ⅱ　暂停'
}
function modal(name = '') {
  reset()
  menu = name
  if (name) {
    document.exitPointerLock()
    if (name === 'map') map(w.id, w.marks, jump)
  } else lock()
  ui()
}
$('settings').onclick = () => modal('settings')
$('close').onclick = $('back').onclick = () => modal()
$('shade').onclick = (e) => {
  if (e.target === $('shade')) modal()
}
function home() {
  film.end()
  menu = ''
  mode = 'home'
  $('white').style.opacity = '0'
  hidden = false
  document.exitPointerLock()
  reset()
  w.go(0)
  w.time = 8
  since = 0
  view.u.fade.value = 0
  view.u.iris.value = 0
  size()
  ui()
}
function sync() {
  yaw = cam.rotation.y
  pitch = cam.rotation.x
}
function jump(id: number) {
  mode = 'walk'
  $('white').style.opacity = '0'
  film.end()
  hidden = false
  since = 0
  w.go(id)
  if (!id) {
    w.pos.set(0, 1.65, 19)
    cam.rotation.set(0.16, 0, 0)
  }
  sync()
  size()
  modal()
}
$('quit').onclick = home
function start() {
  audio.start()
  mode = 'intro'
  since = 0
  help = 7
  view.captureEdit = true
  view.render()
  lock()
  ui()
}
$('enter').onclick = start
$('cinema').onclick = () => {
  audio.start()
  mode = 'film'
  hidden = false
  since = 0
  film.begin()
  ui()
}
function pauseFilm() {
  film.paused = !film.paused
  ui()
}
$('play').onclick = pauseFilm
$('stop').onclick = home
function photoMode() {
  reset()
  if (mode === 'photo') {
    mode = 'walk'
    w.pos.copy(backup)
    cam.rotation.copy(angle)
    sync()
    lock()
    view.u.iris.value = 0
  } else {
    mode = 'photo'
    backup.copy(w.pos)
    angle.copy(cam.rotation)
    document.exitPointerLock()
    inp('lens').value = String(cam.fov)
    inp('lens').dispatchEvent(new Event('input'))
  }
  hidden = false
  size()
  ui()
}
function capture() {
  const ratio = cam.aspect,
    limit = Math.min(
      view.renderer.capabilities.maxTextureSize,
      Math.sqrt(9500000 * Math.max(ratio, 1 / ratio)),
    )
  const long = Math.min(index('pixels') ? 3840 : 2048, limit)
  const x = Math.round(long * Math.min(ratio, 1)),
    y = Math.round(long / Math.max(1, ratio))
  try {
    view.size(x, y, w.q)
    view.render()
    if (view.renderer.getContext().isContextLost()) throw Error()
    canvas.toBlob((blob) => {
      if (!blob) {
        notice('无法生成底片，请降低分辨率')
        return
      }
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = 'MLG_' + rooms[w.id][0] + '_' + Date.now() + '.png'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 6000)
      notice('PNG　' + x + ' × ' + y)
    })
  } catch {
    notice('显存不足，请尝试 2K')
  } finally {
    size()
  }
}
$('capture').onclick = capture
function finishCross() {
  film.end()
  mode = 'walk'
  w.go(0, [0, 1.65, 18, 0, 4.95, 0, 58])
  sync()
  reset()
  lock()
  ui()
}
function press() {
  if (mode !== 'walk' || menu) return
  w.click = true
  if (w.id === 8 && !w.final && Math.hypot(w.pos.x, w.pos.z) < 2.5 && follow < 0) follow = w.time
  if ((w.id === 0 && w.marks.size === 7 && Math.hypot(w.pos.x, w.pos.z) < 3.65) || (w.id === 8 && w.final)) {
    mode = 'dive'
    since = 0
    from = w.id
    origin.copy(w.pos)
    angle.copy(cam.rotation)
    reset()
    ui()
  }
}
w.onFind = () => notice('序厅石心亮起　·　' + w.marks.size + ' / 7')
window.addEventListener('keydown', (e) => {
  if (e.repeat) return
  const k = e.code
  if (menu) {
    if (k === 'Escape' || (k === 'KeyM' && menu === 'map')) modal()
    return
  }
  if (k === 'KeyI') {
    debug = !debug
    ui()
  }
  if (k === 'KeyH' && mode !== 'home') {
    hidden = !hidden
    ui()
  }
  if (mode === 'home') {
    if (k === 'Enter' && document.activeElement === document.body) start()
    return
  }
  if (mode === 'film') {
    if (k === 'Space') {
      e.preventDefault()
      pauseFilm()
    }
    if (k === 'Escape') {
      home()
    }
    return
  }
  if (mode === 'cross') {
    if (k === 'Space' || k === 'Escape') finishCross()
    return
  }
  if (mode === 'photo') {
    if (k === 'KeyF' || k === 'Escape') photoMode()
    if (k === 'KeyP') capture()
  } else if (mode === 'walk') {
    if (k === 'Escape') {
      modal('pause')
      return
    }
    if (k === 'KeyM') {
      modal('map')
      return
    }
    if (k === 'KeyF') {
      photoMode()
      return
    }
    if (k === 'KeyE') press()
    if (k === 'KeyR') {
      jump(w.id)
      return
    }
    if (/^Digit[0-7]$/.test(k)) {
      jump(+k.at(-1)!)
      return
    }
  }
  keys.add(k)
})
window.onkeyup = (e) => keys.delete(e.code)
canvas.onmousedown = (e) => {
  if (e.button === 0 && !menu) {
    drag = true
    if (mode === 'walk') {
      lock()
      interact = true
      press()
    }
  }
}
window.onmouseup = () => {
  drag = interact = false
}
window.onmousemove = (e) => {
  if (menu || (mode !== 'walk' && mode !== 'photo') || (!document.pointerLockElement && !drag)) return
  const speed = 0.00188 * val('sens') * (enabled('comfort') ? 0.72 : 1)
  yaw -= e.movementX * speed
  pitch = clamp(pitch - e.movementY * speed, -1.54, 1.54)
}
document.onpointerlockchange = () => {
  if (!document.pointerLockElement && !menu && (mode === 'walk' || mode === 'intro')) modal('pause')
}
window.onblur = () => {
  reset()
  if (mode === 'walk' || mode === 'intro' || mode === 'cross' || mode === 'photo' || mode === 'dive') {
    modal('pause')
  } else if (mode === 'film' && !film.paused) pauseFilm()
  audio.ctx?.suspend().catch(() => {})
}
window.onfocus = () => audio.ctx?.resume().catch(() => {})
const down = (s: string) => (keys.has(s) ? 1 : 0)
function locomotion(dt: number) {
  const photo = mode === 'photo'
  const x = down('KeyD') - down('KeyA'),
    z = down('KeyS') - down('KeyW')
  const speed = down('ShiftLeft') || down('ShiftRight') ? 6.5 : 2.85
  movement
    .set(x, photo ? down('KeyE') - down('KeyQ') : 0, z)
    .normalize()
    .multiplyScalar(speed)
  if (w.id === 8 && !photo && follow >= 0 && !enabled('comfort')) {
    const u = (w.time - follow) / 1.64
    if (u < 1.24) {
      const k = 1 - Math.exp(-dt * 6.5)
      const a = Math.atan2(w.pos.x, w.pos.z) - yaw
      yaw += Math.atan2(Math.sin(a), Math.cos(a)) * k
      pitch = T.MathUtils.lerp(
        pitch,
        Math.atan2(-0.26 - 1.23 * Math.min(1, u * u), Math.hypot(w.pos.x, w.pos.z)),
        k,
      )
    }
  }
  cam.rotation.set(pitch, yaw, 0)
  movement.applyAxisAngle(T.Object3D.DEFAULT_UP, yaw)
  w.velocity.lerp(movement, 1 - Math.exp(-dt * 11))
  const n = Math.max(1, Math.ceil(dt * 60))
  if (photo) {
    w.pos.addScaledVector(w.velocity, dt)
    w.pos.y = clamp(w.pos.y, 0.14, w.current.h - 0.2)
    w.pos.x = clamp(w.pos.x, -w.current.w + 0.2, w.current.w - 0.2)
    w.pos.z = clamp(w.pos.z, w.id === 7 ? 0.45 : -w.current.d + 0.2, w.current.d + (w.id === 0 ? 18 : 2))
  } else {
    for (let i = 0; i < n; i++) w.step((w.velocity.x * dt) / n, (w.velocity.z * dt) / n)
    w.held = interact || keys.has('KeyE')
    if (w.id === 7 && w.pos.z <= 0) {
      film.cross()
      mode = 'cross'
      since = 0
      reset()
      ui()
    }
  }
  w.idle = w.velocity.length() < 0.13 ? w.idle + dt : 0
  cam.fov = val(photo ? 'lens' : 'fov')
  cam.updateProjectionMatrix()
}
function opening(t: number) {
  const narrow = innerWidth / innerHeight < 1,
    phi = 0.848 + 0.052 * Math.sin(t * 0.137)
  const radius = 20.4 + 0.6 * Math.cos(t * 0.105)
  const target = narrow ? new T.Vector3(0, 0.8, 0) : new T.Vector3(-7.7, 6, 5.35)
  const ratio = cam.aspect
  w.pos.set(radius * Math.sin(phi), 2.2 + 0.31 * Math.cos(0.23 * t), radius * Math.cos(phi))
  cam.position.copy(w.pos)
  cam.lookAt(target)
  cam.fov = narrow ? 75 : clamp((2 * Math.atan(1.02 / ratio) * 180) / Math.PI, 39, 74)
  cam.updateProjectionMatrix()
}
function intro() {
  const a = smooth(since, 0, 2.35),
    settle = 1 - (1 - a) ** 1.5
  w.pos.set(0.17 * (1 - a), 1.65, 40 - 1.4 * settle)
  view.u.blend.value = view.hasEdit ? 1 - smooth(since, 0.02, 1.18) : 0
  cam.rotation.set(0.045 + 0.018 * (1 - a), 0.004 * (1 - a), 0)
  cam.fov = val('fov') + 3 * (1 - a)
  cam.updateProjectionMatrix()
  if (a === 1) {
    mode = 'walk'
    sync()
    ui()
  }
}
function dive() {
  const a = smooth(since, 0, 1.5)
  $('white').style.opacity = String(Math.sin(a * Math.PI) ** 2)
  if (a < 0.5) {
    if (!from) {
      w.pos.copy(origin).multiplyScalar(1 - a * 1.9)
      w.pos.y = 1.65 - a * 2.7
      cam.rotation.x = angle.x * (1 - 2 * a) - a * 2.8
    }
  } else if (w.id === from) {
    if (!from) {
      w.final = false
      w.go(8, [0, 1.65, 4.2, 0, 1.33, 0, 48])
    } else w.go(0, [0, 1.65, 10, 0, 5.8, 0, 64])
    sync()
  }
  if (a >= 1) {
    mode = 'walk'
    ui()
    lock()
  }
}
function labels(dt: number) {
  const id = w.id
  if (oldId !== id) {
    oldId = id
    titleLeft = seen.has(id) ? 0 : 4
    seen.add(id)
    $('title').innerHTML =
      (id === 8 ? '∞' : '0' + id) + '　' + rooms[id][1] + '<small>' + rooms[id][2] + '</small>'
  }
  titleLeft -= dt
  help -= dt
  $('title').style.opacity = titleLeft > 0 ? '1' : '0'
  const prompt = w.current.exhibit.hint?.(w.frame) || ''
  $('hint').textContent = prompt
  show('keys', !prompt && help > 0)
  show('quote', id === 8 && w.final)
  $('hud').style.color = id === 8 || id === 3 ? '#25241f' : '#fff'
}
function tick(dt: number) {
  const paused = !!menu || (mode === 'film' && film.paused)
  if (!paused) {
    since += dt
    const frozen = mode === 'photo' && enabled('frozen')
    if (!frozen) w.time += dt * art.speed
    if (mode === 'home') opening(since)
    else if (mode === 'intro') intro()
    else if (mode === 'dive') dive()
    else if (mode === 'film') {
      if (since >= duration) {
        home()
        return
      }
      film.frame(since)
      $('clock').textContent = Math.floor(since) + ' / ' + duration + ' s'
    } else if (mode === 'cross') {
      if (since >= 16) finishCross()
      else film.passage(since)
    } else locomotion(dt)
    w.update(frozen ? 0 : dt, mode === 'film', mode !== 'walk')
    if (mode === 'walk') {
      if (enabled('bob') && !enabled('comfort'))
        cam.position.y += Math.sin(w.walking * 3.64) * 0.012 * Math.min(1, w.velocity.length() * 0.4)
      labels(dt)
    }
    if (mode === 'photo') {
      view.u.expv.value *= 2 ** val('ev')
      view.u.iris.value = val('iris')
      view.u.focus.value = val('focus')
    }
  }
  audio.vol = [val('master'), val('air'), val('score')].map((n) => n / 100)
  audio.update(w.id, w.pos, w.dir, w.walking, w.held, paused ? 0.08 : mode === 'cross' ? 0.12 : 1)
  view.render()
}
function animate(now: number) {
  if (qa) return
  if (!stamp) stamp = now
  const dt = clamp((now - previous) / 1000, 0, 0.1)
  previous = now
  tick(dt)
  frames++
  if (now - stamp > 1000) {
    avg = (1000 * frames) / (now - stamp)
    stamp = now
    frames = 0
    const info = view.renderer.info
    $('debug').textContent =
      avg.toFixed(1) +
      ' FPS　' +
      info.render.calls +
      ' calls　' +
      info.render.triangles.toLocaleString() +
      ' △\n' +
      rooms[w.id][1] +
      '　' +
      canvas.width +
      ' × ' +
      canvas.height +
      '\n' +
      inp('quality').value +
      ' · shadow ' +
      (w.q ? art.shadow[w.q] : 'off') +
      ' · ' +
      info.memory.geometries +
      ' geo · ' +
      info.memory.textures +
      ' tex'
    if (enabled('dynamic') && !menu && mode !== 'photo' && now - then > 2800) {
      const a = avg < 38 ? Math.max(0.62, auto - 0.12) : avg > 57 ? Math.min(1, auto + 0.07) : auto
      if (a !== auto) {
        auto = a
        size()
        then = now
      }
    }
  }
  requestAnimationFrame(animate)
}
home()
if (new URLSearchParams(location.search).has('qa')) {
  qa = true
  Object.assign(window, {
    w,
    view,
    film,
    tick,
    keys,
    jump,
    getMode: () => mode,
    run: () => {
      if (qa) {
        qa = false
        previous = performance.now()
        requestAnimationFrame(animate)
      }
    },
    test: (id = 0, i: number | Shot = 1, t = 8) => {
      const a = typeof i === 'number' ? w.get(id).exhibit.shots[i] : i
      view.u.blend.value = 0
      w.go(id, a)
      w.time = t
      w.update(0, false, true)
      if (id === 4) {
        w.time += 7
        w.update(0, false, true)
      }
      view.render()
      view.render()
      return canvas.toDataURL('image/jpeg', 0.97)
    },
    movie: (t: number) => {
      if (t === 0) {
        film.begin()
      } else film.frame(t)
      w.update(1 / 30, true, true)
      view.render()
      return canvas.toDataURL('image/jpeg', 0.96)
    },
  })
  tick(0)
} else requestAnimationFrame(animate)
