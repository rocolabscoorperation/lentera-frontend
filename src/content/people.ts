// The people behind LENTERA, shown at the end of the home page.
// The section appears only when an author or an examiner is listed, so leave both empty until the real names are known.
//
// To fill it in: put each photo in public/tim/ and write its path as `photo: '/tim/<file>'`.
// A person without a photo is shown with their initials.

export interface Person {
  /** Full name with academic titles, as it should be printed. */
  name: string
  /** For example 'Penulis', 'Penguji 1', or 'Ketua Penguji'. */
  role: string
  /** Study programme or institution; optional. */
  affiliation?: string
  photo?: string
}

export const author: Person | null = null

export const examiners: Person[] = []
