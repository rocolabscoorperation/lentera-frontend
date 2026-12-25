# Beberapa anak per akun dan laporan PDF tanpa skor

**Status** Selesai

Lanjutan `revisi-insights-2026-12-24.md`: butir 43 (beberapa anak per akun) diputuskan pemilik produk, dan laporan PDF diselaraskan dengan layar (butir 2, 40). Bergantung pada `lentera-backend` branch `feat/pdf-tanpa-skor`.

## Perubahan

### `src/views/profile/ChildrenView.vue`

- Sebelum — tombol "Tambah anak" hilang setelah akun punya satu anak (`MAX_CHILDREN = 1`).
- Sesudah — tombol selalu ada selama daftar anak berhasil dimuat; teks menjadi "Satu akun bisa untuk lebih dari satu anak."
- Alasan — 43.

### `src/views/HomeView.vue`, `src/views/GuideView.vue`

- Sebelum — "Satu akun untuk satu anak"; daftar isi PDF menyebut skor akhir dan rekap nilai tiap bagian.
- Sesudah — "Satu akun bisa untuk lebih dari satu anak"; daftar isi PDF menyebut cara komunikasi, level, penempatan, dan penjelasannya.
- Alasan — 43, dan PDF tidak lagi memuat skor.

### `src/views/result/ResultView.vue`, `src/views/result/ResultDetailView.vue`, `src/types/result/result.ts`

- Sebelum — baris riwayat dan halaman hasil tidak menyebut anak yang dinilai.
- Sesudah — nama anak tampil di depan tanggal bila API mengirim `childName`. Keterangan tombol unduh menjadi "Laporan PDF memuat hasil, seluruh jawaban Anda, dan daftar sekolah."
- Alasan — riwayat beberapa anak harus bisa dibedakan.

### `src/composables/result/useResultPdf.ts`

- Sebelum — nama anak untuk nama berkas selalu dicari lewat attempt.
- Sesudah — memakai `childName` dari hasil; cara lama tetap dipakai bila API belum mengirimnya.

### `src/mocks/index.ts`, `scripts/check-mock-flow.mjs`

- Hasil contoh menyebut anaknya, dan alur mock memeriksanya.

## Verifikasi

- `npm run build` dan `npm run check:mock` lulus.
- Diperiksa di browser dalam mode mock: tombol "Tambah anak" muncul pada akun dengan dua anak dan membuka form; baris riwayat menampilkan "Alya Putri · tanggal".
- Belum diperiksa terhadap API sungguhan.

## Pekerjaan tersisa atau kendala

- Di atas backend lama, nama anak tidak tampil di riwayat; fitur lain tetap berjalan.
- Masa tunggu asesmen dihitung per anak oleh backend, jadi anak kedua bisa langsung dinilai.
- Belum dikerjakan: halaman Kontak (9), ringkasan AI (36), versi ringkas PDF (44).
