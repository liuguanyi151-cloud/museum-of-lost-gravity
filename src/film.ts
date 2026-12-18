import * as T from 'three'
import type { Shot } from './core'
import { World, smooth } from './world'
import { monolith } from './exhibitions/rock'
type V = [number, number, number]
// Every track carries a different relation to its horizon. End frames are
// held in the second render target for a short optical overlap.
const tracks: [V[], V[], number, number][] = [
  [
    // trace the edge of the basin before tracking up the separated seam
    [
      [15, 0.73, 11],
      [11.6, 1, 13],
      [7, 2, 12],
      [3.7, 4.4, 10.7],
      [0.7, 5.1, 8.1],
    ],
    [
      [-4.4, 10, -3],
      [-1, 5, 0],
      [-1.1, 4.94, 0],
      [-0.7, 5.8, 0],
    ],
    76,
    54,
  ],
  [
    // drift between the currents then follow the orbit from its edge
    [
      [-6.1, 4.6, 20],
      [-2, 3.1, 16],
      [1, 2.75, 9],
      [2, 2.35, 2],
      [6, 3.5, -10.9],
    ],
    [
      [-0.2, 6.5, 0.2],
      [2.1, 6.8, 0.8],
      [1, 5.7, -4],
      [-3, 5.1, -4],
      [-4, 6, 1],
    ],
    59,
    69,
  ],
  [
    // the whale rises from the back of the visible swell
    [
      [-10.5, 0.68, -19],
      [-11, 1.5, -11],
      [-10.5, 2, -3],
      [-7.2, 3.8, 5],
      [-2.55, 6.4, 10.4],
    ],
    [
      [7.5, 9, -2],
      [10, 8.7, 1],
      [12, 9.2, 3],
      [11.5, 10.4, 11.5],
    ],
    68,
    46,
  ],
  [
    // follow the broken stair line from foot to top
    [
      [2.7, 1.55, 5.1],
      [4.1, 2, 7.7],
      [5.7, 5.2, 11.1],
      [6.5, 9, 15],
      [5.8, 15.3, 15.4],
    ],
    [
      [-2, 2.7, -3],
      [-4, 6.3, -2],
      [-6.2, 10.4, -1],
      [-3.6, 13.65, -2],
    ],
    53,
    71,
  ],
  [
    // growth, attraction and return seen in the reflection
    [
      [-6.3, 2.45, 16.76],
      [-4, 2.12, 14.93],
      [1.8, 2.05, 9.84],
      [6, 3.7, 9.36],
      [9.8, 7.7, 12.8],
    ],
    [
      [0, 9.8, 0],
      [0, 8.7, 0],
      [1, 5.9, 0],
      [0, 8.4, 0.5],
    ],
    65,
    72,
  ],
  [
    // climb from a single moving highlight into the arrested rain
    [
      [-2.6, 0.58, 5.1],
      [-1.7, 0.87, 4.8],
      [-0.7, 1.65, 4],
      [0.04, 2.5, 1],
      [0.84, 3, -3],
    ],
    [
      [-1.7, 0.52, -8],
      [0, 1, -14],
      [0, 2, -11],
      [-2.6, 16.5, -10],
    ],
    42,
    68,
  ],
  [
    // the gaze, the hand, then the distance between the viewer and the fragments
    [
      [-5.6, 8, 9.62],
      [-4.5, 9.4, 8.2],
      [-3.45, 8.7, 9],
      [0.1, 6.3, 12],
      [5.6, 3.1, 17.1],
    ],
    [
      [0.15, 10.76, 1.65],
      [0.5, 11.14, 1.4],
      [0.24, 9.95, 1],
      [0, 7.6, 0],
    ],
    41,
    53,
  ],
  [
    // approach the eclipse off-axis and cross the lens on its normal
    [
      [-12, 0.82, 35.1],
      [-7.3, 2.4, 31],
      [-2.4, 4.15, 24],
      [0.6, 7, 12],
      [0, 7.45, 0],
    ],
    [
      [0.8, 13.1, 0],
      [0.9, 15.5, 0],
      [0.5, 12, -2],
      [0, 13, -35],
    ],
    60,
    75,
  ],
]
const curves = tracks.map((tr) =>
  tr.slice(0, 2).map((ps) => new T.CatmullRomCurve3((ps as V[]).map((p) => new T.Vector3(...p)))),
)
export const duration = 140
const cubic = (x: number) => x * x * (3 - 2 * x)
export class Film {
  time = 0
  paused = false
  travel = false
  start = new T.Vector3()
  private rock = monolith(2)
  private lamp = new T.PointLight(0xffecd5, 170, 34, 1.8)
  constructor(public w: World) {}
  begin() {
    this.w.view.hasEdit = false
    this.time = 0
    this.paused = this.travel = false
    this.frame(0)
  }
  frame(time: number) {
    this.time = time
    const w = this.w,
      local = (time % 14) / 14,
      i = Math.floor(time / 14)
    if (time >= 128) {
      // A twelve-second afterimage. Only the film can enter this room without
      // discoveries. The interactive passage still closes in the entrance hall.
      const t = time - 128,
        settle = smooth(t, 0, 4.92),
        land = smooth(t, 6.2, 8.63),
        retreat = smooth(t, 8.25, 12)
      const y = 1.39 - 1.305 * Math.min(1, (Math.max(0, t - 6) / 1.64) ** 2)
      const a: Shot = [
        0.48 - 0.79 * settle + 0.39 * land,
        1.366 - 0.72 * settle - 0.436 * land,
        0.48 + 1.62 * settle - 1.32 * land + 0.62 * retreat,
        0,
        y - 0.564 * settle * (1 - smooth(t, 5.8, 7.59)) + 0.039 * land,
        0,
        31 + 24 * settle - 11 * land,
      ]
      w.go(8, a)
      w.time = t
      w.view.u.iris.value = 0.18 * (1 - settle)
      w.view.u.focus.value = Math.hypot(a[0], a[1] - y, a[2])
      w.view.u.blend.value = w.view.hasEdit ? 1 - smooth(t, 0, 0.89) : 0
      return
    }
    if (i >= 8) {
      if (!this.travel) {
        w.go(7, [0, 7.45, 0, 0, 13, -35, 75])
        this.cross()
      }
      this.passage(time - 112, true)
      return
    }
    const k = 0.19 * local + 0.81 * cubic(local),
      p = curves[i][0].getPoint(k),
      a = curves[i][1].getPoint(k)
    const fov = T.MathUtils.lerp(tracks[i][2], tracks[i][3], k)
    w.go(i, [p.x, p.y, p.z, a.x, a.y, a.z, fov])
    w.time = local * 14 + 2
    w.held = w.time > 5 && w.time < 12
    w.click = w.time >= 5.6 && w.time < 5.67
    const u = w.view.u
    u.iris.value = [0.58, 0.41, 0.65, 0.29, 0.46, 0.53, 0.31, 0.48][i] * (1 - smooth(local, 0, 0.53))
    u.focus.value = T.MathUtils.lerp([9, 4, 8, 5, 6, 1.8, 3.6, 11][i], p.distanceTo(a), smooth(local, 0, 0.46))
    w.view.captureEdit = i < 7 && local > 0.986
    u.blend.value = i > 0 && w.view.hasEdit ? 1 - smooth(local, 0, 0.041) : 0
  }
  cross() {
    this.travel = true
    this.start.copy(this.w.pos)
    this.start.z = 0
    const scene = this.w.current.scene
    scene.add(this.rock, this.lamp)
    this.rock.scale.setScalar(3.78)
  }
  end() {
    this.rock.removeFromParent()
    this.lamp.removeFromParent()
    this.travel = false
    this.w.view.u.blend.value = 0
    this.w.view.u.fade.value = this.w.view.u.iris.value = 0
  }
  passage(t: number, tour = false) {
    const w = this.w,
      c = w.view.camera,
      u = w.view.u
    const move = smooth(t, 0, 6),
      lock = smooth(t, 6, 12),
      fall = smooth(t, 11.9, 16)
    w.time = 16 + t
    w.view.captureEdit = (t > 11.66 && t < 11.9) || (tour && t > 15.78)
    if (t < 11.9) {
      w.select(7)
      w.pos.set(
        this.start.x * (1 - move) + Math.sin(t * 0.59) * move * 5 * (1 - lock),
        this.start.y + 8 * move - 3 * lock,
        -19 * move - 5 * lock,
      )
      const target = new T.Vector3(
        18 * Math.sin(t * 0.54) * move * (1 - lock),
        13 + move * 9 - 10 * lock,
        -35 - 12 * lock,
      )
      c.position.copy(w.pos)
      c.lookAt(target)
      c.rotateZ(0.135 * Math.sin(t * 0.71) * move * (1 - lock))
      this.rock.position.set(0, 12.45, -52 + 20.5 * smooth(t, 4.9, 11.8))
      this.rock.rotation.y = 0.37 + w.time * 0.016 + 0.105
      this.rock.morphTargetInfluences![0] = 0.344 + 0.13 * (1 + Math.sin(0.28 * w.time))
      this.rock.visible = t > 3
      this.rock.scale.setScalar(3.78 * smooth(t, 3, 6))
      this.lamp.position.copy(this.rock.position).add(new T.Vector3(-5.4, 7, 4.9))
      this.lamp.intensity = 246 * smooth(t, 4.2, 10.6)
      c.fov = 75 + 22 * move - 45 * lock
      c.updateProjectionMatrix()
    } else {
      this.rock.removeFromParent()
      this.lamp.removeFromParent()
      const a: Shot = [
        -0.72 + (tour ? 10.8 : 0.72) * fall,
        6.07 - 4.42 * fall,
        7.79 + (tour ? 7.3 : 10.21) * fall,
        -0.72 + (tour ? 0 : 0.72) * fall,
        6.07 - 1.12 * fall,
        0.29 * (1 - fall),
        52 + 6 * fall,
      ]
      w.go(0, a)
    }
    u.blend.value = t >= 11.9 && w.view.hasEdit ? 1 - smooth(t, 11.9, 12.38) : 0
    u.fade.value = 0
    u.iris.value = 0
  }
}
