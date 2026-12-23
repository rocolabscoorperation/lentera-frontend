// Facts of the respondent instrument that public pages quote: the sections and their item counts,
// the meaning of the four scores, the level table, and the worked example of "Anak A".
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

/** Lowest score first, the order of the scale from left to right. */
export const levels = [
  { name: 'Level 3', range: '1,00 – 2,00', need: 'Perlu dukungan sangat substansial', placement: 'Sekolah Khusus (SLB)' },
  { name: 'Level 2', range: '2,01 – 3,00', need: 'Perlu dukungan substansial', placement: 'Sekolah Inklusi dengan bantuan tertentu' },
  { name: 'Level 1', range: '3,01 – 4,00', need: 'Perlu dukungan', placement: 'Sekolah Inklusi' },
]

export const workedExample = {
  averages: [
    { aspect: 'Komunikasi dan Interaksi Sosial', average: '2,73' }, { aspect: 'Regulasi Emosi', average: '2,14' },
    { aspect: 'Kemandirian', average: '3,25' }, { aspect: 'Kesiapan Akademik', average: '2,22' },
    { aspect: 'Sensorik dan Motorik', average: '2,92' },
  ],
  score: '2,65',
  conclusion: '2,65 berada di antara 2,01 dan 3,00: Level 2, sekolah inklusi dengan bantuan tertentu.',
}
