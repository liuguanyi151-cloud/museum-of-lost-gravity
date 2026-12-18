import { reveal, corridor } from './threshold'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { rooms, art, centers } from '../art'
import type { Hall, Exhibit } from '../core'
import { concrete } from './material'
import { mirror } from './pool'
const modules = import.meta.glob<{ default: (h: Hall) => Exhibit }>('../exhibitions/*.ts', { eager: true })
export class Gallery implements Hall {
  scene = new T.Group()
  w: number
  d: number
  h: number
  blocks: number[][] = []
  fogData = new T.FogExp2(0x837e74, 0.013)
  env = 0.48
  exhibit: Exhibit
  pools: ReturnType<typeof mirror>[] = []
  materials = new Map<number, T.MeshStandardMaterial>()
  lights: T.Light[] = []
  constructor(
    public id: number,
    public q: number,
  ) {
    const [name, , , w, d, h] = rooms[id]
    this.w = w
    this.d = d
    this.h = h
    this.scene.position.z = centers[id]
    this.exhibit = modules['../exhibitions/' + name + '.ts'].default(this)
    if (id > 0 && id < 8) reveal(this, 1)
    if (id < 7) reveal(this, -1)
    if (id < 7) this.passage(rooms[id][6])
    this.scene.traverse((o) => {
      if (o instanceof T.Light) {
        this.lights.push(o)
        o.userData.baseIntensity = o.intensity
      }
    })
  }
  concrete = concrete
  block(x: number, z: number, w: number, d: number) {
    this.blocks.push([x, z, w / 2, d / 2])
  }
  fog(color: number, density: number, env = 0.48) {
    this.fogData = new T.FogExp2(color, density)
    this.env = env
  }
  pool(...args: Parameters<Hall['pool']>) {
    const pool = mirror(this.q, ...args)
    this.pools.push(pool)
    this.scene.add(pool)
    return pool
  }
  box(x: number, y: number, z: number, w: number, height: number, d: number, m: T.Material | number, b = 0) {
    if (typeof m === 'number') {
      if (!this.materials.has(m)) this.materials.set(m, concrete(m))
      m = this.materials.get(m)!
    }
    const obj = new T.Mesh(b ? new RoundedBoxGeometry(w, height, d, 1, b) : new T.BoxGeometry(w, height, d), m)
    obj.position.set(x, y, z)
    obj.castShadow = obj.receiveShadow = true
    this.scene.add(obj)
    return obj
  }
  light(sky: number, ground: number, a: number, color: number, intensity: number, pos: [number, number, number]) {
    const sun = new T.DirectionalLight(color, intensity)
    sun.position.set(...pos)
    sun.castShadow = this.q > 0
    const size = this.id === 0 ? 43 : Math.max(this.w, this.d) * 0.94
    Object.assign(sun.shadow.camera, {
      left: -size,
      right: size,
      bottom: -size,
      top: size,
      near: 0.05,
      far: sun.position.length() + 100,
    })
    sun.shadow.camera.updateProjectionMatrix()
    sun.shadow.mapSize.setScalar(art.shadow[this.q])
    sun.shadow.normalBias = 0.032
    sun.shadow.bias = -0.00016
    sun.shadow.radius = 3
    this.scene.add(sun, sun.target, new T.HemisphereLight(sky, ground, a))
  }
  shell({
    wall = 0xaca9a1,
    floor = 0x807e78,
    ceiling = wall,
    sides = true,
  }: Parameters<NonNullable<Hall['shell']>>[0] = {}) {
    const { w, d, h, id } = this
    if (floor !== false)
      this.box(
        0,
        -0.2,
        0,
        w * 2,
        0.4,
        d * 2,
        typeof floor === 'number' ? concrete(floor, true) : floor,
      ).castShadow = false
    if (ceiling !== false) this.box(0, h + 0.3, 0, w * 2, 0.6, d * 2, ceiling).castShadow = false
    for (const s of [-1, 1]) {
      if (sides) this.box(s * (w + 0.5), h / 2, 0, 1, h, 2 * d + 2, wall).castShadow = false
      if ((s === -1 && id >= 7) || id === 8) {
        this.box(0, h / 2, s * (d + 0.5), 2 * w, h, 1, wall).castShadow = false
        continue
      }
      for (const j of [-1, 1])
        this.box((j * (w + 2.5)) / 2, h / 2, s * (d + 0.5), w - 2.5, h, 1, wall, 0.025).castShadow = false
      this.box(0, (h + 5) / 2, s * (d + 0.5), 5, h - 5, 1, wall).castShadow = false
    }
  }
  passage(len: number) {
    corridor(this, len)
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 256
    const ctx = c.getContext('2d')!
    ctx.fillStyle = this.id === 3 ? '#252729' : '#e5e1d3'
    ctx.font = '148px Arial'
    ctx.fillText('0' + (this.id + 1), 20, 179)
    ctx.font = '46px Arial'
    ctx.fillText(rooms[this.id + 1][1], 230, 115)
    ctx.font = '32px Microsoft YaHei'
    ctx.fillText(rooms[this.id + 1][2], 230, 175)
    const tex = new T.CanvasTexture(c)
    tex.colorSpace = T.SRGBColorSpace
    const label = new T.Mesh(
      new T.PlaneGeometry(2.66, 0.665),
      new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.7, depthWrite: false }),
    )
    label.position.set(4.48, 1.67, -this.d + (this.id === 0 ? 0.99 : 0.082))
    this.scene.add(label)
  }
  destroy() {
    this.exhibit.dispose?.()
    this.pools.forEach((p) => p.dispose())
    this.scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.Points || o instanceof T.Line) {
        o.geometry.dispose()
        for (const m of [o.material].flat()) {
          if (m.map?.isCanvasTexture) m.map.dispose()
          m.dispose()
        }
        if (o instanceof T.InstancedMesh) o.dispose()
      } else if (o instanceof T.Light) o.dispose()
    })
    this.scene.removeFromParent()
  }
}
