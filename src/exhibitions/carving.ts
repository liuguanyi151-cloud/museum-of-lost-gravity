import { carveHand } from './hand'
import * as T from 'three'
import { seed } from '../art'

type Surface = (u: number, v: number) => T.Vector3
type Row = [number, number, number, number, number]
type UV = { x: number; y: number }
const { sin, cos, abs, exp, PI } = Math
const TAU = 2 * PI,
  V = T.Vector3
const smooth = T.MathUtils.smoothstep
const G = (x: number, s: number) => exp((-x * x) / (s * s))

// Cubic splines through anatomical cross sections. Each row contains a centre
// and two radii in metres. Asymmetric folds are carved after the loft.
function section(table: Row[], v: number) {
  const n = table.length - 1,
    x = Math.min(n - 0.000001, Math.max(0, v * n)),
    i = Math.floor(x),
    u = x - i
  const a = table[Math.max(i - 1, 0)],
    b = table[i],
    c = table[i + 1],
    d = table[Math.min(i + 2, n)]
  function s(k: number) {
    const A = a[k],
      B = b[k],
      C = c[k],
      D = d[k]
    return B + 0.5 * u * (C - A + u * (2 * A - 5 * B + 4 * C - D + u * (3 * (B - C) + D - A)))
  }
  return [s(0), s(1), s(2), s(3), s(4)] as Row
}

// A continuous alabaster face. The orbital section is flatter than the
// cranium. Lids follow the arc of the eye, easing into the inner canthus.
// Cavity attenuation in the same local coordinates as the carving.
// Keep the eye closure legible when an overhead key grazes both lids.
const tilt = new T.Euler(0.473, -0.089, -0.156, 'YXZ')
const unpose = new T.Quaternion().setFromEuler(tilt).invert()
function recess(p: T.Vector3) {
  const { x, y, z } = p.clone().sub(neckJoint).applyQuaternion(unpose).divideScalar(1.041)
  if (z < 0.24) return 0.88
  const r = abs(x),
    f = (r - 0.313) / 0.159,
    arc = Math.max(0, 1 - f * f)
  const lid = y + 0.044 + 0.022 * arc - 0.019 * f + x * 0.015
  const line = y + 0.592 - 0.008 * G(r - 0.063, 0.045) + 0.019 * (r / 0.254) ** 2
  const hollow =
    0.25 * G(y, 0.135) * G(f, 1.29) +
    0.55 * G(lid, 0.016) * G(f * f, 0.83) +
    0.09 * G(lid - 0.092, 0.035) * G(f, 0.98) +
    0.57 * G(r - 0.099, 0.042) * G(y + 0.382 - 0.165 * (r - 0.1), 0.025) +
    0.51 * G(line, 0.017) * G((r / 0.215) ** 2, 0.98) +
    0.21 * G(r - 0.203, 0.038) * G(y + 0.611, 0.044)
  return (1 - hollow) * (0.79 + 0.21 * smooth(z, 0.28, 0.81)) * (1 - 0.17 * smooth(y, 0.42, 1.04))
}
function head(u: number, v: number) {
  const t = u * TAU
  const a = t - 0.54 * sin(t)
  const [cx, y, z0, rx, rz] = section(cranium, v)
  const x = cx + rx * sin(a),
    r = abs(x),
    c = cos(a)
  let z = z0 + rz * c
  if (c > 0) {
    const brow = y - 0.143 + 1.04 * (r - 0.36) ** 2
    const f = (r - 0.313) / 0.159
    const arc = Math.max(0, 1 - f * f)
    const lid = y + 0.044 + 0.022 * arc - 0.019 * f + x * 0.015
    const eye = G(f, 1.11)
    const mouth = y + 0.592 - 0.008 * G(r - 0.063, 0.045) + 0.019 * (r / 0.254) ** 2
    let d = 0.108 * G(r - 0.47, 0.242) * G(y + 0.021, 0.59) // plane across the zygoma
    d += 0.05 * G(brow + 0.018 * cos(8 * x), 0.099) * G(r - 0.31, 0.247)
    d -= 0.084 * G(y - 0.004, 0.19) * G(r - 0.31, 0.214)
    d -= 0.043 * G(r - 0.57, 0.089) * G(y - 0.06, 0.116)
    d += 0.078 * eye * G(lid - 0.036, 0.128)
    d -= 0.008 * eye * G(lid - 0.101 - 0.012 * arc, 0.038)
    d += 0.005 * eye * G(lid + 0.04, 0.065)
    d -= 0.009 * G(f, 0.93) * G(lid, 0.017)
    d -= 0.008 * G(r - 0.154, 0.034) * G(y + 0.065, 0.028)
    d += 0.055 * G(y + 0.229, 0.244) * G(r - 0.399, 0.252)
    d -= 0.013 * G(r - 0.486, 0.165) * G(y + 0.451, 0.172)
    // Bridge of the nose, alae and columella.
    d += (0.163 - 0.084 * y) * G(r, 0.098) * G(y + 0.129, 0.256)
    d += 0.104 * G(r, 0.083) * G(y + 0.312, 0.078)
    d += 0.035 * G(r, 0.033) * G(y + 0.395, 0.045)
    d += 0.079 * G(r - 0.111, 0.06) * G(y + 0.348, 0.051)
    d -= 0.032 * G(r - 0.099, 0.036) * G(y + 0.383 - 0.165 * (r - 0.1), 0.021)
    d -= 0.013 * G(r - 0.166, 0.022) * G(y + 0.345, 0.058)
    d += 0.016 * G(r - 0.046, 0.029) * G(y + 0.47, 0.063)
    d -= 0.015 * G(r - 0.172 + 0.398 * (y + 0.417), 0.029) * G(y + 0.484, 0.109)
    // Lips, mouth corners and the fold above the chin.
    d += 0.042 * G(mouth - 0.042, 0.048) * G(r, 0.193)
    d += 0.053 * G(mouth + 0.047, 0.046) * G(r, 0.186)
    d -= 0.012 * G(mouth, 0.017) * G(r, 0.206)
    d -= 0.012 * G(r - 0.205, 0.036) * G(y + 0.609, 0.036)
    d -= 0.019 * G(y + 0.708, 0.054) * G(r, 0.172)
    d += 0.085 * G(y + 0.82, 0.133) * G(r, 0.236)
    z += d * smooth(c, 0.05, 0.5)
  }
  return faceLocal(x, y, z)
}
const neckJoint = new V(0.058, 13.121, 1.104)
const faceLocal = (x: number, y: number, z: number) =>
  new V(x, y, z).multiplyScalar(1.041).applyEuler(tilt).add(neckJoint)
const cranium: Row[] = [
  [0, -1.015, 0.51, 0.004, 0.005],
  [0, -0.977, 0.51, 0.174, 0.186],
  [0, -0.91, 0.398, 0.313, 0.316],
  [0, -0.81, 0.288, 0.433, 0.452],
  [0, -0.7, 0.205, 0.514, 0.575],
  [0, -0.6, 0.145, 0.556, 0.674],
  [0, -0.49, 0.092, 0.593, 0.742],
  [0, -0.39, 0.028, 0.624, 0.815],
  [0, -0.26, -0.026, 0.665, 0.895],
  [0, -0.13, -0.05, 0.688, 0.937],
  [0, 0, -0.07, 0.687, 0.969],
  [0, 0.111, -0.08, 0.68, 0.985],
  [0, 0.24, -0.085, 0.7, 0.961],
  [0, 0.39, -0.088, 0.712, 0.932],
  [0, 0.54, -0.095, 0.701, 0.892],
  [0, 0.709, -0.094, 0.645, 0.808],
  [0, 0.858, -0.09, 0.534, 0.68],
  [0, 0.989, -0.08, 0.39, 0.5],
  [0, 1.078, -0.08, 0.208, 0.27],
  [0, 1.11, -0.084, 0.003, 0.004],
]
const garment: Row[] = [
  [0, 0.02, 0.05, 2.06, 1.65],
  [-0.04, 0.25, 0.04, 1.88, 1.58],
  [-0.16, 0.91, 0.08, 1.78, 1.5],
  [-0.21, 1.94, 0.09, 1.64, 1.41],
  [-0.29, 3.04, 0.05, 1.58, 1.36],
  [-0.32, 4.02, 0, 1.57, 1.31],
  [-0.33, 5.14, -0.086, 1.57, 1.24],
  [-0.32, 6.23, -0.12, 1.52, 1.2],
  [-0.31, 7.1, -0.13, 1.5, 1.15],
  [-0.21, 7.9, -0.14, 1.37, 1.11],
  [-0.16, 8.64, -0.13, 1.26, 0.966],
  [-0.11, 9.32, -0.05, 1.39, 1.01],
  [-0.07, 10, 0.13, 1.58, 1.07],
  [0, 10.78, 0.22, 1.78, 1.08],
  [0.06, 11.36, 0.27, 1.99, 1.04],
  [0.08, 11.72, 0.27, 1.91, 0.98],
  [0.08, 11.97, 0.29, 1.31, 0.81],
  [0.08, 12.09, 0.36, 0.68, 0.62],
  [0.08, 12.1, 0.38, 0.38, 0.36],
]
function robe(u: number, v: number) {
  const a = u * TAU,
    ca = cos(a),
    sa = sin(a)
  const [x, y, z, w, d] = section(garment, v)
  const s = smooth(y, 5, 10)
  const angle = a + 0.034 * y + 0.09 * sin(3 * a + 0.31 * y) + 0.16 * s * sa + 0.075 * ca * cos(y * 0.92)
  const fluting = 0.163 * sin(11 * angle) + 0.075 * cos(18 * angle + 1.41) + 0.045 * sin(25 * angle + 1.5)
  const underKnee = G(y - 4, 0.98) * G(sa + 0.34, 0.48) * Math.max(ca, 0)
  const flared = 0.1 * sin(7 * a + y * 0.35) + 0.058 * sin(14 * a - y * 0.4)
  const drape = y - 10.17 + 1.35 * sa + 0.51 * ca + 0.19 * sin(a * 2 + y * 0.5)
  const band = drape + 0.13 * sin(a * 2 + drape * 0.71)
  const gathered =
    (0.21 * G(band - 0.78, 0.2) +
      0.21 * G(band - 0.19, 0.206) +
      0.14 * G(band + 0.43, 0.28) +
      0.14 * G(band + 1.15, 0.31) +
      0.17 * G(band + 1.76, 0.24)) *
    (0.55 + 0.45 * ca)
  // Cloth caught on one knee, diagonal folds over the shoulder blades.
  const back = Math.max(-ca, 0)
  const swag = y - 3.9 - 2.34 * sa * sa - 0.92 * sa - 0.32 * sin(2 * a + y * 0.33)
  const weight =
    G(swag, 0.56) * 0.222 -
    0.095 * G(swag + 0.53, 0.19) +
    0.21 * G(swag + 1.33, 0.41) +
    0.152 * G(swag - 1.23, 0.31)
  const trailing = G(y - 1, 0.88) * (0.25 + 0.38 * back)
  const bias = 0.271 * G(y - 5, 2.3) * smooth(sa, -0.16, 0.92)
  const ridge = 0.24 * G(y - 8.2 - 3.45 * sa * sa + 0.4 * sa, 0.32) + 0.28 * G(y - 9.7 - 2 * sa * sa, 0.42)
  const o =
    fluting * (1 - s * 0.89) * (1 - 0.95 * underKnee) +
    flared * (1 - s) +
    gathered * s +
    ca * ca * 0.64 * weight +
    trailing +
    bias +
    back * ridge
  return new V(
    x + sa * (w + o) - 0.23 * G(y - 6, 1.43),
    y + 0.18 * s * sa - 0.36 * s * ca + smooth(1 - y, 0, 1) * 0.058 * (1 + sin(9 * a)),
    z + ca * (d + o + s * (0.14 + 0.07 * sin(a * 5))) + 0.238 * underKnee + 0.16 * s * sa,
  )
}

// Parallel sections for the arms, knuckles, thumbs and ears.
function limb(profile: Row[], fold = 0, ref = new V(0, 0, 1)): Surface {
  return (u, v) => {
    const a = TAU * u,
      [x, y, z, w, d] = section(profile, v)
    const A = section(profile, v - 0.003),
      B = section(profile, v + 0.003)
    const tangent = new V(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize()
    const l = tangent.clone().cross(ref).normalize(),
      r = l.clone().cross(tangent)
    const fluting =
      1 +
      fold *
        (0.085 * sin(6 * a + v * 2.19 + cos(v * 5.4)) +
          0.037 * sin(13 * a + v) +
          0.071 * sin(18 * v + cos(a) * 3.7) +
          0.044 * cos(31 * v + sin(a * 2.4)))
    return new V(x, y, z)
      .addScaledVector(l, Math.max(0.003, w) * sin(a) * fluting)
      .addScaledVector(r, Math.max(0.003, d) * cos(a) * fluting)
  }
}

// Jittered Voronoi patches, periodic around each loft. Faces keep the analytic
// surface normals while the cut edges run to a smaller, recessed back face.
class Carving {
  positions: number[] = []
  normals: number[] = []
  faces: number[] = []
  origins: number[] = []
  shades: number[] = []
  random = seed(231)
  constructor(private quality: number) {}
  surface(fn: Surface, nx: number, ny: number, thickness: number, arm = 0, detail = 1) {
    const rnd = this.random
    if (this.quality === 0) {
      nx = Math.ceil(nx * 0.78)
      ny = Math.ceil(ny * 0.78)
    }
    const sites: UV[] = []
    for (let y = 0; y < ny; y++)
      for (let x = 0; x < nx; x++) sites.push({ x: x + 0.07 + rnd() * 0.86, y: y + 0.07 + rnd() * 0.86 })
    // Cache positions and smooth tangents for adjacent fragments.
    const density = detail === 2 ? 4 : 2
    const N = nx * density,
      M = ny * density
    const grid: T.Vector3[] = [],
      norm: T.Vector3[] = []
    for (let j = 0; j <= M; j++) for (let i = 0; i < N; i++) grid.push(fn(i / N, j / M))
    for (let j = 0; j <= M; j++)
      for (let i = 0; i < N; i++) {
        const k = j * N + i
        const du = grid[i === N - 1 ? k + 1 - N : k + 1].clone().sub(grid[i === 0 ? k - 1 + N : k - 1])
        const dv = grid[j === M ? k : k + N].clone().sub(grid[j === 0 ? k : k - N])
        norm.push(du.cross(dv).normalize())
      }
    function sample(x: number, y: number, data: T.Vector3[]) {
      x = (x * density + N) % N
      y = T.MathUtils.clamp(y * density, 0, M - 0.000001)
      const i = Math.floor(x),
        j = Math.floor(y),
        k = j * N + i,
        l = k + (i === N - 1 ? 1 - N : 1)
      return data[k]
        .clone()
        .lerp(data[l], x - i)
        .lerp(data[k + N].clone().lerp(data[l + N], x - i), y - j)
    }
    const edgeSteps = detail === 2 && this.quality > 0 ? 2 : 1
    const rings = edgeSteps
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const site = sites[j * nx + i],
          { x, y } = site
        let poly: UV[] = [
          { x: x - 2, y: Math.max(0, y - 2) },
          { x: x + 2, y: Math.max(0, y - 2) },
          { x: x + 2, y: Math.min(ny, y + 2) },
          { x: x - 2, y: Math.min(ny, y + 2) },
        ]
        for (let b = Math.max(0, j - 2); b <= Math.min(j + 2, ny - 1); b++)
          for (let a = i - 2; a <= i + 2; a++) {
            if (a === i && b === j) continue
            const p = sites[b * nx + ((a + nx) % nx)],
              dx = p.x - x + (a < 0 ? -nx : a >= nx ? nx : 0),
              dy = p.y - y
            const d = 0.5 * (dx * dx + dy * dy),
              clipped: UV[] = []
            let prev = poly[poly.length - 1]
            let p0 = (prev.x - x) * dx + (prev.y - y) * dy - d
            for (const point of poly) {
              const p1 = (point.x - x) * dx + (point.y - y) * dy - d
              if (p0 > 0 !== p1 > 0) {
                const t = p0 / (p0 - p1)
                clipped.push({ x: prev.x + t * (point.x - prev.x), y: prev.y + t * (point.y - prev.y) })
              }
              if (p1 <= 0) clipped.push(point)
              prev = point
              p0 = p1
            }
            poly = clipped
          }
        const origin = sample(x, y, grid),
          normal = sample(x, y, norm).normalize()
        const gray = 0.979 + rnd() * 0.032,
          unique = rnd(),
          depth = thickness * (0.58 + rnd() * 0.73)
        const shrink = 0.9998
        const put = (p: T.Vector3, n: T.Vector3, c: number) => {
          const k = this.positions.length / 3
          this.positions.push(p.x, p.y, p.z)
          this.normals.push(n.x, n.y, n.z)
          this.origins.push(origin.x, origin.y, origin.z, unique)
          this.shades.push(c * gray, 3)
          return k
        }
        const top = put(origin, normal, 1)
        const points: T.Vector3[] = [],
          back: T.Vector3[] = []
        const perimeter = poly.length * edgeSteps
        // Carve undercuts along radial lines. Adjacent lids and strands have
        // opposing normals, so normal extrusion would pierce the outer shell.
        const inward = sample(x + nx * 0.5, y, grid)
          .sub(origin)
          .normalize()
        const lo = origin.clone().addScaledVector(inward, depth)
        for (let level = 1; level <= rings; level++) {
          const start = top + 1 + (level - 1) * perimeter
          for (let m = 0; m < perimeter; m++) {
            const k = Math.floor(m / edgeSteps),
              a = poly[k],
              b = poly[(k + 1) % poly.length],
              t = (m % edgeSteps) / edgeSteps
            const s = (level * shrink) / rings,
              X = x + (a.x - x + t * (b.x - a.x)) * s,
              Y = y + (a.y - y + t * (b.y - a.y)) * s
            const point = sample(X, Y, grid),
              localN = sample(X, Y, norm).normalize()
            const idx = put(point, localN, level === rings ? 0.997 : 1)
            const next = start + ((m + 1) % perimeter)
            if (level === 1) this.faces.push(top, idx, next)
            else this.faces.push(idx - perimeter, idx, next, next, next - perimeter, idx - perimeter)
            if (level === rings) {
              points.push(point)
              back.push(point.clone().lerp(origin, 0.125).addScaledVector(inward, depth))
            }
          }
        }
        const bottom = put(lo, normal.clone().negate(), 0.46)
        for (let m = 0; m < perimeter; m++) {
          const k = (m + 1) % perimeter,
            a = points[m],
            b = points[k],
            c = back[m],
            d = back[k]
          const edgeNormal = c.clone().sub(a).cross(b.clone().sub(a)).normalize()
          const t = put(a, edgeNormal, 0.65)
          put(c, edgeNormal, 0.52)
          put(d, edgeNormal, 0.52)
          put(b, edgeNormal, 0.65)
          this.faces.push(t, t + 1, t + 2, t, t + 2, t + 3, bottom, t + 2, t + 1)
        }
      }
  }
  // The face and hands stay whole through the fracture wave. Sampling them
  // independently avoids over-tessellating the back of each stone chip.
  solid(fn: Surface, nx: number, ny: number, arm = 0) {
    const scale = [0.56, 0.8, 1, 1.1][this.quality]
    nx = Math.ceil(nx * scale)
    ny = Math.ceil(ny * scale)
    const start = this.positions.length / 3
    const grid: T.Vector3[] = []
    for (let j = 0; j <= ny; j++) for (let i = 0; i < nx; i++) grid.push(fn(i / nx, j / ny))
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i < nx; i++) {
        const k = i + j * nx,
          l = i === nx - 1 ? k + 1 - nx : k + 1
        const du = grid[l].clone().sub(grid[i === 0 ? k + nx - 1 : k - 1])
        const dv = grid[j === ny ? k : k + nx].clone().sub(grid[j === 0 ? k : k - nx])
        const n = du.cross(dv).normalize()
        const p = grid[k]
        this.positions.push(p.x, p.y, p.z)
        this.normals.push(n.x, n.y, n.z)
        this.origins.push(0, 12, 1, 0.4)
        this.shades.push(fn === head ? recess(p) : 1, arm)
        if (j < ny)
          this.faces.push(start + k, start + l, start + k + nx, start + k + nx, start + l, start + l + nx)
      }
  }
  // Front of the cowl traces an irregular arch. A second skin along
  // the whole inside and a folded return at the brow give it thickness.
  mantle() {
    const sections: Row[] = [
      [0.038, 14.29, 2.138, 1.007, 10.05],
      [0.022, 14.377, 1.922, 1.057, 9.795],
      [-0.012, 14.36, 1.63, 1.061, 9.58],
      [0.004, 14.281, 1.3, 1.12, 9.442],
      [0.037, 14.254, 0.95, 1.157, 9.367],
      [0.056, 14.157, 0.569, 1.16, 9.54],
      [0.085, 13.974, 0.254, 1.154, 9.315],
      [0.116, 13.662, -0.011, 1.23, 9.26],
      [0.13, 13.176, -0.274, 1.085, 10.31],
      [0.14, 12.432, -0.444, 0.827, 11.257],
      [0.14, 11.825, -0.578, 0.063, 11.68],
    ]
    const nx = [62, 78, 112, 134][this.quality],
      ny = [34, 42, 50, 64][this.quality]
    // Crown to hem, displaced by the two shoulders.
    const point = (u: number, v: number, side: number) => {
      const [cx, top, z, rx, low] = section(sections, v)
      const t = u * 2 - 1,
        a = abs(t),
        b = Math.min(1, a * 2.31),
        lower = Math.max(0, (a - 0.4329) / 0.5671)
      const w = sin(b * PI * 0.5),
        f = b * b * (0.836 + 0.164 * b)
      const d = w * w * smooth(a, 0.08, 0.72)
      const fold = 0.084 * sin(v * 17 + t * 2.4) + 0.049 * sin(v * 34 - 1.6 * t) + 0.021 * cos(v * 56 + t * 4)
      const x = (rx + side * 0.06) * w + 0.666 * lower ** 1.22 - 0.243 * t * lower + d * (fold + 0.086 * t)
      const y =
        top + 0.064 * side - 0.985 * f - (top - low - 0.985) * lower - 0.117 * t + 0.034 * sin(v * 16 + a * 3)
      return new V(
        cx + Math.sign(t) * x,
        y,
        z - 0.123 * t - 0.137 * w * w - 0.266 * lower + 0.122 * lower * sin(14 * v + t) + 0.06 * lower * t,
      )
    }
    const base = this.positions.length / 3,
      layer = (nx + 1) * (ny + 1)
    for (let j = 0; j < 2; j++)
      for (let y = 0; y <= ny; y++)
        for (let x = 0; x <= nx; x++) {
          const u = x / nx,
            v = y / ny,
            side = 1 - 2 * j,
            p = point(u, v, side)
          const n = point(u + 0.001, v, side)
            .sub(point(u - 0.001, v, side))
            .cross(point(u, v + 0.001, side).sub(point(u, v - 0.001, side)))
            .normalize()
            .multiplyScalar(side)
          this.positions.push(p.x, p.y, p.z)
          this.normals.push(n.x, n.y, n.z)
          this.origins.push(0, 12, 1, 0.4)
          this.shades.push(j ? 0.31 : 1.09, 2)
          const i = base + j * layer + y * (nx + 1) + x,
            r = i + nx + 1
          if (y < ny && x < nx) {
            if (j === 0) this.faces.push(i, i + 1, r, r, i + 1, r + 1)
            else this.faces.push(i, r, i + 1, r, r + 1, i + 1)
          }
          if (j === 0) {
            const quad = (a: number, b: number) => this.faces.push(a, a + layer, b, b, a + layer, b + layer)
            if (!y && x < nx) quad(i, i + 1)
            if (y === ny && x < nx) quad(i + 1, i)
            if (!x && y < ny) quad(r, i)
            if (x === nx && y < ny) quad(i, r)
          }
        }
  }
  geometry() {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(this.normals, 3))
    g.setAttribute('origin', new T.Float32BufferAttribute(this.origins, 4))
    g.setAttribute('shade', new T.Float32BufferAttribute(this.shades, 2))
    g.setIndex(this.faces)
    return g
  }
}

export function createFigure(q: number) {
  const c = new Carving(q)
  c.surface(robe, 46, 36, 0.32, 0, 2)
  c.solid(
    limb([
      [-0.04, 11.24, 0.27, 0.73, 0.7],
      [0, 11.68, 0.36, 0.68, 0.65],
      [0.03, 12.1, 0.52, 0.55, 0.58],
      [0.03, 12.47, 0.65, 0.51, 0.56],
      [0.09, 13.03, 0.87, 0.55, 0.56],
    ]),
    48,
    32,
  )
  c.solid(head, 244, 204)
  c.mantle()
  // The gathered outer sleeve reaches a little below the raised elbow.
  c.surface(
    limb(
      [
        [2.04, 7.65, 1.18, 0.08, 0.12],
        [2.13, 7.89, 1.38, 0.56, 0.65],
        [2.18, 8.33, 1.37, 0.72, 0.89],
        [2.22, 9.05, 1.13, 0.589, 0.79],
        [2.18, 10.14, 0.84, 0.545, 0.763],
        [2.04, 11.12, 0.68, 0.74, 0.81],
        [1.82, 11.66, 0.57, 0.615, 0.69],
        [1.51, 11.92, 0.48, 0.34, 0.33],
        [1.22, 11.97, 0.45, 0.07, 0.09],
      ],
      1,
    ),
    19,
    14,
    0.17,
    0,
    2,
  )
  c.surface(
    limb(
      [
        [-1.63, 7.07, 0.82, 0.19, 0.15],
        [-1.82, 7.43, 0.97, 0.65, 0.7],
        [-1.86, 8.11, 0.99, 0.79, 0.94],
        [-1.96, 8.99, 0.72, 0.61, 0.87],
        [-1.99, 10.05, 0.48, 0.57, 0.79],
        [-1.93, 10.91, 0.41, 0.621, 0.643],
        [-1.74, 11.38, 0.39, 0.53, 0.56],
        [-1.23, 11.59, 0.3, 0.31, 0.35],
        [-0.65, 11.56, 0.27, 0.12, 0.15],
      ],
      1.05,
    ),
    18,
    13,
    0.205,
    0,
    2,
  )
  // Draped forearm, sleeve drawn across the waist in a deep arc.
  c.surface(
    limb(
      [
        [-2.27, 8, 0.99, 0.22, 0.35],
        [-1.94, 7.96, 1.25, 0.69, 0.66],
        [-1.44, 7.82, 1.56, 0.76, 0.67],
        [-0.81, 7.62, 1.68, 0.7, 0.65],
        [-0.23, 7.55, 1.74, 0.61, 0.56],
        [0.36, 7.65, 1.74, 0.59, 0.515],
        [0.67, 7.72, 1.77, 0.52, 0.46],
        [0.77, 7.77, 1.74, 0.11, 0.22],
      ],
      1,
    ),
    16,
    12,
    0.166,
    0,
    2,
  )
  // Supporting wrist and palm
  c.solid(
    limb([
      [0.42, 7.7, 1.78, 0.22, 0.195],
      [0.88, 7.73, 1.82, 0.228, 0.197],
      [1.18, 7.69, 1.85, 0.25, 0.314],
      [1.58, 7.67, 1.88, 0.259, 0.354],
      [1.77, 7.69, 1.88, 0.177, 0.304],
      [1.89, 7.71, 1.81, 0.047, 0.197],
    ]),
    28,
    32,
    0,
  )
  for (let i = 0; i < 4; i++) {
    const z = 1.65 + i * 0.165,
      l = [0.53, 0.67, 0.71, 0.61][i]
    c.solid(
      limb([
        [1.63, 7.65, z, 0.085, 0.084],
        [1.86, 7.7, z, 0.089, 0.081],
        [1.7 + 0.79 * l, 7.82, z + 0.14, 0.077, 0.075],
        [1.73 + l, 8, z + 0.22, 0.071, 0.071],
        [1.73 + l, 8.095, z + 0.28, 0.013, 0.013],
      ]),
      28,
      32,
      0,
    )
  }
  c.solid(
    limb([
      [1.18, 7.77, 2.07, 0.128, 0.108],
      [1.33, 7.89, 2.186, 0.123, 0.112],
      [1.55, 8.03, 2.3, 0.11, 0.085],
      [1.72, 8.19, 2.37, 0.08, 0.073],
      [1.77, 8.22, 2.37, 0.009, 0.006],
    ]),
    28,
    32,
    0,
  )
  // Raised arm, palm turned towards the bowed face.
  c.solid(
    limb([
      [2.09, 8.16, 1.83, 0.07, 0.1],
      [2.08, 8.29, 1.94, 0.395, 0.367],
      [1.94, 8.68, 2.24, 0.429, 0.413],
      [1.75, 9.08, 2.55, 0.389, 0.37],
      [1.55, 9.47, 2.76, 0.31, 0.304],
      [1.38, 9.85, 2.884, 0.257, 0.27],
      [1.29, 10.12, 2.97, 0.247, 0.217],
      [1.25, 10.22, 2.99, 0.161, 0.131],
    ]),
    28,
    32,
    1,
  )
  carveHand(c, q)
  return c.geometry()
}
