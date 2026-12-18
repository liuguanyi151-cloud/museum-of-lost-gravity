import { BufferGeometry, BufferAttribute } from 'three'
import type { TypedArray } from 'three'

type Model = 'whale' | 'figure'
type Delivery = {
  model: Model
  channels: { name: string; array: TypedArray; size: number }[]
  index: TypedArray
  wave?: Uint8Array<ArrayBuffer>
}

let quality = -1
let worker: Worker | undefined
const pool = new Map<Model, Delivery>()

export function prepareModels(q: number) {
  if (quality === q) return
  quality = q
  worker?.terminate()
  pool.clear()
  if (typeof Worker === 'undefined') return
  try {
    const job = new Worker(new URL('./atelier.worker.ts', import.meta.url), { type: 'module' })
    worker = job
    job.onmessage = ({ data }: MessageEvent<Delivery>) => {
      if (worker !== job || q !== quality) return
      pool.set(data.model, data)
      if (pool.size === 2) {
        job.terminate()
        worker = undefined
      }
    }
    job.onerror = () => job.terminate()
    job.postMessage(q)
  } catch {
    // Construction can be disabled by a host. Synchronous factories below
    // also cover immediate keyboard jumps that outrun the worker.
  }
}

export function modelGeometry(key: Model, q: number, build: (q: number) => BufferGeometry) {
  const mesh = quality === q && pool.get(key)
  if (!mesh) return build(q)
  const result = new BufferGeometry()
  for (const { name, array, size } of mesh.channels)
    result.setAttribute(name, new BufferAttribute(array, size))
  result.setIndex(new BufferAttribute(mesh.index, 1))
  return result
}

export function causticPixels() {
  return pool.get('whale')?.wave
}
