# PUB-01 Selaraskan Beranda, Panduan, dan Kontak — bagian Beranda

## Ringkasan

Pemilik produk meminta halaman utama dibuat lebih informatif, diberi efek gulir, dan tidak terasa seperti halaman templat. Laporan ini hanya mencakup Beranda; Panduan dan Kontak pada PUB-01 belum dikerjakan (PUB-01 atas nama krisnajuniartha).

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

## Kriteria penerimaan dan verifikasi

- Beranda menjelaskan tujuan dan alur serta memiliki CTA (kriteria PUB-01) — terpenuhi untuk Beranda. CTA mengarah ke pendaftaran untuk tamu dan ke asesmen untuk pengguna yang sudah masuk.
- Tampilan — tangkapan layar halaman penuh pada lebar 1280 px dan pada bingkai 390 px diperiksa. Tidak ada gulir mendatar pada kedua lebar (`scrollWidth` sama dengan lebar layar).
- Efek gulir — Chrome tanpa kepala dikendalikan lewat protokol debug dan menggulir halaman dalam waktu nyata, pada lebar 1280 dan 390 px: elemen muncul bertahap saat digulir, penanda skala berpindah Level 3 → Level 2 → Level 1 saat kartu level melewati tengah layar, dan garis langkah bernilai 0,55 (3 dari 5 langkah) di langkah ketiga dan 1,00 di dasar halaman.
- Kurangi gerakan — dengan `prefers-reduced-motion: reduce`, tidak ada elemen yang tersembunyi saat halaman dibuka.
- `npm run build` dan `npm run check:mock` — lulus.
- Belum diuji — pembaca layar, navigasi papan ketik pada contoh pertanyaan, dan browser selain Chrome.

## Pekerjaan tersisa

- Panduan masih menulis "skala 1–5" dan Kontak belum ditinjau; keduanya bagian PUB-01 yang belum dikerjakan.
- Contoh pertanyaan dan angka di Beranda disalin dari instrumen. Bila instrumen berganti versi, teks ini perlu diperbarui bersama katalog di backend.
- Kalimat "Daftar sekolah saat ini mencakup Kota Denpasar" perlu diubah bila data sekolah ditambah daerah lain.
