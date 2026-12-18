import { scheme } from '../study'
import { basalt as ejecta, rockMaterial } from './rock'
import * as T from 'three'
import type { Hall, Exhibit } from '../core'

// A finite, sheared disk of luminous clouds in front of an infinite star sky.
// Its intersection with the view ray changes as the visitor rises.
const galaxy = `
uniform float clock,inside,proximity;
uniform vec3 eye;
varying vec3 ray;
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float n(vec2 p){
 vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
float cloud(vec2 p){
 float k=0.,a=.55;
 for(int i=0;i<OCT;i++){
  k+=a*n(p); p=mat2(1.83,1.17,-1.17,1.83)*p+31.8; a*=.51;
 }
 return k;
}
void main(){
 vec3 d=normalize(ray);
 vec2 local=(eye.xy+d.xy*eye.z/max(.0001,-d.z)-vec2(0.,16.3))/15.36;
 float r=length(local)*(1.-inside);
 vec2 warp=local*(.14+.25*proximity)*r*r*(1.-inside)*smoothstep(.08,3.,eye.z);
 d.xy+=warp/(1.+r*r)*max(.0,-d.z);
 d=normalize(d);
 float t=clock*.021;
 vec2 farUV=d.xy*2.4+vec2(d.z,-d.z*.7)+vec2(t*.16,0.);
 float gas=cloud(farUV*2.8);
 float mist=cloud(farUV*6.+gas*2.);
 vec3 col=vec3(.002,.003,.007)+vec3(.13,.23,.33)*pow(gas,4.)*(.3+mist);
 vec2 g=(eye.xy-vec2(0.,21.6)+d.xy*(eye.z+39.)/max(.05,-d.z))*.030;
 #ifdef ECLIPSE
 g=spin(-.78)*g;
 #elif defined(DRIFT)
 g=spin(.26)*g;
 g.x-=.43;
 g.y*=2.2;
 #else
 g=spin(-.39)*g;
 #endif
 g.y*=2.35;
 float l=length(g);
 if(l<2.5 && d.z<-.015){
  vec2 s=spin(3.6*log(l+.23)-t)*g;
  float w=cloud(6.*s+5.+t*.05);
  float arms=pow(.5+.5*sin(3.*atan(s.y,s.x)+w*4.),1.4);
  float detail=cloud(s*22.+2.*w);
  float filament=cloud(s*58.+detail*1.8);
  float a=(arms+.28)*pow(detail*1.23,3.)*pow(filament*2.,2.);
  vec3 amber=mix(vec3(.93,.65,.37),vec3(.28,.51,.77),smoothstep(.38,.99,l+detail-.38));
  vec3 stars=amber*(.13+w*w+a*2.6)*exp(-l*2.7);
  stars+=vec3(1.,.72,.4)*(.013/(.0004+l*l)+.07*exp(-abs(g.y)*14.)/(.05+l));
  // Filaments occlude the core, rather than add light.
  float veil=cloud(vec2(g.x*4.,g.y*6.)+eye.xy*.025+2.*w);
  float gap=g.y+.15+.16*(w-.5)+.16*sin(g.x*4.);
  stars*=exp(-6.*smoothstep(.32,.72,veil+.14*detail)*exp(-abs(gap)*9.));
  col+=stars*(1.-smoothstep(1.3,2.5,l))*smoothstep(.015,.12,-d.z);
 }
 #ifndef DRIFT
 // Finite foreground moon and its prominence, occluding the inner arm.
 #ifdef ECLIPSE
 vec2 moon=vec2(-4.,20.);
 float radius=12.8;
 #else
 vec2 moon=vec2(12.7,10.6);
 float radius=6.98;
 #endif
 vec3 offset=vec3(moon,-15.)-eye;
 float reach=dot(offset,d);
 vec3 miss=reach*d-offset;
 float limb=length(miss)/radius-1.;
 float occult=smoothstep(.1,2.,reach);
 vec3 norm=normalize(miss-d*sqrt(max(0.,radius*radius-dot(miss,miss)))+vec3(.00001));
 vec3 source=normalize(vec3(-moon+vec2(0.,21.6),-14.));
 float sun=max(0.,dot(normalize(miss+.0001),source));
 float corona=pow(sun,4.);
 float grain=.5*cloud(norm.xy*3.6+norm.z+t*.32)+.5*cloud(norm.yz*7.+t*.29);
 float haze=cloud(norm.xz*15.+grain*1.7+norm.y);
 float grit=cloud(norm.zy*35.+vec2(haze,grain)*1.1);
 float diffuse=smoothstep(-.06,.48,dot(source,norm));
 vec3 umbra=vec3(.002,.003,.005)+vec3(.19,.166,.122)*exp(-abs(limb)*7.)*corona;
 umbra+=vec3(.54,.43,.33)*diffuse*pow(grain*.68+haze*.41+grit*.22,2.);
 umbra+=vec3(.018,.025,.033)*pow(grain*1.34,2.)*(1.-abs(dot(d,norm)));
 col=mix(col,umbra,occult*(1.-smoothstep(-.003,.001,limb)));
 col+=occult*vec3(.82,.73,.61)*corona*(exp(-abs(limb)*147.)+.24*exp(-abs(limb)*19.));
 #endif
 col+=vec3(.74,.81,1.)*exp(-abs(1.-r)*75.)*(.08+.16*abs(local.y));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`

export default function build(h: Hall): Exhibit {
  let seed = 664
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const start = h.scene.children.length
  // The ring is reflected in honed basalt as a broad, broken arc.
  // Project the reflected viewing ray onto the same meridian as the aperture.
  const paving = h.concrete(0x202329, true)
  const prepare = paving.onBeforeCompile
  paving.customProgramCacheKey = () => 'meridian'
  paving.onBeforeCompile = function (sh, renderer) {
    prepare.call(this, sh, renderer)
    sh.uniforms.meridian = { value: h.scene.position.z }
    sh.fragmentShader =
      'uniform float meridian;\n' +
      sh.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    vec3 ray=normalize(cp-cameraPosition);
    float travel=(meridian-cp.z)/(abs(ray.z)>.0001?ray.z:.0001);
    vec2 image=cp.xy+ray.xy*vec2(1.,-1.)*travel;
    image+=clamp(travel,0.,40.)*(agg.rg-.5)*.47;
    float rim=length(image-vec2(0.,16.3));
    float haze=smoothstep(.0,1.,travel)*(1.-smoothstep(33.,53.,travel))*(.26+.74*pow(1.-abs(ray.y),3.));
    float arc=exp(-abs(rim-15.36)*1.47);
    vec3 reflection=vec3(.215,.143,.08)*arc+vec3(.068,.108,.167)*(1.-smoothstep(9.,18.,rim));
    outgoingLight+=reflection*haze*max(.05,lightness)*(1.-.5*pores);
    #include <opaque_fragment>`,
      )
  }
  h.shell({ wall: 0x292c31, floor: paving, ceiling: 0x141517 })
  h.fog(0x0d1420, 0.014, 0.14)
  h.light(0xdbeaff, 0x736960, 0.34, 0xd6deeb, 0.97, [-25, 42, -8])
  const basalt = h.concrete(0x3b4047),
    shadow = h.concrete(0x14171d),
    returnWall = h.concrete(0x414650)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const x = sign * (22 + i * 0.95),
        z = 32 - i * 7.35
      h.box(x, 34, z, 1.3, 68, 5.3, basalt, 0.055)
      h.box(x + sign * 0.87, 34, z - 2.3, 0.5, 68, 3.45, shadow)
      h.box(x - sign * 0.39, 34, z + 2.72, 0.21, 68, 0.22, returnWall, 0.018)
      h.block(x + sign * 0.24, z - 0.6, 1.82, 6.9)
    }
    h.box(sign * 19, 32, -19, 8, 64, 13, basalt)
    h.block(sign * 19, -19, 8, 13)
  }
  h.box(0, 32, -29, 48, 64, 3, basalt)
  h.block(0, -29, 48, 3)
  // High reflections graze the sawtooth rear wall before dying into the nave.
  for (const s of [-1, 1]) {
    const bounce = new T.PointLight(s === 1 ? 0xb4c8dd : 0xe1cdb5, 380, 48, 1.92)
    bounce.position.set(s * 19, 29, -8)
    h.scene.add(bounce)
  }
  const light = new T.PointLight(0xd7e4ff, 740, 60, 1.95)
  light.position.set(-2, 17, -5)
  h.scene.add(light)
  const spill = new T.PointLight(0xffdda9, 19, 21, 2)
  spill.position.set(0, 4, 0)
  h.scene.add(spill)
  const ring = new T.Group()
  ring.position.y = 16.3
  h.scene.add(ring)
  // Turned graphite with alternating polished and brushed lands
  const graphite = new T.MeshStandardMaterial({ color: 0x504d4a, metalness: 0.83, roughness: 0.39 })
  const electrum = new T.MeshStandardMaterial({ color: 0xb1977a, metalness: 0.76, roughness: 0.21 })
  const lip = new T.MeshStandardMaterial({ color: 0x6f5129, emissive: 0xffe4c4, emissiveIntensity: 0.32 })
  const lathe = (profile: number[][], mat: T.Material) => {
    const geo = new T.LatheGeometry(
      profile.map(([r, z]) => new T.Vector2(r, z)),
      h.q < 1 ? 160 : 384,
    )
    const mesh = new T.Mesh(geo, mat)
    mesh.rotation.x = Math.PI / 2
    ring.add(mesh)
  }
  lathe(
    [
      [15.28, -0.7],
      [16, -0.7],
      [16.065, -0.58],
      [16.065, 0.4],
      [15.97, 0.57],
      [15.92, 0.58],
      [15.53, 0.58],
      [15.48, 0.56],
      [15.28, 0.2],
      [15.28, -0.7],
    ],
    graphite,
  )
  for (const [r, z, s, m] of [
    [15.3, 0.25, 0.022, lip],
    [15.46, 0.54, 0.014, electrum],
    [15.56, 0.58, 0.012, electrum],
    [15.9, 0.58, 0.019, electrum],
    [16.05, 0.44, 0.014, lip],
  ] as const) {
    ring.add(new T.Mesh(new T.TorusGeometry(r, s, 5, 320), m).translateZ(z))
  }
  const cleats = new T.InstancedMesh(new T.BoxGeometry(0.015, 1, 0.012), electrum, 960)
  const obj = new T.Object3D()
  for (let i = 0; i < cleats.count; i++) {
    const a = (i * Math.PI) / 480
    obj.position.set(-Math.sin(a) * 15.75, Math.cos(a) * 15.75, 0.586)
    obj.rotation.z = a
    obj.scale.y = i % 20 ? 0.023 : 0.15
    obj.updateMatrix()
    cleats.setMatrixAt(i, obj.matrix)
  }
  ring.add(cleats)
  const rocksGeometry = ejecta([2, 3, 5, 6][h.q], 6).scale(1, 0.78, 0.82)
  const rocks = new T.InstancedMesh(rocksGeometry, rockMaterial(), [85, 180, 360, 620][h.q])
  rocks.frustumCulled = false
  const shadows = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      depthWrite: false,
      transparent: true,
      vertexShader: `varying vec2 disc;varying float opacity;
   void main(){
    disc=uv-.5;
    opacity=instanceMatrix[1].y;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
      fragmentShader: `varying vec2 disc;varying float opacity;
   void main(){gl_FragColor=vec4(0.,0.,0.,opacity*exp(-18.*dot(disc,disc)));}`,
    }),
    rocks.count,
  )
  shadows.frustumCulled = false
  const boulders = Array.from({ length: rocks.count }, () => ({
    x: (rand() < 0.5 ? -1 : 1) * (2.7 + rand() * 16),
    z: rand() ** 2 * 16 + 1,
    y: rand() ** 3 * 20,
    s: 0.03 + rand() ** 5 * 0.57,
    a: rand() * 6.28,
  }))
  h.scene.add(rocks, shadows)
  const envelope = h.scene.children.slice(start)
  const u = {
    clock: { value: 0 },
    eye: { value: new T.Vector3() },
    inside: { value: 0 },
    proximity: { value: 0 },
    origin: { value: new T.Vector3() },
  }
  const variant = { A: 'ECLIPSE', B: 'DRIFT', C: 'SELENE' }[scheme('C')]
  const sky = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    defines: { [variant]: 1, OCT: [4, 5, 6, 7][h.q] },
    vertexShader: `uniform vec3 origin; varying vec3 ray;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    ray=vec3(vec4(v.xyz,0.)*viewMatrix);
    gl_Position=projectionMatrix*v;
   }`,
    fragmentShader: galaxy,
  })
  const window = new T.Mesh(new T.CircleGeometry(15.34, 256), sky)
  window.position.y = 16.3
  const space = new T.Mesh(new T.SphereGeometry(124, 32, 32), sky)
  h.scene.add(window, space)
  const stars = new T.BufferGeometry()
  const coords: number[] = [],
    params: number[] = []
  for (let i = 0; i < [6500, 14000, 30000, 55000][h.q]; i++) {
    const a = rand() * 6.2832,
      depth = rand() * 92 + 6
    const radial = rand() ** 0.65 * depth * 1.8
    coords.push(Math.cos(a) * radial, Math.sin(a) * radial, -depth)
    params.push(rand() ** 10, rand())
  }
  stars.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  stars.setAttribute('traits', new T.Float32BufferAttribute(params, 2))
  const dust = new T.Points(
    stars,
    new T.ShaderMaterial({
      uniforms: u,
      defines: { [variant]: 1 },
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
   attribute vec2 traits;
   uniform vec3 eye;
   uniform float inside,clock,proximity;
   varying vec3 glow;
   void main(){
    float a=clock*.005;
    vec3 p=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy+vec2(0,18),position.z);
    vec3 d=p-eye;
    vec2 q=eye.xy-d.xy*eye.z/min(d.z,-.001)-vec2(0.,16.3);
    #ifndef DRIFT
      #ifdef ECLIPSE
        vec2 moon=vec2(-4.,20.); float rad=12.8;
      #else
        vec2 moon=vec2(12.7,10.6); float rad=6.98;
      #endif
      vec2 local=q/15.36;
      float k=length(local)*(1.-inside);
      vec2 bend=local*(.14+.25*proximity)*k*k*(1.-inside)*smoothstep(.08,3.,eye.z)/(1.+k*k);
      vec3 v=normalize(d+vec3(bend*max(0.,-d.z),0.));
      vec3 rel=vec3(moon,-15.)-eye;
      float along=dot(rel,v);
      float cover=smoothstep(.1,2.,along)*(1.-smoothstep(.992,1.005,length(along*v-rel)/rad));
    #endif
    if(inside<.5 && length(q)>15.24){gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=0.;return;}
    glow=mix(vec3(.49,.69,1.),vec3(1.,.73,.42),traits.y)*(.32+traits.x*3.)*smoothstep(1.,5.,length(d))*(1.-smoothstep(-16.,-6.,p.z)*.93);
    #ifndef DRIFT
    glow*=1.-cover;
    #endif
    vec3 pt=mix(vec3(q+vec2(0.,16.3),.002),eye+96.*d/max(.001,length(d)),inside);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
    gl_PointSize=clamp((2.+traits.x*8.)*32./length(d),1.,13.);
   }`,
      fragmentShader: `varying vec3 glow;
  void main(){
   float r=length(gl_PointCoord-.5);
   gl_FragColor=vec4(glow,exp(-r*10.)+.45*exp(-r*r*60.));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`,
    }),
  )
  dust.frustumCulled = false
  h.scene.add(dust)
  const ease = T.MathUtils.smoothstep
  const radius = (v: T.Vector3) => Math.hypot(v.x, v.z)
  let lift = 0
  return {
    shots: [
      [0, 1.65, 38, 0, 14, 0, 54],
      [-4.8, 3.6, 31, 0, 15.4, 0, 62],
      [3, 6, 13, 0, 14, 0, 70],
      [12, 7, 3, 12, 6, 0, 59],
      [18, 14, 27, -2, 17, 0, 64],
    ],
    walk(p, prev) {
      p.y = 1.65 + 5.8 * (1 - ease(radius(p), 1, 21))
      if (Math.abs(p.z) < 1 && (Math.hypot(p.x, p.y - 16.3) > 14.4 || Math.abs(p.x) > 9)) {
        p.z = prev.z >= 0 ? 1 : -1
      }
      return true
    },
    update(f) {
      // Switch just ahead of the near clip, when the aperture covers the full frame.
      const within = f.p.z <= 0.08
      for (const m of envelope) m.visible = !within
      window.visible = !within
      space.visible = within
      space.position.copy(f.p)
      u.inside.value = within ? 1 : 0
      u.clock.value = f.t
      u.eye.value.copy(f.p)
      const near = 1 - ease(radius(f.p), 3, 26)
      u.proximity.value = near
      if (f.active && !f.done && f.p.z < 6 && Math.abs(f.p.x) < 7) f.discover()
      if (within) return
      lift = f.dt === 0 ? near : T.MathUtils.damp(lift, near, 2, f.dt)
      ring.rotation.z = f.t * 0.0024
      for (let i = 0; i < boulders.length; i++) {
        const b = boulders[i],
          v = f.t * 0.24 + b.a
        obj.scale.setScalar(b.s)
        obj.position.set(
          b.x + lift * Math.sin(v),
          b.s * 0.742 + lift * (b.y + 1 + 0.8 * Math.cos(v)),
          b.z + lift * Math.cos(v),
        )
        obj.rotation.set(
          lift * Math.sin(v) * 0.96,
          b.a + Math.cos(v) * 0.71 * lift,
          lift * Math.sin(0.5 * v) * 1.64,
        )
        const clearance = b.s * 1.28 + 0.54
        const distance = obj.position.distanceTo(f.p)
        if (distance < clearance) obj.scale.multiplyScalar(Math.max(0, (distance - 0.22) / clearance))
        obj.updateMatrix()
        rocks.setMatrixAt(i, obj.matrix)
        const height = Math.max(0, obj.position.y - b.s * 0.742)
        const width = b.s * 3.8 + Math.min(height, b.s) * 1.9
        obj.position.y = 0.008
        obj.rotation.set(0, b.a, 0)
        obj.scale.set(width, 0.92 * Math.exp((-height * 2) / b.s), width * 0.9)
        obj.updateMatrix()
        shadows.setMatrixAt(i, obj.matrix)
      }
      rocks.instanceMatrix.needsUpdate = true
      shadows.instanceMatrix.needsUpdate = true
    },
  }
}
