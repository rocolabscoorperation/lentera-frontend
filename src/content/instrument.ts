// Facts of the respondent instrument that public pages quote: the sections and their item counts,
// the meaning of the four scores, and the three levels.
// Source: references/Instrumen Rekomendasi Penentuan Keputusan Versi Responden (WEB DEVELOPER).docx.
// The assessment itself takes its questions and options from the API, not from this file.

export const sampleQuestion = {
  section: 'Kemandirian',
  question: 'Bagaimana kemampuan anak dalam makan sendiri sampai selesai tanpa disuap (boleh berantakan)?',
  options: [
    'Anak belum makan sendiri meskipun sudah dibantu. Anak harus disuap sepenuhnya, menolak memegang sendok, atau hanya memainkan makanan',
    'Anak baru dapat makan bila tangannya dipegang dan dituntun langsung saat menyendok dan memasukkan makanan ke mulut, atau sebagian besar makanannya masih disuapkan',
    'Anak makan sendiri dengan bantuan ringan, misalnya sendok diletakkan di tangannya, diingatkan "ayo, makan lagi", diberi contoh, dipanggil kembali ke meja makan, atau sesekali dibantu menyendok',
    'Anak makan sendiri dari awal sampai selesai tanpa disuap, dituntun, atau diingatkan, meskipun berantakan',
  ],
}

export const aspects = [
  { name: 'Kemampuan Komunikasi dan Interaksi Sosial', items: 11, example: 'Bagaimana kemampuan anak dalam menoleh ke arah asal suara ketika namanya dipanggil?' },
  { name: 'Regulasi Emosi', items: 7, example: 'Bagaimana kemampuan anak dalam menunjukkan perasaannya lewat ekspresi yang sesuai dengan situasinya?' },
  { name: 'Kemandirian (ADL)', items: 8, example: sampleQuestion.question },
  { name: 'Kesiapan Akademik', items: 9, example: 'Bagaimana kemampuan anak dalam menunjuk huruf yang diminta, misalnya huruf B?' },
  { name: 'Persepsi Sensorik dan Kemampuan Motorik', items: 13, example: 'Bagaimana kemampuan anak dalam tetap tenang saat mendengar suara sehari-hari, misalnya suara blender?' },
]

export const scores = [
  { value: 1, name: 'Belum muncul', meaning: 'Perilaku belum tampak, meskipun anak sudah diberi bantuan.' },
  { value: 2, name: 'Muncul dengan bantuan penuh', meaning: 'Perilaku hanya muncul bila anak dibimbing secara langsung.' },
  { value: 3, name: 'Muncul dengan bantuan sebagian', meaning: 'Perilaku muncul dengan sedikit bantuan.' },
  { value: 4, name: 'Mandiri', meaning: 'Perilaku konsisten muncul tanpa bantuan.' },
]

/**
 * The three levels of support need, lightest first, in the words shown to parents.
 * The API names the level ("Level 2") in a result's classification; the need, the picture of the child,
 * and the placement shown on screen come from here. The score behind a level is not shown anywhere.
 */
export const levels = [
  {
    name: 'Level 1',
    need: 'Kebutuhan dukungan ringan',
    description: 'Anak dapat melakukan banyak kegiatan sendiri, dengan sedikit bantuan atau pengingat.',
    placement: 'Sekolah inklusi dengan dukungan ringan',
  },
  {
    name: 'Level 2',
    need: 'Kebutuhan dukungan sedang',
    description: 'Anak memerlukan bantuan rutin dalam beberapa kegiatan sehari-hari.',
    placement: 'Sekolah inklusi dengan pendampingan rutin',
  },
  {
    name: 'Level 3',
    need: 'Kebutuhan dukungan tinggi',
    description: 'Anak memerlukan bantuan hampir sepanjang waktu dalam banyak kegiatan.',
    placement: 'Sekolah khusus (SLB)',
  },
]

/** The level a result's classification names, or undefined for a result that names none of the three. */
export function levelOf(classification?: string | null) {
  return levels.find((level) => classification?.toLowerCase().includes(level.name.toLowerCase()))
}

/** The respondent instrument as parents see it. The API's own name and description are written for researchers. */
export const instrumentTitle = 'Pendukung Keputusan Penempatan Pendidikan Anak dengan Autisme'
export const questionCount = aspects.reduce((sum, aspect) => sum + aspect.items, 0)
export const instrumentSummary = `${questionCount} pertanyaan tentang keseharian anak`
/** The same on the card that starts the assessment, in the wording the researcher gave for it. */
export const instrumentCardSummary = `${questionCount} pernyataan tentang keseharian anak`

/** The wait before the same child can be assessed again. The API enforces it (ASSESSMENT_COOLDOWN_DAYS=90). */
export const retakeWait = '3 bulan'

/** The ways a child may communicate, asked on the child's profile. The keys are the ones the API stores. */
export const communicationModes = [
  { value: 'lisan', label: 'Berbicara (lisan)' },
  { value: 'gestur', label: 'Gerakan tubuh atau menunjuk (gestur)' },
  { value: 'isyarat', label: 'Bahasa isyarat' },
  { value: 'gambar', label: 'Gambar atau kartu bergambar' },
  { value: 'alat_bantu', label: 'Aplikasi atau alat bantu komunikasi' },
]
