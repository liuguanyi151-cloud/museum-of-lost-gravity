// Study IDs are accepted only by the development proofing server.
const sheet = import.meta.env.DEV ? new URLSearchParams(location.search).get('study') : null
export const scheme = (chosen: 'A' | 'B' | 'C') =>
  sheet === 'slabA' ? 'A' : sheet === 'slabB' ? 'B' : sheet === 'slabC' ? 'C' : chosen
