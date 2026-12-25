# Versi ringkas laporan PDF dan tombol rekomendasi

**Status** Selesai

Butir 44 revisi INSIGHTS WEBSITE (24 Desember 2026). Bergantung pada `lentera-backend` branch `feat/pdf-ringkas`.

## Perubahan

### `src/components/result/PdfDownloadMenu.vue` (baru)

- Sebelum — tombol unduh langsung mengunduh laporan lengkap.
- Sesudah — tombol yang sama membuka menu berisi "Versi lengkap" dan "Versi ringkas", masing-masing dengan satu kalimat penjelasan. Menu bisa dipakai dengan keyboard.
- Alasan — 44; pemilik produk meminta satu tombol dengan menu, bukan tombol kedua.

### `src/views/result/ResultDetailView.vue`, `src/views/result/ResultView.vue`

- Sebelum — `BaseButton` unduh; halaman hasil punya tombol "Lihat seluruh rekomendasi".
- Sesudah — keduanya memakai `PdfDownloadMenu`. Tombol "Lihat seluruh rekomendasi" dihapus, dan catatan tentang jarak garis lurus serta kuota dan biaya dipindah ke bagian sekolah di halaman hasil.
- Alasan — halaman hasil sudah menampilkan seluruh sekolah yang direkomendasikan (hingga 10), sama dengan halaman tujuan tombol itu.

### `src/views/schools/SchoolRecommendationView.vue` (dihapus), `src/router/index.ts`

- Sesudah — `/schools/:resultId` mengarah ke halaman hasil, jadi tautan lama tetap berfungsi.

### `src/services/result/results.ts`, `src/composables/result/useResultPdf.ts`

- Sesudah — `downloadResultPdf(id, variant)` mengirim `variant=short` untuk versi ringkas. Nama berkas versi ringkas berakhiran `-Ringkas`, misalnya `LENTERA-RiwayatAsesmen-AlyaPutri-25-12-2026-Ringkas.pdf`.

### `src/views/GuideView.vue`, `scripts/check-mock-flow.mjs`

- Panduan menjelaskan dua versi laporan; alur mock memeriksa parameter dan nama berkas versi ringkas.

## Verifikasi

- `npm run build` dan `npm run check:mock` lulus.
- Diperiksa di browser dalam mode mock: menu terbuka dari tombol di Riwayat dan halaman hasil, tombol "Lihat seluruh rekomendasi" tidak ada, `/schools/<id>` mengarah ke halaman hasil.
- Belum diperiksa: unduhan sungguhan dari API (mock tidak menyediakan PDF) dan lebar 390 px.

## Pekerjaan tersisa atau kendala

- Di atas backend lama, pilihan "Versi ringkas" masih mengunduh laporan lengkap, karena backend lama mengabaikan parameternya.

## Lanjutan: level per aspek di laporan PDF

- Sebelum — keterangan menu unduh, halaman hasil, dan Panduan tidak menyebut level tiap aspek.
- Sesudah — ketiganya menyebut bahwa kedua versi laporan memuat level kebutuhan dukungan pada tiap aspek.
- Alasan — butir 44 meminta versi ringkas berisi "hasil dan rekap per aspek"; tabelnya dibuat di `lentera-backend` branch `feat/pdf-level-per-aspek`.
- Verifikasi — `npm run build` dan `npm run check:mock` lulus.
