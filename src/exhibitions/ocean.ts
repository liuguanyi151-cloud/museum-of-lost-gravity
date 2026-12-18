import { causticPixels, modelGeometry } from '../atelier'
import * as T from 'three'
import type { Exhibit, Hall } from '../core'
import { seed } from '../art'
import { irradiance, lightFunctions, depths, skin, interfaceVertex, interfaceFragment } from './ocean/light'
import { rorqual, swim } from './ocean/whale'

function marineSnow(q: number, t: { value: number }) {
  const r = seed(441)
  const points = new T.BufferGeometry()
  const attr = new Float32Array([3600, 7600, 14300, 21400][q] * 3)
  for (let i = 0; i < attr.length; i += 3) attr.set([4.23 + r() * 18, r() * 34, r() * 69 - 34.5], i)
  points.setAttribute('position', new T.BufferAttribute(attr, 3))
  const cloud = new T.Points(
    points,
    new T.ShaderMaterial({
      uniforms: { t },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: /* glsl */ `
   uniform float t;
   varying float bubble,alpha;
   void main(){
     vec3 p=position;
     float seed=fract(position.y*3.81);
     bubble=step(.978,seed);
     p.y=mod(p.y+t*(.052+.072*seed+bubble*.7),34.);
     p.x+=.19*cos(.41*t+p.y);
     p.z+=.36*sin(.57*t+p.x)+.18*sin(t*.27+p.y);
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp((10.+seed*16.+bubble*27.)/max(.1,-mv.z),1.,18.);
     alpha=(.058+seed*.47)*smoothstep(0.,.5,p.y)*(1.-smoothstep(15.,25.,p.x));
   }`,
      fragmentShader: /* glsl */ `
   varying float bubble,alpha;
   void main(){
     float d=length(gl_PointCoord-.5)*2.;
     float value=mix(1.-smoothstep(0.,1.,d),smoothstep(.37,.81,d)*(1.-smoothstep(.82,1.,d)),bubble);
     gl_FragColor=vec4(.34,.74,.78,alpha*value);
   }`,
    }),
  )
  return cloud
}

function shoal(t: { value: number }) {
  const random = seed(553)
  const geom = new T.InstancedBufferGeometry()
  geom.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [
        0, 0, 0.56, 0, 0.131, 0.23, 0, 0.05, -0.28, 0, -0.11, 0.16, 0, -0.026, -0.28, 0, 0.16, -0.53, 0,
        -0.14, -0.53, 0.062, 0.0, 0.07, -0.062, 0.0, 0.07,
      ],
      3,
    ),
  )
  geom.setIndex([
    0, 1, 7, 1, 2, 7, 2, 4, 7, 4, 3, 7, 3, 0, 7, 0, 8, 1, 1, 8, 2, 2, 8, 4, 4, 8, 3, 3, 8, 0, 2, 5, 6, 4, 2,
    6,
  ])
  const arr = new Float32Array(4 * 475)
  for (let i = 0; i < arr.length; i += 4) {
    const angle = random() * 6.283,
      radius = Math.sqrt(random()),
      a = i < arr.length * 0.61
    arr.set(
      [
        18 + radius * Math.cos(angle) * 4,
        (a ? 21.55 : 7.6) + radius * Math.sin(angle) * (a ? 1.41 : 1.1),
        (a ? -22 : 14) + random() * (a ? 21 : 15),
        0.22 + random() * 0.64,
      ],
      i,
    )
  }
  geom.setAttribute('fish', new T.InstancedBufferAttribute(arr, 4))
  geom.instanceCount = arr.length / 4
  const school = new T.Mesh(
    geom,
    new T.ShaderMaterial({
      uniforms: { t },
      side: T.DoubleSide,
      vertexShader: /* glsl */ `
     uniform float t;
     attribute vec4 fish;
     varying float mask;
     void main(){
       vec3 p=position*fish.w;
       p.x+=.14*sin(t*6.+fish.z+position.z*6.)*(1.-smoothstep(-.6,.1,position.z));
       p.z=fish.y>10.?p.z:-p.z;
       float s=mod(fish.z+43.+(fish.y>10.?1.:-1.)*(t-8.)*.83,72.)-36.;
       p.z+=s;
       p.y+=fish.y+1.76*sin(.26*s-.27*t)+.56*cos(.84*t+fish.x);
       p.x+=fish.x+2.*sin(.18*s+t*.15);
       mask=(.37+.67*(p.x-12.)/12.)*(p.y>10.?1.:.3);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,
      fragmentShader: /* glsl */ `
     varying float mask;
     void main(){gl_FragColor=vec4(vec3(.031,.158,.172)*mask,1.);}`,
    }),
  )
  school.frustumCulled = false
  return school
}

export default function build(h: Hall): Exhibit {
  const map = irradiance(causticPixels())
  const t = { value: 0 },
    origin = { value: h.scene.position.z },
    ripple = { value: map }
  const whale = { value: new T.Vector3(12, 9, 0) },
    watcher = { value: new T.Vector3() }
  const uniforms = { t, origin, ripple, whale, watcher }
  function drenched(color: number, floor = false) {
    const mat = h.concrete(color, floor)
    const base = mat.onBeforeCompile.bind(mat)
    mat.onBeforeCompile = (s, r) => {
      base(s, r)
      Object.assign(s.uniforms, uniforms)
      s.fragmentShader =
        lightFunctions +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
      vec3 shore=local(cp);
      float aperture=exp(-.075*(shore.x+17.)*(shore.x+17.))*smoothstep(.65,1.4,abs(mod(shore.z+5.25,10.5)-5.25));
      outgoingLight+=vec3(.046,.068,.08)*aperture*max(0.,cn.y);
      vec2 causticUV=vec2(shore.z,shore.x)+vec2(.16,.71)*shore.y;
      if(abs(cn.z)>.5)causticUV=shore.xy;
      float highlights=lace(causticUV*vec2(.104,.059)+.027*(agg.rg-.5));
      float tide=beams(shore+vec3(0.,7.,0.));
      float falloff=exp(-abs(shore.x-3.)*.12)*(1.-smoothstep(28.,39.,abs(shore.z)));
      outgoingLight+=vec3(.032,.17,.178)*(.02+.71*highlights*highlights+.19*tide)*(.044+.956*falloff)*(.45+.95*tide)*max(.23,lightness);
      float current=3.9-3.6*exp(-.0048*pow(abs(shore.z-4.),2.))+.57*cos(.225*shore.z+.29*t);
      float caustic=exp(-.18*abs(shore.x-current))*smoothstep(-36.,-25.,-abs(shore.z));
      outgoingLight+=vec3(.018,.093,.109)*caustic*(.26+.74*tide)*smoothstep(.15,.96,cn.y);
      outgoingLight+=vec3(.022,.08,.074)*smoothstep(1.,12.,shore.x)*exp(-.61*shore.y)*(.12+highlights);
      outgoingLight+=vec3(.014,.028,.032)*pow(max(0.,cn.x),2.)*(.38+tide)*exp(-abs(shore.y-6.)*.15);
      #include <opaque_fragment>`,
        )
    }
    mat.customProgramCacheKey = () => (floor ? 'caustics-floor' : 'caustics-wall')
    return mat
  }
  const masonry = drenched(0x75736f),
    basalt = drenched(0x24333a, true)
  h.shell({ wall: masonry, ceiling: 0x242828, floor: basalt })
  h.light(0xb4d2e0, 0x467581, 0.41, 0x97cadd, 0.89, [12, 32, 13])
  h.fog(0x112733, 0.011, 0.13)
  // A recessed peristyle on the dry bank, folded behind two deep lintels.
  for (let i = -3; i <= 3; i++) {
    h.box(-18.9, 17.65, i * 10.5, 5.7, 35.3, 1.78, masonry, 0.05)
    h.box(-15.87, 5.69, i * 10.5, 1.18, 11.38, 1.14, masonry, 0.035)
    h.box(-15.22, 5.69, i * 10.5, 1.18, 11.38, 0.62, masonry, 0.035)
    h.block(-18.25, i * 10.5, 7.25, 1.78)
  }
  for (const side of [-1, 1]) {
    const x = -24.94
    h.box(x, 8.65, side * 16.25, 0.12, 1.27, 32.5, new T.MeshBasicMaterial({ color: 0x829492 }), 0.014)
  }
  for (let k = 0; k < 6; k++) {
    const z = -26.25 + k * 10.5
    h.box(-20.74, 0.26, z, 1.52, 0.52, 8.74, masonry, 0.033)
    h.block(-20.74, z, 1.52, 8.74)
    h.box(-20.85, 2.24, z, 1.11, 3.6, 8.74, masonry, 0.018)
    h.block(-20.85, z, 1.11, 8.74)
    h.box(-20.74, 6.67, z, 1.52, 2.49, 8.74, masonry, 0.032)
    h.box(-20.77, 4.14, z, 1.29, 0.22, 8.74, basalt, 0.015)
    h.box(-20.06, 0.27, z, 0.69, 0.54, 8.74, masonry, 0.017)
    h.block(-20.06, z, 0.69, 8.74)
    for (const s of [-1, 1]) h.box(-15.51, 10.84, z + s * 4.58, 2, 1.16, 0.6, masonry, 0.032)
  }
  for (let j = -3; j <= 3; j++) {
    h.box(-15.07, 0.13, 10.5 * j, 1.04, 0.26, 0.87, basalt, 0.027)
    h.box(-14.8, 20.55, j * 10.5, 2.72, 14.23, 1.34, masonry, 0.042)
    h.box(-14.8, 31.47, j * 10.5, 2.72, 7.82, 1.34, masonry, 0.042)
  }
  h.box(-18, 35.8, 0, 14, 1.08, 76, masonry, 0.05)
  h.box(-17.35, 11.85, 0, 15.3, 0.94, 76, masonry, 0.04)
  h.box(-16.94, 12.85, 0, 14.46, 1.2, 76, masonry, 0.033)
  h.block(14, 0, 21.9, 76)
  // The second scene contains real geometry in the same world coordinates.
  // Render from the visitor's optical centre before sampling the distorted image.
  const wet = new T.Scene()
  wet.position.z = origin.value
  const depth = new T.Mesh(
    new T.BoxGeometry(44, 36, 76),
    new T.ShaderMaterial({
      uniforms,
      defines: { SAMPLES: [2, 3, 5, 7][h.q] },
      side: T.BackSide,
      vertexShader: `varying vec3 pos;void main(){
     pos=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
      fragmentShader: depths,
    }),
  )
  depth.position.set(10, 17.8, 0)
  const leviathan = new T.Mesh(
    modelGeometry('whale', h.q, rorqual),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: swim,
      fragmentShader: skin,
      side: T.DoubleSide,
    }),
  )
  wet.add(depth, leviathan, shoal(t), marineSnow(h.q, t))
  const target = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType })
  const tess = [56, 100, 168, 232][h.q]
  const volume = new T.Mesh(
    new T.BoxGeometry(20, 34.8, 70, Math.floor(tess * 0.39), tess, 2 * tess),
    new T.ShaderMaterial({
      uniforms: { ...uniforms, recess: { value: target.texture } },
      vertexShader: interfaceVertex,
      fragmentShader: interfaceFragment,
    }),
  )
  volume.geometry.translate(14, 17.6, 0)
  h.scene.userData.volume = wet
  volume.onBeforeRender = (renderer, _, camera) => {
    const parent = renderer.getRenderTarget()
    // A neighbouring reflector may visit this callback as well. Keep the
    // attachment size stable across both renders to avoid GPU reallocations.
    const w = renderer.domElement.width,
      hgt = renderer.domElement.height
    const factor = Math.min([0.58, 0.76, 0.92, 1][h.q], 3170 / w, 2200 / hgt)
    target.setSize(Math.max(1, Math.floor(w * factor)), Math.max(1, Math.floor(hgt * factor)))
    renderer.setRenderTarget(target)
    renderer.render(wet, camera)
    renderer.setRenderTarget(parent)
  }
  h.scene.add(volume)
  let observe = 0,
    sung = false
  const bearing = new T.Vector3()
  return {
    shots: [
      [-1, 1.65, 34, 8, 7, 4, 62],
      [-14.4, 1.86, 6.7, 11, 8, 0, 48],
      [-4.5, 2, 8, 11, 8, 3, 67],
      [1.26, 9.12, 7.47, 11, 9.4, 5.3, 37],
      [-12.5, 1.2, -27, 4, 9, 2, 60],
    ],
    update(f) {
      t.value = f.t
      watcher.value.copy(f.p)
      const z = (((f.t - 8) * 1.58 + 4400 + 44) % 88) - 44,
        fraction = z / 35
      whale.value.set(11.75 + fraction * fraction * 18, 10.08 + 0.87 * Math.sin(f.t * 0.32) + fraction * 3, z)
      leviathan.position.copy(whale.value)
      leviathan.rotation.set(
        0.05 * Math.sin(0.44 * f.t),
        -0.13 + 0.64 * fraction,
        0.036 * Math.sin(0.43 * f.t),
      )
      if (!f.active) return
      const near = f.p.x > 1.36 && Math.abs(f.p.z) < 34.5
      const looking = bearing.subVectors(whale.value, f.p).normalize().dot(f.dir) > 0.73 && Math.abs(z) < 27
      if (looking || near) observe += f.dt
      else observe = Math.max(0, observe - f.dt * 0.44)
      if (!f.done && !f.tour && ((near && observe > 0.58) || observe > 4)) f.discover()
      if (!sung && (near || (looking && observe > 1.7))) {
        f.sound(119, 3.6, 0.026, whale.value)
        f.sound(175.9, 4.5, 0.012, whale.value)
        sung = true
      }
    },
    leave() {
      observe = 0
      sung = false
    },
    dispose() {
      target.dispose()
      map.dispose()
      wet.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Points) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
    },
  }
}
