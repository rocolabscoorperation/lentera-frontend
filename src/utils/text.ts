/** The first letters of the first two words of a name, in upper case: "Nadia Putri Ayu" gives "NP". Empty for no name. */
export function initials(name?: string | null): string {
  return (name ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((word) => [...word][0].toUpperCase()).join('')
}

/** The address when it is an http or https link, otherwise null, so that no other scheme reaches an `href`. */
export function webLink(url?: string | null): string | null {
  if (!url) return null
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:' ? url : null
  } catch {
    return null
  }
}
