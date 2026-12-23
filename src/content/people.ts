// The people behind LENTERA, shown at the end of the home page.
// The names and photos are not known yet, so each person is an empty slot. A slot without a name is not shown,
// and the section stays hidden until at least one name is filled in.
// Do not put a made-up name in a slot.
//
// To fill a slot: write the name, put the photo in public/tim/, and write its path as `photo: '/tim/<file>'`.
// A named person without a photo is shown with their initials.

export interface Person {
  /** Full name with academic titles, as it should be printed. Empty while the name is not known. */
  name: string
  /** For example 'Penulis', 'Penguji 1', or 'Ketua Penguji'. */
  role: string
  /** Study programme or institution; optional. */
  affiliation?: string
  photo?: string
}

export const author: Person | null = { name: '', role: 'Penulis' }

export const examiners: Person[] = [
  { name: '', role: 'Penguji 1' },
  { name: '', role: 'Penguji 2' },
  { name: '', role: 'Penguji 3' },
]
