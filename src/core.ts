import type * as T from 'three'
export type Shot = [number, number, number, number, number, number, number]
export interface Frame {
  t: number
  dt: number // seconds, dt=0 on freeze
  p: T.Vector3
  dir: T.Vector3 // local camera, unit direction
  moving: boolean
  idle: number // seconds idle
  held: boolean
  click: boolean // E or LMB, click = rising edge
  active: boolean
  tour: boolean // active in this hall, tour auto
  done: boolean
  count: number // this hall discovered, total
  discover: () => void
  sound: (hz: number, duration: number, gain?: number, position?: T.Vector3) => void
}
export interface Exhibit {
  shots: Shot[]
  update: (f: Frame) => void
  hint?: (f: Frame) => string
  enter?: () => void
  leave?: () => void
  dispose?: () => void
  // constrain next camera point locally, return true when custom height applied, else engine sets y=1.65
  walk?: (next: T.Vector3, prev: T.Vector3) => boolean
}
export interface Hall {
  scene: T.Group
  id: number
  w: number
  d: number
  h: number
  q: number // quality 0..3, rebuild on change
  // creates 4 walls (±z with center doors), ceiling and floor. false omits surface
  shell: (opts?: {
    wall?: number | T.Material
    floor?: number | T.Material | false
    ceiling?: number | T.Material | false
    sides?: boolean
  }) => void
  concrete: (color: number, floor?: boolean) => T.MeshStandardMaterial
  box: (
    x: number,
    y: number,
    z: number,
    w: number,
    height: number,
    d: number,
    m: T.Material | number,
    bevel?: number,
  ) => T.Mesh
  block: (x: number, z: number, w: number, d: number) => void
  // main lights in addition to env. automatic shadow on directional light
  light: (
    sky: number,
    ground: number,
    ambientIntensity: number,
    sunColor: number,
    sunIntensity: number,
    sunPos: [number, number, number],
  ) => void
  fog: (color: number, density: number, environmentIntensity?: number) => void
  // realtime horizontal mirror + ripple shader, circle radius if supplied. optional footstep ripples
  pool: (
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
    color: number,
    radius?: number,
    footsteps?: boolean,
  ) => T.Mesh
}
