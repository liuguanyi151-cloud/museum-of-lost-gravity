import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { seed } from '../../art'

const { sin, cos, pow, PI, max, exp } = Math
type Sections = [number, number, number, number, number][]
const bell = (v: number) => exp(-v * v)

// Monotone station coordinates, with smooth zero-slope joins at extrema.
// Each station specifies breadth, back, keel and offset from the mean axis.
function station(table: Sections, z: number) {
  let k = 1
  while (k < table.length - 1 && z > table[k][0]) k++
  const j = k - 1,
    dz = table[k][0] - table[j][0]
  const f = T.MathUtils.clamp((z - table[j][0]) / dz, 0, 1)
  return [1, 2, 3, 4].map((i) => {
    const s = (a: number, b: number) => (table[b][i] - table[a][i]) / (table[b][0] - table[a][0])
    const mid = s(j, k),
      pre = j === 0 ? mid : s(j - 1, j),
      post = k === table.length - 1 ? mid : s(k, k + 1)
    const m = mid * pre > 0 ? (2 * mid * pre) / (mid + pre) : 0
    const n = mid * post > 0 ? (2 * mid * post) / (mid + post) : 0
    return (
      T.MathUtils.lerp(table[j][i], table[k][i], f * f * (3 - 2 * f)) +
      f * (1 - f) * dz * ((1 - f) * m - f * n)
    )
  })
}
interface Sample {
  x: number
  y: number
  z: number
  chalk: number
  occlude?: number
}

// UV for each point encodes local pigmentation and contact darkening.
function surface(uCount: number, vCount: number, fn: (u: number, v: number) => Sample) {
  const geom = new T.BufferGeometry(),
    p: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  for (let i = 0; i <= uCount; i++)
    for (let j = 0; j < vCount; j++) {
      const s = fn(i / uCount, (j / vCount) * 2 * PI)
      p.push(s.x, s.y, s.z)
      uv.push(s.chalk, s.occlude ?? 1)
      if (i === uCount) continue
      const a = i * vCount + j,
        b = i * vCount + ((j + 1) % vCount)
      idx.push(a, b, b + vCount, a, b + vCount, a + vCount)
    }
  geom.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geom.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geom.setIndex(idx)
  geom.computeVertexNormals()
  return geom
}

export function rorqual(q: number) {
  const rand = seed(822),
    detail = [0.56, 0.77, 1, 1.28][q]
  // z runs from peduncle to rostrum. Separate spans above and below the
  // lateral line allow the flat, wide head to join the deep throat pleats.
  const body: Sections = [
    [-12.8, 0.01, 0.02, 0.02, 0.11],
    [-12, 0.61, 0.26, 0.21, 0.09],
    [-10.4, 0.44, 0.67, 0.71, 0.02],
    [-9, 0.52, 0.96, 0.95, -0.12],
    [-7, 0.89, 1.28, 1.19, -0.04],
    [-5.3, 1.25, 1.63, 1.38, 0.07],
    [-4.3, 1.48, 1.92, 1.64, 0.09],
    [-1.2, 2.14, 2.39, 2.19, 0.08],
    [1.8, 2.55, 2.56, 2.51, 0.05],
    [3.9, 2.72, 2.49, 2.48, 0.05],
    [5.5, 2.64, 2.17, 2.32, 0.12],
    [6.4, 2.58, 1.77, 2.22, 0.11],
    [7.4, 2.4, 1.26, 2.07, 0.13],
    [9, 1.97, 0.97, 1.66, 0.12],
    [10.4, 1.51, 0.89, 1.15, 0.1],
    [11.45, 0.94, 0.76, 0.77, 0.12],
    [11.85, 0.51, 0.52, 0.58, 0.14],
    [12.05, 0.15, 0.15, 0.16, 0.16],
    [12.08, 0.01, 0.01, 0.01, 0.15],
  ]
  const flank = (z: number, a: number) => {
    const [w, top, bottom, height] = station(body, z)
    const x = cos(a),
      y = sin(a)
    const skull = T.MathUtils.smoothstep(z, 5, 8)
    const jawLine = (y - (0.06 + 0.34 * bell((z - 8.75) / 1.86))) * max(top, 0.72)
    const mouth = T.MathUtils.smoothstep(z, 5.65, 6.18) * bell(jawLine / 0.048)
    const lip = T.MathUtils.smoothstep(z, 6, 6.4) * bell((jawLine + 0.129) / 0.101)
    const throat =
      T.MathUtils.smoothstep(z, -2, 4) *
      (1 - T.MathUtils.smoothstep(z, 10, 12)) *
      (1 - T.MathUtils.smoothstep(y, -0.28, 0.012))
    const pleat = pow(0.5 + 0.5 * cos(a * 86 + sin(z) * 0.22), 3) * throat
    const ridge = 0.052 * bell(x / 0.118) * T.MathUtils.smoothstep(y, 0.62, 1) * skull
    const furrow = 0.26 * bell((z - 5.48) / 0.31) * bell((y - 0.026) / 0.132)
    const belly = 1 + lip * 0.032 - 0.049 * mouth - pleat * 0.014 - 0.021 * furrow
    const X = x * w * belly * (1 + 0.104 * skull * max(-y, 0))
    const Y = (y > 0 ? top : bottom) * y * belly + height + ridge
    const white = T.MathUtils.smoothstep(-y + 0.1 * sin(z * 1.1 + a * 8) + 0.038 * sin(20 * a), 0.22, 0.92)
    return { x: X, y: Y, z, chalk: 0.85 * white, occlude: 1 - mouth * 0.99 - pleat * 0.45 - furrow }
  }
  const parts: T.BufferGeometry[] = []
  parts[0] = surface(Math.floor(188 * detail), Math.floor(192 * detail), (u, a) =>
    flank(-12.8 + u * 24.88, a),
  )

  const pod = (
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number,
    chalk: number,
    shade: number,
  ) => {
    parts.push(
      surface(8, 12, (u, a) => ({
        x: x + rx * cos(a) * sin(u * PI),
        y: y + ry * sin(a) * sin(u * PI),
        z: z + rz * (0.001 + u * 0.998 - 0.5) * 2,
        chalk,
        occlude: shade,
      })),
    )
  }
  for (const side of [-1, 1]) {
    // The flukes are horizontal airfoils with swept, recurved tips,
    // a small central notch and a thin scalloped trailing edge.
    const fluke: Sections = [
      [0, 1.62, 1.48, 0.34, -0.03],
      [0.37, 1.39, 2.08, 0.37, 0],
      [1.52, 0.93, 2.17, 0.33, 0.09],
      [3.42, -0.19, 2.52, 0.19, 0.12],
      [4.48, -1.38, 2.81, 0.105, 0.28],
      [5.26, -2.94, 2.96, 0.012, 0.55],
    ]
    parts.push(
      surface(70, 24, (u, a) => {
        const span = u * 5.26
        const [front, back, h, lift] = station(fluke, span)
        return {
          x: side * span,
          y: lift + h * sin(a) * (1 + 0.45 * cos(a)),
          z:
            -11.7 +
            (front + back) * 0.5 * cos(a) +
            (front - back) * 0.5 +
            0.034 * sin(span * 26) * (1 - cos(a)),
          chalk: 0.93 * T.MathUtils.smoothstep(-sin(a), 0, 0.57) * (1 - u * 0.65),
        }
      }),
    )
    const wings: Sections = [
      [0, 1.12, 1.1, 0.65, -0.33],
      [0.19, 1.15, 0.95, 0.58, -0.85],
      [0.48, 0.95, 1.03, 0.32, -2.38],
      [0.7, 0.72, 0.74, 0.22, -3.64],
      [0.89, 0.39, 0.41, 0.1, -4.12],
      [1, 0.001, 0.001, 0.001, -4.16],
    ]
    parts.push(
      surface(98, 28, (u, a) => {
        const [front, back, h, drop] = station(wings, u)
        const finRidge = 0.139 * pow(0.5 + 0.5 * sin(67 * u + 3 * u * u), 1.6) * (1 - u) * max(cos(a), 0)
        const z =
          3.59 - 2.92 * u - 2.56 * u * u + (front + back) * 0.5 * cos(a) + (front - back) * 0.5 + finRidge
        return {
          x: side * (1.99 + 5.51 * u - 0.99 * u * u + 0.08 * (1 - u) * cos(a)),
          y: drop + h * sin(a) - 0.47 * front * u * cos(a),
          z,
          chalk: 0.13 + 0.78 * T.MathUtils.smoothstep(u + 0.18 * cos(a) - 0.26 * sin(a), 0.24, 0.73),
          occlude: 0.66 + 0.34 * u,
        }
      }),
    )
    // Small-set eyes, supraorbital folds and rows of tubercles.
    pod(side * 2.585, 0.16, 5.55, 0.087, 0.19, 0.39, 0, 0.26)
    pod(side * 2.63, 0.17, 5.55, 0.108, 0.113, 0.14, 0, 0.055)
    pod(side * 2.714, 0.2, 5.603, 0.024, 0.022, 0.025, 1, 0.95)
    pod(side * 2.57, 0.31, 5.56, 0.149, 0.084, 0.43, 0.06, 0.73)
    for (let i = 0; i < 14; i++) {
      const z = 7.38 + 0.313 * i,
        a = 0.68 + 0.082 * rand()
      const point = flank(z, a),
        r = 0.075 + rand() * 0.056
      pod(side * point.x, point.y - 0.022, z, r, r * 0.88, r * 1.7, 0.08, 1)
    }
    for (let i = 0; i < 18; i++) {
      const z = 9 + 0.16 * i,
        point = flank(z, -0.36 + 0.25 * rand()),
        r = 0.029 + rand() * 0.061
      pod(point.x * side, point.y, z, r, r * 0.82, r * 1.15, 0.36, 0.95)
    }
  }
  const dorsal: Sections = [
    [0, 1.6, 1.2, 0.39, 0],
    [0.43, 0.49, 0.71, 0.21, -0.17],
    [0.7, 0.26, 0.37, 0.137, -0.46],
    [1, 0.001, 0.001, 0.001, -1.11],
  ]
  parts.push(
    surface(32, 24, (u, a) => {
      const [front, back, w, sweep] = station(dorsal, u)
      return {
        x: w * sin(a),
        y: 1.62 + 1.46 * u,
        z: -4.38 + sweep + (front + back) * 0.5 * cos(a) + (front - back) * 0.5,
        chalk: 0.02,
      }
    }),
  )
  const geom = mergeGeometries(parts)!
  for (const part of parts) part.dispose()
  return geom
}

export const swim = /* glsl */ `
uniform float t;
varying vec3 pos, objectP, norm;
varying vec2 pigment;
void main(){
 vec3 p=position;
 float behind=clamp((8.-p.z)/20.,0.,1.2);
 float phase=1.11*t-behind*3.65;
 float amplitude=.065+1.64*behind*behind*behind;
 float dy=(-4.92*behind*behind*sin(phase)+amplitude*3.65*cos(phase))*.05;
 float yaw=.31*sin(.69*t+behind*3.3);
 p.y+=amplitude*sin(phase)-.024*p.z;
 p.z-=dy*p.y;
 p.x+=yaw*behind;
 float span=smoothstep(2.35,6.5,abs(p.x)) * smoothstep(-6.,-2.,p.z);
 float sweep=.72+.32*sin(.31*t);
 p.y+=sin(.91*t)*p.x*p.x*.018 + span*sweep*sin(.61*t+.19*p.x);
 p.z+=span*.35*cos(.61*t+.19*p.x);
 norm=normalize(mat3(modelMatrix)*vec3(normal.x-.036*p.x*sin(.91*t)*normal.y,normal.y+dy*normal.z,normal.z-dy*normal.y));
 objectP=position; pigment=uv;
 pos=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`
