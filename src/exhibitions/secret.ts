import { scheme } from '../study'
import * as T from 'three'
import type { Hall, Exhibit } from '../core'
import { monolith } from './rock'
export default function build(h: Hall): Exhibit {
  h.fog(0xfffefc, 0.035, 0.17)
  h.light(0xe2ecff, 0xf0dcc7, 0.77, 0xffefd8, 4.1, [-5, 7, -2])
  // An unbroken cyclorama. At grazing angles floor and dome use the same luminance.
  const sweep = new T.ShaderMaterial({
    side: T.BackSide,
    vertexShader: `varying vec3 direction;
      void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 direction;
    void main(){
      vec3 d=normalize(direction);
      float key=smoothstep(-1.,1.,dot(d,normalize(vec3(-.57,.4,-.77))));
      gl_FragColor=vec4(mix(vec3(.68,.72,.79),vec3(1.75,1.66,1.5),key),1.);
    }`,
  })
  const dome = new T.Mesh(new T.SphereGeometry(76, 48, 32), sweep)
  h.scene.add(dome)
  const surface = new T.Mesh(
    new T.CircleGeometry(66, 128),
    new T.ShaderMaterial({
      vertexShader: `varying vec3 w; void main(){w=vec3(modelMatrix*vec4(position,1.));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader: `uniform float rest;varying vec3 w;void main(){
       vec3 d=normalize(w-cameraPosition);
       float key=smoothstep(-1.,1.,dot(d,normalize(vec3(-.57,.4,-.77))));
       vec3 sky=mix(vec3(.68,.72,.79),vec3(1.75,1.66,1.5),key);
       float foot=exp(-.034*dot(w.xz,w.xz));
       float r=length(w.xz);
       // Pool of diffuse light from the off-centre opening. Warm penumbra at
       // the witness, cool bounced light around the perimeter of the room.
       float sun=length(w.xz-vec2(-2.55,1.1));
       float fall=smoothstep(3.39,4.52,sun);
       float halo=exp(-pow(abs(sun-3.71)*1.43,2.));
       sky*=mix(vec3(1.06,.997,.935),vec3(.69,.75,.84),fall);
       float line=abs(r-1.39);
       float width=max(.004,fwidth(r));
       float cut=(1.-smoothstep(.0,width,min(abs(r-4.4),line)))*.004/width;
       float wave=rest<0.?0.:exp(-abs(r-1.67*rest)*9.-rest*.63);
       cut+=.79*wave;
       sky*=.87+.13*dot(d,normalize(vec3(-.6,.2,.6)));
       sky=mix(sky,vec3(1.14,1.19,1.29),smoothstep(6.,23.,r));
       gl_FragColor=vec4(mix(sky,mix(vec3(1.28,1.245,1.16),vec3(.58,.628,.704),fall)+.066*halo,foot)-cut*.31,1.);
     }`,
    }),
  )
  surface.rotation.x = -Math.PI / 2
  h.scene.add(surface)
  // Reflected sky carried by the inside faces of receding porcelain shells.
  const mode = scheme('C')
  for (let j = 0; j < (mode === 'A' ? 1 : mode === 'B' ? 5 : 13); j++) {
    const mat = new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { depth: { value: j } },
      vertexShader: `varying vec3 pt;
        void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,
      fragmentShader: `varying vec3 pt;
      uniform float depth;
      void main(){
        float h=pt.y;
        vec2 dir=normalize(pt.xz);
        float s=dot(dir,normalize(vec2(.75,.55)));
        float b=.81+.35*cos(s*3.+depth*.53)+.045*depth;
        float shade=.81+.48*smoothstep(.05,5.,h)-.32*smoothstep(14.,19.5,h);
        vec3 plaster=mix(vec3(.69,.75,.87),vec3(1.,.956,.88),smoothstep(-1.,.5,s))*shade;
        gl_FragColor=vec4(mix(vec3(1.14,1.19,1.29),plaster*(b+.28+.6*exp(-abs(h-.1)*.33)),smoothstep(.3,4.95,h)),1.);
      }`,
    })
    const dist = 24 + j * 0.91,
      arc = mode === 'A' ? 5.42 : mode === 'B' ? 3.92 : 1.37
    const leaf = new T.Mesh(new T.CylinderGeometry(dist - 2.4, dist, 20, 144, 1, true, j * 2.4 + 0.45, arc), mat)
    leaf.position.y = 10.25 + j * 0.18
    h.scene.add(leaf)
  }
  const cornice = new T.Mesh(
    new T.RingGeometry(10.6, 36, 192, 1),
    new T.MeshBasicMaterial({ color: new T.Color(0.82, 0.85, 0.9), side: T.DoubleSide, fog: false }),
  )
  cornice.rotation.x = Math.PI / 2
  cornice.position.set(-3, 19.5, 1)
  h.scene.add(cornice)
  const rock = monolith(h.q)
  rock.material.fog = false
  rock.scale.setScalar(0.084)
  rock.position.y = 1.39
  h.scene.add(rock)
  const c = document.createElement('canvas')
  c.width = c.height = 192
  const ctx = c.getContext('2d')!,
    gr = ctx.createRadialGradient(96, 96, 0, 96, 96, 96)
  gr.addColorStop(0, '#100f0d')
  gr.addColorStop(1, '#100f0d00')
  ctx.fillStyle = gr
  ctx.fillRect(0, 0, 192, 192)
  const sm = new T.MeshBasicMaterial({ transparent: true, map: new T.CanvasTexture(c), depthWrite: false })
  const shadow = new T.Mesh(new T.PlaneGeometry(1, 1), sm)
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.004
  h.scene.add(shadow)
  const trace = { value: -1 }
  surface.material.uniforms.rest = trace
  let drop = -1,
    landed = false
  return {
    enter() {
      drop = -1
      landed = false
    },
    shots: [
      [0, 1.65, 6, 0, 1.39, 0, 45],
      [0.2, 1.55, 1.7, 0, 1.35, 0, 33],
      [0.2, 1.65, 0.83, 0, 1.4, 0, 42],
      [0.03, 1.42, 0.29, 0, 1.39, 0, 43],
      [-1, 1.42, 2, 0, 0.8, 0, 57],
    ],
    update(f) {
      if (f.click && drop < 0 && Math.hypot(f.p.x, f.p.z) < 2.5) drop = f.t
      const a = f.tour ? Math.max(0, f.t - 6) : drop < 0 ? 0 : Math.max(0, f.t - drop)
      const base = -rock.geometry.boundingBox!.min.y * rock.scale.y
      const u = Math.max(0, a - 1.64)
      trace.value = a - 1.64
      rock.position.y =
        1.39 - (1.39 - base) * Math.min(1, (a / 1.64) ** 2) + 0.012 * Math.sin(Math.min(1, u / 0.19) * Math.PI)
      dome.position.copy(f.p)
      rock.morphTargetInfluences![0] =
        (0.21 + 0.095 * Math.sin(0.28 * (f.t - a))) * (1 - T.MathUtils.smoothstep(a, 0.12, 1.48))
      rock.rotation.y = 0.37 + (f.t - a) * 0.016
      if (a > 1.64 && !landed) {
        landed = true
        f.sound(124, 0.39, 0.046)
        f.sound(610, 0.11, 0.012)
        f.discover()
      }
      sm.opacity = 0.58 + 0.58 * Math.exp(-rock.position.y * 5)
      shadow.scale.setScalar(0.271 + rock.position.y * 0.481)
      shadow.position.x = rock.position.y * 0.115
      shadow.position.z = rock.position.y * 0.037
    },
    hint: (f) =>
      drop < 0
        ? Math.hypot(f.p.x, f.p.z) < 2.5
          ? 'E　松手　/　RELEASE'
          : '靠近石头　/　APPROACH'
        : f.t - drop > 3
          ? 'E　回到序厅　/　RETURN'
          : '',
  }
}
