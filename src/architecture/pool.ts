import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import type { Frame } from '../core'
import { stoneTex } from './material'
import { art } from '../art'
export function mirror(
  q: number,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  color: number,
  r?: number,
  steps = false,
) {
  const res = art.reflection[q]
  const pool = new Reflector(r ? new T.CircleGeometry(r, 192) : new T.PlaneGeometry(w, d), {
    color,
    textureWidth: res,
    textureHeight: Math.round(res * 0.68),
    multisample: 0,
    clipBias: 0.0001,
  })
  pool.rotation.x = -Math.PI / 2
  pool.position.set(x, y, z)
  const mat = pool.material as T.ShaderMaterial
  mat.uniforms.stone = { value: stoneTex }
  mat.uniforms.time = { value: 0 }
  const wave = Array.from({ length: 8 }, () => new T.Vector3(0, 0, -30))
  mat.uniforms.wave = { value: wave }
  mat.vertexShader =
    'varying vec3 vW;\n' + mat.vertexShader.replace('vUv =', 'vW=(modelMatrix*vec4(position,1.)).xyz; vUv =')
  mat.fragmentShader = `varying vec3 vW; varying vec4 vUv;uniform vec3 color,wave[8];uniform sampler2D tDiffuse,stone;uniform float time;
 void main(){
   vec2 p=vW.xz,uv=vUv.xy/vUv.w;
   vec2 n=texture2D(stone,p*vec2(.061,.14)+time*.007).rg-.5;
   n+=.58*(texture2D(stone,p.yx*.267-time*.012).rg-.5);
   float crest=0.;
   for(int i=0;i<8;i++){
     vec2 v=p-wave[i].xy;float a=max(0.,time-wave[i].z);
     float delta=length(v)-a*1.64;
     float k=cos(18.*delta)*exp(-abs(delta)*3.-a*.76)*smoothstep(.0,.15,a);
     n+=v/(.01+length(v))*k*1.46;crest+=k;
   }
   ${
     steps
       ? `vec2 field=mat2(.86,.51,-.51,.86)*p*1.39;
   vec2 cell=floor(field);float rng=fract(sin(dot(cell,vec2(12.57,39.04)))*3215.);
   vec2 jit=vec2(fract(12.51*rng),fract(6.37*rng))-.5;
   vec2 dir=fract(field)-.5-jit*.34;
   float rad=length(dir);float age=fract(time*.52+rng);
   float u=rad-age*(.38+.16*rng);
   float envelope=exp(-abs(u)*17.)*(1.-smoothstep(.23,.34,rad))*smoothstep(.0,.053,age);
   float filterWidth=max(.0001,fwidth(rad));
   float ripple=sin(84.*u)*envelope*(1.-smoothstep(.018,.085,filterWidth));
   n=n*1.32+dir*ripple*5.9;crest+=ripple*(.61+.91*rng);`
       : ''
   }
   vec3 eye=normalize(cameraPosition-vW);
   vec3 ref=texture2D(tDiffuse,clamp(uv+n*vec2(.007,.016),.001,.999)).rgb;
   float fr=.37+.53*pow(1.-abs(eye.y),3.);
   ${
     r === 14.9
       ? `float sun=1.-smoothstep(5.,6.9,length(p-vec2(3.,-1.4)+n*.57));
    float shade=smoothstep(2.78,5.18,length(p-vec2(1.83,-1.05)+n*.6));
    float lines=pow(max(.0,.44+1.24*n.y+.23*n.x),3.);
    ref+=vec3(.5,.419,.26)*sun*(.042+lines)*shade;
    ref*=mix(.53,1.,shade);
    ref+=vec3(.44,.39,.28)*max(0.,lines-.06)*shade*sun;`
       : ''
   }
   gl_FragColor=vec4(mix(color*(1.+crest*.29),ref*vec3(.91,.96,.99),fr)+max(crest,0.)*.052,1.);
 }`
  let last = -1,
    idx = 0
  pool.userData.tick = (f: Frame) => {
    mat.uniforms.time.value = f.t
    if (f.t - last > (steps ? 0.38 : 1.7) && (steps ? f.moving : f.p.length() < 12)) {
      last = f.t
      wave[idx++ % 8].set(f.p.x, f.p.z + pool.parent!.position.z, f.t)
    }
  }
  return pool
}
