import { fault } from './fault'
import * as T from 'three'
import { createNoise3D } from 'simplex-noise'
import { seed, art } from '../art'
import { stoneTex } from '../architecture/material'
const facets = [
  [0, 1, 0.14, 0.96],
  [0.17, -1, 0.12, 0.87],
  [1, 0.35, -0.18, 0.97],
  [-1, -0.26, 0.34, 1.05],
  [0.22, 0.08, 1, 0.94],
  [-0.08, 0.13, -1, 0.94],
  [-0.7, 0.59, 0.39, 0.94],
  [0.82, -0.65, 0.07, 1.1],
  [-0.62, -0.58, -0.72, 0.97],
  [0.68, 0.44, 0.73, 1.05],
  [-0.71, 0.3, -0.8, 0.98],
  [0.69, 0.39, -0.79, 1],
  [0.02, -0.54, 0.84, 0.94],
  [0.56, -0.38, -0.81, 0.94],
  [-0.54, 0.87, -0.23, 0.96],
  [0.43, 0.82, -0.23, 0.91],
  [-0.64, -0.44, 0.76, 1.02],
  [0.74, -0.38, 0.69, 0.97],
  [0.11, 0.64, 0.87, 0.98],
  [0, -0.85, -0.6, 1],
]
export function basalt(detail: number, variant = 0) {
  const geo = new T.IcosahedronGeometry(1, detail),
    attr = geo.attributes.position,
    noise = createNoise3D(seed(390 + variant))
  const p = new T.Vector3()
  for (let i = 0; i < attr.count; i++) {
    p.fromBufferAttribute(attr, i)
    const { x, y, z } = p
    // The convex fracture planes define mass first. Break their edges with faults on
    // three axes, preserving comparatively quiet expanses between erosion seams.
    let r = 1.28
    for (const [u, v, w, d] of facets) {
      const k = x * u + y * v + z * w
      if (k > 0.001) r = Math.min(r, d / k)
    }
    const vein = y + 0.32 * x - 0.17 * z
    const band = noise(x * 1.6, vein * 3.7, z * 1.6)
    const warp = noise(x * 3.3, vein * 4.8, z * 3.3)
    let v = 0.047 * band + 0.028 * warp,
      amp = 0.024,
      scale = 7
    for (let j = 0; j < 5; j++) {
      const n = noise((x + 0.024 * band) * scale, (vein * 1.63 + 0.056 * warp) * scale, z * scale)
      v += amp * (0.68 * n - 0.6 * Math.abs(n))
      amp *= 0.59
      scale *= 1.99
    }
    const joint = vein * 4.4 + 0.19 * warp
    const shear = Math.tanh(8 * Math.sin(joint * 2.1))
    v += 0.026 * shear - 0.051 * Math.exp(-26 * Math.abs(Math.sin(joint * 2.1)))
    p.multiplyScalar(r + v)
    p.y = p.y * 0.99 - 0.11 * x
    p.x *= 1.1
    p.z *= 0.974
    attr.setXYZ(i, p.x, p.y, p.z)
  }
  geo.computeVertexNormals()
  // Weld coincident samples on the subdivided icosahedron before shading.
  // A small fraction of the original face direction retains angular fissures.
  if (detail > 8) {
    const faces = geo.attributes.normal,
      shared = new Map<number, T.Vector3>()
    const key = (i: number) =>
      Math.round(attr.getX(i) * 16000) * 2 ** 32 +
      Math.round(attr.getY(i) * 16000) * 65536 +
      Math.round(attr.getZ(i) * 16000)
    for (let i = 0; i < attr.count; i++) {
      const k = key(i)
      if (!shared.has(k)) shared.set(k, new T.Vector3())
      shared.get(k)!.add(p.fromBufferAttribute(faces, i))
    }
    for (const n of shared.values()) n.normalize()
    for (let i = 0; i < attr.count; i++) {
      p.fromBufferAttribute(faces, i)
        .lerp(shared.get(key(i))!, 0.955)
        .normalize()
      faces.setXYZ(i, p.x, p.y, p.z)
    }
  }
  geo.computeBoundingBox()
  geo.center()
  return geo
}
export function rockMaterial() {
  const m = new T.MeshStandardMaterial({ color: art.basalt, roughness: 0.67, metalness: 0.16 })
  m.onBeforeCompile = (s) => {
    s.uniforms.stone = { value: stoneTex }
    s.vertexShader =
      'varying vec3 raw;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nraw=position;')
    s.fragmentShader =
      `uniform sampler2D stone;
    varying vec3 raw;
    float mineral(vec3 v){
      vec3 a=texture2D(stone,v.xy).rgb;
      vec3 b=texture2D(stone,v.yz).rgb;
      vec3 c=texture2D(stone,v.zx+v.y*.34).rgb;
      return (a.r+b.r+c.r)*.667+(a.b+b.b+c.b-1.5)*.26;
    }\n` +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
     vec3 p=raw*vec3(1.5,1.85,1.7);
     p.y+=p.x*.32+p.z*.24;
     float rock=mineral(p*.45),sand=mineral(p*2.5);
     float joint=p.y*5.9+mineral(p*.13)*1.11+rock*.14;
     float ore=abs(sin(joint))*.68+abs(sin(p.x*5.8+p.z*7.4+p.y*1.2+rock*.36))*.26;
     float vein=abs(sin((p.y+.026*rock)*26.+mineral(p*.13)*4.));
     float crack=(1.-smoothstep(.0,.13,vein))*smoothstep(.85,1.25,rock);
     // Broken bedding and inclusions remain visible on the directly lit shoulder.
     float chip=mineral(p*6.89);
     float bed=raw.y+.36*raw.x+.31*raw.z+.046*(rock-1.)+.013*(sand-1.);
     float veinlet=abs(bed-.11+.065*(mineral(p*.19)-1.));
     float inclusion=(1.-smoothstep(.0009,.006+fwidth(bed)*.46,veinlet))*smoothstep(.76,1.09,chip);
     float grit=abs(sand-1.)*.61+abs(chip-1.)*.91;
     float seam=1.-smoothstep(.006,.067,ore+grit*.13-.091);
     float glint=smoothstep(1.39,1.75,sand)*smoothstep(.99,1.39,chip);
     diffuseColor.rgb*=max(.05,.805+(rock-1.)*1.91+(sand-1.)*1.29-grit*.41-crack*.69-seam*.41)*mix(.12,1.,smoothstep(.05,.18,ore))+glint*.47;
     diffuseColor.rgb+=vec3(.171,.139,.092)*(inclusion+.018*rock);
    `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
     roughnessFactor=clamp(.72+(rock-1.)*.41-glint*.56,.14,.96);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
      vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);
      float ht=.0047*(rock+.86*sand-crack*.58-.27*seam)+.0017*chip;
      normal=normalize(normal+clamp((cross(vy,normal)*dFdx(ht)+cross(normal,vx)*dFdy(ht))/(length(cross(vx,vy))+.0000001),-.3,.3));`,
        )
  }
  return m
}
export function monolith(q: number) {
  const g = fault(q,facets),
    m = rockMaterial(),
    o = new T.Mesh(g, m)
  o.castShadow = o.receiveShadow = true
  return o
}
