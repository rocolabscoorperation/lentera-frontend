# PUB-03 Halaman Kontak: jalur kontak, akses cepat, dan tanya jawab

## Ringkasan

Pemilik produk menilai halaman publik masih terlalu polos, terutama Kontak, dan meminta bagian itu diberi akses dan aksen. Halaman Kontak ditulis ulang menjadi halaman bantuan: jalur menghubungi tim peneliti, tautan akses cepat, dan pertanyaan yang sering muncul. Tugasnya dicatat sebagai PUB-03 di [Project LENTERA Frontend](https://github.com/orgs/rocolabscoorperation/projects/4).

Informasi kontak resmi belum tersedia dan tidak dikarang; ketiga kanal tampil sebagai "Belum tersedia".

## Perubahan per file

### `src/views/ContactView.vue`

- Bagian yang diubah — seluruh halaman.
- Sebelum — judul, dua kalimat yang menyatakan kontak resmi belum tersedia, dan satu tautan ke Panduan.
- Sesudah — empat bagian:
  - Kepala halaman berlatar biru muda dengan judul "Ada yang perlu ditanyakan?".
  - "Hubungi tim peneliti": tiga kartu kanal (Email, WhatsApp, Lokasi penelitian) dengan ikon. Kanal yang belum berisi tampil bergaris putus-putus dengan tulisan "Belum tersedia". Di bawahnya ada catatan tentang apa yang perlu disebutkan saat menghubungi.
  - "Akses cepat": tautan ke empat bagian Panduan (mengisi asesmen, membaca skor, rekomendasi sekolah, laporan PDF) serta ke Buat akun dan Masuk, atau ke Profil bila pengguna sudah masuk.
  - "Pertanyaan yang sering muncul": enam tanya jawab yang bisa dibuka-tutup.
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

### `docs/style-guide.md`

- Bagian yang diubah — bagian "Pola" dan "Yang dihindari".
- Sebelum — melarang ikon di samping judul tanpa menyebut kapan ikon boleh dipakai, dan belum memuat pola untuk data yang belum tersedia.
- Sesudah — menambah pola kepala halaman berwarna, kartu dengan ikon, isi yang belum tersedia, dan tanya jawab, serta menjelaskan bahwa ikon hanya untuk kartu tindakan dan kanal.
- Alasan — Kontak memakai pola baru; panduan gaya harus mencatatnya supaya halaman lain memakainya dengan cara yang sama.

## Kriteria penerimaan dan verifikasi

- Tampilan — tangkapan layar halaman penuh pada 1280 px dan 390 px diperiksa setelah seluruh halaman digulir: 19 dari 19 elemen muncul, tanpa gulir mendatar.
- Tanya jawab — pertanyaan pertama diklik di Chrome tanpa kepala dan jawabannya terbuka.
- Akses cepat — tautan "Membaca skor dan level" diklik; halaman berpindah ke `/panduan#hasil` dan bagian itu berada 80 px dari tepi atas.
- Isi jawaban — dicocokkan dengan perilaku aplikasi: tidak ada fitur atur ulang kata sandi, jawaban terkunci setelah dikirim, sekolah terdekat dihitung saat pengiriman, dan daftar sekolah hanya mencakup Denpasar.
- `npm run build` dan `npm run check:mock` — lulus.
- Belum diuji — pembaca layar, dan tampilan kartu saat kontak sudah terisi (tautan surat dan WhatsApp).

## Pekerjaan tersisa

- Email, nomor WhatsApp, alamat, dan jam layanan tim peneliti perlu diberikan pemilik produk, lalu diisi di `src/content/contact.ts`.
- Jawaban "Saya lupa kata sandi" mengarahkan ke tim peneliti karena aplikasi belum punya fitur atur ulang kata sandi.
