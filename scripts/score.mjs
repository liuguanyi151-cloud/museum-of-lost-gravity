// Offline stereo mix. Fixed sample clock, same intervals as the in-gallery oscillators.
export function score() {
  const sr = 48000,
    n = sr * 140,
    b = Buffer.alloc(44 + n * 4)
  b.write('RIFF')
  b.writeUInt32LE(b.length - 8, 4)
  b.write('WAVEfmt ', 8)
  b.writeUInt32LE(16, 16)
  b.writeUInt16LE(1, 20)
  b.writeUInt16LE(2, 22)
  b.writeUInt32LE(sr, 24)
  b.writeUInt32LE(sr * 4, 28)
  b.writeUInt16LE(4, 32)
  b.writeUInt16LE(16, 34)
  b.write('data', 36)
  b.writeUInt32LE(n * 4, 40)
  const sin = Math.sin,
    P = 2 * Math.PI,
    exp = Math.exp
  let seed = 102,
    air = 0,
    rumble = 0
  for (let i = 0; i < n; i++) {
    const t = i / sr,
      h = Math.floor(t / 14),
      u = t - h * 14,
      a = P * t
    const gain = Math.min(1, u * 0.72, (14 - u) * 0.79),
      f = [41.2, 61.73, 32.7, 55, 49, 73.42, 41.2, 32.7, 41.2, 41.2][h]
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    air += (seed / 2147483648 - 1 - air) * (h === 5 ? 0.33 : 0.046)
    rumble += (air - rumble) * 0.011
    let hall = 0.093 * sin(a * f + 0.32 * sin(t * 0.7)) + 0.045 * sin(a * f * 1.5) + 0.22 * rumble + 0.041 * air
    if (h === 1 || h === 4)
      hall +=
        0.018 * sin(a * f * 9) * exp(-(u % 2.32) * 2) * Math.min(1, (u % 2.32) * 67) +
        0.019 * sin(a * f * 12) * sin(0.7 * u)
    if (h === 2) hall += 0.054 * sin(a * 118 + 47 * sin(u * 0.68)) * exp(-(((u - 7) / 3.7) ** 2)) + 0.39 * rumble
    if (h === 3) hall += 0.066 * exp(-5 * (u % 1.22)) * sin(180 * P * (u % 1.22))
    if (h === 5) hall += air * 0.24 * (0.68 + 0.59 * Math.cos(u * 0.51))
    if (h === 6) hall += 0.11 * rumble + 0.037 * sin(a * 164.9 + sin(u * 1.7))
    if (h === 7) hall += 0.08 * exp(-3 * (u % 1.13)) * sin(48 * P * (u % 1.13))
    // Resonances at the wave front, the release of droplets, and the return.
    let tail = 0
    for (const [when, hz, decay] of [
      [17.6, 329.63, 1.8],
      [22, 493.88, 1.3],
      [59, 246.94, 2.9],
      [68, 369.99, 1.7],
      [86, 196, 4.6],
      [123.9, 82.41, 2.3],
    ]) {
      const dt = t - when
      if (dt > 0 && dt < decay * 5)
        tail += 0.053 * sin(dt * P * hz + 0.42 * sin(dt * 3.2)) * exp(-dt / decay) * Math.min(1, dt * 9)
    }
    for (let k = 0; k < 2; k++) {
      const level = Math.min(1, t * 0.5, (128 - t) * 0.33) * (1 - 0.89 * exp(-(((t - 121) / 4) ** 2)))
      const v =
        t >= 128
          ? 0.009 * sin(a * 82.41 + 0.28 * k) * Math.min(1, (t - 128) * 0.4, (140 - t) * 0.37) +
            (t > 135.64 ? 0.049 * Math.exp(-(t - 135.64) * 6) * sin(124 * P * (t - 135.64)) : 0)
          : level *
            (0.051 * sin(a * 82.41 + k * 0.47 * sin(t * 0.44)) +
              0.032 * sin(a * 123.47 + k * 0.64) +
              0.021 * sin(a * 164.95 + sin(t * 0.24)) +
              0.023 * sin(a * 246.94 + k * 0.77) * sin(t * 0.65) +
              tail +
              gain * hall * (0.87 + 0.12 * sin(k * 3.14 + t * 0.75)))
      b.writeInt16LE(Math.floor(32766 * Math.tanh(v)), 44 + i * 4 + k * 2)
    }
  }
  return b
}
