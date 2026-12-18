import * as T from 'three'
import type { Gallery } from './hall'
import type { Hall } from '../core'
import { rooms } from '../art'
import { concrete } from './material'

// A deep return, one side lit. Fade to the shadow of the inner jamb before
// the neighbouring cell sleeps. Local Z is stable for the mirrored camera.
export function reveal(h: Gallery, sign: number) {
  const z = sign * h.d
  const offset = sign < 0 ? rooms[h.id][6] * 0.64 : 0.04
  const air = h.fogData.color.clone().multiplyScalar([0.076, 0.12, 0.082, 0.109, 0.21, 0.49, 0.13, 0.31][h.id])
  const shade = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { offset: { value: offset }, air: { value: air } },
    vertexShader: `uniform float offset; varying vec2 st; varying float distanceZ;
    void main(){st=uv; distanceZ=(modelMatrix[3].z-cameraPosition.z)*${sign}.0-offset;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform vec3 air; varying vec2 st; varying float distanceZ;
      void main(){
        float far=smoothstep(1.3,8.92,distanceZ);
        if(far<.002)discard;
        float reveal=pow(abs(st.x-.5)*2.,10.)*.011;
        float ground=.035*exp(-st.y*23.);
        float falloff=.36+.72*(1.-st.y)+.15*st.x;
        gl_FragColor=vec4(air*falloff+vec3(.0027,.0032,.0038)+reveal+ground+.002*st.x,far);
      }`,
  })
  const panel = new T.Mesh(new T.PlaneGeometry(5.04, 5.02), shade)
  panel.position.set(0, 2.5, z + sign * offset)
  panel.renderOrder = -2
  h.scene.add(panel)
  const stone = h.concrete([0x756e63, 0x36383d, 0x616765, 0xd2cfc7, 0x433e3b, 0x686c6e, 0x393839, 0x27292e][h.id])
  const trim = new T.MeshStandardMaterial({ color: 0x53483d, metalness: 0.63, roughness: 0.42 })
  const end = h.id === 0 ? 1.02 : 0.6
  for (const s of [-1, 1]) {
    h.box(2.66 * s, 2.5, z - end * sign, 0.32, 5, end * 2, stone, 0.018)
    h.box(2.52 * s, 2.5, z - (end * 2 + 0.009) * sign, 0.05, 5, 0.027, trim, 0.005)
    h.block(2.66 * s, z - end * sign, 0.32, 2 * end)
  }
  h.box(0, 5.15, z - end * sign, 5.64, 0.3, 2 * end, stone, 0.018)
}

const tints = [0xffdbae, 0x8fc8d9, 0xe8f4ff, 0xf9e2cd, 0xb0c9d8, 0xfbd6b2, 0xcadbf5, 0xffedd7]
export function corridor(h: Hall, len: number, entry = false) {
  const id = entry ? 7 : h.id
  const start = entry ? 22.48 : -h.d,
    sign = entry ? 1 : -1
  const z = start + sign * len * 0.5,
    w = entry ? 1.62 : 2.5,
    height = entry ? 4 : 5
  const tint = new T.Color(tints[id]),
    dark = id === 6
  const strength = [0.29, 0.14, 0.47, 0.28, 0.21, 0.21, 0.033, 0.18][id]
  const side = id % 2 === 0 ? 1 : -1
  const count = entry ? 2 : [2, 3, 1, 3, 2, 1, 3][id]
  const pitch = len / count
  const pigment = dark
    ? 0x272625
    : [0x746d63, 0x545758, 0xb6b7b5, 0x787773, 0x625f58, 0x615a50, 0x222323, 0x6c6863][id]
  const mat = (floor: boolean) => {
    const m = concrete(pigment, floor)
    const prepare = m.onBeforeCompile
    m.customProgramCacheKey = () => (floor ? 'walklight' : 'sidewash') + (count % 2)
    m.onBeforeCompile = function (s, r) {
      prepare.call(this, s, r)
      s.uniforms.port = { value: new T.Vector4(h.scene.position.z + z, pitch, w * side, height) }
      s.uniforms.tint = { value: tint.clone().multiplyScalar(strength) }
      s.fragmentShader =
        'uniform vec4 port;uniform vec3 tint;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        float axis=cp.x*sign(port.z);
        float span=abs(port.z)-axis;
        float a=cp.z-port.x;
        float lengthZ=port.y;
        float height=port.w;
        float phase=a/lengthZ;
        // Each slit has a sloping penumbra and a reflected pool on the pavement.
        float along=(phase+${count % 2 === 0 ? '0.0' : '0.5'})*lengthZ;
        float d=abs(mod(along+.21*span+.14*cp.y-.14*height+.5*lengthZ,lengthZ)-.5*lengthZ);
        float blur=.09+.12*(height-cp.y+span);
        float light=1.-smoothstep(.26,.41+blur,d);
        float wash=exp(-.38*span)*(.47*exp(-d)+light*(.63+.081*cp.y));
        wash+=exp(-abs(cp.y-.12)*5.4-d*1.45)*.11;
        outgoingLight=outgoingLight*.57+(tint*(wash+.019)+vec3(.0035,.004,.0042))*
           max(.1,lightness)*(.7+.56*agg.r)*(.37+.63*smoothstep(.0,.18,abs(cp.y)+ac.y));
        #include <opaque_fragment>`,
        )
    }
    return m
  }
  const m = mat(false),
    paving = mat(true)
  for (const s of [-1, 1]) {
    h.box((w + 0.29) * s, height / 2, z, 0.58, height, len, m)
    h.box((w - 0.017) * s, 0.059, z, 0.037, 0.118, len, 0x282724, 0.006)
  }
  h.box(0, -0.21, z, w * 2, 0.42, len, paving)
  h.box(0, height + 0.25, z, w * 2, 0.5, len, m)
  const light = new T.MeshBasicMaterial({ color: tint.clone().multiplyScalar(strength * 5) })
  for (let i = 0; i < count; i++) {
    const a = start + sign * pitch * (i + 0.5)
    h.box(side * (w - 0.28), height - 0.033, a, 0.53, 0.05, 0.61, light).castShadow = false
    for (const s of [-1, 1]) {
      h.box(side * (w - 0.076), height * 0.5, a + s * 0.38, 0.15, height, 0.122, m, 0.012)
      h.box(side * (w - 0.333), height - 0.124, a + s * 0.38, 0.666, 0.24, 0.12, m, 0.012)
    }
    if (id === 2 || id === 4 || id === 7)
      h.box(-side * (w - 0.06), height / 2, a - 0.57, 0.12, height, 1.41, m, 0.018)
    if (id === 1 || id === 3 || id === 5)
      for (let j = 0; j < 4; j++) h.box(0, height - 0.23, a + 0.52 + j * 0.29, w * 2, 0.46, 0.082, m, 0.012)
  }
}
