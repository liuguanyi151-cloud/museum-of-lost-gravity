import * as T from 'three'
import { createNoise2D } from 'simplex-noise'
import { seed } from '../art'
function plaster() {
  const n = 512,
    b = new Uint8Array(4 * n * n),
    r = seed(10),
    noise = createNoise2D(r)
  // Seamless mineral aggregate, porosity, capillary streaks
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const u = i / n,
        v = j / n,
        k = (i + j * n) * 4
      function tile(a: number, s = 1) {
        let x = u * a,
          y = v * a * s
        return (
          (noise(x, y) * (1 - u) + noise(x - a, y) * u) * (1 - v) +
          (noise(x, y - a * s) * (1 - u) + noise(x - a, y - a * s) * u) * v
        )
      }
      b[k] = 124 + tile(4) * 52 + tile(11) * 29 + tile(25) * 22 + tile(60) * 18 + tile(127) * 17
      b[k + 1] = 130 + tile(35, 0.13) * 45 + tile(192, 0.125) * 24
      b[k + 2] = r() < 0.015 ? 4 : 80 + r() * 150
      b[k + 3] = 255
    }
  const t = new T.DataTexture(b, n, n)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.generateMipmaps = true
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipMapLinearFilter
  t.needsUpdate = true
  return t
}
export const stoneTex = plaster()
export function concrete(color: number, floor = false) {
  const m = new T.MeshStandardMaterial({ color, roughness: floor ? 0.54 : 0.84 })
  m.customProgramCacheKey = () => (floor ? 'paving' : 'cement')
  m.onBeforeCompile = (s) => {
    s.uniforms.stone = { value: stoneTex }
    s.vertexShader =
      'varying vec3 cp; varying vec3 cn;\n' +
      s.vertexShader.replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
   cp=(modelMatrix*vec4(transformed,1.)).xyz; cn=mat3(modelMatrix)*normal;`,
      )
    s.fragmentShader =
      'varying vec3 cp; varying vec3 cn; uniform sampler2D stone;\n' +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
   vec3 ac=abs(normalize(cn));
   vec2 st=ac.y>.7?cp.xz:vec2(ac.z>.707?cp.x:cp.z,cp.y);
   vec3 agg=texture2D(stone,st*.318).rgb;
   vec3 fine=texture2D(stone,st*1.14).rgb;
   float cloud=texture2D(stone,st*.063).r;
   float bleach=texture2D(stone,st*vec2(.101,.016)+vec2(0.,cloud*.08)).g;
   float porosity=texture2D(stone,st*.75+cloud*.019).b;
   vec2 spacing=${floor ? 'vec2(2.4,2.4)' : 'vec2(2.4,1.2)'};
   vec2 cell=(st+vec2(1.2,0.))/spacing;
   vec2 edge=(.5-abs(fract(cell)-.5))*spacing;
   float seam=min(edge.x,edge.y);
   float width=max(.001,length(fwidth(st))*.39);
   float lightness=1.+dot(agg-.5,vec3(.29,.14,.19))+dot(fine-.5,vec3(.15,.04,.24))+(cloud-.5)*.43;
   lightness+=.065*(fract(sin(dot(floor(cell),vec2(21.37,57.19)))*145.51)-.5);
   lightness-=.68*(1.-smoothstep(.0,.006+width,seam))*.019/(.019+width);
   lightness+=.11*(1.-smoothstep(.0,.004+width,abs(seam-.009)))*.01/(width+.01);
   ${
     floor
       ? ''
       : `
    vec2 uv=fract(cell*2.)-.5;
    uv.y=fract(cell.y+.5)-.5;
    uv.y=abs(uv.y)-.226;
    float bolt=length(uv*1.2);
    lightness-=(.6-.25*uv.y/.02)*(1.-smoothstep(.016-width,.021+width,bolt))*.021/(width+.021);
    lightness-=.18*exp(-bolt*26.);
    lightness*=.71+.29*smoothstep(0.,.8,abs(cp.y));
   `
   }
   float aggregate=(agg.r-.5)*.44+(bleach-.5)*.4+(cloud-.5)*.21;
   float pores=1.-smoothstep(.06,.36,porosity);
   diffuseColor.rgb*=max(.08,lightness+.28*aggregate-.38*pores)*mix(vec3(.925,.975,1.04),vec3(1.08,1.022,.955),clamp(aggregate*2.7+.5,0.,1.));
   diffuseColor.rgb*=mix(.48,1.,smoothstep(0.,.12+.16*cloud,abs(cp.y))+0.)+(ac.y>.9&&abs(cp.y)<.015?.52:0.);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
           float relief=(agg.r*.55+fine.b*.24+.14*bleach-.78*pores)*.00125;
           vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
           vec3 slope=(cross(dy,normal)*dFdx(relief)+cross(normal,dx)*dFdy(relief));
           normal=normalize(normal+clamp(slope/(length(cross(dx,dy))+1e-8),-.15,.15));`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.28*(agg.r-.5)+.14*(cloud-.5),.08,1.);`,
        )
  }
  return m
}
export function studio() {
  const w = 512,
    h = 256,
    data = new Float32Array(w * h * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const a = x / w,
        b = y / h,
        k = (x + w * y) * 4
      let v = 0.012 + Math.pow(Math.max(0, b - 0.48) * 2, 2) * 0.67
      if (b > 0.48 && b < 0.51) v = 0.36
      for (const [cx, cy, wx, wy, power] of [
        [0.1, 0.66, 0.072, 0.14, 4],
        [0.42, 0.7, 0.018, 0.2, 7],
        [0.51, 0.7, 0.009, 0.2, 3],
        [0.74, 0.58, 0.08, 0.022, 4],
        [0.88, 0.72, 0.022, 0.17, 2],
        [0.5, 0.91, 0.5, 0.035, 5],
        [0.22, 0.3, 0.14, 0.08, 0.09],
      ]) {
        if (Math.abs(a - cx) < wx && Math.abs(b - cy) < wy) v = power
      }
      data.set([v * (b > 0.58 ? 1 : 0.89), v * 0.99, v * (b > 0.58 ? 0.93 : 1.08), 1], k)
    }
  const t = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType)
  t.mapping = T.EquirectangularReflectionMapping
  t.needsUpdate = true
  return t
}
