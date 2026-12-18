import * as T from 'three'
import { studio } from './architecture/material'
import { art } from './art'
export class Optics {
  renderer = new T.WebGLRenderer({ powerPreference: 'high-performance', antialias: false })
  scene = new T.Scene()
  camera = new T.PerspectiveCamera(58, 1, 0.055, 280)
  flat = new T.Scene()
  ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
  rt = new T.WebGLRenderTarget(10, 10, { type: T.HalfFloatType, depthTexture: new T.DepthTexture(10, 10) })
  captureEdit = false
  hasEdit = false
  edit = new T.WebGLRenderTarget(1, 1, { depthBuffer: false })
  u = {
    lastShot: { value: this.edit.texture as T.Texture | null },
    blend: { value: 0 },
    beam: { value: 1 },
    eye: { value: this.camera.position },
    ray: { value: new T.Matrix4() },
    film: { value: this.rt.texture },
    depth: { value: this.rt.depthTexture },
    px: { value: new T.Vector2() },
    expv: { value: 1 },
    focus: { value: 9 },
    iris: { value: 0 },
    ao: { value: 1 },
    grain: { value: art.grain },
    fade: { value: 0 },
  }
  constructor() {
    const { renderer, scene } = this
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFSoftShadowMap
    renderer.info.autoReset = false
    document.body.prepend(renderer.domElement)
    scene.environment = studio()
    this.flat.add(
      new T.Mesh(
        new T.PlaneGeometry(2, 2),
        new T.ShaderMaterial({
          uniforms: this.u,
          depthTest: false,
          depthWrite: false,
          vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
          fragmentShader: `uniform sampler2D lastShot;uniform float blend;uniform vec3 eye;uniform mat4 ray;uniform float beam;varying vec2 v;uniform sampler2D film,depth;uniform vec2 px;uniform float expv,focus,iris,ao,grain,fade;
   float meter(vec2 q){return .055*280./(280.-texture2D(depth,q).r*279.945);}
   float shade(float z,float b){float d=z-b;return smoothstep(.013,.16,d)*(1.-smoothstep(.25,1.4,d));}
   void main(){
    vec2 a=v-.5;float z=meter(v),occ=0.;
    float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 r=vec2(cos(rnd*6.28),sin(rnd*6.28));mat2 turn=mat2(-.737,.676,-.676,-.737);
    vec3 c=texture2D(film,v).rgb;
    if(ao>.0){
     for(int i=0;i<7;i++){
      r=turn*r;
      vec2 l=r*px/px.y*min(.024,.032*(float(i)+1.)/z);
      float zm=meter(v-l),zp=meter(v+l);
      occ+=max(0.,shade(z,zm)+shade(z,zp)-.82*(shade(zm,z)+shade(zp,z)));
     }
    }
    float coc=iris*min(.035,abs(1./focus-1./z)*.057);
    if(coc>.0002){
     for(int i=0;i<24;i++){r=turn*r;c+=texture2D(film,v+r*px/px.y*coc*sqrt((float(i)+1.)/24.)).rgb;}
     c/=25.;
    }
    if(beam>.0){
     vec3 dir=mat3(ray)*vec3(v*2.-1.,1.);
     vec2 sl=vec2(.4375,-.23125),p=eye.xz+eye.y*sl-vec2(3.,-1.4);
     vec2 d=dir.xz+dir.y*sl;
     float aa=dot(d,d)+.000001,b=dot(p,d),dl=0.;
     for(int i=0;i<6;i++){
      float rad=5.46+float(i)*.39;
      float disc=b*b-aa*(dot(p,p)-rad*rad);
      if(disc>0.){
       float t=max(0.,(-b-sqrt(disc))/aa),e=min(z,(-b+sqrt(disc))/aa);
       float y=eye.y+dir.y*(e+t)*.5;
       dl+=max(0.,e-t)*(.00084+.0056*pow(clamp(y/32.,0.,1.),1.45));
      }
     }
     c+=vec3(1.,.915,.747)*dl*length(dir)*beam*mix(.16,1.13,smoothstep(1.,7.,length((eye+dir*z)-vec3(0.,5.84,0.))));
    }
    c*=expv*(1.-dot(a,a)*.42)*exp(-occ*.083*ao);
    c=max(c,vec3(0.));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
    c=pow(clamp(c,0.,1.),vec3(.46));
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.958);
    c+=vec3(.006,.012,.017)*(1.-c)+grain*(rnd-.5);
    if(blend>0.) c=mix(c,texture2D(lastShot,v).rgb,blend);gl_FragColor=vec4(c*(1.-fade),1.);
   }`,
        }),
      ),
    )
  }
  size(w: number, h: number, q: number) {
    w = Math.round(w)
    h = Math.round(h)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    const samples =
      q > 1 && w * h < 6000000 ? Math.min(q === 3 ? 4 : 2, this.renderer.capabilities.maxSamples) : 0
    if (this.rt.samples !== samples) {
      this.rt.dispose()
      this.rt.samples = samples
    }
    if (w !== this.rt.width || h !== this.rt.height) {
      this.edit.setSize(w, h)
      this.hasEdit = false
      this.u.blend.value = 0
    }
    this.rt.setSize(w, h)
    this.u.px.value.set(1 / w, 1 / h)
    this.u.ao.value = q > 0 ? 1 : 0
  }
  render() {
    const r = this.renderer
    r.info.reset()
    r.setRenderTarget(this.rt)
    r.render(this.scene, this.camera)
    this.u.ray.value
      .makeScale(1 / this.camera.projectionMatrix.elements[0], 1 / this.camera.projectionMatrix.elements[5], -1)
      .premultiply(this.camera.matrixWorld)
    r.setRenderTarget(null)
    r.render(this.flat, this.ortho)
    if (this.captureEdit) {
      this.u.lastShot.value = null
      r.setRenderTarget(this.edit)
      r.render(this.flat, this.ortho)
      r.setRenderTarget(null)
      this.u.lastShot.value = this.edit.texture
      this.hasEdit = true
      this.captureEdit = false
    }
  }
}
