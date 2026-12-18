import * as T from 'three'
import type { Hall, Exhibit } from '../core'
import { seed } from '../art'
import { stoneTex } from '../architecture/material'

import { createFigure } from './carving'
import { modelGeometry } from '../atelier'
const { sin, cos, PI } = Math
const TAU = 2 * PI,
  V = T.Vector3
const smooth = T.MathUtils.smoothstep

const declarations = `
attribute vec4 origin;
attribute vec2 shade;
uniform float pulse, clock;
uniform vec3 witness;
varying float patina;
varying vec3 stonePoint;
mat3 spinChip(vec3 a,float angle){
 float c=cos(angle),s=sin(angle),b=1.-c;
 return mat3(
  c+b*a.x*a.x,b*a.y*a.x+s*a.z,b*a.z*a.x-s*a.y,
  b*a.x*a.y-s*a.z,c+b*a.y*a.y,b*a.z*a.y+s*a.x,
  b*a.x*a.z+s*a.y,b*a.y*a.z-s*a.x,c+b*a.z*a.z);
}
`
const movement = `
vec3 delta=vec3(0.); mat3 turn=mat3(1.);
if(shade.y==3.) {
float key=origin.w;
vec3 relative=origin.xyz-witness;
float distanceToBody=length(relative*vec3(1.,.79,1.));
float front=pulse*11.8-distanceToBody+key*1.6-smoothstep(7.,12.,origin.y)*2.35;

 // Open two irregular seams from the sides. A continuous central section
 // holds together until the wave has travelled through the outer drapery.
 vec3 gaze=normalize(vec3(-witness.x,.001,-witness.z));
 vec3 wing=vec3(-gaze.z,0.,gaze.x);
 float lateral=dot(origin.xyz,wing);
 float seam=lateral+.32*sin(origin.y*1.8+origin.z*.91);
 float edge=smoothstep(.44,1.84,abs(seam));
 front-= (1.-edge)*(.86+4.2*smoothstep(2.,9.,origin.y))+2.31*(1.-key);
// Preserve the core in the observer's sightline and let the mass at
 // the hem open into two continuous streams rather than a radial burst.
 float rim=smoothstep(.34,1.83,abs(seam));
 float release=smoothstep(-.6,4.7,front)*smoothstep(.0,.62,pulse);
 release*=smoothstep(.11,.49,key)*rim*(.46+.54*smoothstep(-1.,1.,dot(origin.xyz,-gaze)));
 release*=.73+.27*smoothstep(3.1,7.7,origin.y);
float lag=1.+.11*sin(front*1.1)*exp(-max(0.,front)*.18);
float a=key*311.61;
float phase=clock*.31+a;
vec3 axis=normalize(vec3(cos(a),sin(a*1.7),sin(a)));
// A fault separates the mass borne on the left shoulder.
float line=origin.y+.92*origin.x+sin(origin.z*2.6+origin.y*.6)*.57;
float fracture=exp(-pow(abs(line-8.4)*.73,2.));
float ambient=(.98*fracture+.028)*smoothstep(.58,.986,key);
ambient*=smoothstep(.36,2.,abs(origin.x))*smoothstep(.0,.75,origin.y);
ambient*=.72+.24*sin(phase);

float wind=release*lag*(.12+.88*smoothstep(.09,.82,key+.13*edge));
turn=spinChip(axis,wind*(1.35+.81*sin(phase))+ambient*.8);
delta=normalize(vec3(origin.x,.2,origin.z))*ambient*(4.48+sin(phase*.93));
 delta.y+=ambient*(1.7+sin(phase*.87));
vec3 vector=normalize(.34*axis+wing*tanh(3.*seam)*1.72+.61*vec3(0,1,0)+.52*gaze);
vec3 offset=vector*(.3+key*key*3.56)+vec3(cos(phase),.72*sin(phase)+1.8,sin(phase))*.72;
if(key<.007 && origin.y<6. && rim>.6){
 wind=release*lag;
 float r=2.6+.44*sin(phase);
 vec3 halo=witness+vec3(cos(phase)*r,1.4+.87*cos(phase*2.)+.15*origin.y,sin(phase)*r);
 offset=halo-origin.xyz;
}
// Preserve a clear hand span at the eye even on the return swing.
 vec3 farPoint=origin.xyz+offset*wind+delta-witness;
 float clearance=smoothstep(.46,1.63,length(farPoint));
 delta+=offset*wind;
 delta+=normalize(farPoint+vec3(.001))*(1.-clearance)*1.18*wind;
delta.y=max(delta.y,-origin.y+.17*release);
}
// The elbow is the fixed point of a single slow gesture.
vec3 elbow=vec3(2.08,8.29,1.94);
float bend=(shade.y==1.?1.:0.)*(.5+.5*sin(clock*.33));
mat3 lift=spinChip(normalize(vec3(-1.,0.,.2)),.257*bend);
vec3 home=elbow+lift*(origin.xyz-elbow);
turn=turn*lift;
patina=shade.y>=2.?-shade.x:shade.x;
stonePoint=position;
`

function figure(h: Hall) {
  const geometry = modelGeometry('figure', h.q, createFigure)
  const uniform = {
    clock: { value: 0 },
    pulse: { value: 0 },
    witness: { value: new V(0, 2, 15) },
    stone: { value: stoneTex },
  }
  const marble = new T.MeshStandardMaterial({ color: 0xe0d8cc, roughness: 0.68 })
  const depth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
  for (const m of [marble, depth]) {
    m.customProgramCacheKey = () => (m === depth ? 'lostDepth' : 'lostMarble')
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniform)
      s.vertexShader =
        declarations +
        s.vertexShader
          .replace('void main() {', 'void main() {\n' + movement)
          .replace(
            '#include <beginnormal_vertex>',
            '#include <beginnormal_vertex>\n objectNormal=turn*objectNormal;',
          )
          .replace('#include <begin_vertex>', 'vec3 transformed=home+turn*(position-origin.xyz)+delta;')
      if (m === depth) return
      s.fragmentShader =
        'varying float patina; varying vec3 stonePoint; uniform sampler2D stone;\n' +
        s.fragmentShader.replace(
          '#include <map_fragment>',
          `
     vec2 uv=stonePoint.xy+stonePoint.z*vec2(.61,-.39);
     vec3 grit=texture2D(stone,uv*.507).rgb;
     float vein=sin(dot(stonePoint,vec3(6.,-2.,3.))+grit.x*3.);
     float dust=texture2D(stone,uv*2.).b;
     if(patina<0.) diffuseColor.rgb*=vec3(.759,.764,.773);
     diffuseColor.rgb*=abs(patina)*(.936+.52*(grit.x-.5)+.315*(dust-.5)-.136*smoothstep(.91,1.,vein));
    `,
        )
    }
  }
  const body = new T.Mesh(geometry, marble)
  body.frustumCulled = false
  body.castShadow = body.receiveShadow = true
  body.customDepthMaterial = depth
  h.scene.add(body)
  return { uniform, depth }
}

// Sampled transverse planes give the shaft depth, allowing the hand and
// shoulder to intercept the light. The same slope drives the suspended dust.
function shaft(h: Hall, start: T.Vector3, end: T.Vector3) {
  const center = end.clone().lerp(start, 0.5),
    up = start.clone().sub(end).normalize()
  const slices = [18, 28, 42, 56][h.q],
    length = start.distanceTo(end)
  const mat = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { invCount: { value: 1 / slices } },
    vertexShader: `
   varying vec2 tex; varying float fall;
   void main(){
    tex=uv*2.-1.;
    vec4 p=instanceMatrix*vec4(position,1.);
    fall=smoothstep(-3.,8.,p.y);
    gl_Position=projectionMatrix*modelViewMatrix*p;
   }`,
    fragmentShader: `
   varying vec2 tex; varying float fall;
   uniform float invCount;
   void main(){
    float t=length(tex);
    float glow=exp(-t*t*7.)*.56+.44*(1.-smoothstep(.39,.92,t));
    gl_FragColor=vec4(vec3(.96,.73,.47),glow*invCount*fall*1.49);
   }`,
  })
  const grid = new T.InstancedMesh(new T.PlaneGeometry(1, 1), mat, slices)
  const temp = new T.Object3D()
  temp.rotation.x = -PI / 2
  for (let i = 0; i < slices; i++) {
    const t = i / slices
    temp.position.y = (t - 0.5) * length
    temp.scale.setScalar(3 + (1 - t) * 11)
    temp.updateMatrix()
    grid.setMatrixAt(i, temp.matrix)
  }
  grid.position.copy(center)
  grid.quaternion.setFromUnitVectors(new V(0, 1, 0), up)
  h.scene.add(grid)
  const dust = new T.BufferGeometry(),
    rnd = seed(37),
    xyz: number[] = []
  for (let i = 0; i < 550 * (h.q + 1); i++) {
    const t = rnd(),
      a = rnd() * TAU,
      r = (4 - 3 * t) * Math.sqrt(rnd())
    xyz.push(r * cos(a), (t - 0.5) * length, r * sin(a))
  }
  dust.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  const cloud = new T.Points(
    dust,
    new T.PointsMaterial({
      size: 0.015,
      color: 0xf7dfb9,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    }),
  )
  cloud.position.copy(grid.position)
  cloud.quaternion.copy(grid.quaternion)
  h.scene.add(cloud)
  return cloud
}

export default function build(h: Hall): Exhibit {
  h.shell({ wall: 0x45454a, ceiling: 0x454242, floor: 0x343437 })
  h.fog(0x182330, 0.021, 0.09)
  const plaster = h.concrete(0x504e4c)
  const reveal = h.concrete(0x27292f)
  const edge = h.concrete(0x655f57)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x = sign * (11.7 + i * 1.3),
        z = -15 + i * 6.7
      // Recess the foot of each pier and return the inner jamb in two planes.
      h.box(x, 16.21, z, 2.4, 31.58, 4.9, plaster, 0.032)
      h.box(x, 0.232, z, 2.22, 0.376, 4.62, reveal)
      h.box(x, 0.069, z, 2.53, 0.136, 5.07, edge, 0.016)
      h.box(x, 0.401, z, 2.336, 0.032, 4.856, edge, 0.006)
      h.box(x - sign * 0.69, 16.21, z + 2.58, 0.46, 31.58, 0.29, edge, 0.024)
      h.box(x + sign * 0.39, 16.21, z + 2.65, 0.71, 31.58, 0.42, reveal)

      h.block(x, z + 0.205, 2.4, 5.31)
    }
    h.box(sign * 9, 16, -18, 9, 32, 4, plaster)
    h.block(sign * 9, -18, 9, 4)
    // Weak indirect spill catches the deep reveals along the colonnade.
    const reflected = new T.PointLight(0xc9c5c0, sign > 0 ? 97 : 54, 33, 2)
    reflected.position.set(sign * 6.7, 11.6, -6.8)
    h.scene.add(reflected)
  }
  // Deep rear reveal frames the unaltered clear aisle below.
  h.box(0, 19.24, -18.14, 9, 25.52, 3.72, plaster, 0.04)
  h.box(0, 6.424, -18.14, 9, 0.112, 3.71, reveal)
  const opening = new V(-8.3, 31.88, 13.2),
    impact = new V(0.09, 11.67, 1.44)
  const floor = impact.clone().lerp(opening, -impact.y / (opening.y - impact.y))
  const source = new T.Mesh(
    new T.CircleGeometry(1.32, 64),
    new T.MeshBasicMaterial({ color: new T.Color(8, 6, 3) }),
  )
  source.position.copy(opening)
  source.rotation.x = PI / 2
  // The plaster shaft opens into a splayed concrete well. The interior
  // slopes clear the sun's oblique path even at the low edge.
  const drum = new T.Mesh(
    new T.LatheGeometry(
      [
        new T.Vector2(1.297, 0),
        new T.Vector2(1.392, -0.16),
        new T.Vector2(2.227, -1.083),
        new T.Vector2(2.228, -1.149),
        new T.Vector2(2.651, -1.149),
        new T.Vector2(2.667, -1.106),
        new T.Vector2(2.812, 0.15),
      ],
      80,
    ),
    plaster,
  )
  drum.position.copy(opening)
  h.scene.add(drum)
  const lantern = new T.PointLight(0xffdfb8, 45, 13, 2)
  lantern.position.copy(opening).y -= 2.7
  h.scene.add(lantern)
  const key = new T.SpotLight(0xffe7c8, 2420, 46, 0.28, 0.61, 2)
  key.position.copy(opening)
  key.target.position.copy(impact)
  key.castShadow = h.q > 0
  key.shadow.mapSize.setScalar([512, 1024, 2048, 2048][h.q])
  key.shadow.camera.near = 6
  key.shadow.camera.far = 43
  key.shadow.normalBias = 0.016
  key.shadow.bias = -0.00012
  const fill = new T.HemisphereLight(0xb4c5d6, 0x976d51, 0.286)
  const bounce = new T.PointLight(0xfce9cc, 14.6, 15, 1.9)
  bounce.position.set(2.09, 10.19, 5.28)
  h.scene.add(source, key, key.target, fill, bounce)
  const cloud = shaft(h, opening, floor)
  const { uniform, depth } = figure(h)
  let velocity = 0,
    age = 0
  const contact = new T.Mesh(
    new T.PlaneGeometry(8, 7),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 pos; void main(){pos=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 pos; void main(){float r=length(pos+vec2(.04,.04));gl_FragColor=vec4(.002,.002,.003,.8*(1.-smoothstep(.35,.79,r)));}',
    }),
  )
  contact.rotation.x = -PI / 2
  contact.position.y = 0.009
  h.scene.add(contact)
  h.block(0, 0, 4.92, 4.79)
  return {
    shots: [
      [0, 1.65, 24.4, 0, 7.2, 0, 40],
      [-7.6, 5.9, 17.4, 0, 7.6, 0, 49],
      [-3.8, 2.6, 6.8, 0.6, 9.25, 1, 60],
      [-2.28, 11.64, 5.02, 0.3, 12.3, 1.85, 46],
      [-9.1, 7.6, 19.5, 1, 9, 0, 59],
    ],
    update(f) {
      uniform.clock.value = f.t
      const radial = Math.hypot(f.p.x, f.p.z)
      // A first seam opens at the hem before the close-range lift.
      const target =
        1 - smooth(radial, 3.5, 11) + 0.21 * smooth(radial, 5.7, 7.8) * (1 - smooth(radial, 7.8, 10.8))
      const dt = Math.min(f.dt, 0.055)
      velocity += (target - uniform.pulse.value) * dt * 6.5
      velocity *= Math.exp(-dt * 4.05)
      uniform.pulse.value += velocity * dt
      uniform.witness.value.lerp(f.p, 1 - Math.exp(-dt * 3.5))
      if (f.active && !f.done) {
        age = target > 0.41 ? age + f.dt : 0
        if (age > 1.4) {
          f.sound(94, 2, 0.055, new V(0, 9, 1))
          f.discover()
        }
      }
      cloud.rotateY(f.dt * 0.044)
    },
    leave() {
      age = 0
      uniform.pulse.value = 0
      velocity = 0
    },
    dispose() {
      depth.dispose()
    },
  }
}
