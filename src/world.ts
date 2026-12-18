import * as T from 'three'
import { Gallery } from './architecture/hall'
import { art, centers, rooms } from './art'
import { Optics } from './render'
import type { Frame, Shot } from './core'
import { Sound } from './sound'
export const clamp = T.MathUtils.clamp,
  smooth = T.MathUtils.smoothstep
export class World {
  halls = new Map<number, Gallery>()
  id = -1
  q = 2
  marks = new Set<number>(JSON.parse(localStorage.mlgMarks || '[]'))
  pos = new T.Vector3()
  dir = new T.Vector3()
  velocity = new T.Vector3()
  frame!: Frame
  walking = 0
  idle = 0
  held = false
  click = false
  time = 8
  freeze = false
  final = false
  onFind = (id: number) => {}
  constructor(
    public view: Optics,
    public audio: Sound,
  ) {}
  get current() {
    return this.halls.get(this.id)!
  }
  get(id: number) {
    if (!this.halls.has(id)) {
      const h = new Gallery(id, this.q)
      this.halls.set(id, h)
      this.view.scene.add(h.scene)
      h.scene.visible = false
    }
    return this.halls.get(id)!
  }
  clear() {
    for (const h of this.halls.values()) h.destroy()
    this.halls.clear()
    this.id = -1
  }
  select(id: number) {
    if (id !== this.id) {
      this.current?.exhibit.leave?.()
      if (id === 8) this.final = false
      this.id = id
      this.get(id).exhibit.enter?.()
      for (const [n, h] of this.halls)
        if (n !== 0 && (Math.abs(n - id) > 1 || (n === 8 && id !== 8))) {
          h.destroy()
          this.halls.delete(n)
        }
    }
  }
  go(id: number, a?: Shot) {
    this.select(id)
    this.velocity.setScalar(0)
    this.idle = 0
    this.click = this.held = false
    const s = a || this.current.exhibit.shots[0]
    this.pos.set(s[0], s[1], s[2])
    const c = this.view.camera
    c.position.copy(this.pos)
    c.lookAt(s[3], s[4], s[5])
    c.fov = s[6]
    c.updateProjectionMatrix()
  }
  // Resolve a capsule footprint in local hall coordinates. Door lips use the same dimensions as the shell.
  step(x: number, z: number) {
    const prev = this.pos,
      next = prev.clone(),
      h = this.current,
      id = this.id,
      d = h.d
    next.x += x
    next.z += z
    for (const s of [1, -1]) {
      const edge = id === 0 && s > 0 ? 1.29 : 2.12
      if (next.z * s > d - 0.34) {
        if (prev.z * s > d - 0.34) next.x = clamp(next.x, -edge, edge)
        if (Math.abs(next.x) > edge || id === 8 || (id === 7 && s === -1)) next.z = s * (d - 0.34)
      }
    }
    if (id === 0) {
      next.z = Math.min(next.z, 40.13)
      if ((Math.abs(next.x) > 1.29 && next.z > 0) || (Math.abs(next.x) > 2.12 && next.z < 0)) {
        const k = Math.min(1, 22.04 / Math.hypot(next.x, next.z))
        next.x *= k
        next.z *= k
      }
    } else next.x = clamp(next.x, -h.w + 0.38, h.w - 0.38)
    for (const [bx, bz, bw, bd] of h.blocks) {
      if (Math.abs(next.x - bx) < bw + 0.34 && Math.abs(next.z - bz) < bd + 0.34) {
        if (Math.abs(prev.x - bx) >= bw + 0.34) next.x = prev.x
        else next.z = prev.z
      }
    }
    if (!h.exhibit.walk?.(next, prev)) next.y = 1.65
    if (id === 8 && Math.hypot(next.x, next.z) < 0.39) {
      next.x = prev.x
      next.z = prev.z
    }
    if (id === 0 && this.marks.size === 7 && Math.hypot(next.x, next.z) < 2.45) {
      const k = 2.45 / Math.max(0.001, Math.hypot(next.x, next.z))
      next.x *= k
      next.z *= k
    }
    this.walking += Math.hypot(next.x - prev.x, next.z - prev.z)
    prev.copy(next)
    if (id < 7 && next.z < -d - rooms[id][6] / 2) {
      prev.z += centers[id] - centers[id + 1]
      this.select(id + 1)
    }
    if (id > 0 && id < 8 && next.z > d + rooms[id - 1][6] / 2) {
      prev.z += centers[id] - centers[id - 1]
      this.select(id - 1)
    }
  }
  // Submit the independent and combined lighting variants well before their
  // first draw. Staging roots borrow children without detaching live objects.
  private preview = new WeakMap<Gallery, WeakSet<Gallery>>()
  private viewed = new WeakSet<Gallery>()
  private prepare(room: Gallery, neighbour?: Gallery) {
    if (neighbour) {
      let pairs = this.preview.get(room)
      if (!pairs) this.preview.set(room, (pairs = new WeakSet()))
      if (pairs.has(neighbour)) return
      pairs.add(neighbour)
    } else {
      if (this.viewed.has(room)) return
      this.viewed.add(room)
    }
    const { renderer, camera, scene, rt } = this.view
    const stage = new T.Scene()
    stage.fog = room.fogData
    stage.environment = scene.environment
    stage.children.push(...room.scene.children)
    if (neighbour) stage.children.push(...neighbour.scene.children)
    const prev = renderer.getRenderTarget()
    renderer.setRenderTarget(rt)
    try {
      // compile queues linking without calling getUniforms or waiting for
      // completion. A second render list can be disposed while linking.
      renderer.compile(stage, camera)
      if (!neighbour && room.scene.userData.volume) renderer.compile(room.scene.userData.volume, camera)
      stage.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Points)
          for (const m of [o.material].flat()) m.needsUpdate = true
      })
    } finally {
      renderer.setRenderTarget(prev)
      stage.children.length = 0
    }
  }
  update(dt: number, tour = false, still = false) {
    const { id, view, marks, pos: p } = this,
      scene = view.scene,
      c = view.camera,
      h = this.current
    c.position.copy(p)
    c.position.z += centers[id]
    c.getWorldDirection(this.dir)
    const next = p.z < 0 ? id + 1 : id - 1
    const dist = h.d - Math.abs(p.z)
    // Never wait for a background promise during a cut or a quality change.
    if (dt > 0 && id < 8 && id >= 0) {
      const forward = tour || this.velocity.z < -0.001
      const to = forward ? id + 1 : this.velocity.z > 0.001 ? id - 1 : -1
      if (to >= 0 && to < 8 && Math.abs(p.z) < h.d + 0.1) {
        const preload = this.get(to)
        if (!this.viewed.has(preload)) this.prepare(preload)
        else if (!tour) this.prepare(h, preload)
      }
    }
    const peer =
      !tour && next >= 0 && next < 8 && id < 8 && dist < 9 && !(id === 7 && p.z < 0) ? this.get(next) : null
    const transition = peer ? 0.5 * (1 - smooth(dist, -rooms[Math.min(id, next)][6] * 0.5, 3)) : 0
    for (const [n, room] of this.halls) {
      room.scene.visible = n === id || room === peer
      if (!room.scene.visible) continue
      const active = n === id,
        lp = active ? p : p.clone().add(new T.Vector3(0, 0, centers[id] - centers[n]))
      const f: Frame = {
        p: lp,
        dir: this.dir,
        t: this.time,
        dt,
        moving: this.velocity.length() > 0.13 || tour,
        idle: this.idle,
        held: active && this.held,
        click: active && this.click,
        active,
        tour,
        done: marks.has(n),
        count: marks.size,
        discover: () => {
          if (!active || tour || still) return
          if (n === 8) this.final = true
          else if (n > 0 && !marks.has(n)) {
            marks.add(n)
            localStorage.mlgMarks = JSON.stringify([...marks])
            this.audio.ping(220 + n * 22, 2.5, 0.032)
            this.onFind(n)
          }
        },
        sound: (hz, len, g, at) => {
          if (active && !still) this.audio.ping(hz, len, g, at)
        },
      }
      if (active) this.frame = f
      room.exhibit.update(f)
      for (const pool of room.pools) {
        pool.visible = active
        pool.userData.tick(f)
      }
      for (const light of room.lights)
        if (light instanceof T.HemisphereLight || light instanceof T.DirectionalLight)
          light.intensity = light.userData.baseIntensity * (active ? 1 - transition : transition)
    }
    const fog = h.fogData.clone()
    if (peer) {
      fog.color.lerp(peer.fogData.color, transition)
      fog.density = T.MathUtils.lerp(fog.density, peer.fogData.density, transition)
    }
    scene.fog = fog
    scene.background = fog.color
    scene.environmentIntensity = T.MathUtils.lerp(h.env, peer?.env ?? h.env, transition)
    view.u.beam.value = id === 0 ? 1 - smooth(p.z, 22.5, 25) : 0
    view.u.expv.value = art.exposure[id]
    this.click = false
  }
}
