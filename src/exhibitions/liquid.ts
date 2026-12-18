import * as T from 'three'
import { stoneTex } from '../architecture/material'
import { seed } from '../art'
import type { Hall, Exhibit } from '../core'
const V = T.Vector3,
  tau = Math.PI * 2
const { sin, cos, pow } = Math
const { smoothstep, damp } = T.MathUtils

const vertexShader = /*glsl*/ `
uniform vec3 drawTo;
uniform float t, unfurl, tension;
varying vec3 vP,vN,vEye;
void main(){
  vec3 p=position;
  vec3 n=normal;
  #ifdef USE_INSTANCING
    mat3 basis=mat3(instanceMatrix);
    // A pendant narrows toward its attachment. Transport the analytic
    // normal by the inverse transpose of the local radial deformation.
    float aspect=length(basis[1])/max(.00001,length(basis[0]));
    float taper=.05+.34*smoothstep(1.03,2.51,aspect);
    float width=1.-taper*position.y;
    n.y+=dot(p.xz,n.xz)*taper/width;
    n.xz/=width;
    p.xz*=width;
    p=(instanceMatrix*vec4(p,1.)).xyz;
    n=normalize(basis*(n/max(vec3(.0000001),vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])))));
  #endif
  float h=smoothstep(.0,7.,p.y);
  vec3 track=drawTo-p;
  float influence=exp(-.024*dot(track.xz,track.xz)-.003*track.y*track.y)*smoothstep(.9,4.6,length(p.xz));
  float flow=sin(p.y*1.1-t*.94+sin(p.x*1.13+p.z));
  float load=smoothstep(3.,11.,p.y);
  float pulse=sin(.47*t-.29*p.y+.34*p.z);
  p+=track*((.086+.114*tension)*influence);
  p.y+=load*load*(.31*pulse-.16*tension);
  p.xz+=load*.33*vec2(pulse,sin(.29*t+.28*p.x));
  p.y+=h*(.118*sin(.33*p.x+t*.38)+.045*flow);
  p.xz+=h*vec2(sin(p.y*.6+t*.36),cos(p.y*.57-t*.27))*.17;
  p.xz*=1.+.036*flow*(1.-h);
  p.y*=mix(1.,.56+.44*unfurl,smoothstep(0.,12.,p.y));
  p.xz*=mix(1.,.74+.26*unfurl,h);
  vN=n;
  vP=p;
  vec4 world=modelMatrix*vec4(p,1.);
  vEye=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`

// Intersect the virtual chamber along the reflected vector. The softbox pattern is
// locked in world space, so even the smallest detached beads have a moving horizon.
const fragmentShader = /*glsl*/ `
varying vec3 vP,vN,vEye;
uniform float t;
vec3 chamber(vec3 p,vec3 d){
  float b=dot(d.xz,p.xz), a=dot(d.xz,d.xz);
  float wall=(sqrt(max(0.,b*b+a*(400.-dot(p.xz,p.xz))))-b)/max(a,.0001);
  vec3 hit=p+wall*d;
  float phi=atan(hit.x,hit.z);
  float far=max(.0,1.-abs(hit.y-13.)/16.);
  // Two broad key apertures and a narrow warm return. Their directions
  // remain fixed to the room as the surface and the eye move independently.
  float curtain=pow(.5+.5*cos(3.*phi+.71),5.);
  float key=smoothstep(.64,.99,cos(phi+1.93));
  float flag=smoothstep(.76,.99,cos(phi-1.26));
  float rim=smoothstep(.979,.999,cos(phi-.24));
  vec3 hue=mix(vec3(.51,.68,.82),vec3(1.,.86,.67),smoothstep(-1.,1.,sin(phi)));
  float u=smoothstep(-2.,7.,hit.y)*(1.-smoothstep(15.,26.,hit.y));
  vec3 c=hue*(.018+.034*curtain+(.14*curtain+.85*flag)*u);
  c+=vec3(.84,.92,.99)*key*(.15+2.14*far*far)+vec3(1.,.81,.55)*rim*u*.8;
  if(hit.y>25.){
    float r=length(p.xz+d.xz*(25.-p.y)/max(d.y,.001));
    c=vec3(1.,.965,.89)*(.018+2.6*(1.-smoothstep(4.8,6.2,r))+.47*exp(-pow(abs(r-10.)*.63,2.)));
  }
  if(hit.y<.0){
    float r=length(p.xz-d.xz*p.y/min(d.y,-.001));
    c=vec3(.043,.05,.06)+hue*(.09*curtain+.2*exp(-pow(abs(r-12.)*1.24,2.)))*smoothstep(3.,12.,r);
  }
  c+=vec3(.066,.071,.08)*exp(-9.*abs(d.y-.06));
  return c;
}
void main(){
  vec3 n=normalize(vN), eye=normalize(vEye);
  vec3 p=vP;
  vec3 ripple=sin(p.yzx*3.+p.zxy*1.05-vec3(.48,.33,.2)*t);
  n=normalize(n+.025*ripple+.006*sin(ripple*2.+p*3.));
  vec3 r=reflect(-eye,n);
  float footprint=smoothstep(.15,1.2,length(fwidth(n)));
  float rim=pow(clamp(1.-dot(n,eye),.0,1.),3.);
  float micro=pow(max(dot(r,normalize(vec3(-.58,.67,.32))),0.),10.);
  vec3 c=chamber(p,r);
  c*=mix(vec3(.84,.9,1.02),vec3(1.,.97,.9),.5+.5*sin(p.y*.47));
  c+=vec3(.27,.26,.23)*rim+vec3(.66,.74,.81)*micro;
  float crown=smoothstep(3.,12.,p.y);
  c*=mix(vec3(.89,.88,.81),vec3(.88,.93,1.),crown)*(.4+.6*smoothstep(.0,.57,p.y));
  c*=.76+.21*sin(p.x*.39+.8+p.y*.26);
  c+=vec3(.018,.024,.037)*pow(1.-abs(n.y),6.)*(1.-smoothstep(.2,4.,length(p.xz)));
  c=mix(c,vec3(.267,.296,.314),footprint*.68);
  gl_FragColor=vec4(mix(c,vec3(.06,.068,.076),smoothstep(14.,58.,length(vEye))*.48),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

// Transport an oval cross section along each liquid stream. The ring closes
// on itself so recomputed normals follow both the taper and the twisting folds.
function canopy(h: Hall, m: T.Material) {
  const tips: T.Vector3[] = [],
    xyz: number[] = [],
    ids: number[] = []
  const rnd = seed(152)
  const polar = (r: number, a: number, y: number) => new V(r * cos(a), y, r * sin(a))
  const path = (...p: T.Vector3[]) => new T.CatmullRomCurve3(p)
  function loft(line: T.Curve<T.Vector3>, width: (u: number) => number, grade: number, flat = 1, curl = 0) {
    const steps = Math.max(12, Math.ceil(line.getLength() * [2.8, 4, 5, 6][h.q]))
    const sides = [8, 10, 12, 16][h.q] * grade
    const frame = line.computeFrenetFrames(steps, false)
    const p = new V(),
      o = new V()
    for (let i = 0; i <= steps; i++) {
      const u = i / steps,
        off = xyz.length / 3
      line.getPointAt(u, p)
      for (let j = 0; j < sides; j++) {
        const a = (tau * j) / sides
        const neck = grade === 1 ? 0.13 + 0.87 * smoothstep(u, 0, 0.16) : 1
        const r = width(u) * neck * (1 + 0.022 * grade * sin(3 * a + 7 * u) + 0.036 * sin(4 * a - 9 * u))
        const x = r * cos(a),
          z = r * sin(a) * flat,
          phase = u * curl
        o.copy(p)
          .addScaledVector(frame.normals[i], x * cos(phase) - z * sin(phase))
          .addScaledVector(frame.binormals[i], x * sin(phase) + z * cos(phase))
        xyz.push(o.x, o.y, o.z)
        const a0 = off + j,
          a1 = off + ((j + 1) % sides)
        if (i > 0) ids.push(a0 - sides, a1 - sides, a0, a1 - sides, a1, a0)
      }
    }
    // Close each filament with a rounded cap instead of an open pipe.
    const pEnd = line.getPointAt(1)
    const tangent = line.getTangentAt(1)
    const base = xyz.length / 3 - sides
    for (let k = 1; k <= 4; k++) {
      const theta = (k * Math.PI) / 8
      for (let j = 0; j < sides; j++) {
        const ring = base + k * sides,
          j1 = ring + j,
          j2 = ring + ((j + 1) % sides)
        p.fromArray(xyz, (base + j) * 3)
          .lerp(pEnd, 1 - cos(theta))
          .addScaledVector(tangent, width(1) * sin(theta))
        xyz.push(p.x, p.y, p.z)
        ids.push(j1 - sides, j2 - sides, j1, j2 - sides, j2, j1)
      }
    }
    tips.push(line.getPointAt(1))
    return line
  }
  // Arrange the crown in three unequal terraces. The short side holds a
  // heavier load and folds first. A large opening is left above the west bough.
  const boughs = [
    [3.1, 11.3, 10.1, 3.2],
    [3.78, 9.7, 9.7, 1.4],
    [2.42, 8.5, 9.86, 4.2],
    [4.66, 7.68, 14.3, 0.1],
    [1.48, 6.1, 12.43, 2.5],
    [-0.73, 10.92, 14.22, 3.4],
    [0.16, 11.5, 13.21, 2.87],
    [0.8, 8.81, 13.82, 3.45],
    [-0.38, 7.78, 18.17, 2.77],
    [2.46, 4.9, 17.68, 0.7],
  ]
  for (const [i, [a, reach, level, fall]] of boughs.entries()) {
    const theta = (i * tau) / boughs.length
    const w = 0.33 + 0.27 * rnd()
    const line = loft(
      path(
        polar(4.1 + 1.68 * rnd(), theta - 1.02, -0.78),
        polar(1.7, theta - 0.46, 0.62),
        polar(1.14, theta + 0.21, 2.45).add(new V(-0.43, 0, 0.1)),
        polar(0.59, theta + 0.83, 4.26).add(new V(0.07, 0, -0.23)),
        polar(1.26, a - 0.81, level * 0.63).add(new V(0.32, 0, -0.54)),
        polar(reach * 0.55, a - 0.53, level - 0.49),
        polar(reach * 0.89, a - 0.14, level - 0.23),
        polar(reach, a, level - fall),
      ),
      (u) => 0.023 + w * pow(1 - u, 1.14) + 0.16 * Math.exp(-pow((u - 0.38) * 6, 2)),
      2,
      0.8,
      2.5,
    )
    for (let k = 0; k < 5; k++) {
      const u = 0.46 + 0.093 * k
      const b = line.getPointAt(u),
        v = line.getTangentAt(u)
      const phi = a + (k % 2 ? 1 : -1) * (0.53 + 0.71 * rnd()),
        l = 1.41 + (1.04 - u) * 6 * rnd()
      const y = .78 + rnd() * 3.37
      const end = b.clone().add(polar(l, phi, 1.32 - rnd() * 3.64))
      end.y = Math.max(4.67, end.y)
      const fork = loft(
        new T.CubicBezierCurve3(
          b,
          b
            .clone()
            .addScaledVector(v, 1.8)
            .add(new V(0, y * 0.24, 0)),
          b.clone().add(polar(l, phi, y)),
          end,
        ),
        (u) => 0.019 + 0.21 * pow(1 - u, 1.33),
        1,
        0.76,
        1.24,
      )
      for (let j = 0; j < 3; j++) {
        const t = 0.36 + j * 0.22,
          p = fork.getPointAt(t),
          delta = phi + (j % 2 ? 1.31 : -1) * rnd()
        const tip = p.clone().add(polar(0.72 + 1.54 * rnd(), delta, 1.46 - rnd() * 4.24))
        tip.y = Math.max(3.71, tip.y)
        if ((k % 2 === 0 && j === 1) || (i % 3 === 1 && j === 2)) continue
        const width=.016+.006*cos(7.7*delta)
        loft(
          new T.CubicBezierCurve3(
            p,
            p.clone().addScaledVector(fork.getTangentAt(t), 0.55+.28*sin(1.4*delta)),
            tip
              .clone()
              .lerp(p, 0.12)
              .add(new V(.39*sin(delta*7.), .94+.41*cos(i*2.+k), .34*cos(delta*5.))),
            tip,
          ),
          (u) => width + .071 * pow(1 - u, 1.8) + .013*Math.exp(-pow((u-.966)*23,2)),
          1,
        )
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  g.setIndex(ids)
  g.computeVertexNormals()
  h.scene.add(new T.Mesh(g, m))
  return tips
}
function rotunda(h: Hall) {
  h.shell({ wall: 0x474544, floor: 0x4b4945, ceiling: 0x222a2f })
  h.light(0xd4e7ff, 0x788699, 0.39, 0xffeed2, 0.6, [-8, 28, 8])
  h.fog(0x5b5b56, 0.018, 0.22)
  h.pool(0, 0.022, 0, 27, 27, 0x172023, 13.5)
  const basalt = h.concrete(0x625f56)
  const brass = new T.MeshStandardMaterial({ color: 0x9d8461, metalness: 0.76, roughness: 0.31 })
  const sun = new T.MeshBasicMaterial({ color: new T.Color(3.8, 3.33, 2.64) })
  const plaster = new T.ShaderMaterial({
    uniforms: { grain: { value: stoneTex } },
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
    uniform sampler2D grain;
    varying vec3 v;
    void main(){
      float h=v.y+9.55;
      vec3 pores=texture2D(grain,v.xy*.122).rgb;
      vec3 flakes=texture2D(grain,v.xy*vec2(1.13,.197)).rgb;
      float wet=texture2D(grain,v.xy*vec2(.098,.023)).g;
      vec3 color=vec3(.019,.026,.034);
      float rim=clamp(v.x*.125+.5,0.,1.);
      color+=vec3(.1,.13,.138)*exp(-.3*h)*(1.+.33*rim);
      color+=vec3(.095,.078,.05)*exp(-.37*(19.1-h))*rim;
      color*=.83+.26*(pores.x-.5)+.34*(wet-.5)+.14*flakes.y+.09*flakes.z;
      color*=.41+.59*smoothstep(-.01,.27,v.z+.505);
      color*=.86+.14*rim;
      gl_FragColor=vec4(color,1.);
    }`,
  })
  function ring(y: number, inner: number, outer: number, mat: T.Material) {
    const mesh = new T.Mesh(new T.RingGeometry(inner, outer, 192), mat)
    mesh.rotation.x = y > 1 ? Math.PI / 2 : -Math.PI / 2
    mesh.position.y = y
    h.scene.add(mesh)
  }
  function reveal(y: number, r: number, high: number, col: number) {
    const mat = new T.MeshStandardMaterial({ color: col, side: T.BackSide, roughness: 0.73 })
    const obj = new T.Mesh(new T.CylinderGeometry(r, r, high, 160, 1, true), mat)
    obj.position.y = y + high * 0.5
    h.scene.add(obj)
  }
  reveal(25, 6, 3.8, 0xccb493)
  ring(28.78, 0, 6, sun)
  ring(25, 6, 20.5, basalt)
  ring(25, 20.51, 33, basalt)
  ring(0.024, 13.5, 13.57, brass)
  ring(0.016, 13.59, 13.92, basalt)
  ring(0.019, 13.93, 13.96, brass)
  for (const [x, y, z, col, l] of [
    [-4, 22, -5, 0xffe4c4, 427],
    [7, 4, -13, 0xffdcad, 194],
    [-8, 5, 10, 0xc1d4e9, 167],
  ]) {
    const lamp = new T.PointLight(col, l, 28, 2)
    lamp.position.set(x, y, z)
    h.scene.add(lamp)
  }
  for (let i = 0; i < 16; i++) {
    const a = (tau * i) / 16,
      c = cos(a),
      s = sin(a)
    const wall = (r: number, y: number, w: number, height: number, d: number, m: T.Material, b = 0.022) => {
      const mesh = h.box(-r * s, y, r * c, w, height, d, m, b)
      mesh.rotation.y = -a
      return mesh
    }
    if (i % 8 === 0) continue
    wall(19, 15.45, 7.29, 19.1, 1.01, plaster, 0.047)
    wall(19.25, 5.75, 7.2, 0.44, 0.97, basalt, 0.013)
    wall(19.2, 5.706, 7.24, 0.058, 1.28, brass, 0.012)
    wall(19.09, 2.89, 7.17, 5.39, 1.17, basalt, 0.053)
    wall(19.13, 0.188, 7.15, 0.095, 1.19, brass, 0.011)
    wall(19.17, 0.078, 7.15, 0.17, 1.08, basalt)
    h.block(-19 * s, 19 * c, Math.abs(7.17 * c) + 1.18, Math.abs(7.17 * s) + 1.18)
  }
}
export default function build(h: Hall): Exhibit {
  rotunda(h)
  const uniforms = {
    t: { value: 0 },
    tension: { value: 0 },
    drawTo: { value: new V() },
    unfurl: { value: 1 },
  }
  const m = new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: T.DoubleSide })
  const tips = canopy(h, m)
  const rand = seed(412)
  // Small countercurrents rise up out of the pool along the same meridians.
  for (let i = 0; i < 62; i++) {
    const a = i * 2.39996,
      r = 5.15 + 7 * rand()
    tips.push(new V(r * cos(a), 0.03, r * sin(a)))
  }
  const beads = new T.InstancedMesh(
    new T.SphereGeometry(1, [9, 12, 17, 21][h.q], [7, 10, 13, 16][h.q]),
    m,
    tips.length * 3,
  )
  beads.frustumCulled = false
  beads.instanceMatrix.setUsage(T.DynamicDrawUsage)
  h.scene.add(beads)
  const drops = tips.map((origin) => ({
    origin,
    r: 0.035 + 0.134 * pow(rand(), 2.27),
    phase: rand() * tau,
    speed: 0.24 + rand() * 0.3,
    angle: rand() * tau,
    pos: origin.clone(),
    v: new V(),
  }))
  const temp = new T.Object3D(),
    hand = new V(),
    anchor = new V(),
    d = new V(),
    right = new V(1, 0, 0),
    up = new V(),
    unitY = new V(0, 1, 0)
  const resting = new V(),
    lastP = new V(),
    inertia = new V()
  let holdTime = 0,
    pull = 0,
    born = -Infinity,
    lastTone = -99
  return {
    shots: [
      [0, 1.65, 23, 0, 9.4, 0, 64],
      [-1.45, 5.85, 21.8, 0, 9.55, 0, 63],
      [6, 1.72, 7, -2, 6, 0, 69],
      [2.8, 1.51, 4.38, -0.51, 2.26, 0, 43],
      [-11.5, 11, 12, 1, 7, -1, 73],
    ],
    enter() {
      born = NaN
      pull = 0
      holdTime = 0
      lastTone = -99
    },
    leave() {
      pull = 0
      holdTime = 0
      inertia.set(0, 0, 0)
      for (const b of drops) {
        b.v.setScalar(0)
        b.pos.copy(b.origin)
      }
    },
    hint: (f) => (!f.done && Math.hypot(f.p.x, f.p.z) < 14 ? '按住 E　/　牵引液滴' : ''),
    walk(next) {
      const r = Math.hypot(next.x, next.z)
      if (r < 2.75) {
        const a = Math.atan2(next.z, next.x)
        next.x = 2.75 * cos(a)
        next.z = 2.75 * sin(a)
      }
      return false
    },
    update(f) {
      const { p, t, dt } = f
      if (Number.isNaN(born)) {
        born = t
        lastP.copy(p)
      }
      const playing = f.active && f.held && Math.hypot(p.x, p.z) < 14
      holdTime = playing ? holdTime + dt : 0
      if (playing && !f.done && holdTime > 1.06) f.discover()
      const smooth = 1 - Math.exp(-dt * 3)
      if (f.tour) pull = smoothstep(t, 5, 8) * (1 - smoothstep(t, 10, 13))
      else pull = damp(pull, playing ? 1 : 0, 2.78, dt)
      if (f.active && pull > 0.12 && t - lastTone > 0.59) {
        f.sound(284 + Math.round(1.5 * (1 + sin(t * 1.6))) * 71, 1.8, 0.016, hand)
        lastTone = t
      }
      uniforms.t.value = t
      uniforms.unfurl.value = f.tour ? smoothstep(t, 1, 6) : smoothstep(t - born, 0, 6)
      uniforms.tension.value = pull
      if (f.tour || dt === 0) uniforms.drawTo.value.copy(p)
      else uniforms.drawTo.value.lerp(p, smooth)
      hand.copy(p).addScaledVector(f.dir, f.tour ? 3.48 : 2.65)
      const tangent = d.crossVectors(f.dir, unitY)
      if (tangent.lengthSq() > 1e-6) right.copy(tangent).normalize()
      up.crossVectors(right, f.dir).normalize()
      hand.y = Math.max(0.6, hand.y)
      if (dt > 0)
        inertia.lerp(
          d
            .subVectors(p, lastP)
            .multiplyScalar(1 / dt)
            .clampLength(0, 4),
          smooth,
        )
      lastP.copy(p)
      const elapsed = Math.min(0.055, dt)
      let index = 0
      for (const b of drops) {
        const a = b.phase + t * b.speed,
          top = b.origin.y > 0.08
        const travel =
          (top ? -1 : 1) * (top ? 1.77 + 0.76 * cos(b.phase) : 4.16) * pow(0.5 + 0.5 * sin(a), 1.47)
        const reach = 1 - smoothstep(b.origin.distanceTo(hand), 5, 13)
        const close = 1 - smoothstep(b.origin.distanceTo(p), 2, 9)
        const r = b.r,
          k = pull * reach * (1 - 0.18 * (1 - reach) * sin(b.phase))
        resting.copy(b.origin)
        resting.y = Math.max(0.13, resting.y + travel)
        resting.x += 0.11 * sin(a * 0.91) * travel
        resting.z += 0.13 * cos(a * 1.8) * travel
        resting.addScaledVector(inertia, 0.17 * close)
        // Let the eye look through the hollow of the current. Draw nearer drops
        // first, with the far side arriving on the next wave.
        const angle = b.angle + 0.353 * t + 0.46 * sin(0.52 * t - b.phase)
        const radius = 0.93 + 0.28 * sin(a) + 0.16 * sin(3 * angle + t * 0.27)
        anchor
          .copy(hand)
          .addScaledVector(right, 1.26 * radius * cos(angle))
          .addScaledVector(up, radius * (sin(angle) * 0.84 + cos(angle) * 0.31))
          .addScaledVector(f.dir, 0.67 * sin(angle * 2 + a))
        anchor.y = Math.max(0.17, anchor.y)
        anchor.lerp(resting, 1 - k)
        if (f.tour || (dt === 0 && b.pos.equals(b.origin))) b.pos.copy(anchor)
        else {
          b.v
            .addScaledVector(d.subVectors(anchor, b.pos), elapsed * 22)
            .multiplyScalar(Math.exp(-elapsed * 4.7))
          b.pos.addScaledVector(b.v, elapsed)
        }
        // During a rapid turn, preserve a clear near plane. Avoid abrupt clipping.
        const visibility = smoothstep(b.pos.distanceTo(p), 0.64, 1.57)
        if (visibility === 0) continue
        temp.position.copy(b.pos)
        const stretch =
          0.085 * absSin(2 * a) +
          0.53 * absSin(a * 1.64) * k +
          Math.min(1.22, b.v.length() * 0.154) +
          0.64 * (1 - smoothstep(Math.abs(travel), 0, 4 * r))
        const mid = r / Math.sqrt(1 + stretch)
        temp.scale.set(mid, r * (1 + stretch), mid).multiplyScalar(visibility)
        d.set(0.29 * k * cos(angle), top ? 1 : -1, 0.31 * k * sin(angle)).addScaledVector(b.v, -0.17)
        if (d.lengthSq() > 0.001) temp.quaternion.setFromUnitVectors(unitY, d.normalize())
        else temp.quaternion.identity()
        temp.updateMatrix()
        beads.setMatrixAt(index++, temp.matrix)
        // A pair shares volume at the apex of a pulse.
        temp.position.add(d.set(cos(a), 0.17, sin(a)).multiplyScalar(r * 2.59 * (1 + sin(2 * a))))
        temp.scale.setScalar(visibility * r * (0.26 + 0.27 * absSin(a)))
        temp.updateMatrix()
        beads.setMatrixAt(index++, temp.matrix)
        d.subVectors(b.origin, b.pos)
        const gap = d.length(),
          neck = r * 0.68 * (1 - smoothstep(gap, r, 5.2 * r))
        if (neck < 0.001 || gap < 0.001 || visibility < 1) continue
        temp.position.copy(b.pos).lerp(b.origin, 0.5)
        temp.scale.set(neck, 0.55 * gap, neck)
        if (gap > 0.0001) temp.quaternion.setFromUnitVectors(unitY, d.normalize())
        temp.updateMatrix()
        beads.setMatrixAt(index++, temp.matrix)
      }
      beads.count = index
      beads.instanceMatrix.needsUpdate = true
    },
  }
}
function absSin(x: number) {
  return Math.abs(Math.sin(x))
}

