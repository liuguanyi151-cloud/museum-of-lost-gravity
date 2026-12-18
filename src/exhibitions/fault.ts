import * as T from 'three'
import { createNoise3D } from 'simplex-noise'
import { seed } from '../art'
import { scheme } from '../study'

// A quarry cut. Each intact face is clipped against the other planes, then
// barycentrically sampled with shared edge displacements. Separate indices at
// seams keep sharp arrises while allowing weathering within each plane.
export function fault(q: number, faces: number[][]) {
  const shape = scheme('B'),
    blade = shape === 'A',
    standing = shape === 'C'
  const n = new T.Vector3(...(standing ? [1, -0.38, -0.41] : [0.39, 1, 0.31])).normalize()
  const boundaries = blade ? [-2, 2] : standing ? [-2, -0.37, -0.22, 0.41, 2] : [-2, -0.49, -0.39, 0.21, 0.56, 2]
  const shifts = blade ? [0] : standing ? [-0.13, -0.06, 0.03, 0.145] : [-0.095, -0.048, 0, 0.122, 0.15]
  const r = createNoise3D(seed(3274))
  const positions: number[] = [],
    breath: number[] = [],
    indices: number[] = []
  const res = [5, 9, 14, 21][q]
  const p = new T.Vector3()
  for (let k = 0; k < shifts.length; k++) {
    const gap = shifts[k]
    const list = faces.map(([x, y, z, d]) => new T.Plane(new T.Vector3(x, y, z), -d).normalize())
    list.push(new T.Plane(n.clone().negate(), boundaries[k]), new T.Plane(n.clone(), -boundaries[k + 1]))
    for (const f of list) {
      const a = f.normal,
        points: T.Vector3[] = []
      for (let i = 0; i < list.length; i++)
        for (let j = i + 1; j < list.length; j++) {
          const b = list[i].normal,
            c = list[j].normal
          const t = new T.Vector3().crossVectors(b, c),
            det = a.dot(t)
          if (Math.abs(det) < 0.00001) continue
          t.multiplyScalar(-f.constant)
            .addScaledVector(p.crossVectors(c, a), -list[i].constant)
            .addScaledVector(p.crossVectors(a, b), -list[j].constant)
            .divideScalar(det)
          if (list.every((m) => m.distanceToPoint(t) < 1e-5) && points.every((m) => m.distanceToSquared(t) > 1e-9))
            points.push(t)
        }
      if (points.length < 3) continue
      const center = points.reduce((s, v) => s.add(v), new T.Vector3()).divideScalar(points.length)
      const u = points[0].clone().sub(center).normalize(),
        v = a.clone().cross(u)
      const angle = (w: T.Vector3) => {
        p.subVectors(w, center)
        return Math.atan2(p.dot(v), p.dot(u))
      }
      points.sort((x, y) => angle(x) - angle(y))
      for (let l = 0; l < points.length; l++) {
        const b = points[l],
          c = points[(l + 1) % points.length]
        for (let i = 0; i <= res; i++)
          for (let j = 0; j <= res - i; j++) {
            p.copy(center)
              .multiplyScalar(1 - (i + j) / res)
              .addScaledVector(b, i / res)
              .addScaledVector(c, j / res)
            const { x, y, z } = p
            const h = 0.36 * x + y + 0.32 * z
            const field = r(x * 2, h * 2.8, z * 2)
            const step = Math.tanh(70 * (h - 0.1 + 0.08 * field))
            const flake =
              0.024 * field + 0.013 * r(x * 6, h * 13, z * 6) - 0.012 * Math.abs(r(x * 17, 31 * h, z * 17))
            const erosion = 0.018 * r(x * 1.7, y * 3.5, z * 2) - 0.021 * step + 0.008 * r(x * 13, h * 18, z * 8)
            p.multiplyScalar(1 + flake).addScaledVector(n, gap + erosion)
            p.x += 0.07 * step + 0.03 * field + 0.075 * y
            p.y += 0.035 * field + 0.023 * r(x * 3, h * 11, z * 2)
            p.z += 0.041 * field - 0.025 * step
            const idx = positions.length / 3
            positions.push(p.x * (blade ? 0.69 : 1.1), p.y * (blade ? 1.14 : 0.887), p.z * (blade ? 0.8 : 0.9))
            breath.push(gap * n.x, gap * n.y, gap * n.z)
            if (i + j < res) {
              const next = idx + res - i + 1
              indices.push(idx, next, idx + 1)
              if (i + j < res - 1) indices.push(idx + 1, next, next + 1)
            }
          }
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  g.center()
  g.computeBoundingBox()
  g.morphTargetsRelative = true
  g.morphAttributes.position = [new T.Float32BufferAttribute(breath, 3)]
  return g
}
