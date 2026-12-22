/** lentera-backend only accepts `+` followed by 8–15 digits (`validPhone` in internal/app/service.go). */
export const PHONE_PATTERN = /^\+[0-9]{8,15}$/

/** Turn Indonesian local input (`08…`, `628…`) into the `+62…` form the API stores. */
export function normalizePhone(input: string): string {
  const value = input.replace(/[\s().-]/g, '')
  if (value.startsWith('0')) return `+62${value.slice(1)}`
  if (value.startsWith('62')) return `+${value}`
  return value
}
