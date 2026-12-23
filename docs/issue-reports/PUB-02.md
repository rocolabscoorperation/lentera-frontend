# PUB-02 Panduan gaya halaman dan bagian penulis serta penguji di Beranda

## Ringkasan

Dua permintaan pemilik produk setelah Beranda ditulis ulang ([PUB-01](PUB-01.md)), keduanya di luar cakupan PUB-01: panduan gaya supaya halaman lain bisa mengikuti Beranda, dan bagian yang menampilkan penulis serta tiga penguji. Tugasnya dicatat sebagai PUB-02 di [Project LENTERA Frontend](https://github.com/orgs/rocolabscoorperation/projects/4).

Panduan gaya selesai. Bagian penulis dan penguji sudah dibuat tetapi belum tampil, karena nama dan fotonya belum tersedia.

## Perubahan per file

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

- Panduan gaya tersedia dan dirujuk dari `AGENTS.md` — terpenuhi. Setiap nilai di dalamnya (ukuran huruf, warna, titik lebar layar, durasi) dicocokkan dengan `HomeView.vue`, `GuideView.vue`, dan `style.css`.
- Efek muncul saat digulir bisa dipakai halaman lain — terpenuhi lewat `v-reveal`. Uji gulir waktu nyata pada Beranda diulang setelah pemindahan dan hasilnya sama: elemen muncul bertahap, penanda skala berpindah, garis langkah 0,55 lalu 1,00, dan tidak ada elemen tersembunyi pada `prefers-reduced-motion: reduce`.
- Beranda menampilkan penulis dan tiga penguji — belum terpenuhi. Bagiannya diuji dengan data contoh sementara (satu dengan foto, tiga tanpa) pada 1280 dan 390 px tanpa gulir mendatar, lalu data contohnya dihapus sebelum commit. Dengan data kosong bagian ini tidak tampil.
- `npm run build` dan `npm run check:mock` — lulus.

## Pekerjaan tersisa

- Nama lengkap dengan gelar, peran, dan foto penulis serta tiga penguji perlu diberikan pemilik produk, lalu diisi di `src/content/people.ts` dan `public/tim/`.
- Kelas pola di panduan gaya masih berada di dalam `<style scoped>` Beranda dan Panduan. Pola yang dipakai di halaman ketiga sebaiknya dipindah ke `src/style.css`.
