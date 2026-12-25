// The people behind LENTERA, shown at the end of the home page: the researcher, the supervisors, then the examiners.
// Only people whose name is known are listed. Do not put a made-up name here.
//
// To add a person: write the name and the role, put the photo in public/tim/, and write its path as `photo: '/tim/<file>'`.
// A named person without a photo is shown with their initials.

export interface Person {
  /** Full name with academic titles, as it should be printed. Empty while the name is not known. */
  name: string
  /** For example 'Peneliti dan Pengembang', 'Pembimbing 1', or 'Penguji 1'. Shown above the name and unique per person. */
  role: string
  /** Study programme or institution; optional. */
  affiliation?: string
  photo?: string
}

export const author: Person | null = {
  name: 'Ni Nyoman Trianaswari Predani, S.Pd.',
  role: 'Peneliti dan Pengembang',
  photo: '/tim/ni-nyoman-trianaswari-predani.jpg',
}

export const supervisors: Person[] = [
  { name: 'Dr. Ahsan Romadlon Junaidi, M.Pd.', role: 'Pembimbing 1', photo: '/tim/ahsan-romadlon-junaidi.jpg' },
  { name: 'Ediyanto, M.Pd., Ph.D.', role: 'Pembimbing 2', photo: '/tim/ediyanto.jpg' },
]

// Not known yet. Add them as `{ name: '…', role: 'Penguji 1', photo: '/tim/<file>' }`.
export const examiners: Person[] = []

// How to reach the researcher, shown on the Contact page. `phone` is a WhatsApp number, written as people in
// Indonesia read it; `whatsappHref` opens a chat with the same number in international form.
export const contact = {
  phone: '0812-3789-5190',
  whatsappHref: 'https://wa.me/6281237895190',
  email: 'trianaswaripredani@gmail.com',
}
