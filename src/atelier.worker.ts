import type * as T from 'three'
import { createFigure } from './exhibitions/carving'
import { rorqual } from './exhibitions/ocean/whale'
import { waveField } from './exhibitions/ocean/light'

// Transfer only the immutable vertex data. The render thread keeps ownership
// of all Three objects, GL textures, shader clocks and material lifetimes.
function send(model: 'whale' | 'figure', g: T.BufferGeometry, wave?: Uint8Array) {
  const channels = Object.entries(g.attributes).map(([name, a]) => ({
    name,
    array: a.array,
    size: a.itemSize,
  }))
  const index = g.index!.array
  const transfer = [index.buffer, ...channels.map((a) => a.array.buffer)]
  if (wave) transfer.push(wave.buffer)
  self.postMessage({ model, channels, index, wave }, { transfer: transfer as ArrayBuffer[] })
  g.dispose()
}
self.onmessage = ({ data: q }) => {
  send('whale', rorqual(q), waveField())
  send('figure', createFigure(q))
}
