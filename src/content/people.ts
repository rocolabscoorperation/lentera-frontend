// The people behind LENTERA, shown at the end of the home page: the author, the supervisors, then the examiners.
// A slot whose name is still unknown stays empty: the role with a blank photo box. Do not put a made-up name in it.
//
// To fill a slot: write the name, put the photo in public/tim/, and write its path as `photo: '/tim/<file>'`.
// A named person without a photo is shown with their initials.

export interface Person {
  /** Full name with academic titles, as it should be printed. Empty while the name is not known. */
  name: string
  /** For example 'Penulis', 'Pembimbing 1', or 'Penguji 1'. Shown above the name and unique per person. */
  role: string
  /** Study programme or institution; optional. */
  affiliation?: string
  photo?: string
}

export const author: Person | null = {
  name: 'Ni Nyoman Trianaswari Predani, S.Pd.',
  role: 'Penulis',
  photo: '/tim/ni-nyoman-trianaswari-predani.jpg',
}

export const supervisors: Person[] = [
  { name: 'Dr. Ahsan Romadlon Junaidi, M.Pd.', role: 'Pembimbing 1', photo: '/tim/ahsan-romadlon-junaidi.jpg' },
  { name: 'Ediyanto, M.Pd., Ph.D.', role: 'Pembimbing 2', photo: '/tim/ediyanto.jpg' },
]

export const examiners: Person[] = [
  { name: '', role: 'Penguji 1' },
  { name: '', role: 'Penguji 2' },
  { name: '', role: 'Penguji 3' },
]
