# Panduan agen LENTERA Frontend

Aturan ini berlaku untuk semua pekerjaan agen di repositori ini, termasuk draft task di GitHub Project LENTERA dan pekerjaan review.

## Kerjakan issue sesuai ruang lingkup

1. Baca issue, kriteria penerimaan, dan dependensinya. Gunakan ID task Project seperti `ASE-03` atau nomor issue GitHub sebagai acuan laporan.
2. Periksa perubahan yang sudah ada di workspace dan telusuri alur terkait sebelum mengedit. Catat perilaku awal yang ingin diubah beserta file dan bagian kodenya. Pertahankan pekerjaan orang lain dan batasi perubahan pada kebutuhan issue.
3. Gunakan pola dan komponen yang sudah ada. Ikuti [aturan integrasi API](docs/api-integration.md) untuk pembagian tanggung jawab composable, service, dan DTO. Untuk tampilan, teks, dan animasi halaman, ikuti [panduan gaya](docs/style-guide.md). Untuk butir, deskripsi pilihan, dan skala 1–4, rujuk dokumen Instrumen Versi Responden di `references/` jika tersedia. Catat rincian kontrak atau sumber yang masih perlu dikonfirmasi.
4. Cocokkan diff akhir dengan setiap kriteria penerimaan. Untuk perubahan kode, jalankan `npm run build`. Untuk perubahan yang memengaruhi alur pengguna berbasis mock, jalankan juga `npm run check:mock`. Periksa alur yang berubah secara langsung bila relevan. Catat hasil yang benar-benar diperoleh dan alasan untuk pemeriksaan yang belum bisa dijalankan.

## Buat laporan untuk setiap issue

Buat atau perbarui satu laporan Markdown di `docs/issue-reports/<id-issue>.md`, misalnya `docs/issue-reports/ASE-03.md` untuk draft Project atau `docs/issue-reports/issue-42.md` untuk issue GitHub. Tautkan laporan di respons akhir. Jika pekerjaan mencakup pembaruan issue atau PR di GitHub, cantumkan ringkasan dan tautan laporan di sana ketika berkasnya dapat diakses.

Gunakan format berikut dan isi dengan hasil aktual.

```markdown
# <ID dan judul issue>

## Ringkasan

<Tujuan issue dan hasil yang dicapai. Sertakan tautan issue atau draft Project jika tersedia.>

## Perubahan per file

### `<path relatif dari root repo>`

- Bagian yang diubah — <komponen, fungsi, konfigurasi, atau bagian dokumen. Sertakan nomor baris bila membantu peninjauan.>
- Sebelum — <perilaku atau isi awal yang diamati.>
- Sesudah — <perilaku atau isi setelah perubahan.>
- Alasan — <kebutuhan atau kriteria penerimaan yang mendasari perubahan.>

## Kriteria penerimaan dan verifikasi

- <Kriteria> — <terpenuhi, sebagian, atau belum terpenuhi, beserta buktinya.>
- `<perintah atau langkah uji>` — <hasil aktual. Jika belum dijalankan, tulis alasannya.>

## Pekerjaan tersisa

<Bagian yang belum selesai, hambatan, atau asumsi yang masih perlu dikonfirmasi. Tulis “Tidak ada” jika semuanya selesai.>
```

Ulangi entri untuk setiap file yang ditambah, diubah, dipindah, atau dihapus sebagai bagian dari issue. Gabungkan perubahan yang berkaitan dalam satu entri dan jelaskan secara terpisah perubahan yang memiliki alasan berbeda. Untuk file baru, tulis bahwa file sebelumnya belum ada. Untuk penghapusan, jelaskan dampaknya. Untuk pemindahan, tulis path lama dan baru. File laporan itu sendiri cukup ditautkan di respons akhir.

Untuk review atau investigasi tanpa perubahan kode, catat file yang diperiksa, temuan, dan hasil verifikasi. Gunakan cuplikan singkat saat membantu menjelaskan sebelum dan sesudah. Jaga agar token, isi file `.env`, dan data pribadi pengguna tidak ikut masuk ke laporan.
