# PUB-01 Selaraskan Beranda, Panduan, dan Kontak — Beranda dan Panduan

## Ringkasan

Pemilik produk meminta halaman utama dibuat lebih informatif, diberi efek gulir, dan tidak terasa seperti halaman templat. Sesudah itu ia meminta Panduan ikut diperbarui dan Beranda memuat foto penulis serta tiga penguji. Laporan ini mencakup Beranda dan Panduan; Kontak pada PUB-01 belum dikerjakan (PUB-01 atas nama krisnajuniartha).

Beranda sekarang menjelaskan isi asesmen dengan data dari Instrumen Versi Responden di `references/`: contoh pertanyaan dengan empat pilihannya, lima aspek beserta jumlah pertanyaan dan satu contoh, arti keempat skor, cara skor akhir dihitung beserta tabel level dan contoh hitungan "Anak A", cara sekolah terdekat dipilih, urutan penggunaan, dan batasan hasil.

## Perubahan per file

### `src/views/HomeView.vue`

- Bagian yang diubah — seluruh halaman.
- Sebelum — satu paragraf pengantar, tiga langkah umum ("Isi asesmen", "Hasil diproses", "Tinjau rekomendasi"), dan satu paragraf "Apa itu LENTERA". Tidak ada keterangan tentang isi pertanyaan, cara menjawab, atau arti hasil, dan tidak ada efek gulir.
- Sesudah — delapan bagian:
  - Pembuka dengan contoh pertanyaan dari bagian Kemandirian yang pilihannya bisa dicoba (tidak disimpan).
  - Empat angka instrumen: 48 pertanyaan, 5 aspek, 4 pilihan, 3 tingkat.
  - Lima aspek, masing-masing dengan jumlah pertanyaan dan satu contoh pertanyaan.
  - Arti skor 1–4 dan petunjuk bila perilaku belum teramati.
  - Cara skor akhir dihitung, tiga level dengan rentang skor dan penempatannya, dan contoh hitungan 2,65.
  - Sepuluh sekolah terdekat dengan ilustrasi rumah dan radius, serta catatan bahwa daftar mencakup Kota Denpasar dan jarak berupa garis lurus.
  - Lima langkah penggunaan.
  - Tiga batasan: bukan diagnosis, bukan satu-satunya dasar, dan perlunya menghubungi sekolah.
- Efek gulir, masing-masing dengan fungsi:
  - Isi muncul perlahan saat masuk layar, sekali saja.
  - Batang jumlah pertanyaan tiap aspek terisi saat barisnya muncul.
  - Skala 1,00–4,00 menempel di sisi kiri (layar lebar) dan penandanya berpindah ke level yang sedang dibaca.
  - Lingkaran radius tergambar dan sekolah muncul berurutan dari yang terdekat.
  - Garis di samping langkah terisi mengikuti posisi gulir.
- Semua efek dimatikan bila pengguna memilih "kurangi gerakan" di perangkatnya.
- Alasan — permintaan pemilik produk. Teks diambil dari instrumen supaya Beranda tidak menjanjikan hal yang tidak dilakukan aplikasi.

### `src/views/GuideView.vue`

- Bagian yang diubah — seluruh halaman.
- Sebelum — delapan kartu pendek. Bagian 4 berjudul "Cara menjawab skala 1–5" dan menyatakan arti angka mengikuti petunjuk asesmen, tanpa menyebut artinya. Tidak ada keterangan tentang lokasi rumah, peta, radius, isi PDF, atau cara skor dihitung.
- Sesudah — sembilan bagian dengan daftar isi yang menempel di sisi kiri pada layar lebar dan menandai bagian yang sedang dibaca: untuk siapa, persiapan (akun, lokasi rumah, data anak), mengisi asesmen (tabel lima bagian, aturan menjawab, tinjauan sebelum kirim), arti nilai 1–4, membaca hasil (rumus, tabel level, contoh 2,65), rekomendasi sekolah (10 terdekat, peta, radius), isi laporan PDF, mengulang asesmen, dan batasan.
- Dua hal yang sebelumnya tidak diberitahukan kepada pengguna sekarang ditulis jelas: jawaban baru tersimpan saat asesmen dikirim, dan sekolah terdekat dihitung dari lokasi rumah pada saat pengiriman.
- Alasan — permintaan pemilik produk, dan kriteria PUB-01 bahwa Panduan menjelaskan cara memilih jawaban, proses kirim, hasil, rekomendasi sekolah, dan batas penggunaan.

### `src/content/instrument.ts`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada; data instrumen untuk Beranda ditulis di dalam `HomeView.vue`.
- Sesudah — contoh pertanyaan, lima bagian dengan jumlah pertanyaannya, arti nilai 1–4, tabel level, dan contoh hitungan berada di satu modul yang dipakai Beranda dan Panduan.
- Alasan — dua halaman mengutip angka yang sama; satu sumber mencegah keduanya berbeda.

### `docs/style-guide.md`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada; gaya halaman hanya bisa dipelajari dengan membaca kode Beranda.
- Sesudah — panduan gaya yang diturunkan dari Beranda: prinsip, token dan pemakaiannya, skala tipografi, tata letak dan titik lebar layar, pola yang bisa disalin beserta CSS-nya, aturan gerak, aturan menulis teks, aksesibilitas, hal yang dihindari, dan daftar periksa halaman baru.
- Alasan — permintaan pemilik produk agar halaman lain bisa mengikuti gaya Beranda.

### `src/directives/reveal.ts` dan `src/style.css`

- Bagian yang diubah — file direktif baru, dan aturan `.reveal` di akhir `style.css`.
- Sebelum — efek muncul saat digulir ditulis di dalam `HomeView.vue`, bersama gayanya yang `scoped`, sehingga halaman lain harus menyalin keduanya.
- Sesudah — direktif `v-reveal` diimpor dari satu file dan gayanya global, termasuk aturan untuk `prefers-reduced-motion`. Beranda memakainya dari sana; perilakunya tidak berubah.
- Alasan — panduan gaya menyuruh halaman lain memakai efek ini, jadi efeknya harus bisa dipakai tanpa menyalin kode.

### `AGENTS.md`

- Bagian yang diubah — langkah 3.
- Sebelum — hanya merujuk aturan integrasi API.
- Sesudah — juga merujuk `docs/style-guide.md` untuk tampilan, teks, dan animasi.
- Alasan — supaya panduan gaya ditemukan lewat aturan repositori.

### `src/content/people.ts` dan `public/tim/README.md`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada.
- Sesudah — `people.ts` mendefinisikan penulis (`author`) dan penguji (`examiners`) dengan nama, peran, afiliasi, dan foto. Keduanya dikosongkan. Foto disimpan di `public/tim/`.
- Alasan — nama dan foto penulis serta penguji tidak ada di repositori, dan tidak dikarang. Pemilik produk memilih bagiannya disiapkan dulu.

### `src/views/HomeView.vue` — bagian "Di balik LENTERA"

- Bagian yang diubah — bagian baru sebelum ajakan penutup, dan impor data dari `src/content/`.
- Sebelum — Beranda tidak menyebut siapa yang membuat dan menguji LENTERA.
- Sesudah — penulis dan penguji tampil berjajar dengan foto potret, peran, nama, dan afiliasi. Orang tanpa foto ditampilkan dengan inisialnya. Bagian ini tidak dirender selama `people.ts` kosong.
- Alasan — permintaan pemilik produk.

## Kriteria penerimaan dan verifikasi

- Beranda menjelaskan tujuan dan alur serta memiliki CTA (kriteria PUB-01) — terpenuhi untuk Beranda. CTA mengarah ke pendaftaran untuk tamu dan ke asesmen untuk pengguna yang sudah masuk.
- Tampilan — tangkapan layar halaman penuh pada lebar 1280 px dan pada bingkai 390 px diperiksa. Tidak ada gulir mendatar pada kedua lebar (`scrollWidth` sama dengan lebar layar).
- Efek gulir — Chrome tanpa kepala dikendalikan lewat protokol debug dan menggulir halaman dalam waktu nyata, pada lebar 1280 dan 390 px: elemen muncul bertahap saat digulir, penanda skala berpindah Level 3 → Level 2 → Level 1 saat kartu level melewati tengah layar, dan garis langkah bernilai 0,55 (3 dari 5 langkah) di langkah ketiga dan 1,00 di dasar halaman.
- Kurangi gerakan — dengan `prefers-reduced-motion: reduce`, tidak ada elemen yang tersembunyi saat halaman dibuka.
- Panduan — tangkapan layar pada 1280 px diperiksa: daftar isi, tabel bagian, tabel nilai, dan catatan tampil.
- Pemindahan `v-reveal` — uji gulir waktu nyata diulang setelah pemindahan dan hasilnya sama: elemen muncul bertahap, penanda skala berpindah, garis langkah 0,55 lalu 1,00, dan tidak ada elemen tersembunyi pada `prefers-reduced-motion: reduce`.
- Panduan gaya — setiap nilai (ukuran huruf, warna, titik lebar layar, durasi) dicocokkan dengan `HomeView.vue`, `GuideView.vue`, dan `style.css`.
- Bagian penulis dan penguji — diisi data contoh sementara (satu dengan foto, tiga tanpa), ditangkap layar pada 1280 dan 390 px tanpa gulir mendatar, lalu data contohnya dihapus sebelum commit. Dengan data kosong bagian ini tidak tampil.
- `npm run build` dan `npm run check:mock` — lulus.
- Belum diuji — pembaca layar, navigasi papan ketik pada contoh pertanyaan, dan browser selain Chrome.

## Pekerjaan tersisa

- Nama, gelar, peran, dan foto penulis serta tiga penguji belum diisi; bagian "Di balik LENTERA" baru tampil setelah `src/content/people.ts` diisi.
- Kontak belum ditinjau; bagian PUB-01 yang belum dikerjakan.
- Panduan menyatakan jawaban hilang bila halaman ditinggalkan sebelum dikirim. Itu perilaku aplikasi saat ini dan sebaiknya diperbaiki di alur asesmen, bukan hanya dijelaskan.
- Contoh pertanyaan dan angka di Beranda disalin dari instrumen. Bila instrumen berganti versi, teks ini perlu diperbarui bersama katalog di backend.
- Kalimat "Daftar sekolah saat ini mencakup Kota Denpasar" perlu diubah bila data sekolah ditambah daerah lain.
