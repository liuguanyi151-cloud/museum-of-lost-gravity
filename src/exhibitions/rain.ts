import * as T from 'three'
import type { Exhibit, Hall } from '../core'
import { seed } from '../art'
import { stoneTex } from '../architecture/material'

// Integrated exponential velocity gate. The release front travels from the
// observer out into the court. Position and speed stay continuous at both events.
const vertexShader = /*glsl*/ `
attribute vec4 seed;
attribute float lost;
uniform float t, startAt, releaseAt, rate;
uniform vec2 center;
varying vec2 uvDrop;
varying vec3 state;
float ramp(float a){ a=max(0.,a);return a-.29*(1.-exp(-a/.29)); }
void main(){
  float distanceFromCenter=distance(seed.xy,center);
  float zone=1.-smoothstep(9.,15.,distanceFromCenter);
  float stop=t-startAt,release=t-releaseAt-distanceFromCenter*.086;
  float velocity=1.-zone*(exp(-max(release,0.)/.29)-exp(-max(stop,0.)/.29));
  float clock=t-lost-zone*(ramp(stop)-ramp(release));
  float period=4.2+seed.w*3.4;
  float phase=fract(seed.z+clock/period);
  float rise=max(0.,phase-.066)*1.071;
  float y=45.*rise*rise;
  float radius=.0025+.0064*pow(seed.w,3.)+.012*(1.-velocity);
  float neck=smoothstep(.0,.05,phase)*(1.-smoothstep(.058,.088,phase));
  float base=.036+neck*radius*1.47;
  vec3 p=vec3(seed.x,base+y,seed.y);
  p.xz+=vec2(sin(clock*.79+p.x*.24),cos(phase*4.+p.z*.09))*.029*sqrt(y);
  vec4 world=modelMatrix*vec4(p,1.);
  vec3 eye=cameraPosition-world.xyz;
  float depth=length(eye);
  float width=(radius+neck*.004)*rate;
  float halfW=max(width,depth*.00055);
  float halfH=halfW*(1.+.82*neck)+velocity*min(.16,.29*rise);
  vec3 right=normalize(vec3(eye.z,.00001,-eye.x));
  vec3 up=normalize(cross(eye,right));
  vec3 offset=position.x*right*halfW+position.y*up*halfH;
  gl_Position=projectionMatrix*viewMatrix*(world+vec4(offset,0.));
  uvDrop=position.xy;
  float alpha=smoothstep(.28,1.14,depth)*(1.-smoothstep(11.,39.,depth))*smoothstep(0.,.036,phase);
  float cut=p.x-.125*p.y + .23*p.z + .42*sin(.48*p.z+.21*t);
  float backlit=.19+3.11*exp(-.52*cut*cut)+.85*exp(-.4*(cut-7.)*(cut-7.));
  alpha*=mix(backlit,1.47,(1.-velocity));
  state=vec3(alpha*width/halfW,clamp(halfW/halfH,.0,1.),seed.w);
}`

const fragmentShader = /*glsl*/ `
varying vec2 uvDrop;
varying vec3 state;
void main(){
  float r=dot(uvDrop,uvDrop);
  if(r>=1.)discard;
  float nz=sqrt(1.-r);
  vec3 n=vec3(uvDrop,nz);
  float edge=pow(1.-nz,2.);
  float key=pow(max(dot(n,normalize(vec3(-.58,.69,.44))),0.),22.);
  float catchlight=smoothstep(.41,.48,-n.y)*smoothstep(.3,.7,nz);
  float shade=.078+.09*n.y+.92*edge+key*4.24+catchlight*1.87;
  float gleam=exp(-35.*pow(abs(n.y-.46),2.));
  float wet=.135+.56*state.z+.73*gleam;
  vec3 color=vec3(.78,.87,.96)*mix(wet,shade,smoothstep(.09,.54,state.y));
  float alpha=state.x*(.078+.17*state.z+.56*state.y)*smoothstep(0.,.76,nz);
  gl_FragColor=vec4(color,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

function wet(h: Hall, color: number) {
  const m = h.concrete(color),
    compile = m.onBeforeCompile
  m.customProgramCacheKey = () => 'rain-wet'
  m.onBeforeCompile = (s, r) => {
    compile.call(m, s, r)
    s.fragmentShader = s.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      `
      float waterline=(1.-smoothstep(.05,4.5,cp.y+agg.g*1.7+cloud*.95));
      vec2 cut=vec2(abs(cn.x)>.7?cp.z:cp.x,cp.y);
      float trickle=texture2D(stone,cut*vec2(.44,.014)+vec2(.041*bleach,.0)).r;
      float wetness=smoothstep(.44,.63,trickle)*smoothstep(.31,.64,bleach);
      float soak=clamp(.72*waterline+.87*(.57-agg.g)+.55*(.62-cloud)+.30*wetness,.0,.97);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.24,.33,.37),soak);
      #include <roughnessmap_fragment>
      roughnessFactor=mix(.78,.32,soak);
      float tide=cp.y-.32-.071*(cloud-.5)-.036*(agg.r-.5);
      diffuseColor.rgb*=.48+.52*smoothstep(-.03,.03,tide);
      diffuseColor.rgb+=vec3(.034,.039,.04)*exp(-abs(tide)*41.);`,
    )
  }
  return m
}

export default function build(h: Hall): Exhibit {
  const wall = wet(h, 0x808488),
    seal = wet(h, 0x41474b),
    concrete = wet(h, 0x555b5f)
  h.shell({ wall, floor: 0x4b5258, ceiling: false })
  h.fog(0x9baebc, 0.0158, 0.086)
  h.light(0xceebff, 0x898f98, 0.47, 0xfff2d7, 2.31, [-8, 48, -14])
  const pool = h.pool(0, 0.035, 0, 44, 50, 0x202c33, undefined, true)
  // A shallow clerestory lets the horizon belong to the reflected sky.
  for (const side of [-1, 1]) {
    for (const row of [-1, 0, 1]) {
      const x = side * 19.6,
        z = row * 16.57
      h.box(x, 22.6, z, 4.8, 45.2, 13.32, concrete, 0.043)
      h.block(x, z, 4.8, 13.32)
    }
    h.box(side * 16.08, 6, -3, 2.45, 1.2, 42, seal, 0.04)
    h.box(side * 16.15, 6.68, -3, 2.59, 0.17, 42, wall, 0.025)
    for (const k of [-1, 1]) {
      const x = side * 10.42,
        z = k * 23.87
      h.box(x, 24.5, z, 11, 43, 2.25, seal, 0.035)
      h.box(x, 2.94, z, 11, 0.13, 2.25, concrete, 0.01)
    }
  }
  // Tall slab on the leeward side, with a thin knife-edge return facing the rain.
  h.box(-10.84, 18, -6, 2.87, 36, 23, concrete, 0.066)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const x = 21.9 * s,
        z = 8.272 * (2 * j - 1)
      h.box(x, 21.1, z, 0.21, 41, 1.31, new T.MeshBasicMaterial({ color: 0xc1d5d9 }))
    }
  }
  h.box(-10.84, 36.13, -6, 2.92, 0.23, 23.18, seal, 0.016)
  h.block(-10.84, -6, 2.87, 23)
  h.box(11.4, 12, 11, 2, 24, 11, seal, 0.053)
  h.block(11.4, 11, 2, 11)
  for (const side of [-1, 1]) {
    h.box(8.28 + 0.68 * side, 0.155, -4, 0.077, 0.312, 8.2, seal, 0.014)
    h.box(8.28 + 0.68 * side, 0.319, -4, 0.095, 0.035, 8.2, concrete, 0.008)
  }
  h.box(8.28, 20.5, -4, 1.36, 41, 8.2, wall, 0.052)
  h.block(8.28, -4, 1.36, 8.2)
  // The missing half of a circular aperture exists only as a reflection.
  const arch = new T.Shape()
  arch.moveTo(-13, 0)
  arch.lineTo(-7.2, 0)
  arch.absarc(0, 0, 7.2, Math.PI, 0, true)
  arch.lineTo(14, 0)
  arch.lineTo(14, 21)
  arch.lineTo(-13, 21)
  arch.closePath()
  const vault = new T.Mesh(
    new T.ExtrudeGeometry(arch, {
      depth: 2.91,
      curveSegments: 56,
      bevelThickness: 0.028,
      bevelSize: 0.028,
      bevelSegments: 2,
    }),
    wet(h, 0x333a3e),
  )
  vault.position.z = -14.6
  vault.castShadow = vault.receiveShadow = true
  h.scene.add(vault)
  const sill = wet(h, 0x99836c)
  for (let j = 0; j < 6; j++) {
    const r = 7.09 - j * 0.15
    const ring = new T.Mesh(new T.CylinderGeometry(r, r, 0.48, 128, 1, true, Math.PI / 2, Math.PI), sill)
    ring.rotation.x = Math.PI / 2
    ring.position.z = -11.93 - j * 0.477
    sill.side = T.DoubleSide
    ring.castShadow = ring.receiveShadow = true
    h.scene.add(ring)
    const returnLip = new T.Mesh(new T.RingGeometry(r, r + 0.16, 128, 1, 0, Math.PI), sill)
    returnLip.position.z = ring.position.z + 0.24
    h.scene.add(returnLip)
    if (j === 5) {
      const rear = new T.Mesh(new T.RingGeometry(r, 7.21, 128, 1, 0, Math.PI), sill)
      rear.position.z = ring.position.z - 0.24
      h.scene.add(rear)
    }
  }
  for (const s of [-1, 1]) {
    h.block(10.5 * s, -13.15, 7.24, 3.02)
    h.box(s * 9.35, 9.9, -22.57, 13.5, 19.8, 0.33, wall)
    h.block(s * 9.35, -23.55, 13.7, 2.9)
  }
  const limestone = wet(h, 0xc6cdcd)
  limestone.emissive.setHex(0xada28f)
  h.box(0, 14.04, -22.23, 18.6, 17.98, 0.24, limestone).castShadow = false
  for (const s of [-1, 1]) h.box(s * 5.9, 2.525, -22.23, 6.8, 5.05, 0.24, limestone).castShadow = false
  for (const side of [-1, 1]) {
    h.box(side * 2.64, 2.46, -21.74, 0.28, 4.92, 0.76, concrete, 0.019)
    h.block(side * 2.64, -21.74, 0.28, 0.76)
  }
  h.box(0, 5.13, -21.74, 5.56, 0.42, 0.76, concrete, 0.019)
  const modify = limestone.onBeforeCompile
  limestone.customProgramCacheKey = () => 'rain-apse'
  limestone.onBeforeCompile = (shader, r) => {
    modify.call(limestone, shader, r)
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
    float sunPatch=cp.x*.85+cp.y*.67;
    float veil=smoothstep(.7,1.45,sunPatch)*(1.-smoothstep(6.,6.53,sunPatch));
    outgoingLight*=.36+veil*.89+smoothstep(.0,5.,cp.y)*.28;
    outgoingLight+=vec3(.25,.18,.12)*exp(-cp.y*1.26)*(.48+trickle);
    #include <opaque_fragment>`,
    )
  }
  const cloudy = new T.ShaderMaterial({
    uniforms: { clouds: { value: stoneTex } },
    vertexShader: `varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st; uniform sampler2D clouds;
    void main(){
      float cloudsA=texture2D(clouds,st*.7).r;
      float cloudsB=texture2D(clouds,st*1.83).r;
      gl_FragColor=vec4(vec3(1.02,1.19,1.34)*(.55+.41*cloudsA+.19*cloudsB+1.48*st.y),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  })
  h.box(0, 46.51, 0, 54, 1, 60, cloudy).castShadow = false
  const rand = seed(8148),
    count = [17800, 35500, 68800, 101000][h.q]
  const data = new Float32Array(count * 4)
  const lost = new T.InstancedBufferAttribute(new Float32Array(count), 1)
  for (let i = 0; i < count; i++) data.set([rand() * 34 - 17, rand() * 49.8 - 24.9, rand(), rand()], i * 4)
  const g = new T.InstancedBufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
  g.setIndex([0, 1, 2, 0, 2, 3])
  g.instanceCount = count
  g.setAttribute('seed', new T.InstancedBufferAttribute(data, 4))
  g.setAttribute('lost', lost)
  const uniforms = {
    center: { value: new T.Vector2() },
    startAt: { value: 1e7 },
    releaseAt: { value: 1e7 },
    t: { value: 0 },
    rate: { value: [1.41, 1.16, 1, 0.86][h.q] },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  })
  const rain = new T.Mesh(g, material)
  rain.frustumCulled = false
  rain.renderOrder = 3
  h.scene.add(rain)
  let wasHeld = false,
    ping = -1
  const center = uniforms.center.value
  const ramp = (x: number) => (x <= 0 ? 0 : x - 0.29 * (1 - Math.exp(-x / 0.29)))
  function commit(t: number) {
    if (uniforms.startAt.value > t) return
    for (let i = 0; i < count; i++) {
      const d = Math.hypot(data[i * 4] - center.x, data[i * 4 + 1] - center.y)
      if (d > 15) continue
      const delay = ramp(t - uniforms.startAt.value) - ramp(t - uniforms.releaseAt.value - d * 0.086)
      lost.array[i] += delay * (1 - T.MathUtils.smoothstep(d, 9, 15))
    }
    lost.needsUpdate = true
  }
  // Slow only the rain-origin ripples. Footstep rings remain tied to the listener.
  const wm = pool.material as T.ShaderMaterial
  wm.uniforms.rainStart = uniforms.startAt
  wm.uniforms.rainRelease = uniforms.releaseAt
  wm.uniforms.rainPoint = { value: new T.Vector2() }
  wm.fragmentShader =
    'uniform vec2 rainPoint;uniform float rainStart,rainRelease;\n' +
    wm.fragmentShader
      .replace('jit*.34', 'jit*.66')
      .replace('n=n*1.32', 'n=n*2.29')
      .replace('dir*ripple*5.9', 'dir*ripple*7.46')
      .replace('float fr=.37+.53', 'float fr=.39+.54')
      .replace(
        'float age=fract(time*.52+rng);',
        `float range=distance(p,rainPoint);
    float age0=max(0.,time-rainStart),age1=max(0.,time-rainRelease-range*.086);
    float shift=age0-age1+.29*(exp(-age0/.29)-exp(-age1/.29));
    float age=fract((time-shift*(1.-smoothstep(9.,15.,range)))*.52+rng);`,
      )
  return {
    shots: [
      [0, 1.65, 23.6, 0, 5.2, -4, 62],
      [-1.7, 1.32, 4.8, 0, 1.16, -12, 54],
      [3, 1.24, 4, -1, 1.72, -11, 54],
      [-3, 0.24, 3, -2, 0.12, 0, 38],
      [6.4, 0.53, -12, -6.6, 11, 8, 71],
    ],
    hint: (f) => (!f.done ? '按住 E　/　留住这场雨' : ''),
    leave() {
      wasHeld = false
      uniforms.startAt.value = uniforms.releaseAt.value = 1e7
      ping = -1
    },
    update(f) {
      const { p, t } = f
      uniforms.t.value = t
      if (f.tour) {
        uniforms.startAt.value = 4.75
        uniforms.releaseAt.value = 10.22
        center.set(0, 2)
      } else {
        const held = f.active && f.held
        if (held && !wasHeld) {
          commit(t)
          uniforms.startAt.value = t
          uniforms.releaseAt.value = 1e7
          center.set(p.x, p.z)
          f.sound(123, 2.2, 0.025, p)
        }
        if (!held && wasHeld) {
          uniforms.releaseAt.value = t
          f.sound(220, 1.87, 0.019, p)
        }
        if (held && !f.done && t - uniforms.startAt.value > 1.5) f.discover()
        if (f.active && t > ping) {
          const a = t * 0.8
          f.sound(
            550 + 265 * Math.sin(1.8 * t),
            0.24,
            held ? 0.002 : 0.009,
            new T.Vector3(p.x + 2 * Math.sin(a), 0.16, p.z + 2 * Math.cos(a)),
          )
          ping = t + 0.39 + 0.42 * (1 + Math.sin(2.43 * t))
        }
        wasHeld = held
      }
      wm.uniforms.rainPoint.value.set(center.x, center.y + h.scene.position.z)
    },
  }
}
