# [PRO-02] Kelola profil banyak anak dan pemilihan anak

## Ringkasan

Draft task: [LENTERA Frontend, Project #4](https://github.com/orgs/rocolabscoorperation/projects/4) — modul Profil, penanggung jawab Boy-Brahmanda03, dependensi FON-01 dan AKU-01.

Daftar, tambah, dan edit anak memakai DTO `Child` dari `lentera-backend` commit `9816d90`. Alur pemilihan memakai anak yang tercatat di daftar akun atau dimuat berdasarkan ID dari tautan. Alur diverifikasi dengan mock.

Catatan kontrak dari backend `9816d90`:

- `Child` berisi `id` (string), `name`, `birthDate` (`YYYY-MM-DD`), `gender`, `createdAt`. Tidak ada `parentId` atau `updatedAt`; tipe frontend sudah menjadikannya opsional.
- ID anak milik akun lain dijawab **404**, bukan 403. ID yang bukan angka dijawab 400.
- Nama dan jenis kelamin wajib; tanggal lahir wajib, berformat `YYYY-MM-DD`, dan tidak boleh di masa depan. Validasi form sudah sama.
- `GET /children` mengurutkan anak terbaru lebih dulu.

## Perubahan per file

### `src/views/assessment/AssessmentView.vue`

- Bagian yang diubah — pemilihan anak sebelum memilih template.
- Sebelum — pemilihan tetap tersedia berdasarkan data lama di store meskipun daftar terbaru gagal dimuat.
- Sesudah — template hanya tampil setelah daftar selesai dimuat dan anak terpilih ada di dalamnya.
- Alasan — memastikan ID sesuai dengan anak yang dipilih dari akun saat ini.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — pemuatan ulang berdasarkan parameter rute dan state akses.
- Sebelum — bila `childId` di tautan gagal dimuat (anak akun lain atau ID tidak valid), halaman hanya mengisi `submitError`. Jika store masih menyimpan anak dan template dari kunjungan sebelumnya, pengantar tetap tampil dengan nama anak sebelumnya dan tombol "Mulai Asesmen" aktif, sehingga asesmen bisa dimulai untuk anak yang berbeda dari tautan.
- Sesudah — pengantar memuat ID anak dari tautan setiap kali parameter berubah. Jika akses ditolak, halaman memberi pesan dan tindakan untuk kembali ke pilihan asesmen. Nama dan tombol mulai baru tampil setelah data berhasil dimuat.
- Alasan — kriteria "tangani … penolakan akses terhadap child ID di luar akun" dan uji "ID yang diteruskan harus milik anak yang dipilih".

### `src/stores/profile/children.ts`

- Bagian yang diubah — `updateChild()`.
- Sebelum — store asesmen menyimpan salinan sendiri dari anak terpilih. Setelah anak itu diedit, pengantar asesmen masih menampilkan nama lama.
- Sesudah — bila anak yang diedit adalah anak terpilih di store asesmen, salinannya ikut diperbarui.
- Alasan — kriteria "memilih anak yang tepat".

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — blok "PRO-02".
- Sebelum — tidak ada pemeriksaan store anak.
- Sesudah — daftar kosong, tambah dua anak, edit keduanya, anak terpilih tetap benar dan namanya ikut diperbarui, ID anak akun lain ditolak 404 untuk baca dan edit, logout mengosongkan daftar dan pilihan.
- Alasan — AGENTS.md meminta `npm run check:mock` untuk perubahan alur berbasis mock.

## Kriteria penerimaan dan verifikasi

- Akun dapat mengelola lebih dari satu anak dan memilih anak yang tepat; usia dari tanggal lahir; payload mengikuti field API — terpenuhi terhadap mock. Belum diuji terhadap backend nyata.
- Daftar kosong, kegagalan simpan, dan penolakan akses terhadap child ID di luar akun ditangani — terpenuhi terhadap mock.
- `npm run build` — lulus.
- `npm run check:mock` — lulus.
- Uji DOM aplikasi Vue — daftar dua anak tampil dan tautan asesmen membuka pengantar untuk anak kedua.
- Verifikasi ulang di Chromium — tidak berjalan karena proses browser gagal dibuka akibat pembatasan lingkungan.
- Uji browser sebelumnya (Chrome headless, lebar 390 px, dev server dengan mock, akun baru) — 8 dari 8 skenario dicatat lulus, empat kali berturut-turut, tanpa page error.
  - akun baru menampilkan "Belum ada data anak";
  - form menolak nama kosong dan tanggal lahir di masa depan;
  - simpan gagal (permintaan digagalkan sekali) menampilkan pesan di form, isian tetap ada, dan mencoba lagi berhasil;
  - anak kedua ditambahkan dan kedua kartu menampilkan usia dari tanggal lahir;
  - anak pertama diedit dan daftar tetap berisi dua anak;
  - memilih anak kedua lalu "Mulai" membuka `/assessment/demo-template?childId=<ID anak kedua>` dan pengantar menampilkan namanya;
  - mengedit anak terpilih memperbarui nama di pengantar asesmen;
  - membuka tautan dengan `childId` milik akun simulasi lain (`demo-child-1`) menampilkan state akses gagal, tanpa nama anak mana pun dan tanpa tombol mulai.
- Uji deployment belum dijalankan. FON-01 memverifikasi 404 dari API Go untuk profil anak milik akun lain.

## Verifikasi setelah pembaruan basis

Branch ini memuat `origin/main` pada `ef90bbd` dan AKU-01 pada `4152f94`. Service, store, dan DTO mengikuti folder fitur dari FON-01.

- `npm run build` dan `npm run check:mock` — lulus pada branch ini.
- Tambah dua profil, edit anak terpilih, penolakan ID milik akun lain, dan reset pilihan saat logout lulus.

## Pekerjaan tersisa

- Ulangi skenario kepemilikan dengan dua akun pada backend uji. Mock sudah mengikuti status 404 untuk ID anak di luar akun.
