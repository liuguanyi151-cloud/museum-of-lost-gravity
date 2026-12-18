import { Vector3, MathUtils } from 'three'
export class Sound {
  ctx?: AudioContext
  master!: GainNode
  air!: GainNode
  score!: GainNode
  low!: OscillatorNode
  sub!: GainNode
  hiss!: BiquadFilterNode
  wind!: GainNode
  bus!: GainNode
  stereo!: StereoPannerNode
  next = 0
  step = 0
  pos = new Vector3()
  dir = new Vector3()
  vol = [0.58, 0.7, 0.54]
  muted = false
  start() {
    if (this.ctx) {
      this.ctx.resume().catch(() => {})
      return
    }
    const a = (this.ctx = new AudioContext()),
      gain = () => a.createGain()
    this.master = gain()
    this.master.gain.value = 0
    this.master.connect(a.createDynamicsCompressor()).connect(a.destination)
    this.air = gain()
    this.score = gain()
    this.air.connect(this.master)
    this.score.connect(this.master)
    this.bus = gain()
    this.bus.connect(this.air)
    const noise = (sec: number, ir = false) => {
      const buf = a.createBuffer(2, Math.round(a.sampleRate * sec), a.sampleRate)
      for (let k = 0; k < 2; k++) {
        const d = buf.getChannelData(k)
        for (let i = 0; i < d.length; i++)
          d[i] = (2 * Math.random() - 1) * (ir ? Math.pow(1 - i / d.length, 3) : 1)
      }
      return buf
    }
    const con = a.createConvolver()
    con.buffer = noise(3.95, true)
    const send = gain()
    send.gain.value = 0.54
    this.bus.connect(send).connect(con).connect(this.air)
    const n = a.createBufferSource()
    n.buffer = noise(8)
    n.loop = true
    this.wind = gain()
    this.hiss = a.createBiquadFilter()
    this.hiss.type = 'lowpass'
    this.stereo = a.createStereoPanner()
    this.wind.gain.value = 0
    n.connect(this.hiss).connect(this.wind).connect(this.stereo).connect(this.bus)
    n.start()
    this.sub = gain()
    this.sub.gain.value = 0
    this.low = a.createOscillator()
    this.low.frequency.value = 43
    this.low.connect(this.sub).connect(this.bus)
    this.low.start()
    for (const hz of [82.41, 123.47, 164.93, 247.06]) {
      const voice = a.createOscillator(),
        amp = gain(),
        lfo = a.createOscillator(),
        osc = gain()
      amp.gain.value = 0.014
      osc.gain.value = 0.013
      lfo.frequency.value = 0.032 + hz * 0.0001
      lfo.connect(osc).connect(amp.gain)
      lfo.start()
      voice.frequency.value = hz
      voice.connect(amp).connect(this.score)
      voice.start()
    }
  }
  pan(p: Vector3) {
    const d = p.clone().sub(this.pos)
    return MathUtils.clamp((this.dir.x * d.z - this.dir.z * d.x) / (d.length() + 1), -1, 1)
  }
  ping(hz: number, len: number, amp = 0.032, at?: Vector3, reverse = false, end = hz * 0.96) {
    const a = this.ctx
    if (!a) return
    const o = a.createOscillator(),
      g = a.createGain(),
      s = a.createStereoPanner(),
      t = a.currentTime
    s.pan.value = at ? this.pan(at) : 0
    g.gain.value = 0.00001
    g.gain.setValueAtTime(0.00001, t)
    g.gain.exponentialRampToValueAtTime(
      Math.max(0.00002, amp / (1 + (at?.distanceTo(this.pos) ?? 0) * 0.072)),
      t + (reverse ? 0.84 * len : Math.min(0.016, len * 0.2)),
    )
    g.gain.exponentialRampToValueAtTime(0.00001, t + len)
    o.frequency.setValueAtTime(hz, t)
    o.frequency.exponentialRampToValueAtTime(end, t + len)
    o.connect(g).connect(s).connect(this.bus)
    o.start()
    o.stop(t + len + 0.02)
  }
  update(id: number, p: Vector3, dir: Vector3, walk: number, held: boolean, quiet: number) {
    const a = this.ctx
    if (!a) return
    this.pos.copy(p)
    this.dir.copy(dir)
    const t = a.currentTime,
      r = Math.random,
      near = 1 - MathUtils.smoothstep(Math.hypot(p.x, p.z), 3, 23),
      stopped = id === 5 && held
    const dest = (param: AudioParam, v: number, k = 0.58) => param.setTargetAtTime(v, t, k)
    dest(this.master.gain, this.muted ? 0 : this.vol[0] * quiet, 0.12)
    dest(this.air.gain, this.vol[1], 0.1)
    dest(this.score.gain, id === 8 || id === 7 || stopped ? 0 : this.vol[2])
    dest(this.low.frequency, [43, 65, 35, 82, 49, 55, 41, 33, 59][id], 1.9)
    dest(this.sub.gain, (id === 8 ? 0.009 : 0.047 + near * 0.066) * (0.83 + 0.17 * Math.cos(1.13 * t)))
    dest(this.hiss.frequency, [210, 680, 395, 330, 183, 2200, 580, 95, 120][id])
    dest(
      this.wind.gain,
      (stopped ? 0.012 : [0.11, 0.046, 0.34, 0.055, 0.12, 0.19, 0.042, 0.06, 0.006][id]) *
        (0.86 + 0.14 * Math.sin(t * 0.44)),
    )
    dest(this.stereo.pan, this.pan(new Vector3(id === 2 ? 8 : 0, 4, 0)))
    if (walk - this.step > 0.87) {
      this.step = walk
      const gain = 0.077 * (id === 7 ? 1 - near : 1)
      this.ping(106 + r() * 19, 0.29, gain, undefined, false, 37)
      this.ping(233 + r() * 85, 0.098, gain * 0.33)
      if (id === 3) this.ping(140, 0.61, 0.055, new Vector3(-8, 5, 4))
      if (id === 5 || (id === 0 && near > 0.38)) this.ping(405, 0.26, 0.031, undefined, false, 820)
    }
    if (t > this.next) {
      const pt = new Vector3(14 * r() - 7, 2, r() * 15 - 8)
      this.next = t + 1 + r() * 2
      if (id === 2) {
        this.ping(130, 4, 0.17, pt, true, 52)
        this.ping(260, 5, 0.05, pt, true, 96)
        this.next = t + 7 + r() * 7
      }
      if (id === 1 || id === 4)
        this.ping((id === 1 ? 448 : 278) * (1 + Math.floor(r() * 3)), 1.45, 0.029, pt, id === 4)
      if (id === 5 && !held) {
        this.ping(800 + r() * 330, 0.23, 0.048, pt, true, 410)
        this.next = t + 0.08 + r() * 0.22
      }
      if (id === 6) this.ping(92 + r() * 52, 0.8, 0.035, pt, true)
      if (id === 7) {
        this.ping(67, 0.61, 0.094, undefined, false, 29)
        this.next = t + 1.18
      }
    }
  }
}
