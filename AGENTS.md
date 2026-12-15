# Panduan agen LENTERA Frontend

Aturan ini berlaku untuk semua pekerjaan agen di repositori ini, termasuk draft task di GitHub Project LENTERA dan pekerjaan review.

## Kerjakan issue sesuai ruang lingkup

1. Baca issue, kriteria penerimaan, dan dependensinya. Gunakan ID task Project seperti `ASE-03` atau nomor issue GitHub sebagai acuan laporan.
2. Periksa perubahan yang sudah ada di workspace dan telusuri alur terkait sebelum mengedit. Catat perilaku awal yang ingin diubah beserta file dan bagian kodenya. Pertahankan pekerjaan orang lain dan batasi perubahan pada kebutuhan issue.
3. Gunakan pola yang sudah ada dan ikuti standar UI di bawah untuk komponen yang dikerjakan. Ikuti kontrak API yang disepakati melalui `src/services/` dan `src/types/`. Tampilkan butir, deskripsi pilihan, dan skala 1–4 yang disediakan pemilik instrumen. Uji pemetaan data, tampilan web, dan alur jawaban. Jika sumber di `references/` dan data API berbeda, catat perbedaannya untuk pemilik instrumen.
4. Cocokkan diff akhir dengan setiap kriteria penerimaan. Untuk perubahan kode, jalankan `npm run build`. Untuk perubahan yang memengaruhi alur pengguna berbasis mock, jalankan juga `npm run check:mock`. Periksa alur yang berubah secara langsung bila relevan. Catat hasil yang benar-benar diperoleh dan alasan untuk pemeriksaan yang belum bisa dijalankan.

## Standar pembuatan UI

- **Tailwind CSS dan shadcn-vue.** Gunakan utility Tailwind untuk layout, tipografi, spacing, responsivitas, dan state. Ambil komponen UI dasar dari shadcn-vue dan gunakan versi bersama di `src/components/ui/`. Komponen fitur LENTERA dirakit dari komponen dasar tersebut. Jika proyek belum punya komponen yang dibutuhkan, tambahkan dari registry shadcn-vue dan hubungkan ke tema aplikasi. Terapkan standar ini pada komponen UI yang dikerjakan dalam issue. [Tailwind CSS](https://tailwindcss.com/docs/styling-with-utility-classes) · [shadcn-vue](https://www.shadcn-vue.com/docs/components)
- **Iconify.** Gunakan `@iconify/vue` untuk semua ikon antarmuka, termasuk ikon bawaan komponen shadcn-vue yang ditambahkan. Pilih keluarga ikon yang konsisten. Hindari SVG ikon buatan sendiri, emoji sebagai pengganti ikon, dan impor langsung dari library ikon lain. Sembunyikan ikon dekoratif dari pembaca layar dan beri nama aksesibel pada tombol yang hanya berisi ikon. [Iconify untuk Vue](https://iconify.design/docs/icon-components/vue/)
- **Warna terpusat.** Simpan nilai warna sebagai variabel CSS semantik di `src/style.css`. Hubungkan token warna yang sama ke tema Tailwind dan shadcn-vue. Gunakan token untuk latar, permukaan, teks, border, fokus, dan status, termasuk variasi hover dan disabled. Hindari hex, RGB, serta kelas warna palet yang ditulis langsung di komponen. Tambahkan token di stylesheet pusat jika peran warna baru memang diperlukan. [Variabel tema Tailwind](https://tailwindcss.com/docs/theme) · [Tema shadcn-vue](https://www.shadcn-vue.com/docs/theming)
- **Hindari hasil generik atau AI slop.** Setiap elemen harus membantu pengguna memahami informasi, mengambil tindakan, atau melihat status. Buang badge dekoratif, judul ganda, copy pengisi, emoji dekoratif, gradient atau bayangan berlebihan, dan kartu bersarang yang tidak menambah fungsi. Tulis label dan pesan error yang spesifik dengan istilah LENTERA. Jaga konsistensi hierarki, tipografi, dan spacing antarhalaman.
- **Verifikasi UI.** Periksa layar ponsel dan desktop, navigasi keyboard, fokus yang terlihat, kontras, dan state yang relevan seperti memuat, kosong, gagal, serta disabled. Pastikan label, ikon, dan pesan status dapat dipahami tanpa mengandalkan warna saja. Catat hasilnya di laporan issue.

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
