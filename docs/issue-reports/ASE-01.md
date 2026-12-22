# ASE-01 Selesaikan pemilihan anak, template, dan awal asesmen

## Ringkasan

Pengantar menampilkan deskripsi dan versi template serta memvalidasi anak dari tautan. Setelah POST start berhasil, halaman memuat pertanyaan dari detail attempt mengikuti urutan API. Rute diperiksa terhadap `lentera-backend` commit `9816d90`. [Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4), [L06 template](https://github.com/rocolabscoorperation/lentera-backend/issues/4), [L09 attempt](https://github.com/rocolabscoorperation/lentera-backend/issues/11).

## Perubahan per file

### `src/views/assessment/AssessmentView.vue`

- Bagian yang diubah — pemilihan anak dan template, pemuatan ulang daftar template.
- Sebelum — pemilihan bergantung pada salinan lama di store dan tombol coba lagi memuat ulang seluruh halaman.
- Sesudah — template hanya dapat dipilih untuk anak dalam daftar milik akun. Gagal memuat template dapat dicoba ulang di halaman yang sama.
- Alasan — meneruskan ID anak dan template yang benar.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — pemuatan berdasarkan parameter rute dan tombol mulai.
- Sebelum — pertanyaan diminta sebelum start melalui rute yang tidak tersedia dan pengantar berisi petunjuk tetap skala 1–5.
- Sesudah — pengantar menggunakan deskripsi dan versi template. Tautan memuat profil anak berdasarkan ID. POST start memasukkan ID attempt ke URL, lalu pengisian dibuka setelah detail attempt cocok dengan anak dan template. Kesalahan preflight, katalog kosong, dan request gagal memiliki tindakan yang tersedia.
- Alasan — mengikuti urutan request backend dan mencegah pengisian untuk anak atau template yang berbeda.

### `src/services/assessment/assessments.ts`

- Bagian yang diubah — pemuatan template dan pertanyaan.
- Sebelum — service mengasumsikan GET `/assessments/:id/questions` dan GET detail hanya berisi attempt.
- Sesudah — GET `/assessments/attempt/:id` mengembalikan attempt, pertanyaan terurut, dan jawaban tersimpan. Template yang dinyatakan nonaktif disaring.
- Alasan — kontrak rute dan bentuk DTO Go.

### `src/types/assessment/assessment.ts`

- Bagian yang diubah — DTO template, attempt, dan detailnya.
- Sebelum — `createdAt` diwajibkan pada template dan attempt. Detail attempt belum memiliki tipe.
- Sesudah — template menerima `createdAt` opsional. Attempt bertipe dengan ID anak, template, dan status. Detail memuat pertanyaan dan jawaban.
- Alasan — DTO Go tidak selalu mengirim tanggal pembuatan dan memakai detail gabungan.

### `src/types/common.ts`

- Bagian yang diubah — `isEntityId()`.
- Sebelum — ID rute dan ID hasil hanya memiliki tipe TypeScript tanpa validasi runtime di alur ini.
- Sesudah — rute memeriksa string ID yang aman untuk segmen URL dan menerima ID numerik positif yang dapat diwakili JavaScript. ID BIGINT dari Go tetap berupa string.
- Alasan — tangani tautan serta respons ID cacat sebelum request dan navigasi.

### `src/stores/assessment/assessment.ts`

- Bagian yang diubah — `loadAttempt()` dan `clearAttempt()`.
- Sebelum — store mengurutkan pertanyaan yang diambil melalui rute terpisah.
- Sesudah — store membaca daftar dalam urutan respons detail attempt dan menolak daftar kosong, teks hilang, atau ID duplikat sebelum pengisian.
- Alasan — mempertahankan urutan backend dan mencegah pengisian dari data tidak lengkap.

### `src/services/api.ts`

- Bagian yang diubah — interceptor respons.
- Sebelum — service menerima payload Go masih terbungkus `data`.
- Sesudah — klien membuka envelope JSON dan mempertahankan respons tanpa badan serta blob PDF.
- Alasan — pemetaan minimal yang dibutuhkan oleh alur akun, profil, dan asesmen. Klien versi FON-01 sudah tersedia di `main`.

### `src/mocks/index.ts`

- Bagian yang diubah — rute template, start, dan detail.
- Sebelum — mock menyediakan rute pertanyaan terpisah dan start hanya mengembalikan metadata contoh.
- Sesudah — start mengembalikan attempt untuk anak milik akun. Detail membawa pertanyaan dan jawaban. Respons sukses memakai envelope Go.
- Alasan — menguji endpoint yang benar melalui service biasa.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan start dan detail attempt.
- Sebelum — pertanyaan dimuat dari rute mock terpisah dan tes selalu memakai anak pertama.
- Sesudah — tes memakai anak kedua, memeriksa ID di respons, menolak anak milik akun lain, dan memeriksa urutan serta penolakan detail kosong.
- Alasan — verifikasi pemilihan dan penanganan data tak lengkap.

## Kriteria penerimaan dan verifikasi

- Pengantar versi instrumen dan attempt untuk pasangan anak dan template yang benar — terpenuhi pada mock.
- Urutan pertanyaan, tautan pengantar, dan state kosong atau gagal — urutan, penolakan data kosong, dan request gagal teruji pada mock. Data produksi belum dapat dipakai untuk pengisian versi responden.
- `npm run build` — lulus.
- `npm run check:mock` — lulus.
- Uji DOM aplikasi Vue — tautan langsung membuka pengantar anak kedua setelah login. Setelah start, URL berisi ID attempt dan pengisian terbuka.
- Uji Chromium — tidak berjalan karena proses browser gagal dibuka akibat pembatasan lingkungan.

## Verifikasi setelah pembaruan basis

Branch ini memuat `origin/main` pada `ef90bbd` dan AKU-01 pada `4152f94`. Service, store, dan DTO mengikuti folder fitur dari FON-01.

- `npm run build` dan `npm run check:mock` — lulus pada branch ini.
- Start untuk anak kedua, pembacaan ulang detail attempt setelah kesalahan sementara, urutan, dan penolakan pertanyaan kosong lulus.

## Pekerjaan tersisa

Integrasi web dengan backend dan PostgreSQL uji belum dijalankan. Detail attempt `9816d90` memiliki daftar terurut, tetapi belum menyertakan opsi versi responden dari INS-01/L07. Format opsi versi responden mengikuti INS-01.
