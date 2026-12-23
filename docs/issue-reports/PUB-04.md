# PUB-04 Foto dan nama penulis serta dosen pembimbing di Beranda

## Ringkasan

Pemilik produk mengirim tiga foto beserta nama lewat nama berkasnya: penulis dan dua dosen pembimbing. Bagian "Di balik LENTERA" di Beranda sekarang menampilkan ketiganya dengan foto dan nama, disusul tiga slot penguji yang masih kosong. Tugasnya dicatat sebagai PUB-04 di [Project LENTERA Frontend](https://github.com/orgs/rocolabscoorperation/projects/4).

## Perubahan per file

### `public/tim/ni-nyoman-trianaswari-predani.jpg`, `public/tim/ahsan-romadlon-junaidi.jpg`, `public/tim/ediyanto.jpg`

- Bagian yang diubah — tiga berkas baru.
- Sebelum — berkas belum ada; folder hanya berisi `.gitkeep`.
- Sesudah — tiga foto JPEG (437×650, 512×512, dan 800×800 piksel; 30–71 KB). Foto ketiga dikecilkan dari 1024×1024. Ketiganya disimpan ulang tanpa data lokasi atau perangkat.
- Alasan — foto dari pemilik produk untuk ditampilkan di Beranda.

### `src/content/people.ts`

- Bagian yang diubah — `author`, daftar baru `supervisors`, dan komentar pembuka.
- Sebelum — `author` tanpa nama; hanya ada daftar `examiners` berisi tiga slot kosong.
- Sesudah — `author` berisi nama dan foto penulis. `supervisors` (sebelumnya belum ada) berisi Pembimbing 1 dan Pembimbing 2 dengan nama dan foto. `examiners` tidak berubah: tiga slot kosong.
- Alasan — nama dan peran diambil dari nama berkas yang dikirim. Pembimbing diberi daftar sendiri supaya tidak tercampur dengan penguji.

### `src/views/HomeView.vue`

- Bagian yang diubah — susunan `people`, kalimat pembuka bagian, dan dua aturan gaya `.people` dan `.person img`.
- Sebelum — urutan penulis lalu penguji, empat kolom di layar lebar, kalimat "LENTERA disusun oleh penulis dan diuji oleh dewan penguji berikut." Foto dipotong dari tengah.
- Sesudah — urutan penulis, pembimbing, lalu penguji. Tiga kolom di layar lebar, sehingga enam orang tampil sebagai dua baris: tiga yang sudah berfoto di atas, tiga penguji di bawah. Kalimatnya menjadi "LENTERA disusun oleh penulis dengan arahan dosen pembimbing, lalu diuji oleh dewan penguji." Foto dipotong dari atas, supaya kepala pada foto potret tidak terpotong.
- Alasan — dengan enam orang, empat kolom menyisakan baris kedua berisi dua orang; kalimat lama tidak menyebut pembimbing.

## Kriteria penerimaan dan verifikasi

- Tiga orang tampil dengan foto dan nama yang benar — terpenuhi. Pasangan foto dan nama dicocokkan lewat ukuran berkas asal (437×650, 512×512, 1024×1024), lalu diperiksa pada tangkapan layar bagian ini di 1280 px dan 390 px.
- Tata letak — di 1280 px tiga kolom dua baris; di 390 px dua kolom. Tidak ada gulir mendatar, dan keenam kartu muncul saat digulir (6 dari 6).
- Slot penguji — tetap tampil sebagai "Nama dan foto menyusul".
- `npm run build` — lulus; ketiga foto ikut ke `dist/tim/`.
- `npm run check:mock` — lulus.
- Belum diuji — pembaca layar dan browser selain Chrome.

## Pekerjaan tersisa

- Peran "Penulis" untuk Ni Nyoman Trianaswari Predani, S.Pd. adalah asumsi: nama berkasnya tidak menyebut peran, sedangkan dua berkas lain menyebut "Dosen Pembimbing 1" dan "Dosen Pembimbing 2". Perlu dikonfirmasi pemilik produk.
- Nama dan foto tiga penguji belum ada.
- Program studi atau institusi (`affiliation`) belum diisi untuk siapa pun.
