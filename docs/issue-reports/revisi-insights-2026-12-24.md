# Revisi "INSIGHTS WEBSITE" (Kamis, 24 Desember 2026)

## Ringkasan

Peneliti mengirim 49 butir masukan untuk Beranda, Panduan, Kontak, alur asesmen, dan Riwayat. Laporan ini mencatat butir yang dikerjakan di frontend, butir yang menyimpang dari saran beserta alasannya, dan butir yang menunggu backend atau keputusan. Nomor dalam kurung mengikuti nomor butir di dokumen masukan.

Tiga hal berlaku di semua halaman:

- **Skor tidak ditampilkan lagi** (2, 29, 39, 47): skor akhir, rentang skor, contoh hitungan, dan angka 1–4 pada pilihan jawaban. Yang tampil adalah level, kebutuhan dukungan, dan penempatan.
- **Istilah level dan penempatan baru** (3, 40): "Kebutuhan dukungan ringan / sedang / tinggi" dan "Sekolah inklusi dengan dukungan ringan / Sekolah inklusi dengan pendampingan rutin / Sekolah khusus (SLB)". API masih mengirim istilah lama; layar memetakannya dari nama level ("Level 2") ke teks di `src/content/instrument.ts`.
- **Simpan otomatis** (21): setiap jawaban dikirim ke API saat dipilih, dan pengisian yang terhenti bisa dilanjutkan dari perangkat yang sama.

## Perubahan per file

### `src/content/instrument.ts`

- Bagian yang diubah — `levels`, fungsi baru `levelOf`, konstanta baru `instrumentTitle`, `questionCount`, `instrumentSummary`, `retakeWait`; `workedExample` dihapus.
- Sebelum — tiga level dengan rentang skor dan istilah instrumen ("Perlu dukungan substansial", "Sekolah Inklusi dengan bantuan tertentu"), diurutkan dari skor terendah, serta contoh hitungan "Anak A".
- Sesudah — tiga level diurutkan Level 1 sampai 3 dengan kebutuhan, gambaran anak, dan penempatan sesuai butir 40, tanpa rentang skor. Judul dan ringkasan instrumen untuk orang tua (16, 20) dan masa tunggu "3 bulan" (20, 33) ada di sini.
- Alasan — 2, 3, 16, 20, 33, 39, 40.

### `src/content/people.ts`

- Sebelum — peran `Penulis`. Sesudah — `Peneliti dan Pengembang`. Alasan — 13.

### `src/views/HomeView.vue`

- Bagian yang diubah — pembuka, contoh pertanyaan, empat angka, kepala "Yang ditanyakan", bagian hasil, bagian sekolah, urutan penggunaan, "Yang perlu diingat", "Di balik LENTERA".
- Sebelum — teks lama; bagian hasil berjudul "Satu skor akhir antara 1,00 dan 4,00" dengan rentang skor per level, skala bertanda 1,00–4,00, dan tabel contoh hitungan.
- Sesudah — teks pengantar, label "Contoh pertanyaan dan jawaban", tautan "Lihat contoh pertanyaan" (1); teks empat angka dan kalimat penjelasan (37, 38); bagian hasil berjudul "Tiga tingkat kebutuhan dukungan" tanpa skor dan tanpa contoh hitungan (2, 39, 40); judul dan narasi sekolah (41); lima langkah (42); judul "…bukan keputusan akhir" dan tiga butir yang diperhalus (10); "penelitian tesis" dan "peneliti" (11, 12).
- Alasan — butir 10 memuat dua versi untuk "Bukan satu-satunya dasar"; yang dipakai versi kotak "Sedikit penghalusan" karena itu versi akhirnya. Pada butir 1, kata "pilihan" dimasukkan ke saran teks pengantar ("menampilkan pilihan sekolah terdekat dari rumah").

### `src/components/assessment/AnswerOptions.vue`, `src/components/assessment/AnswerScale.vue`

- Sebelum — tiap pilihan diawali kotak berisi angka 1–4, dan pembaca layar membacakan angkanya.
- Sesudah — lingkaran kosong yang terisi saat dipilih (1), dipakai di Beranda dan di halaman pengisian. Angka tidak tampil dan tidak dibacakan. Templat lama tanpa deskripsi tetap menampilkan angkanya sebagai teks pilihan.

### `src/views/assessment/AssessmentView.vue`

- Sebelum — nama dan deskripsi templat dari API, baris "Versi responden-v1", tombol "Pilih asesmen".
- Sesudah — judul dan teks butir 16, tanpa versi dan tanpa "skor 1-4" (14, 15), tombol "Mulai mengisi" (17). Templat selain instrumen responden tetap memakai nama dan deskripsinya sendiri. Teks kartu memakai "48 pernyataan" persis seperti di butir 16; halaman lain tetap "pertanyaan".

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — halaman pembuka, pengantar bagian, kepala lembar, navigasi, peringatan saat meninggalkan halaman.
- Sebelum — judul dan deskripsi API dengan versi; "Anak yang mengikuti asesmen"; satu catatan; pengantar bagian berlabel "Bagian N dari 5" dengan tombol "Kembali" dan "Mulai bagian"; isian "Profil cara komunikasi anak" di pengantar bagian 1 yang tidak pernah dikirim ke API; jawaban hanya tersimpan saat dikirim; peringatan setiap kali halaman ditinggalkan.
- Sesudah — halaman pembuka sesuai butir 20 dengan "Asesmen untuk" (18, 19, 20); pengantar Kesiapan Akademik dan Sensorik-Motorik (25, 27); "Bagian terakhir · 13 pertanyaan" (28); tombol "Mulai bagian N" dan "Kembali ke bagian N−1" (23, 26); tombol "Ringkasan jawaban" (35); keterangan masa tunggu (48). Jawaban dikirim saat dipilih, statusnya tampil di bawah batang kemajuan, dan halaman pembuka menawarkan "Lanjutkan pengisian" (21). Peringatan saat pergi hanya muncul bila ada jawaban yang belum tersimpan.
- Butir "Jangan tutup halaman ini sebelum mengirim, karena jawaban Anda akan hilang" ditulis persis seperti di butir 20 atas keputusan pemilik produk, walaupun jawaban sekarang tersimpan otomatis. Kepala lembar pengisian dan Panduan tetap menyebut simpan otomatis.
- Isian profil cara komunikasi dipindah dari pengantar bagian 1 ke form Data Anak (24).

### `src/components/assessment/AssessmentReview.vue`

- Sebelum — bagian pertama terbuka; pertanyaan tebal dan jawaban kecil abu-abu diawali angka skor; tombol "Kirim asesmen" langsung mengirim.
- Sesudah — semua bagian tertutup saat pertama dibuka, kecuali bagian yang baru disunting atau belum lengkap (32); angka skor hilang (29); jawaban lebih besar dan gelap, pertanyaan lebih kecil dan redup (30); teks pengantar (31); blok "Periksa kembali sebelum mengirim" dan tombol "Kirim dan lihat hasil" (33); dialog "Kirim jawaban sekarang?" dengan "Periksa lagi" dan "Ya, kirim" (34).

### `src/stores/assessment/assessment.ts`, `src/services/assessment/assessments.ts`, `src/services/assessment/draft.ts` (baru)

- Sebelum — jawaban disimpan di memori dan dikirim sekaligus saat asesmen dikirim.
- Sesudah — `saveProgress` mengirim jawaban yang belum tersimpan ke `POST /assessments/attempt/:id/answers`, satu per satu secara berurutan; kegagalan disimpan untuk percobaan berikutnya. `draft.ts` mengingat ID attempt per pengguna, anak, dan asesmen di `localStorage`. Pengiriman akhir tetap mengirim ulang semua jawaban.
- Alasan — 21. Endpoint itu sudah menerima sebagian jawaban dan menimpa jawaban lama, jadi tidak ada perubahan API.

### `src/components/result/ResultSummary.vue`, `src/components/result/ResultExplanation.vue`, `src/views/result/ResultDetailView.vue`

- Sebelum — skor akhir besar, skala 1,00–4,00, penempatan dan interpretasi dari API.
- Sesudah — penempatan, level, kebutuhan dukungan, dan gambaran anak dari `content/instrument.ts`; tanpa skor (2). Interpretasi API hanya tampil untuk hasil yang tidak menyebut salah satu dari tiga level.

### `src/views/result/ResultView.vue`, `src/composables/result/useResultPdf.ts` (baru), `src/views/assessment/AssessmentHistoryView.vue` (dihapus), `src/router/index.ts`

- Sebelum — judul "Hasil asesmen", baris berisi penempatan, level, dan skor, tautan "Lihat detail". `/assessment/history` menampilkan salinan halaman yang sama.
- Sesudah — judul "Riwayat asesmen" (45), teks pengantar (46), baris berisi tanggal, level dan kebutuhan, rekomendasi, "Lihat hasil lengkap" dan "Unduh PDF" (47), tampilan kosong (49). Unduhan PDF dipakai bersama halaman detail lewat `useResultPdf`. `/assessment/history` dialihkan ke `/results`, sehingga hanya ada satu halaman riwayat untuk dirawat.

### `src/views/GuideView.vue`

- Sesudah — jenis sekolah di "Untuk siapa" (3); catatan bahwa lokasi bisa diganti di Profil (4); paragraf butir Regulasi Emosi dihapus (5); contoh hitungan dihapus (6); "9. Yang perlu diingat" (7); "tesis" (8); catatan simpan otomatis dan masa tunggu 3 bulan.
- Alasan — kalimat "Halaman hasil menampilkan skor akhir, level, penempatan, dan penjelasannya" ditulis persis seperti di butir 6 atas keputusan pemilik produk, walaupun halaman hasil tidak lagi menampilkan skor (2, 39). Tabel rentang skor diganti tabel tiga level. Kolom "Nilai" pada tabel empat pilihan dihapus karena angka itu tidak lagi terlihat di pilihan jawaban. Daftar isi laporan PDF tetap menyebut skor karena PDF memang masih memuatnya.

### `src/views/schools/SchoolRecommendationView.vue`, `src/mocks/index.ts`, `scripts/check-mock-flow.mjs`, `docs/style-guide.md`, `src/utils/score.ts` (dihapus)

- "Hingga 10 sekolah terdekat" disamakan dengan Beranda (41). Hasil mock diberi `classification: 'Level 1'`. Uji mock ditambah untuk simpan otomatis dan pengingat attempt. Panduan gaya mencatat bahwa skor tidak ditampilkan. `formatScore` dihapus karena tidak ada pemakainya lagi.

### `public/logo.svg` (baru), `src/layouts/MainLayout.vue`, `src/layouts/AuthLayout.vue`

- Sebelum — tanda LENTERA di bilah navigasi dan halaman masuk adalah karakter `✳`, yang di ponsel digambar sebagai emoji hijau.
- Sesudah — berkas `public/logo.svg` (delapan sinar biru `#2563EB`), dipasang sebagai gambar di kedua tata letak, sehingga tampil sama di semua perangkat dan bisa dipakai di tempat lain.
- Alasan — permintaan pemilik produk setelah melihat tampilan di ponsel.

### `src/composables/result/useResultPdf.ts` — nama berkas PDF

- Sebelum — `hasil-asesmen-<id>.pdf`.
- Sesudah — `LENTERA-RiwayatAsesmen-<NamaAnak>-<tanggal tes>.pdf`, misalnya `LENTERA-RiwayatAsesmen-AlyaPutri-25-12-2026.pdf`. Nama anak dibaca dari attempt milik hasil; bila gagal dibaca, bagian nama dilewati.
- Alasan — permintaan pemilik produk.

### `src/components/profile/ChildForm.vue`, `src/components/profile/ChildCard.vue`, `src/types/profile/child.ts`

- Sebelum — data anak berisi nama, tanggal lahir, dan jenis kelamin.
- Sesudah — form Data Anak memuat "Bagaimana anak biasanya berkomunikasi? (opsional)" dengan teks dan enam kotak centang butir 22, termasuk "Lainnya" dengan isian bebas. Pilihan dikirim sebagai `communicationModes` dan `communicationOther`, dan tampil di kartu anak.
- Alasan — 22, 24. Bergantung pada perubahan di `lentera-backend` (branch `feat/revisi-insights-24-des`): kolom baru di `children_profile` dan baris "Cara komunikasi" di laporan PDF.

## Kriteria penerimaan dan verifikasi

- `npm run build` — lulus.
- `npm run check:mock` — lulus, termasuk kegagalan simpan lalu berhasil, dua simpan beruntun, dan pengingat attempt.
- Pemeriksaan di browser dengan `VITE_USE_MOCK=true` — Beranda, halaman pembuka asesmen, pengantar kelima bagian, pilihan berbentuk lingkaran, "Lanjutkan pengisian" (3 dari 48 jawaban kembali), ringkasan tertutup, dialog kirim, halaman hasil tanpa skor, dan Riwayat tampil sesuai. Tanpa galat di konsol.
- Belum diperiksa — tampilan 390 px, unduhan PDF dari Riwayat terhadap API sungguhan, dan pesan masa tunggu dari API sungguhan.

## Pekerjaan tersisa

- **Backend, masa tunggu 3 bulan (33, 48).** API sudah menghitungnya dari tanggal asesmen terakhir, tetapi baru aktif bila `ASSESSMENT_COOLDOWN_DAYS=90` dipasang di server. Teks di layar sudah menyebut 3 bulan.
- **Backend, laporan PDF (2, 40, 44).** PDF masih memuat skor dan istilah level lama, dan versi ringkas belum ada. Dokumen masukan tidak memberi teks untuk PDF, jadi belum diubah.
- **Urutan rilis profil cara komunikasi (22, 24).** Jalankan `migrations/20261225_add_child_communication.sql` di basis data, rilis backend, baru kemudian frontend. Backend baru gagal membaca data anak bila kolomnya belum ada; frontend baru di atas backend lama tidak menyimpan pilihan cara komunikasi.
- **Keputusan, kontak (9).** Halaman Kontak belum diubah; menunggu nomor atau email yang boleh ditampilkan.
- **Keputusan, satu akun untuk beberapa anak (43).** API sudah menerimanya; batas satu anak hanya ada di `ChildrenView.vue`. Riwayat belum menampilkan nama anak.
- **Keputusan, ringkasan dengan AI (36).** Belum dikerjakan.
- Simpan otomatis hanya bisa dilanjutkan dari perangkat yang sama, karena API belum punya daftar attempt yang belum selesai.
