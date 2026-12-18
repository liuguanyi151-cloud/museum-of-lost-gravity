import { scheme } from '../study'
import * as T from 'three'
import { seed } from '../art'
import type { Hall, Exhibit } from '../core'

// Angles travel longitudinally and azimuthally at unequal rates. A moving
// section of the folded torus constricts and inverts its aspect ratio.
const vertexShader = /* glsl */ `
attribute vec4 strand;
uniform float t, sizeScale, rest, struck;
uniform vec3 observer, impulse;
varying vec2 disk;
varying vec3 centre, vpos;
varying float radius, energy, sky;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 float a=strand.x+t*.079+.18*sin(.31*t)+.057*sin(strand.y*2.+t*.73);
 // Retain sheets at distance without locking the close-up to a lattice.
 float drift=sin(a*11.+strand.y*3.+t*.41);
 a+=strand.z*(.009+.008*drift)+.006*(strand.w-.5);
 float b=strand.y-.33*t+.044*(strand.w-.5)+.048*strand.z*drift;
 float phase=3.*a-t*.69;
 float wave=sin(phase);
 float neck=exp(3.1*(cos(2.*a+t*.45)-1.));
 float breath=sin(.43*t);
 float swell=1.+.068*breath-.22*neck+.06*cos(phase*2.);
 float twist=2.*a+.27*t+.6*wave;
 vec3 root=vec3((9.65+sin(phase)*.82)*cos(a),3.11*sin(a)+1.57*sin(2.*a+.22*t)-.97*cos(a+.3),4.08*sin(2.*a-.21*t)+1.2*sin(a));
 vec2 crossSection=vec2(2.91*cos(b),1.39*sin(b))*swell;
 crossSection+=vec2(.36*sin(4.*b+phase),.52*cos(2.*b-phase));
 crossSection=turn(twist)*crossSection*(1.+.13*strand.z+pow(max(strand.z,0.),14.)*.45);
 vec3 radial=vec3(cos(a),sin(a),0.);
 vec3 q=root+radial*crossSection.x+vec3(0.,0.,crossSection.y);
 float tail=strand.z*strand.z*strand.z;
 float driftPhase=a*2.+.52*t+.2*strand.z;
 float slip=sin(b+phase+t*.23);
 #ifdef HELIX
   float x=cos(a),axis=4.7*x-.34*t+sin(b)*.85;
   float w=3.2+1.6*sin(a)+crossSection.y;
   q=vec3(10.*x+crossSection.x,cos(axis)*w+x*1.9,sin(axis)*w+3.4*sin(a));
 #elif defined(CANOPY)
   vec2 cut=turn(.34*sin(.41*t)+a*2.)*vec2(3.2*cos(b),sin(b));
   float fold=.57*sin(3.*a+.28*t)+.33*cos(4.*a+.34*t);
   q=vec3(8.*cos(a),3.8*sin(a)+1.1*cos(a),6.1*sin(2.*a+.3*t));
   q.xy+=vec2(cos(a),sin(a))*(fold*2.+cut.x);
   q.z+=cut.y+1.8*cos(b)*sin(driftPhase);
 #else
   float signY=sign(sin(a));
   float wing=cos(a);
   float rib=pow(abs(sin(a)),.55);
   float curl=sin(wing*3.3+.4*t+1.24*signY+.65*sin(b)+.06*strand.z);
   float pinch=mix(.15,1.,smoothstep(.03,.78,abs(wing+.4*sin(t*.33))));
   q=vec3(10.55*wing+1.04*cos(b+wave)+.5*strand.z,2.25*wing+rib*signY*(1.48+3.04*pinch),5.48*sin(a*2.+.31*t));
   q.y+=curl*1.92+cos(b)*(.75+pinch*.59)+.73*sin(driftPhase)+1.37*sin(3.*a+.26*t);
   q.x+=1.82*signY*rib*cos(wing*1.27+.37*t);
   q.z+=sin(b)*2.22+1.8*curl-1.;
 #endif
 q+=tail*vec3(cos(3.*b),sin(b),slip)*(.39+pow(abs(tail),4.)*1.24);
 // Visibility of the skylights across the fold, approximated by its local
 // elliptical normal. The interior of the flock catches much less light.
 vec2 gradient=turn(twist)*vec2(.49*cos(b),sin(b));
 vec3 normalAtFold=normalize(radial*gradient.x+vec3(0.,0.,gradient.y));
 float exposed=dot(normalAtFold,normalize(vec3(-.48,.91,.29)));
 float crest=smoothstep(-.49,.94,exposed);
 sky=(.033+1.35*crest*crest)*(.25+.81*smoothstep(-.96,.75,strand.z));
 sky*=.23+.87*smoothstep(-8.,6.,q.z+1.9*sin(4.*a));
 sky+=.041*pow(.5+.5*sin(7.*a-b+t*.55),4.);
 q*=vec3(1.+.09*breath,.97,1.0);
 q.xz=turn(.37*sin(t*.12))*q.xz;
 q.y=6.91+q.y*.87;
 float tide=smoothstep(-.65,1.,sin(t*.44+.34*q.x));
 q.y+=.52*tide;
 q.xz*=1.-.084*tide;
 q.y=.38+sqrt((q.y-.38)*(q.y-.38)+.03);
 // The wave packet travels at a fixed speed across the whole sculpture.
 float age=t-struck;
 vec3 diff=q-impulse;
 float path=length(diff)-5.6*age;
 float packet=exp(-.3*path*path)*smoothstep(0.,.14,age)*(1.-smoothstep(3.,6.,age));
 q+=diff/(.001+length(diff))*(packet*(1.87+strand.z*.44));
 energy=packet*.84+pow(.5+.5*cos(4.*b+7.*a-t*2.5),17.)*pow(.5+.5*cos(phase-.86*t),7.);
 // The observer peels away only the outer lamina. Preserve the large silhouette.
 float catchment=smoothstep(.0,.46,rest-.42*strand.y/6.283)*smoothstep(.908,.979,strand.w)*(1.-smoothstep(12.,17.,length(observer.xz)));
 float orbit=2.*b+a+.44*strand.z;
 vec3 satellite=observer+vec3(3.62*cos(orbit),.39*sin(2.*orbit+t)+.38*strand.z-.21,3.62*sin(orbit));
 q=mix(q,satellite,catchment)+vec3(0.,sin(orbit),cos(orbit))*2.*sin(catchment*3.14159);
 sky=mix(sky,.91,catchment);
 vec3 toEye=q-observer;
 float dist=length(toEye);
 q+=normalize(toEye+vec3(.0001))*max(0.,2.7-dist)*.86;
 q.y=max(.19,q.y);
 radius=(.038+.043*strand.w+.009*strand.z)*sizeScale*(1.-.19*catchment);
 centre=(modelMatrix*vec4(q,1.)).xyz;
 vpos=(viewMatrix*vec4(centre,1.)).xyz;
 // Camera-facing impostors. Reconstruct the spherical surface and depth per pixel.
 vec3 outward=normalize(-vpos);
 vec3 right=normalize(cross(vec3(0.,1.,0.),outward));
 vec3 up=cross(outward,right);
 disk=position.xy;
 gl_Position=projectionMatrix*vec4(vpos+(right*disk.x+up*disk.y)*radius,1.);
}`

const fragmentShader = /* glsl */ `
uniform mat4 projectionMatrix, modelMatrix;
varying vec2 disk;
varying vec3 centre, vpos;
varying float radius, energy, sky;
float pane(vec2 uv,vec2 halfSize,float blur){
 vec2 edge=abs(uv)-halfSize;
 return 1.-smoothstep(-blur,blur,max(edge.x,edge.y));
}
void main(){
 float d=dot(disk,disk);
 if(d>1.)discard;
 float nz=sqrt(1.-d);
 vec3 outward=normalize(-vpos);
 vec3 right=normalize(cross(vec3(0.,1.,0.),outward));
 vec3 up=cross(outward,right);
 vec3 n=outward*nz+right*disk.x+up*disk.y;
 vec4 hit=projectionMatrix*vec4(vpos+radius*n,1.);
 gl_FragDepth=hit.z/hit.w*.5+.5;
 vec3 R=reflect(-outward,n)*mat3(viewMatrix);
 vec3 N=n*mat3(viewMatrix);
 vec3 p=centre-modelMatrix[3].xyz;
 float softness=clamp(.095*length(vpos),.09,3.1);
 // Parallax-correct reflections of the four skylights and the floor's virtual image.
 vec2 above=p.xz+(19.95*sign(R.y)-p.y)*R.xz/max(.0001,abs(R.y))*sign(R.y);
 vec2 uv=abs(above)-vec2(7.45,7.8);
 float panel=pane(uv,vec2(5.4,6.7),softness);
 vec2 side=p.yz+R.yz*(21.7-sign(R.x)*p.x)/max(.001,abs(R.x));
 float strip=pane(vec2(side.x-9.,abs(side.y)-9.),vec2(8.5,2.8),softness);
 float env=.014+.2*max(R.y,0.)+.09*max(-R.y,0.)+.29*exp(-abs(R.y-.062)*11.);
 env+=panel*(R.y>0.?4.36:.58)+strip*1.97;
 // Area-light prefilter for sub-pixel highlights.
 float soft=pow(max(0.,dot(R,normalize(vec3(-.46,.8,.16)))),5.);
 env+=soft*.37;
 float occ=.75+.23*N.y+.11*nz;
 vec3 color=vec3(.94,.974,1.02)*env*occ*sky;
 color+=vec3(.76,.83,.98)*(.22*pow(1.-nz,3.)+.025+.102*energy)*sqrt(sky);
 color+=vec3(1.,.86,.61)*energy*(.098+.76*panel);
 gl_FragColor=vec4(mix(color,vec3(.022,.032,.041),smoothstep(16.,57.,length(vpos))*.5),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`

export default function build(h: Hall): Exhibit {
  h.shell({ wall: 0x393d42, floor: 0x14181d, ceiling: 0x15181c })
  h.light(0xd8e4ff, 0x979493, 0.41, 0xfff6e9, 1.42, [-11, 27, 6])
  h.fog(0x393f48, 0.011, 0.26)
  h.pool(0, 0.015, 0, 44, 50, 0x11171c)
  // Lay the skylights above deep fins. The player reads a luminous slit
  // at low angles, while the upward-facing silver sees the entire aperture.
  const diffuser = new T.ShaderMaterial({
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 v;void main(){
      float edge=max(abs(v.x)/5.4,abs(v.z)/6.7);
      float l=.08+.66*(1.-smoothstep(.12,1.,edge));
      gl_FragColor=vec4(vec3(.91,.94,1.)*l,1.);
    }`,
  })
  const fins = new T.InstancedMesh(new T.BoxGeometry(11, 0.59, 0.087), h.concrete(0x353a40), 44)
  const mat = new T.Matrix4()
  let k = 0
  h.scene.add(fins)
  for (const j of [-1, 1]) {
    const rim = new T.PointLight(j === 1 ? 0xd2e9ff : 0xf7dec0, 143, 23)
    rim.position.set(j * 13, 6, -18)
    h.scene.add(rim)
  }
  const slit = new T.MeshBasicMaterial({ color: new T.Color(0.21, 0.254, 0.29) })
  const basalt = h.concrete(0x393d42)
  for (const i of [-1, 1]) {
    for (const j of [-1, 1]) {
      for (let b = 0; b < 11; b++) {
        mat.makeRotationX(-0.02).setPosition(7.45 * i, 19.53, 7.8 * j + 1.276 * (b - 5))
        fins.setMatrixAt(k++, mat)
      }
      h.box(7.45 * i, 20.95, 7.8 * j, 11.3, 1.95, 13.9, basalt, 0.05).castShadow = false
      h.box(7.45 * i, 19.95, 7.8 * j, 10.8, 0.06, 13.4, diffuser).castShadow = false
      h.box(21.93 * i, 9, 9 * j, 0.05, 17, 5.6, slit).castShadow = false
    }
    // Tapered side returns break the view into the luminous slot.
    for (const j of [-1, 1])
      for (let k = 0; k < 6; k++) {
        const blade = h.box(20.7 * i, 9.3, (6.9 + 0.9 * k) * j, 1.62, 18.6, 0.085, basalt, 0.022)
        blade.rotation.y = i * j * 0.39
      }
    for (const z of [-19, -5.95, 0, 5.95, 19]) {
      const depth = Math.abs(z) > 10 ? 12 : Math.abs(z) > 1 ? 1.5 : 9
      const x = 19.7 * i
      if (Math.abs(z) === 19) {
        for (let l = 0; l < 5; l++) {
          h.box(17.72 * i, 11, z - 5.4 + 2.7 * l, 0.36, 22, 0.21, basalt, 0.032)
        }
      }
      h.box(x, 11, z, 3.6, 22, depth, basalt, 0.054)
      h.block(x, z, 3.6, depth)
    }
    // Deep returns make the side diffusers indirect when seen obliquely.
    for (const j of [-1, 1]) {
      const z = 9 * j
      h.box(18.51 * i, 10.35, z, 1.3, 20.7, 3.5, basalt, 0.03)
      h.block(18.51 * i, z, 1.3, 3.5)
    }
  }
  const count = [8700, 15700, 32600, 49600][h.q],
    rand = seed(7301)
  const geom = new T.InstancedBufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3))
  geom.setIndex([0, 1, 2, 0, 2, 3])
  const data = new Float32Array(4 * count)
  for (let j = 0; j < count; j++) {
    const a = (2 * Math.PI * (j + 0.37 * rand())) / count
    const b = 2 * Math.PI * (((j * 0.61803398875) % 1) + 0.004 * rand())
    data.set([a, b, rand() * 2 - 1, rand()], 4 * j)
  }
  geom.setAttribute('strand', new T.InstancedBufferAttribute(data, 4))
  geom.instanceCount = count
  const uniforms = {
    t: { value: 0 },
    sizeScale: { value: [1.52, 1.22, 1, 0.84][h.q] },
    rest: { value: 0 },
    observer: { value: new T.Vector3() },
    impulse: { value: new T.Vector3() },
    struck: { value: -100 },
  }
  const flock = new T.Mesh(
    geom,
    new T.ShaderMaterial({
      defines: { [{ A: 'HELIX', B: 'CANOPY', C: 'WINGS' }[scheme('C')]]: 1 },
      uniforms,
      vertexShader,
      fragmentShader,
    }),
  )
  flock.frustumCulled = false
  h.scene.add(flock)
  const centre = new T.Vector3(0, 6.3, 0),
    delta = new T.Vector3()
  let sounded = -3,
    still = false
  return {
    shots: [
      [0, 1.65, 23, 0, 6, 0, 57],
      [4.1, 4.1, 22.7, 0, 6.9, 0, 52],
      [4, 2, 8, -1, 6.1, 0, 66],
      [-9.5, 7.1, 6.8, -5, 6.3, 0, 31],
      [15, 1.1, -13, -2, 6.3, 1, 63],
    ],
    update(f) {
      const { p, t, active, tour } = f
      uniforms.observer.value.copy(p)
      uniforms.t.value = t
      const dist = Math.hypot(p.x, p.z)
      const resting = active && dist < 14 && f.idle > 1.1
      uniforms.rest.value = tour
        ? T.MathUtils.smoothstep(t, 8.6, 11.1) * (1 - T.MathUtils.smoothstep(t, 11.35, 14.4))
        : T.MathUtils.damp(uniforms.rest.value, resting ? 1 : 0, 1.25, f.dt)
      if (!active) return
      if (tour) {
        uniforms.struck.value = 5.6
        uniforms.impulse.value.set(-6, 5, 2)
      } else if (f.click) {
        const aim = uniforms.impulse.value
        const reach = Math.max(1.6, delta.subVectors(centre, p).dot(f.dir) - 3)
        aim.copy(p).addScaledVector(f.dir, reach)
        uniforms.struck.value = t
        if (!f.done && dist < 18) f.discover()
      }
      if ((f.click || (!still && resting) || (tour && t >= 5.6 && t < 5.8)) && t - sounded > 0.3) {
        sounded = t
        f.sound(436, 1.5, 0.024, uniforms.impulse.value)
        f.sound(659, 1.85, 0.017, centre)
      }
      if (!tour && !f.done && resting && f.idle > 3) f.discover()
      still = resting
    },
    leave() {
      uniforms.rest.value = 0
      uniforms.struck.value = -100
      still = false
      sounded = -3
    },
    hint: (f) => (!f.done && Math.hypot(f.p.x, f.p.z) < 18 ? '轻触鼠标  /  唤起波动　　或静立片刻' : ''),
  }
}
