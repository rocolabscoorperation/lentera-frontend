# Revisi "INSIGHTS WEBSITE" (Sabtu, 26 Desember 2026)

## Ringkasan

Peneliti mengirim empat butir masukan. Yang dikerjakan hanya butir 1 (teks pembuka Panduan) dan butir 2 (pemberitahuan penggunaan data dan persetujuan pengguna saat membuat akun dan mengisi data anak), sesuai permintaan. Butir 3 dan 4 tidak dikerjakan.

Butir 2 menjawab butir 22 dan 23 di angket penilaian ahli media: website menyediakan pemberitahuan penggunaan data, dan meminta persetujuan pengguna sebelum data disimpan.

## Perubahan per file

### `src/views/GuideView.vue`

- Bagian yang diubah — paragraf di bawah judul halaman Panduan.
- Sebelum — "Dari menyiapkan akun sampai memahami halaman hasil. Semua aturan di sini mengikuti instrumen yang dipakai asesmen."
- Sesudah — "Panduan langkah demi langkah, mulai dari membuat akun, mengisi asesmen, hingga memahami hasil dan rekomendasi sekolah."
- Alasan — butir 1. Judul halaman sudah sama dengan saran, jadi tidak diubah.

### `src/components/ui/DataConsent.vue`

- File baru; sebelumnya belum ada.
- Sesudah — kotak "Pemberitahuan penggunaan data" berisi teks pemberitahuan (slot), satu kotak centang persetujuan, dan pesan galat. Kotak centang memakai `input` asli dan terhubung ke teks pemberitahuan lewat `aria-describedby`.
- Alasan — butir 2; dipakai di dua form supaya tampilan dan perilakunya sama.

### `src/views/auth/RegisterView.vue`

- Bagian yang diubah — `form`, `errors`, `validate()`, dan template di atas tombol "Daftar".
- Sebelum — akun dibuat tanpa pemberitahuan penggunaan data atau persetujuan.
- Sesudah — pemberitahuan tampil di atas tombol "Daftar". Bila kotak persetujuan belum dicentang, form tidak dikirim dan muncul pesan "Centang persetujuan ini untuk membuat akun".
- Alasan — butir 2 (angket butir 22 dan 23).

### `src/components/profile/ChildForm.vue`

- Bagian yang diubah — state `consent`, `errors`, `validate()`, dan template di atas tombol form.
- Sebelum — data anak disimpan tanpa pemberitahuan atau persetujuan.
- Sesudah — saat menambah anak, pemberitahuan dan kotak persetujuan tampil di atas tombol "Tambah anak"; tanpa centang, data tidak dikirim dan muncul pesan "Centang persetujuan ini untuk menyimpan data anak". Saat mengubah data anak yang sudah ada, kotak ini tidak ditampilkan.
- Alasan — butir 2 (angket butir 22 dan 23).

## Kriteria penerimaan dan verifikasi

- Butir 1, teks pembuka Panduan sesuai saran — terpenuhi; terlihat di tangkapan layar `/panduan`.
- Butir 2, pemberitahuan dan persetujuan saat daftar — terpenuhi; terlihat di tangkapan layar `/register`. Penolakan kirim tanpa centang diperiksa lewat kode, belum dicoba dengan klik di peramban.
- Butir 2, pemberitahuan dan persetujuan saat mengisi data anak — terpenuhi di kode; form anak belum dilihat di peramban karena perlu masuk akun.
- `npm run build` — lulus.
- `npm run check:mock` — lulus ("Alur mock: validasi akun, pemulihan sesi, profil, attempt, simpan otomatis, cooldown, hasil dan PDF lulus").

## Pekerjaan tersisa

- Persetujuan hanya diperiksa di frontend. Backend tidak mencatat bahwa atau kapan pengguna menyetujui; bila bukti persetujuan diperlukan, perlu kolom dan kontrak API baru.
- Teks pemberitahuan menyebut data dipakai untuk menyusun hasil asesmen dan rekomendasi sekolah, dan hanya dapat dibuka melalui akun pengguna. Peneliti perlu mengonfirmasi teks ini, terutama bila data juga dipakai untuk penelitian.
- Anak yang sudah tersimpan sebelum perubahan ini tidak dimintai persetujuan ulang.
- Butir 3 (teks "Sebelum mulai") dan butir 4 (analisis berbasis AI di bagian Penjelasan dan PDF) tidak dikerjakan.
