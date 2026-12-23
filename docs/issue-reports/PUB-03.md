# PUB-03 Halaman Kontak: jalur kontak, akses cepat, dan tanya jawab

## Ringkasan

Pemilik produk menilai halaman publik masih terlalu polos, terutama Kontak, dan meminta bagian itu diberi akses dan aksen. Halaman Kontak ditulis ulang menjadi halaman bantuan bergaya tipografi besar dengan aksen SVG: jalur menghubungi tim peneliti, tautan akses cepat, dan pertanyaan yang sering muncul. Tugasnya dicatat sebagai PUB-03 di [Project LENTERA Frontend](https://github.com/orgs/rocolabscoorperation/projects/4).

Informasi kontak resmi belum tersedia dan tidak dikarang; ketiga kanal tampil sebagai "Belum tersedia".

## Perubahan per file

### `src/views/ContactView.vue`

- Bagian yang diubah — seluruh halaman.
- Sebelum — judul, dua kalimat yang menyatakan kontak resmi belum tersedia, dan satu tautan ke Panduan.
- Sesudah — lima bagian di atas latar terang, bergaya tipografi besar dengan aksen SVG:
  - Pembuka dengan judul sangat besar "Ada yang perlu ditanyakan?". Baris kedua berwarna biru dan digarisbawahi garis tangan jingga. Di sampingnya ada gambar cahaya lentera: inti jingga berisi tanda LENTERA, dikelilingi cincin, titik, dan percik.
  - Tiga baris kanal bernomor (Email, WhatsApp, Lokasi penelitian). Kanal berisi tampil dengan huruf besar, menjadi tautan, dan latarnya terisi biru muda saat disorot. Kanal kosong tampil redup dengan tulisan "Belum tersedia".
  - "Akses cepat" sebagai indeks bernomor: empat bagian Panduan, lalu Buat akun dan Masuk, atau Profil bila pengguna sudah masuk.
  - Enam pertanyaan bernomor yang bisa dibuka-tutup, dengan judul yang menempel di sisi kiri pada layar lebar.
  - Penutup berlatar biru muda dengan satu tautan besar ke Panduan dan aksen busur.
- Halaman ini melewati tiga rancangan. Yang pertama (pita biru muda dan kartu berikon) dinilai pemilik produk masih seperti templat. Yang kedua (lembar gelap dan baris kata besar bertuliskan "Tanya jawab") ditolak: latar gelap dan tulisan itu diminta dihapus, diganti aksen seperti SVG. Rancangan ini adalah yang ketiga.
- Alasan — permintaan pemilik produk. Halaman tetap berguna walau kontak resmi belum ada, karena sebagian besar pertanyaan dijawab di tempat.

### `src/content/contact.ts`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada.
- Sesudah — satu objek berisi email, nomor WhatsApp, alamat, dan jam layanan, semuanya kosong. Bila diisi, kartu Email menjadi tautan surat dan kartu WhatsApp membuka percakapan.
- Alasan — kontak resmi bisa diisi nanti di satu tempat tanpa mengubah halaman.

### `src/router/index.ts`

- Bagian yang diubah — `scrollBehavior`.
- Sebelum — setiap perpindahan halaman menggulir ke atas, termasuk tautan yang menunjuk satu bagian seperti `/panduan#hasil`.
- Sesudah — tautan ber-tanda pagar menggulir ke bagian yang dituju, 80 px di bawah tepi atas supaya tidak tertutup bilah navigasi.
- Alasan — tautan akses cepat menunjuk bagian tertentu di Panduan; tanpa ini semuanya mendarat di awal halaman.

### `src/style.css`

- Bagian yang diubah — token warna.
- Sebelum — satu warna aksen (biru) untuk segalanya.
- Sesudah — token `--color-glow` (jingga), khusus untuk bentuk hias.
- Alasan — aksen SVG memakai gagasan cahaya lentera dan butuh satu warna hangat; token memastikan halaman lain memakai warna yang sama.

### `docs/style-guide.md`

- Bagian yang diubah — bagian "Pola" dan "Yang dihindari".
- Sebelum — melarang ikon di samping judul tanpa menyebut kapan ikon boleh dipakai, dan belum memuat pola untuk data yang belum tersedia.
- Sesudah — menambah pola judul tampilan, aksen SVG, baris indeks, isi yang belum tersedia, dan tanya jawab; menambah token `--color-glow`; dan menetapkan bahwa ikon hanya untuk tanda arah dan buka-tutup serta bahwa latar gelap tidak dipakai.
- Alasan — Kontak memakai pola baru; panduan gaya harus mencatatnya supaya halaman lain memakainya dengan cara yang sama.

## Kriteria penerimaan dan verifikasi

- Tampilan — tangkapan layar halaman penuh dan bagian pembuka pada 1280 px dan 390 px diperiksa setelah seluruh halaman digulir: 21 dari 21 elemen muncul, tanpa gulir mendatar, dan gambar lentera tidak menutupi teks di layar sempit.
- Kanal terisi — pada rancangan kedua, email dan nomor contoh diisi sementara dan tampilannya ditangkap layar (huruf besar dan panah tautan muncul), lalu dikosongkan lagi. Susunan barisnya tidak berubah di rancangan ketiga, tetapi tampilan terisinya di latar terang belum ditangkap layar ulang.
- Tanya jawab — pertanyaan pertama diklik di Chrome tanpa kepala dan jawabannya terbuka.
- Akses cepat — tautan "Membaca skor dan level" diklik; halaman berpindah ke `/panduan#hasil` dan bagian itu berada 80 px dari tepi atas.
- Isi jawaban — dicocokkan dengan perilaku aplikasi: tidak ada fitur atur ulang kata sandi, jawaban terkunci setelah dikirim, sekolah terdekat dihitung saat pengiriman, dan daftar sekolah hanya mencakup Denpasar.
- `npm run build` dan `npm run check:mock` — lulus.
- Belum diuji — pembaca layar, efek sorot baris dengan penunjuk sungguhan, dan apakah tautan surat serta WhatsApp membuka aplikasinya.

## Pekerjaan tersisa

- Email, nomor WhatsApp, alamat, dan jam layanan tim peneliti perlu diberikan pemilik produk, lalu diisi di `src/content/contact.ts`.
- Jawaban "Saya lupa kata sandi" mengarahkan ke tim peneliti karena aplikasi belum punya fitur atur ulang kata sandi.
