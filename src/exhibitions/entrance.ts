import { corridor } from '../architecture/threshold'
import * as T from 'three'
import type { Hall, Exhibit } from '../core'
import { seed } from '../art'
import { basalt, rockMaterial, monolith } from './rock'
const tau = Math.PI * 2
export default function build(h: Hall): Exhibit {
  const { scene: g, q } = h,
    r = seed(95)
  h.fog(0x928e86, 0.0055, 0.118)
  h.light(0xb9d2f3, 0xf1d8bb, 0.264, 0xfff2dd, 8.3, [-26.25, 60, 13.875])
  const stone = h.concrete(0x898781)
  // Shallow horizontal joint marks the roof bearing; keep portal cut and architrave separate.
  const throat = new T.Mesh(
    new T.CylinderGeometry(22.44, 22.44, 0.116, 160, 1, true),
    new T.MeshStandardMaterial({ color: 0x454038, side: T.BackSide, roughness: 0.66 }),
  )
  throat.position.y = 30.95
  g.add(throat)
  const floor = h.concrete(0x99958c, true)
  const paving = new T.Mesh(new T.RingGeometry(2.51, 23, 192), floor)
  paving.rotation.x = -Math.PI / 2
  paving.receiveShadow = true
  g.add(paving)
  // Circular coursing broken at the north and south thresholds
  const N = 64,
    step = tau / N,
    bay = 45 * Math.tan(Math.PI / N)
  for (let i = 0; i < N; i++) {
    let ang = i * step,
      x = Math.sin(ang),
      z = Math.cos(ang),
      gap = Math.abs(x) < 0.14
    const bottom = gap ? (z > 0 ? 4 : 5) : 0
    const wall = h.box(23.05 * x, 16 + bottom / 2, 23.05 * z, bay + 0.137, 32 - bottom, 1.1, stone, 0.023)
    wall.rotation.y = ang
    if (!gap) {
      const plinth = h.box(22.5 * x, 0.105, 22.5 * z, bay, 0.21, 0.13, 0x494640)
      plinth.rotation.y = ang
    }
  }
  // A cantilever across the recessed north arc stops the opposite door
  // reading as a plinth under the stone, without moving the circulation axis.
  const ash = h.concrete(0x5c5953)
  // The load is carried around the perimeter, rather than ending like a shelf.
  // The pier-free band below it is one register darker than the suspended drum.
  const collar = new T.Mesh(
    new T.LatheGeometry(
      [
        [22.68, 5.47],
        [20.98, 5.47],
        [20.93, 5.51],
        [20.93, 5.71],
        [21.04, 5.73],
        [21.04, 5.82],
        [20.93, 5.82],
        [20.93, 17.18],
        [20.96, 17.22],
        [22.65, 17.22],
      ].map(([r, y]) => new T.Vector2(r, y)),
      192,
    ),
    h.concrete(0x898780),
  )
  collar.material.side = T.DoubleSide
  collar.castShadow = collar.receiveShadow = true
  g.add(collar)
  const joint = new T.Mesh(new T.CylinderGeometry(21.035, 21.035, 0.087, 192, 1, true), ash)
  joint.material.side = T.DoubleSide
  joint.position.y = 5.774
  g.add(joint)
  for (const s of [-1, 1]) {
    const wide = s > 0 ? 1.62 : 2.5
    for (const side of [-1, 1])
      h.box((side * (wide + 3.6)) / 2, s > 0 ? 2 : 2.5, s * 22.59, 3.6 - wide, s > 0 ? 4 : 5, 1.06, stone, 0.026)
  }
  corridor(h, 18.2, true)
  h.box(0, 2, 40.92, 4, 4, 0.8, stone)
  const roof = new T.Shape()
  roof.absarc(0, 0, 24, 0, tau, false)
  const aperture = new T.Path()
  aperture.absarc(-11, -6, 6.5, 0, tau, true)
  roof.holes.push(aperture)
  const slab = new T.Mesh(
    new T.ExtrudeGeometry(roof, { depth: 1.15, bevelEnabled: false, curveSegments: 96 }),
    stone,
  )
  slab.rotation.x = -Math.PI / 2
  slab.position.y = 32
  slab.castShadow = slab.receiveShadow = true
  g.add(slab)
  const sky = new T.Mesh(
    new T.CircleGeometry(10, 100),
    new T.MeshBasicMaterial({ color: new T.Color(6, 5.7, 5.2), side: T.DoubleSide }),
  )
  sky.rotation.x = Math.PI / 2
  sky.position.set(-11, 33.25, 6)
  g.add(sky)

  const drum = new T.Mesh(
    new T.CylinderGeometry(6.485, 6.485, 1.55, 128, 1, true),
    new T.MeshStandardMaterial({ color: 0xbcb5a6, roughness: 0.52, side: T.BackSide }),
  )
  drum.position.set(-11, 32.4, 6)
  drum.receiveShadow = true
  g.add(drum)
  // Counterbored oculus, the vertical joint and the deep bond beam are read
  // together when the viewer passes beneath the stone.

  for (const [x, z, y, inner, outer, depth] of [
    [-11, 6, 31.55, 6.51, 7.22, 0.46],
    [-11, 6, 31.39, 6.67, 6.96, 0.19],
    [0, 0, 30.14, 21.68, 22.62, 0.78],
    [0, 0, 30.98, 21.86, 22.59, 0.23],
  ]) {
    const profile = [
      [inner, y],
      [outer, y],
      [outer, y + depth],
      [inner, y + depth],
      [inner, y],
    ]
    g.add(
      new T.Mesh(
        new T.LatheGeometry(
          profile.map(([r, h]) => new T.Vector2(r, h)),
          192,
        ),
        ash,
      )
        .translateX(x)
        .translateZ(z),
    )
  }
  const pool = h.pool(0, 0.045, 0, 30, 30, 0x273b40, 14.9)
  const rim = new T.Mesh(
    new T.RingGeometry(14.92, 15.12, 200),
    new T.MeshStandardMaterial({ color: 0x595449, metalness: 0.74, roughness: 0.45 }),
  )
  rim.rotation.x = -Math.PI / 2
  rim.position.y = 0.025
  g.add(rim)
  const big = monolith(q)
  big.scale.setScalar(3.82)
  big.position.set(-0.72, 5.78, 0.29)
  g.add(big)
  // Reflected light along the far wall
  const wash = new T.PointLight(0xffe2b6, 26, 32, 1.7)
  wash.position.set(-8.6, 4.2, -17.6)
  g.add(wash)
  const side = new T.PointLight(0xc5dae5, 44, 34, 1.8)
  side.position.set(-11, 7, 8)
  g.add(side)
  const glimmer = new T.PointLight(0xb3dbea, 11, 12, 1.62)
  glimmer.position.set(1, 0.38, 2)
  g.add(glimmer)
  const dummy = new T.Object3D(),
    n = [96, 175, 350, 510][q],
    sat = new T.InstancedMesh(basalt(5, 2), rockMaterial(), n)
  sat.castShadow = sat.receiveShadow = true
  sat.frustumCulled = false
  g.add(sat)
  const orbit = Array.from({ length: n }, (_, i) => [
    r() * tau,
    4.15 + Math.pow(r(), 1.45) * 5.2,
    (r() - 0.5) * 2.7,
    0.014 + Math.pow(r(), 6) * 0.255,
    r() * 5,
  ])
  const sparks = Array.from({ length: 7 }, (_, i) => {
    const o = new T.Mesh(basalt(12, i), rockMaterial())
    o.scale.setScalar(0.32 + r() * 0.19)
    g.add(o)
    const c = new T.Mesh(
      new T.TorusGeometry(0.935, 0.026, 7, 69),
      new T.MeshBasicMaterial({ color: new T.Color(2.3, 0.85, 0.26) }),
    )
    c.rotation.x = 1.34
    o.add(c)
    return o
  })
  const motes = new T.BufferGeometry(),
    xyz = new Float32Array((q + 1) * 1270 * 3)
  for (let i = 0; i < xyz.length; i += 3) {
    const y = r() * 31,
      a = r() * tau,
      b = r() * 6.38
    xyz[i] = 3 - y * 0.4375 + Math.cos(a) * b
    xyz[i + 1] = y
    xyz[i + 2] = -1.4 + y * 0.23125 + Math.sin(a) * b
  }
  motes.setAttribute('position', new T.BufferAttribute(xyz, 3))
  const dust = new T.Points(
    motes,
    new T.PointsMaterial({
      size: 0.013,
      depthWrite: false,
      transparent: true,
      color: 0xffe5bd,
      opacity: 0.132,
      blending: T.AdditiveBlending,
    }),
  )
  g.add(dust)
  // A little stillness between breaths. Expansion travels through the debris
  // well after the load-bearing part has begun to part.
  let proximity = 0
  let opening: T.Group | undefined
  function open() {
    opening = new T.Group()
    g.add(opening)
    pool.geometry.dispose()
    pool.geometry = new T.RingGeometry(2.52, 14.9, 192)
    const hole = new T.Mesh(
      new T.CircleGeometry(2.55, 128),
      new T.MeshBasicMaterial({ color: new T.Color(4, 4, 4) }),
    )
    hole.rotation.x = -Math.PI / 2
    hole.position.y = -3
    opening.add(hole)
    const well = new T.Mesh(
      new T.CylinderGeometry(2.54, 1.96, 3.2, 128, 1, true),
      new T.MeshStandardMaterial({ side: T.DoubleSide, color: 0x494643 }),
    )
    well.position.y = -1.52
    opening.add(well)
    const lamp = new T.PointLight(0xffead0, 17, 5)
    lamp.position.y = -1.46
    opening.add(lamp)
    for (let i = 0; i < 8; i++) {
      const s = new T.Mesh(
        new T.RingGeometry(2.33 - i * 0.073, 2.57 - i * 0.073, 112),
        new T.MeshBasicMaterial({ color: new T.Color().setScalar(0.42 * Math.exp(-0.48 * i)) }),
      )
      s.rotation.x = -Math.PI / 2
      s.position.y = 0.069 - i * 0.37
      opening.add(s)
    }
  }
  return {
    shots: [
      [0, 1.65, 24, 0, 4, 0, 53],
      [13.2, 1.25, 15.7, -1, 5.2, 1, 57],
      [-6, 1.6, 8, 0, 5, 0, 68],
      [-4.25, 8.9, 4, 0, 6, 0, 61],
      [15, 1.25, 11, -4, 10, -3, 82],
    ],
    update(f) {
      const { t, p } = f,
        drive = 1 - T.MathUtils.smoothstep(Math.hypot(p.x, p.z), 3, 14)
      proximity = f.dt > 0 && !f.tour ? T.MathUtils.damp(proximity, drive, 2.7, f.dt) : drive
      const near = proximity
      big.rotation.y = 0.37 + t * 0.016 + near * 0.15
      big.morphTargetInfluences![0] = near * 0.38 + 0.13 * (1 + Math.sin(0.28 * t))
      big.position.y = 5.93 + Math.sin(t * 0.34) * 0.165
      dust.position.y = 0.19 * Math.sin(t * 0.29)
      dust.position.x = 0.23 * Math.sin(t * 0.41)
      orbit.forEach(([a, b, y, s, k], i) => {
        a += t * (k * 0.004 - 0.007)
        y =
          5.78 +
          y * (i % 7 ? 0.61 : 2.4) -
          b * (Math.cos(a) * 0.32 + Math.sin(a) * 0.23) +
          0.74 * Math.sin(a * 2 + t * 0.29)
        b += T.MathUtils.smoothstep(near, k * 0.086, 0.99) * (1 + k * 0.42)
        y = Math.max(2.38, y)
        if (i % 8 === 0) {
          b *= 0.37
          y = (t * 0.34 + k) % 3
          s *= Math.sin((Math.PI * y) / 3)
          s *= 0.17
        }
        if (Math.abs(y - 5.8) > 3) b *= 0.86
        dummy.position.set(Math.cos(a) * b, y + Math.sin(k + t * 0.42) * 0.21, Math.sin(a) * b)
        dummy.rotation.set(a, k + 0.05 * t, k)
        if (f.tour) s *= 0.34 + 0.66 * T.MathUtils.smoothstep(dummy.position.distanceTo(p), 1.7, 5)
        dummy.scale.set(s * (1 + 0.12 * k), s * (0.6 + 0.08 * k), s * 0.93)
        dummy.updateMatrix()
        sat.setMatrixAt(i, dummy.matrix)
      })
      sat.instanceMatrix.needsUpdate = true
      sparks.forEach((o, i) => {
        const a = (i * tau) / 7 + t * 0.024
        o.position.set(Math.cos(a) * 7.1, 3.36 + 0.87 * Math.sin(a * 3 + t * 0.24), Math.sin(a) * 7.1)
        o.rotation.z = a
        o.children[0].visible = i < f.count
        o.material.emissive
          .setHex(0xff913c)
          .multiplyScalar(i < f.count ? 0.083 + 0.034 * Math.sin(t * 1.74 + i) : 0)
      })
      if (f.count >= 7 && !opening) open()
      if (opening) opening.visible = f.count >= 7
    },
    hint: (f) => (f.count >= 7 && Math.hypot(f.p.x, f.p.z) < 3.6 ? 'E　走入水下的光　/　DESCEND' : ''),
  }
}
