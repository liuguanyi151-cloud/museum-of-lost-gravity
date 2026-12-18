import * as T from 'three'
import { seed } from '../../art'

// Trace parallel rays through a periodic height field into a light map.
// GBA store surface height and two signed slopes for spatial and temporal warping.
export function waveField() {
  const n = 256,
    m = n * 3,
    rand = seed(177),
    out = new Uint8Array(n * n * 4)
  const image = new Float32Array(n * n)
  const harmonics = Array.from({ length: 22 }, (_, i) => {
    const a = rand() * 2 * Math.PI,
      frequency = 1.9 + i * 0.41
    const u = Math.round(Math.cos(a) * frequency),
      v = Math.round(Math.sin(a) * frequency)
    const phase = rand() * 6,
      attenuation = 1 / Math.pow(frequency, 1.39)
    const wave = new Float32Array(m),
      gx = new Float32Array(m),
      gy = new Float32Array(m)
    for (let j = 0; j < m; j++) {
      const theta = (j * 2 * Math.PI) / m + phase,
        slope = Math.cos(theta) * attenuation
      wave[j] = Math.sin(theta) * attenuation
      gx[j] = u * slope
      gy[j] = v * slope
    }
    return { u, v, wave, gx, gy }
  })
  for (let y = 0; y < m; y++)
    for (let x = 0; x < m; x++) {
      let height = 0,
        dx = 0,
        dy = 0
      for (const { u, v, wave, gx, gy } of harmonics) {
        const idx = (x * u + y * v + 32 * m) % m
        height += wave[idx]
        dx += gx[idx]
        dy += gy[idx]
      }
      const u = x / 3 + dx * 4.28 + n,
        v = y / 3 + dy * 4.28 + n,
        i = Math.floor(u),
        j = Math.floor(v)
      const a = u - i,
        b = v - j,
        ip = (i + 1) % n,
        jp = (j + 1) % n
      image[(j % n) * n + (i % n)] += (1 - a) * (1 - b)
      image[(j % n) * n + ip] += a * (1 - b)
      image[jp * n + (i % n)] += (1 - a) * b
      image[jp * n + ip] += a * b
      if (x % 3 === 0 && y % 3 === 0) {
        const offset = 4 * (x / 3 + (y / 3) * n)
        out[offset + 1] = T.MathUtils.clamp(128 + height * 114, 0, 255)
        out[offset + 2] = T.MathUtils.clamp(128 + dx * 41, 0, 255)
        out[offset + 3] = T.MathUtils.clamp(128 + dy * 41, 0, 255)
      }
    }
  for (let k = 0; k < image.length; k++) out[k * 4] = Math.min(255, Math.pow(image[k] / 9, 1.21) * 43)
  return out
}
export function irradiance(out = waveField()) {
  const n = 256
  const tex = new T.DataTexture(out, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.minFilter = T.LinearMipMapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}

export const lightFunctions = /* glsl */ `
uniform float t, origin;
uniform sampler2D ripple;
vec3 local(vec3 wp){return wp-vec3(0.,0.,origin);}
float lace(vec2 uv){
 vec4 drift=texture2D(ripple,uv*.45+t*.011);
 float s=texture2D(ripple,uv+.08*(drift.ba-.5)+vec2(.028,.006)*t).r;
 float g=texture2D(ripple,uv.yx*1.51+.07*(drift.ab-.5)-.019*t).r;
 return min(1.36,s+.61*g);
}
float beams(vec3 p){
 vec2 q=p.xz*.026+vec2(.003,-.016)*(p.y-20.);
 float a=texture2D(ripple,q*.67+vec2(.006,.009)*t).g;
 float b=texture2D(ripple,q*.79-t*.005).g;
 float c=texture2D(ripple,vec2(.18*q.x,1.84*q.y)+t*.005).g;
 float veil=texture2D(ripple,q*.72+vec2(-.021,.003)*t).r;
 return pow(max(0.,.42*a+.31*b+.27*c),3.)*2.46+veil*.29;
}
vec3 scatter(vec3 p){
 float lift=clamp((p.y+1.)/36.,0.,1.);
 float axis=p.z-.46*(18.-p.y)+3.2-.5*sin(t*.2);
 float light=beams(p)*(.15+1.93*exp(-.019*axis*axis));
 vec3 deep=vec3(.001,.007,.019);
 vec3 mid=vec3(.003,.059,.127);
 vec3 surface=vec3(.38,.72,.76);
 vec3 ocean=mix(deep,mid,smoothstep(.02,.66,lift));
 ocean=mix(ocean,surface,pow(lift,4.25));
 return ocean*(.55+1.06*light)+vec3(.144,.31,.36)*light*(.14+.86*lift);
}
`

// The submerged eye path sees a changing column of scattered light, including
// shafts in front of the whale and a rolled underside at the top of the volume.
export const depths = /* glsl */ `
varying vec3 pos;
${lightFunctions}
void main(){
 vec3 p=local(pos);
 vec3 eye=local(cameraPosition), ray=normalize(p-eye);
 float distanceToSurface=max(0.,(4.-eye.x)/max(ray.x,.001));
 float reach=distance(eye,p);
 distanceToSurface=min(reach,distanceToSurface);
 vec3 medium=vec3(0.);
 float glare=0.;
 for(int i=0;i<SAMPLES;i++){
   float w=(float(i)+.5)/float(SAMPLES);
   vec3 at=mix(eye+ray*distanceToSurface,p,w);
   medium+=scatter(at);
   glare+=beams(at)*smoothstep(4.,30.,at.y);
 }
 medium/=float(SAMPLES);
 float y=clamp((p.y-10.)/25.,0.,1.);
 vec3 farLight=mix(vec3(.001,.008,.022),vec3(.039,.214,.304),y);
 vec3 color=medium*.78+farLight*.41+vec3(.41,.35,.25)*glare/float(SAMPLES);
 if(p.y>26.){
   vec2 st=p.xz*.082;
   float glisten=lace(st+texture2D(ripple,st*.26+t*.012).ab*.093);
   color+=vec3(.13,.28,.31)*(.5+glisten)*smoothstep(26.,39.,p.y);
 }
 gl_FragColor=vec4(color,1.);
}`

export const skin = /* glsl */ `
varying vec3 pos, objectP, norm;
varying vec2 pigment;
${lightFunctions}
void main(){
 vec3 p=local(pos);
 vec3 n=normalize(norm);
 vec3 eye=normalize(cameraPosition-pos);
 if(dot(n,eye)<0.)n=-n;
 vec2 uv=(objectP.yz+objectP.x*vec2(.3,.41))*.28;
 vec4 fleck=texture2D(ripple,uv);
 float mottling=texture2D(ripple,uv*.37).g-.5;
 float grain=texture2D(ripple,uv*3.).g;
 float scars=smoothstep(.66,.85,fleck.r)*(.22+.79*grain);
 float barnacles=texture2D(ripple,uv*6.+fleck.gb*.046).g;
 scars+=.32*smoothstep(.67,.81,barnacles)*smoothstep(.49,.63,fleck.g);
 float white=clamp(pigment.x+.22*mottling+.07*fleck.g,0.,1.);
 vec3 skin=mix(vec3(.021,.042,.062),vec3(.55,.70,.72),white*white);
 skin+=vec3(.078,.17,.22)*(.058*grain+.37*scars+.09*fleck.g+.16*mottling);
 vec3 sun=normalize(vec3(-.48,1.,.3));
 float lambert=max(0.,dot(n,sun));
 float back=max(0.,dot(n,normalize(vec3(-.21,-.8,-.27))));
 float fresnel=pow(max(0.,1.-dot(eye,n)),3.);
 float highlights=pow(max(0.,dot(reflect(-sun,n),eye)),19.);
 float caustic=lace(p.xz*.133+p.y*.048+vec2(.042,.017)*t);
 float sunlight=(.50+beams(p))*(.465+caustic*.82);
 vec3 light=vec3(.31,.635,.742)*(.20+.19*back+lambert*sunlight);
 vec3 color=skin*light+vec3(.321,.75,.773)*sunlight*(.15*highlights+.18*fresnel*(.34+lambert)+.066*lambert*lambert);
 color*=pigment.y;
 float submerged=max(0.,(p.x-4.)/max(.27,-eye.x));
 vec3 trans=exp(-submerged*vec3(.093,.048,.036));
 float vanish=smoothstep(13.,25.,p.x);
 vec3 mist=scatter(p+eye*(.16*submerged))*.58;
 color=mix(mist,color,trans*(1.-vanish));
 gl_FragColor=vec4(color,1.);
}`

export const interfaceVertex = /* glsl */ `
uniform float t;
uniform vec3 watcher,whale;
varying vec3 pos,face,localPosition;
varying vec4 projected;
void main(){
 // Round the whole solid before shaping its lower current. Shared vertices of
 // the six faces move together, including the submerged corners seen from below.
 vec3 c=clamp(position,vec3(6.5,2.7,-32.5),vec3(21.5,32.5,32.5));
 vec3 p=c+2.5*normalize(position-c);
 float fold=exp(-.0048*(p.z-4.)*(p.z-4.));
 float foot=1.-smoothstep(.25,14.,p.y);
 float lift=4.24*smoothstep(7.,35.,abs(p.z-5.));
 p.y+=foot*(1.53+lift+.27*cos(.225*p.z+t*.29)+.32*fold+.096*sin(.72*p.z+.51*p.x+t*.33));
 float curl=smoothstep(10.,34.,p.y)*(.78+.21*cos(.095*p.z+t*.16));
 p.x-=curl*9.;
 p.x+=1.88*sin(.14*p.z+.17*t)*smoothstep(6.,16.,p.y);
 p.z*=.98-.08*(1.-smoothstep(.25,22.,p.y));
 p.y-=curl*3.4*clamp(-p.x*.12,0.,1.);
 p.x-=foot*fold*.45+.18*sin(.18*p.z+t*.36+p.y*.22);
 float l=length(p.yz-watcher.yz);
 float close=1.-smoothstep(.1,4.,abs(watcher.x-4.));
 float bulge=exp(-.52*l*l)*close;
 float pressure=exp(-.028*dot(p.yz-whale.yz,p.yz-whale.yz))*(1.-smoothstep(13.,23.,whale.x));
 float surge=.104*sin(.49*p.z+.33*p.y+t*.71)+.048*sin(.72*p.y-.26*p.z-t*.66)+.022*sin(p.z*1.82+t*.76);
 float ripple=.049*sin(l*5.-t*2.65)*close*exp(-l*.51)+.13*pressure*sin(l*1.39-t*1.4);
 p.x+=surge-.44*bulge-.36*pressure+ripple;
 p.y+=.035*cos(p.z*.93+t*1.13);
 p.z+=.062*sin(p.y*1.36-t*.89);
 localPosition=p;
 face=normal;
 pos=(modelMatrix*vec4(p,1.)).xyz;
 projected=projectionMatrix*viewMatrix*vec4(pos,1.);
 gl_Position=projected;
}`

export const interfaceFragment = /* glsl */ `
uniform sampler2D recess;
varying vec3 pos, face,localPosition;
varying vec4 projected;
${lightFunctions}
void main(){
 vec3 eye=normalize(cameraPosition-pos);
 vec3 p=local(pos);
 vec2 plane=p.zy+p.x*vec2(.47,-.78);
 vec4 flow=texture2D(ripple,plane*.073+vec2(.022,-.013)*t);
 vec4 flow2=texture2D(ripple,plane*.159+.06*flow.ba+vec2(-.017,.021)*t);
 vec4 micro=texture2D(ripple,plane*.53-.071*flow2.ab+vec2(-.028,-.017)*t);
 vec2 perturb=(flow.ba-.5)*.096+(flow2.ab-.5)*.051+(micro.ba-.5)*.017;
 vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
 n=normalize(n+vec3(perturb.x*.18,perturb.y,perturb.x));
 float fresnel=.021+.74*pow(1.-clamp(dot(eye,n),0.,1.),3.);
 vec2 uv=projected.xy/projected.w*.5+.5;
 vec2 offset=(mat3(viewMatrix)*(n+vec3(1.,0.,0.))).xy;
 vec2 bend=(offset*.024+perturb*.018)*smoothstep(.0,.042,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
 vec3 transmitted=texture2D(recess,clamp(uv+bend,.001,.999)).rgb;
 vec3 reflected=reflect(-eye,n);
 vec3 mirror=vec3(.007,.025,.029)+vec3(.10,.22,.24)*pow(max(0.,1.-abs(reflected.y+.17)),8.);
 float bloom=pow(max(0.,dot(reflected,normalize(vec3(-.46,.8,-.21)))),44.);
 mirror+=vec3(.27,.48,.48)*bloom;
 vec3 color=mix(transmitted,mirror,fresnel);
 float belly=smoothstep(.03,.88,-n.y);
 float skim=pow(1.-clamp(dot(eye,n),0.,1.),4.);
 vec3 glass=vec3(.021,.12,.17)*(.24+.5*flow.g+.71*flow.r*flow.r);
 color+=glass*belly*.54+vec3(.19,.56,.57)*skim*(.14+.9*flow.g);
 color+=vec3(.023,.085,.091)*max(0.,-n.y)*pow(smoothstep(.2,.76,flow2.r),3.);
 color+=vec3(.016,.071,.061)*smoothstep(.7,.92,micro.r)*flow.g*flow2.g*fresnel;
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
