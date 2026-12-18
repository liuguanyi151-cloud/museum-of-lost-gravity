import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Hall, Exhibit } from '../core'

const π = Math.PI,
  turn = π * 2
const ds = turn / 144,
  rise = 0.12,
  offset = 7
const V = T.Vector3

export default function build(h: Hall): Exhibit {
  h.shell({ wall: 0xcccac4, floor: false, ceiling: false })
  h.light(0xbedbff, 0xfad4af, 0.53, 0xffe8c5, 4.2, [29, 44, 13])
  h.fog(0xb6cde1, 0.0145, 0.114)
  const sky = new T.MeshBasicMaterial({ color: new T.Color(2.4, 3.3, 4.2) })
  h.box(0, 34, 0, 55, 0.5, 60, sky).castShadow = false
  const ivory = h.concrete(0xe2ded4),
    stone = h.concrete(0xab9784),
    chalk = h.concrete(0xd6cfc2, true)
  const shade = h.concrete(0x8a857e)
  // The central spiral has no boundary. At the hidden antipode its two covers are
  // identical, including their paving joints, and differ in elevation by 14.4m.
  const floor = new T.Shape()
  floor.moveTo(-24, -27)
  floor.lineTo(24, -27)
  floor.lineTo(24, 27)
  floor.lineTo(-24, 27)
  floor.closePath()
  const well = new T.Path()
  well.absarc(-offset, 0, 8.6, 0, 120 * ds, false)
  well.absarc(-offset, 0, 5.4, 120 * ds, 0, true)
  well.closePath()
  floor.holes.push(well)
  const floorMesh = new T.Mesh(new T.ShapeGeometry(floor, 128), chalk)
  floorMesh.rotation.x = -π / 2
  floorMesh.receiveShadow = true
  h.scene.add(floorMesh)
  const batches = new Map<T.Material, T.BufferGeometry[]>()
  function add(geometry: T.BufferGeometry, material: T.Material) {
    if (!batches.has(material)) batches.set(material, [])
    batches.get(material)!.push(geometry.index ? geometry.toNonIndexed() : geometry)
  }
  // Parametric solid sector. Top and bottom can slope independently for ramped soffits.
  function arc(m: T.Material, a: number, b: number, r: number, R: number, lo: number, hi: number, up = 0) {
    const p: number[] = [],
      uv: number[] = []
    const n = Math.max(1, Math.ceil((b - a) * 32))
    const v = (i: number, d: number, y: number) =>
      new V(d * Math.cos(a + ((b - a) * i) / n) - offset, y + (up * i) / n, -d * Math.sin(a + ((b - a) * i) / n))
    function quad(a: T.Vector3, b: T.Vector3, c: T.Vector3, d: T.Vector3) {
      for (const pt of [a, b, c, a, c, d]) {
        p.push(pt.x, pt.y, pt.z)
        uv.push(pt.x, pt.y)
      }
    }
    for (let i = 0; i < n; i++) {
      const j = i + 1
      quad(v(i, r, hi), v(i, R, hi), v(j, R, hi), v(j, r, hi))
      quad(v(i, r, lo), v(j, r, lo), v(j, R, lo), v(i, R, lo))
      quad(v(i, R, lo), v(j, R, lo), v(j, R, hi), v(i, R, hi))
      quad(v(i, r, lo), v(i, r, hi), v(j, r, hi), v(j, r, lo))
    }
    quad(v(0, r, lo), v(0, R, lo), v(0, R, hi), v(0, r, hi))
    quad(v(n, r, lo), v(n, r, hi), v(n, R, hi), v(n, R, lo))
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    g.computeVertexNormals()
    add(g, m)
  }
  const patina = new T.MeshStandardMaterial({ color: 0x876246, roughness: 0.48, metalness: 0.58 })
  arc(ivory, 0, turn, 5.12, 6, -16, 0.81)
  arc(ivory, -0.24, 73 * ds, 5.12, 6, 0.81, 13.1)
  // The inner court opens toward the visitor. Stairs on the reverse face
  // can be seen through the radial piers while the tunnel stays enclosed.
  arc(stone, 0, turn, 2.18, 2.92, 0, 13.1)
  for (let j = 0; j < 3; j++) {
    const a = (75 + j * 20) * ds
    arc(ivory, a, a + 3.5 * ds, 4.4, 6, 0.81, 12.6)
  }
  arc(ivory, 73 * ds, turn - 0.24, 2.6, 6, 12.6, 13.1)
  for (let j = 0; j < 88; j++) {
    const a = (68 + j) * ds
    arc(chalk, a, a + ds, 2.84, 4.39, 11.73 - j * 0.124, 12.08 - j * 0.124)
  }
  arc(stone, 68 * ds, 156 * ds, 2.88, 4.3, 11.2, 11.78, -0.124 * 88)
  arc(shade, 68 * ds, 156 * ds, 4.29, 4.35, 11.24, 11.35, -0.124 * 88)
  arc(chalk, 73 * ds, turn - 0.24, 4.36, 6.06, 0.81, 0.855)
  arc(shade, 73 * ds, turn - 0.24, 5.88, 6.06, 12.38, 12.51)
  arc(ivory, 0, turn, 5.62, 6.12, 12.5, 12.68)

  arc(chalk, 71 * ds, 120 * ds, 7.94, 8.65, 0.58, 0.64)
  arc(shade, 0, turn, 5.15, 6.04, 13.1, 13.22)
  arc(stone, ds, 71 * ds, 8, 8.53, -15, 12.75)
  for (let j = 0; j < 14; j++) {
    const a = (1 + j * 5) * ds
    arc(ivory, a, a + 4.51 * ds, 8.51, 8.61, 0, 12.62)
    arc(patina, a + 4.51 * ds, a + 5 * ds, 8.5, 8.546, 0, 12.73)
  }
  arc(shade, ds, 71 * ds, 8.51, 8.58, 0.01, 0.18)
  arc(ivory, ds, 71 * ds, 8.53, 8.68, 12.52, 12.63)
  // The stair casts its own inverted counterpart onto the blind outer wall.
  // The viewer at the back sees the treads underneath a suspended cornice.
  for (let j = 0; j < 59; j++) {
    const a = (6 + j) * ds,
      y = 4.05 + j * 0.105
    arc(chalk, a, a + ds, 8.55, 9.94, y, y + 0.32)
  }
  arc(stone, 6 * ds, 65 * ds, 8.56, 9.78, 4.23, 4.67, 59 * 0.105)
  arc(ivory, 6 * ds, 65 * ds, 9.74, 9.91, 4.37, 4.87, 59 * 0.105)
  arc(shade, 6 * ds, 65 * ds, 9.85, 9.92, 4.38, 4.445, 59 * 0.105)
  arc(ivory, 3 * ds, 6 * ds, 8.55, 9.94, 4.05, 4.66)
  arc(ivory, 65 * ds, 68 * ds, 8.55, 9.94, 10.14, 10.83)
  arc(stone, 3 * ds, 4 * ds, 8.59, 9.89, 4.64, 12.69)
  arc(stone, 67 * ds, 68 * ds, 8.59, 9.89, 10.8, 12.69)
  arc(chalk, 3 * ds, 68 * ds, 8.59, 9.95, 12.62, 12.76)
  // Radial reveals close the end of the inclined canopy.
  arc(ivory, 0.82 * ds, 1.02 * ds, 7.992, 8.612, 0.01, 12.75)
  arc(ivory, 0.98 * ds, 1.85 * ds, 5.99, 8.02, 3.54, 12.6)
  arc(shade, 0.95 * ds, 1.84 * ds, 5.94, 8.08, 3.5, 3.59)
  for (const bottom of [0, -14.4]) {
    for (let j = 0; j < 7; j++) {
      const a = (2 + 10 * j) * ds
      arc(patina, a, a + 10 * ds, 7.884, 7.959, bottom + 1.12 + 1.2 * j, bottom + 1.192 + 1.2 * j, 1.2)
      arc(patina, a, a + 0.23 * ds, 7.912, 8.01, bottom + 1.02 + 1.2 * j, bottom + 1.135 + 1.2 * j)
    }
  }
  arc(ivory, 1 * ds, 71 * ds, 8, 8.67, 12.75, 12.89)
  arc(ivory, 1 * ds, 71 * ds, 5.9, 8, 12.16, 12.75)
  arc(stone, 71 * ds, 120 * ds, 8, 8.6, -15, 0.58)
  // Repeated shadowless tunnel liner, so even a backwards glance sees the same tunnel.
  const linen = new T.MeshStandardMaterial({ color: 0xcac5b9, emissive: 0x51483c })
  const glow = new T.MeshBasicMaterial({ color: new T.Color(3, 2.8, 2.5) })
  for (const start of [0, -144]) {
    arc(
      linen,
      (start + 1) * ds,
      (start + 71) * ds,
      5.97,
      8.03,
      (start === 0 ? 0 : -14.4) + 3.54,
      (start === 0 ? 0 : -14.4) + 3.77,
      70 * rise,
    )
    for (let i = 4; i < 70; i += 8) {
      const y = (start === 0 ? 0 : -14.4) + rise * i
      arc(glow, i * ds, (i + 0.15) * ds, 6, 8, y + 3.35, y + 3.45)
      arc(shade, (i + 0.15) * ds, (i + 0.64) * ds, 6, 8, y + 3.35, y + 3.56)
    }
  }
  for (let i = -142; i < 71; i++) {
    if (i >= -24 && i < 0) continue
    const y = (i + 1 + (i < 0 ? 24 : 0)) * rise
    arc(stone, i * ds, (i + 1) * ds, 5.97, 8.03, y - 0.33, y - 0.043)
    arc(chalk, (i - 0.054) * ds, (i + 1) * ds, 5.97, 8.03, y - 0.043, y)
  }
  // A second, unreachable stair wraps the upper court.
  for (let i = 0; i < 106; i++) {
    const t = (72 + i) * ds,
      y = 6 + i * 0.116
    arc(ivory, t, t + ds, 6, 8.55, y - 0.32, y)
  }
  arc(stone, 72 * ds, 178 * ds, 5.97, 8.55, 4.99, 5.86, 0.116 * 106)
  arc(ivory, 72 * ds, 178 * ds, 8.5, 8.65, 5.02, 6.28, 0.116 * 106)
  arc(shade, 72 * ds, 178 * ds, 8.43, 8.61, 4.9, 5.02, 0.116 * 106)
  arc(chalk, 72 * ds, 178 * ds, 8.45, 8.7, 6.28, 6.35, 0.116 * 106)
  // Basilica cuts. Each spandrel is a true circular arch with a deep reveal.
  function arch(
    x: number,
    z: number,
    y: number,
    width: number,
    height: number,
    depth: number,
    yaw = 0,
    material = ivory,
  ) {
    const r = width * 0.393
    const path = new T.Shape()
    path.moveTo(-width / 2, 0)
    path.lineTo(-r, 0)
    path.absarc(0, height - r - 0.84, r, π, 0, true)
    path.lineTo(r, 0)
    path.lineTo(width / 2, 0)
    path.lineTo(width / 2, height)
    path.lineTo(-width / 2, height)
    path.closePath()
    const g = new T.ExtrudeGeometry(path, {
      depth,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.022,
      bevelThickness: 0.022,
      curveSegments: 28,
    })
    g.translate(0, 0, -depth * 0.5)
      .rotateY(yaw)
      .translate(x, y, z)
    add(g, material)
    if (y === 0)
      for (const k of [-1, 1]) {
        const delta = (width * 0.5 + r) * 0.5 * k,
          span = width * 0.5 - r
        h.block(x + Math.cos(yaw) * delta, z - Math.sin(yaw) * delta, yaw ? depth : span, yaw ? span : depth)
      }
  }
  for (let i = -2; i <= 2; i++) {
    arch(i * 8, -18, 0, 8, 10, 2.8)
    arch(i * 8, -18, 10, 8, 10, 2.8, 0, stone)
    arch(i * 8, -18, 20, 8, 10, 2.8)
    arch(-19, i * 8, 0, 8, 15, 2.4, π / 2)
    arch(-19, i * 8, 15, 8, 12, 2.4, π / 2, stone)
    arch(19, i * 8, 0, 8, 11, 1.7, π / 2)
    arch(19, i * 8, 11, 8, 17, 1.7, π / 2)
    arch(i * 8, 21, 11, 8, 17, 2)
  }
  function flight(a: number[], b: number[], width: number, roll = 0) {
    const [x, y, z] = a,
      [X, Y, Z] = b
    const dx = X - x,
      dz = Z - z,
      run = Math.hypot(dx, dz),
      up = (Y - y) * (roll === π ? -1 : 1)
    const angle = Math.atan2(-dz, dx),
      count = Math.round(run / 0.34)
    const placement = new T.Matrix4()
      .makeRotationY(angle)
      .multiply(new T.Matrix4().makeRotationX(roll))
      .setPosition(x, y, z)
    for (let i = 0; i < count; i++) {
      const step = new T.BoxGeometry(run / count + 0.002, Math.abs(up / count) + 0.15, width)
      add(
        step.translate(((i + 0.5) * run) / count, ((i + 0.5) * up) / count - 0.075, 0).applyMatrix4(placement),
        chalk,
      )
    }
    for (const sign of [-1, 1]) {
      const lip = new T.BoxGeometry(Math.hypot(run, up), 0.115, 0.112)
      add(
        lip
          .rotateZ(Math.atan2(up, run))
          .translate(run * 0.5, up * 0.5 - 0.63, sign * (width * 0.5 - 0.067))
          .applyMatrix4(placement),
        ivory,
      )
    }
    const stringer = new T.BoxGeometry(Math.hypot(run, up), 0.6, width - 0.14)
    add(
      stringer
        .rotateZ(Math.atan2(up, run))
        .translate(run * 0.5, up * 0.5 - 0.443, 0)
        .applyMatrix4(placement),
      stone,
    )
  }
  // Every path shares a landing or a springing point with a neighbouring solid.
  flight([-19, 15, -5], [4, 25, -5], 3.25)
  flight([4, 25, -5], [4, 20, -18], 3.25)
  flight([11, 10, -18], [11, 18, -0.5], 3.8)
  flight([11, 18, 1], [11, 11, 17], 3.8)
  flight([-19, 15, 14], [-2, 22, 14], 3)
  flight([-2, 22, 14], [11, 27, 14], 3, π)
  flight([4, 25, -5], [19, 31, -5], 3, π)
  flight([-7, 13.1, -1], [-7, 20, -18], 3)
  flight([-15.3, 6, 0], [-15.3, 10, -12], 2.65)
  // A continuous stair rolls about the diagonal between the top of the
  // spiral and the far gallery. A tread becomes a vertical return, then a soffit.
  const foot = new V(-6.36, 18.24, -7.23),
    top = new V(11, 18, 0.25)
  const run = foot.distanceTo(top),
    long = top.clone().sub(foot).normalize()
  const wide = long
    .clone()
    .cross(new V(0, 1, 0))
    .normalize()
  const up = wide.clone().cross(long)
  for (let i = 0; i < 54; i++) {
    const u = (i + 0.5) / 54,
      twist = π * T.MathUtils.smoothstep(u, 0.11, 0.89)
    const rise = up.clone().applyAxisAngle(long, twist)
    const across = wide.clone().applyAxisAngle(long, twist)
    const frame = new T.Matrix4().makeBasis(long, rise, across).setPosition(foot.clone().lerp(top, u))
    add(new T.BoxGeometry(run / 54 + 0.01, 0.28, 2.51).translate(0, -0.14, 0).applyMatrix4(frame), chalk)
    add(new T.BoxGeometry(run / 54 + 0.027, 0.59, 2.36).translate(0, -0.533, 0).applyMatrix4(frame), stone)
  }
  // The stair turns onto the side of the upper gallery. With a quarter
  // roll the original rise is mapped to +Z, so its next flight begins at 7.5.
  flight([-19, 15, 4.3], [-12, 18.2, 4.3], 2.65, π / 2)
  // The gallery returns to its own impost on a different gravity axis.
  h.box(-15.58, 14.69, 8.37, 7.4, 0.62, 2.51, stone, 0.03)
  h.box(-15.58, 14.956, 8.37, 7.49, 0.09, 2.6, ivory, 0.012)
  for (const [x, y, z, w, d] of [
    [-6.36, 18.24, -7.23, 2.7, 2.52],
    [-15, 6, 0, 4, 3],
    [-15.3, 10, -14, 2.9, 5.5],
    [11, 27.6, 14, 3.3, 3.5],
    [15.3, 27.6, 14, 6.3, 3.5],
    [19, 31.6, -5, 4, 3.3],
    [21.5, 31.6, -5, 4.8, 3.3],
    [-12, 15, 7.5, 2.82, 2.7],

    [4, 25, -5, 3.3, 3.3],
    [11, 18, 0.25, 3.8, 2.3],
    [11, 11, 19, 5, 6],
    [-2, 22, 14, 3, 3],
    [0, 11, 20.6, 41, 4],
    [0, 10, -18, 42, 4.6],
    [0, 20, -18, 42, 4.6],
    [0, 30, -18, 42, 4.6],
    [-18.8, 15, 0, 4, 42],
    [18.8, 11, 0, 4, 42],
  ]) {
    h.box(x, y - 0.37, z, w, 0.54, d, stone, 0.031)
    add(new T.BoxGeometry(w + 0.12, 0.1, d + 0.12).translate(x, y - 0.05, z), ivory)
    add(new T.BoxGeometry(w - 0.19, 0.145, d - 0.19).translate(x, y - 0.711, z), shade)
  }
  for (const x of [-16, -8, 0, 8, 16]) {
    // Inner arch faces read as a succession of pale archivolts in raking sun.
    for (const level of [0, 10, 20]) {
      const rim = new T.RingGeometry(3.151, 3.307, 64, 1, 0, π)
      add(rim.translate(x, level + 6.016, -16.573), chalk)
    }
  }
  for (const side of [-1, 1]) {
    for (let j = -2; j <= 2; j++) {
      const z = 8 * j
      const x = side * 19
      const widths = side === 1 ? 1.79 : 2.49
      for (const sign of [-1, 1]) {
        const f = z + sign * 3.55
        add(new T.BoxGeometry(widths, 0.173, 0.92).translate(x, 0.09, f), shade)
        add(new T.BoxGeometry(widths + 0.065, 0.08, 0.96).translate(x, 0.216, f), stone)
      }
    }
  }
  for (const [material, parts] of batches) {
    const mesh = new T.Mesh(mergeGeometries(parts), material)
    mesh.castShadow = mesh.receiveShadow = true
    h.scene.add(mesh)
    parts.forEach((part) => part.dispose())
  }
  batches.clear()
  // A dark human cutout on the opposite loggia mirrors the visitor's pace and direction.
  // The loggia carries a silhouette in a long coat. Loft its profiles in the
  // sagittal plane, with separate heel, knee and shoulder pivots.
  const echo = new T.Group()
  const charcoal = new T.MeshStandardMaterial({ color: 0x171817, roughness: 0.91 })
  type Slice = [number, number, number, number] // height, width radius, depth radius, forward offset
  function shape(parent: T.Group, x: number, y: number, rows: Slice[]) {
    const joint = new T.Group(),
      points: number[] = [],
      indices: number[] = []
    for (const [j, [h, w, d, forward]] of rows.entries()) {
      for (let i = 0; i < 16; i++) {
        const a = (i * π) / 8
        points.push(w * Math.sin(a), h, forward + d * Math.cos(a))
        const p = 16 * j + i,
          q = j * 16 + ((i + 1) % 16)
        if (j) indices.push(p - 16, q - 16, p, p, q - 16, q)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const mesh = new T.Mesh(geo, charcoal)
    mesh.castShadow = true
    joint.position.set(x, y, 0)
    joint.add(mesh)
    parent.add(joint)
    return joint
  }
  const coat = shape(echo, 0, 0.91, [
    [-0.28, 0.001, 0.001, 0],
    [-0.279, 0.215, 0.152, -0.027],
    [-0.15, 0.203, 0.14, -0.017],
    [0.11, 0.156, 0.11, 0],
    [0.37, 0.19, 0.133, 0.012],
    [0.48, 0.21, 0.121, 0.019],
    [0.51, 0.189, 0.115, 0.018],
    [0.57, 0.086, 0.088, 0.033],
    [0.6, 0.06, 0.059, 0.053],
    [0.65, 0.05, 0.05, 0.055],
  ])
  const head = shape(coat, 0, 0.55, [
    [0.047, 0.044, 0.046, 0.077],
    [0.063, 0.055, 0.074, 0.092],
    [0.116, 0.084, 0.099, 0.081],
    [0.13, 0.084, 0.106, 0.082],
    [0.173, 0.09, 0.106, 0.07],
    [0.226, 0.083, 0.093, 0.067],
    [0.262, 0.055, 0.067, 0.062],
    [0.274, 0.001, 0.001, 0.057],
  ])
  const joints = [-1, 1].map((sign) => {
    const thigh = shape(echo, sign * 0.088, 0.91, [
      [-0.47, 0.047, 0.049, 0.012],
      [-0.42, 0.067, 0.072, 0.008],
      [-0.28, 0.074, 0.082, 0],
      [0.02, 0.085, 0.098, 0],
    ])
    const calf = shape(thigh, 0, -0.418, [
      [-0.424, 0.042, 0.051, -0.012],
      [-0.36, 0.049, 0.056, -0.01],
      [-0.14, 0.063, 0.075, -0.017],
      [0, 0.066, 0.07, 0.008],
      [0.047, 0.059, 0.065, 0.012],
    ])
    const foot = shape(calf, 0, -0.409, [
      [-0.083, 0.054, 0.138, 0.059],
      [-0.052, 0.061, 0.142, 0.054],
      [-0.024, 0.057, 0.117, 0.036],
      [0.014, 0.046, 0.059, -0.012],
      [0.04, 0.045, 0.054, -0.01],
    ])
    const arm = shape(coat, sign * 0.19, 0.456, [
      [-0.673, 0.003, 0.006, 0.125],
      [-0.641, 0.026, 0.043, 0.112],
      [-0.536, 0.039, 0.046, 0.085],
      [-0.53, 0.054, 0.055, 0.089],
      [-0.31, 0.055, 0.064, -0.01],
      [-0.14, 0.065, 0.076, 0],
      [-0.004, 0.067, 0.081, 0.006],
      [0.052, 0.032, 0.054, 0.01],
      [0.06, 0.001, 0.001, 0.01],
    ])
    arm.rotation.z = sign * 0.061
    return { thigh, calf, foot, arm }
  })
  echo.scale.setScalar(1.11)
  h.scene.add(echo)
  const bearing = new T.Vector3()
  let gait = 0,
    priorX = NaN,
    facing = 0.3
  let phase = 0,
    achieved = false
  const rho = (p: T.Vector3) => Math.hypot(p.x + offset, p.z)
  const angle = (p: T.Vector3) => ((Math.atan2(-p.z, p.x + offset) + turn) % turn) / ds
  return {
    shots: [
      [0, 1.65, 24, -4, 9, -2, 61],
      [7, 8, 16.5, -5, 11, -2, 73],
      [3.4, 2.2, 4, -3.5, 3, -5, 60],
      [0.1, 1.35, 0.55, -0.75, 1.2, -2.1, 62],
      [-14, 17.5, 18, 1, 9, -9, 67],
    ],
    walk(next, prev) {
      const r = rho(next),
        oldR = rho(prev),
        s = angle(next),
        s0 = angle(prev)
      let c = r
      const onPath = oldR < 8.28 && (s0 < 120 || oldR < 8.01)
      const open = s >= 120
      if (onPath && !open) c = T.MathUtils.clamp(r, 6.27, 7.74)
      else if (open) c = Math.max(r, 6.3)
      else if ((s < 0.85 || s > 119.15) && oldR < 8.56) c = T.MathUtils.clamp(r, 6.27, 7.74)
      else c = Math.max(r, 8.86)
      if (c !== r) {
        const a = Math.atan2(next.z, next.x + offset)
        next.x = Math.cos(a) * c - offset
        next.z = Math.sin(a) * c
      }
      if (c > 8 || open) return false
      next.y = 1.65 + (s >= 36 ? s - 120 : s) * rise + 0.045
      if (s > 10 && s < 38) achieved = true
      return true
    },
    hint: (f) => (!f.done && f.p.z > 0 && f.p.z < 14 ? '沿左侧圆塔拾级而上' : ''),
    update(f) {
      if (f.active && achieved && !f.done) f.discover()
      const pace = f.moving ? 1 : 0
      const x = 6.6 * Math.sin(f.p.x * 0.14 + f.p.z * 0.078)
      const dx = Number.isNaN(priorX) ? 0 : x - priorX
      priorX = x
      gait = T.MathUtils.damp(gait, pace, 10, f.dt)
      phase += f.dt * gait * 5.4
      const angle = Math.abs(dx) > 0.0001 && pace ? Math.sign(dx) * 1.31 : Math.atan2(f.dir.x, f.dir.z)
      facing += Math.atan2(Math.sin(angle - facing), Math.cos(angle - facing)) * (1 - Math.exp(-7 * f.dt))
      echo.rotation.y = facing
      head.rotation.y = 0.33 * Math.sin(Math.atan2(f.dir.x, f.dir.z) - facing)
      coat.rotation.y = 0.091 * gait * Math.cos(phase)
      coat.rotation.x = 0.022 + 0.011 * Math.sin(0.83 * f.t) + 0.038 * gait
      let down = Infinity
      for (const [i, { thigh, calf, foot, arm }] of joints.entries()) {
        const a = phase + i * π,
          knee = 0.64 * gait * Math.pow(0.5 + 0.5 * Math.cos(a), 2)
        thigh.rotation.x = -0.34 * gait * Math.sin(a) - 0.44 * knee
        calf.rotation.x = knee
        arm.rotation.x = 0.293 * gait * Math.sin(a) - 0.05
        foot.rotation.x = -(thigh.rotation.x + calf.rotation.x)
        bearing
          .set(0, -0.083, 0)
          .applyQuaternion(foot.quaternion)
          .add(foot.position)
          .applyQuaternion(calf.quaternion)
          .add(calf.position)
          .applyQuaternion(thigh.quaternion)
          .add(thigh.position)
        down = Math.min(down, bearing.y)
      }
      echo.position.set(x, 10 - down * echo.scale.y, -16.05)
    },
  }
}
