export function makeId(): string {
  if ('crypto' in globalThis && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  // Fallback if crypto is unavailable
  return (
    Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
  ).toUpperCase()
}
