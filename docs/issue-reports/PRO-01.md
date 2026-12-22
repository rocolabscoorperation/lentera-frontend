# [PRO-01] Selesaikan profil orang tua

## Ringkasan

Draft task: [LENTERA Frontend, Project #4](https://github.com/orgs/rocolabscoorperation/projects/4) — modul Profil, penanggung jawab Boy-Brahmanda03, dependensi FON-01 dan AKU-01.

Halaman profil orang tua membaca dan menyimpan profil sesuai DTO `Parent` di `lentera-backend` commit `9816d90`. Tanggal lahir dan jenis kelamin dapat dikosongkan sesuai validasi API. Alur diverifikasi dengan mock.

Selisih kontrak yang ditemukan:

| Hal | Frontend sebelumnya | Backend `9816d90` |
| --- | --- | --- |
| `GET`/`PUT /parents/me` | `{ user, profile }` | objek profil langsung: `id`, `name`, `birthDate`, `gender`, `address`, `latitude?`, `longitude?` |
| Profil akun baru | `null` | baris kosong dibuat saat register (`name`, `birthDate`, `gender`, `address` berupa string kosong) |
| `PUT` | diasumsikan menggabungkan field | mengganti semua field; field yang tidak dikirim dikosongkan |
| Field wajib | nama, tanggal lahir, jenis kelamin | hanya nama; lintang −90…90, bujur −180…180 |

## Perubahan per file

### `src/services/profile/parent.ts`

- Bagian yang diubah — `getParentProfile()` dan `updateParentProfile()`.
- Sebelum — bertipe `ParentMeResponse` (`{ user, profile }`).
- Sesudah — bertipe `ParentProfile`, sesuai badan respons backend.
- Alasan — kriteria "form memuat dan menyimpan … sesuai DTO". Dengan bentuk lama, `response.profile` bernilai `undefined` terhadap backend nyata sehingga form selalu kosong.

### `src/stores/profile/parent.ts`

- Bagian yang diubah — `fetchProfile()` dan `updateProfile()`.
- Sebelum — membaca `response.profile`. Saat simpan gagal, store mengisi `error` dan juga melempar error, sehingga halaman menampilkan dua pesan error yang sama.
- Sesudah — menyimpan respons langsung sebagai profil. `error` hanya untuk kegagalan memuat; kegagalan simpan dilempar ke halaman dan tampil sekali di form.
- Alasan — kriteria DTO, dan "kegagalan simpan menyisakan input untuk dicoba lagi" dengan pesan yang tidak ganda.

### `src/types/profile/parent.ts`

- Bagian yang diubah — komentar `ParentMeResponse`.
- Sebelum — disebut DTO konseptual untuk `/parents/me`.
- Sesudah — dicatat sebagai payload `GET /auth/me`. `/parents/me` memakai `ParentProfile` dan tipe pembaruan mengizinkan tanggal lahir serta jenis kelamin opsional.
- Alasan — tipe ini masih dipakai `getMe()` (AKU-01), jadi tidak dihapus.

### `src/views/profile/ParentProfileView.vue`

- Bagian yang diubah — `onMounted`.
- Sebelum — setiap kali halaman dibuka, profil dimuat ulang di latar belakang sementara form sudah tampil dari data store. Saat respons tiba, form ditimpa dan isian yang sedang diketik hilang. Teramati di uji browser: koordinat yang baru ditambahkan hilang sebelum disimpan (3 dari 4 percobaan).
- Sesudah — profil dimuat sekali per sesi (`hasLoaded`). Store dikosongkan saat logout, dan muat ulang halaman penuh tetap mengambil data dari API.
- Alasan — kriteria "form memuat dan menyimpan … koordinat".

### `src/components/profile/ParentProfileForm.vue`

- Bagian yang diubah — validasi, pengiriman tanggal lahir dan jenis kelamin, serta pembersihan pesan validasi.
- Sebelum — pesan validasi bertahan setelah field diperbaiki sampai tombol simpan ditekan lagi. Pesan basi di tanggal lahir juga menyembunyikan petunjuk "Usia saat ini".
- Sesudah — pesan nama atau tanggal lahir hilang ketika nilainya diubah. Usia tampil dari tanggal lahir. Tanggal lahir dan jenis kelamin dapat dikosongkan, sementara nama tetap wajib.
- Alasan — kriteria "usia diturunkan dari tanggal lahir".

### `src/mocks/index.ts`

- Bagian yang diubah — rute `/parents/me`, pembuatan akun di `/auth/register`, tipe `DemoAccount.profile`.
- Sebelum — `/parents/me` mengembalikan `{ user, profile }`; akun baru punya `profile: null`; `PUT` menggabungkan field dan tidak memvalidasi.
- Sesudah — register membuat profil kosong. `PUT` menolak nama kosong (422) dan mengganti semua field, termasuk mengosongkan field opsional yang tidak dikirim. Profil dibungkus `data` pada respons mock.
- Alasan — mock mengikuti DTO dan transport Go.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pembacaan `/parents/me` dan blok "PRO-01".
- Sebelum — membaca `data.profile.name`.
- Sesudah — memeriksa profil kosong akun baru, simpan dengan koordinat, penolakan 422, muat ulang, dan penyimpanan dengan nama saja yang mengosongkan field opsional.
- Alasan — AGENTS.md meminta `npm run check:mock` untuk perubahan alur berbasis mock.

## Kriteria penerimaan dan verifikasi

- Form memuat dan menyimpan nama, tanggal lahir, jenis kelamin, alamat, dan koordinat sesuai DTO; usia dari tanggal lahir; nomor telepon dari akun — terpenuhi terhadap mock. Belum diuji terhadap backend nyata.
- Geolokasi opsional, alamat dapat diisi manual, penolakan izin ditangani, field yang disimpan mengikuti DTO — terpenuhi terhadap mock.
- `npm run build` — lulus.
- `npm run check:mock` — lulus.
- Uji DOM aplikasi Vue — penolakan izin lokasi, alamat manual, dan simpan tanpa tanggal lahir atau jenis kelamin lulus.
- Verifikasi ulang di Chromium — tidak berjalan karena proses browser gagal dibuka akibat pembatasan lingkungan.
- Uji browser sebelumnya (Chrome headless, lebar 390 px, dev server dengan mock, akun baru) — 8 dari 8 skenario dicatat lulus, empat kali berturut-turut, tanpa page error.
  - profil kosong menampilkan form kosong dan nomor `+62…` dari akun;
  - simpan kosong menampilkan tiga pesan field wajib;
  - izin lokasi ditolak menampilkan pesan, alamat tetap bisa diisi;
  - mengisi tanggal lahir menampilkan "Usia saat ini: N tahun";
  - simpan gagal (permintaan digagalkan sekali) menampilkan satu pesan dan semua isian tetap ada;
  - mencoba lagi berhasil, dan `GET /parents/me` berisi nama, tanggal, jenis kelamin, dan alamat yang dikirim;
  - membuka halaman lain lalu kembali ke profil menampilkan data tersimpan;
  - dengan izin lokasi diberikan, koordinat tersimpan dan alamat tidak berubah.
- Muat ulang halaman penuh setelah simpan — tidak bisa diuji dengan mock, karena data mock hilang saat halaman dimuat ulang. Diganti dengan membuka ulang halaman di dalam aplikasi dan membaca `GET /parents/me`.
- Uji deployment belum dijalankan. FON-01 sudah memverifikasi DTO profil terhadap API Go dan PostgreSQL uji.

## Verifikasi setelah pembaruan basis

Branch ini memuat `origin/main` pada `ef90bbd` dan AKU-01 pada `4152f94`. Service, store, dan DTO mengikuti folder fitur dari FON-01.

- `npm run build` dan `npm run check:mock` — lulus pada branch ini.
- Store profil teruji dari profil kosong, simpan koordinat, percobaan gagal, muat ulang data, dan pengosongan field opsional.

## Pekerjaan tersisa

- Verifikasi transport dan pemuatan ulang halaman penuh tetap perlu dijalankan terhadap backend dengan PostgreSQL uji.
- Koordinat yang sudah tersimpan tidak bisa dihapus dari UI dan tidak ditampilkan sebagai status. Tidak diminta issue ini.
- Pola pesan validasi basi yang sama masih ada di `ChildForm.vue`, `LoginView.vue`, dan `RegisterView.vue`. Di sana tidak ada petunjuk yang tertutup, jadi tidak diubah.
