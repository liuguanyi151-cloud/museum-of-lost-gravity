// Surface nets over a narrow field of tapered bones. Dimensions in metres.
// A different fillet at the metacarpals and phalanges preserves the spaces
// between the fingertips without a hard join at the heel of the hand.
type Knot = [number, number, number, number]
type Target = { positions: number[]; normals: number[]; faces: number[]; origins: number[]; shades: number[] }

export function carveHand(c: Target, q: number) {
  const step = [0.031, 0.022, 0.016, 0.013][q]
  const x0 = 0.1,
    y0 = 9.62,
    z0 = 2.19
  const nx = Math.ceil(1.77 / step),
    ny = Math.ceil(2.37 / step),
    nz = Math.ceil(1.33 / step)
  const plane = nx * ny,
    n = plane * nz
  const field = new Float32Array(n).fill(1)
  function bone([x, y, z, w]: Knot, [X, Y, Z, W]: Knot, k: number, depth = 1) {
    const margin = Math.max(w, W) + k + step * 4
    const dx = X - x,
      dy = Y - y,
      dz = (Z - z) / depth
    const inv = 1 / (dx * dx + dy * dy + dz * dz)
    const lo = (a: number, b: number, p: number) =>
      Math.max(0, Math.floor((Math.min(a, b) - margin - p) / step))
    const hi = (a: number, b: number, p: number, u: number) =>
      Math.min(u, Math.ceil((Math.max(a, b) + margin - p) / step))
    const startX = lo(x, X, x0),
      startY = lo(y, Y, y0),
      startZ = lo(z, Z, z0)
    const endX = hi(x, X, x0, nx),
      endY = hi(y, Y, y0, ny),
      endZ = hi(z, Z, z0, nz)
    for (let iz = startZ; iz < endZ; iz++)
      for (let iy = startY; iy < endY; iy++) {
        const a = y0 + iy * step - y,
          b = (z0 + iz * step - z) / depth
        let idx = iz * plane + iy * nx + startX
        for (let ix = startX; ix < endX; ix++, idx++) {
          const r = x0 + ix * step - x
          const t = Math.min(1, Math.max(0, (r * dx + a * dy + b * dz) * inv))
          const d = Math.hypot(r - t * dx, a - t * dy, b - t * dz) - w - t * (W - w)
          const old = field[idx],
            fillet = Math.max(0, k - Math.abs(old - d))
          field[idx] = Math.min(old, d) - (fillet * fillet * 0.25) / k
        }
      }
  }
  bone([1.322, 10.015, 2.94, 0.202], [1.151, 10.341, 2.985, 0.267], 0.061, 0.774)
  bone([1.151, 10.34, 2.985, 0.261], [1.039, 10.536, 3.015, 0.279], 0.095, 0.604)
  bone([0.802, 10.51, 2.987, 0.142], [1.207, 10.68, 3.013, 0.148], 0.107, 0.88)
  // Thenar eminence and thumb. Its palmar pad curls in towards the index.
  bone([1.22, 10.266, 2.913, 0.16], [1.44, 10.482, 2.783, 0.118], 0.096)
  bone([1.44, 10.482, 2.783, 0.118], [1.469, 10.71, 2.669, 0.094], 0.034)
  bone([1.469, 10.71, 2.669, 0.094], [1.417, 10.88, 2.577, 0.086], 0.027)
  bone([1.417, 10.88, 2.577, 0.086], [1.304, 11.002, 2.53, 0.078], 0.017)
  for (let i = 0; i < 4; i++) {
    const x = 0.67 + 0.169 * i,
      y = 10.626 + 0.072 * i,
      z = 3.03 - 0.027 * Math.abs(i - 1.35)
    const l = [0.485, 0.709, 0.847, 0.818][i],
      w = [0.069, 0.078, 0.086, 0.083][i]
    const dx = (i - 1.5) * 0.078 - 0.28,
      dz = [-0.515, -0.456, -0.39, -0.234][i]
    const root: Knot = [x, y, z, w * 1.17]
    const mid: Knot = [x + dx * 0.48, y + l * 0.509, z + dz * 0.091, w * 1.014]
    const last: Knot = [x + dx * 0.805, y + l * 0.785, z + dz * 0.5, w * 0.867]
    const tip: Knot = [x + dx, y + l, z + dz, w * 0.76]
    bone([x * 0.73 + 0.451, 10.356, 3.029, 0.105], root, 0.086)
    bone(root, [x + dx * 0.283, y + l * 0.34, z + dz * 0.041, w * 0.88], 0.049)
    bone([x + dx * 0.283, y + l * 0.34, z + dz * 0.041, w * 0.871], mid, 0.012)
    bone(mid, last, 0.017, 0.94)
    bone(last, tip, 0.012, 0.96)
  }
  // One vertex per sign-changing cell, at the mean of all edge intersections.
  const ids = new Int32Array(n).fill(-1)
  const offsets = [1, nx, plane]
  const corners = [0, 1, nx, nx + 1, plane, plane + 1, plane + nx, plane + nx + 1]
  const faces = c.faces
  for (let iz = 1; iz < nz - 2; iz++)
    for (let iy = 1; iy < ny - 2; iy++)
      for (let ix = 1; ix < nx - 2; ix++) {
        const k = ix + iy * nx + iz * plane
        if (Math.abs(field[k]) > step * 3.6) continue
        let count = 0,
          x = 0,
          y = 0,
          z = 0,
          gx = 0,
          gy = 0,
          gz = 0
        for (let j = 0; j < 8; j++) {
          const p = k + corners[j],
            d = field[p]
          for (let a = 0; a < 3; a++)
            if (!(j & (1 << a))) {
              const u = p + offsets[a],
                e = field[u]
              if (d < 0 === e < 0) continue
              const f = d / (d - e)
              x += (j & 1) + (a === 0 ? f : 0)
              y += ((j >> 1) & 1) + (a === 1 ? f : 0)
              z += (j >> 2) + (a === 2 ? f : 0)
              gx += (field[p + 1] - field[p - 1]) * (1 - f) + (field[u + 1] - field[u - 1]) * f
              gy += (field[p + nx] - field[p - nx]) * (1 - f) + (field[u + nx] - field[u - nx]) * f
              gz +=
                (field[p + plane] - field[p - plane]) * (1 - f) + (field[u + plane] - field[u - plane]) * f
              count++
            }
        }
        if (!count) continue
        const id = (ids[k] = c.positions.length / 3),
          len = Math.hypot(gx, gy, gz) || 1
        c.positions.push(
          x0 + step * (ix + x / count),
          y0 + step * (iy + y / count),
          z0 + step * (iz + z / count),
        )
        c.normals.push(gx / len, gy / len, gz / len)
        c.origins.push(0, 12, 1, 0.4)
        c.shades.push(1, 1)
        for (let a = 0; a < 3; a++) {
          const inside = field[k] < 0
          if (field[k + offsets[a]] < 0 === inside) continue
          const u = offsets[(a + (inside ? 1 : 2)) % 3],
            v = offsets[(a + (inside ? 2 : 1)) % 3]
          const b = ids[k - u],
            d = ids[k - v],
            m = ids[k - u - v]
          if (b >= 0 && d >= 0 && m >= 0) faces.push(id, b, m, m, d, id)
        }
      }
}
