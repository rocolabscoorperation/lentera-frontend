# PUB-04 Foto dan nama penulis serta dosen pembimbing di Beranda

## Ringkasan

Pemilik produk mengirim tiga foto beserta nama lewat nama berkasnya: penulis dan dua dosen pembimbing. Bagian "Di balik LENTERA" di Beranda sekarang menampilkan ketiganya dengan foto dan nama. Tiga slot penguji yang kosong dihapus atas permintaan pemilik produk, sehingga bagian itu berisi tiga orang saja. Tugasnya dicatat sebagai PUB-04 di [Project LENTERA Frontend](https://github.com/orgs/rocolabscoorperation/projects/4).

## Perubahan per file

### `public/tim/ni-nyoman-trianaswari-predani.jpg`, `public/tim/ahsan-romadlon-junaidi.jpg`, `public/tim/ediyanto.jpg`

- Bagian yang diubah — tiga berkas baru.
- Sebelum — berkas belum ada; folder hanya berisi `.gitkeep`.
- Sesudah — tiga foto JPEG (437×650, 512×512, dan 800×800 piksel; 24–47 KB). Foto ketiga dikecilkan dari 1024×1024. Latar studio yang aslinya merah diubah menjadi biru (rona warna utama situs, `#2563EB`); hanya area merah yang menyambung ke tepi gambar yang diubah, sehingga bibir, kulit, dan dasi tidak ikut berubah. Ketiganya disimpan tanpa data lokasi atau perangkat.
- Alasan — foto dari pemilik produk untuk ditampilkan di Beranda; pemilik produk meminta latarnya biru, bukan merah.

### `src/content/people.ts`

- Bagian yang diubah — `author`, daftar baru `supervisors`, dan komentar pembuka.
- Sebelum — `author` tanpa nama; hanya ada daftar `examiners` berisi tiga slot kosong.
- Sesudah — `author` berisi nama dan foto penulis. `supervisors` (sebelumnya belum ada) berisi Pembimbing 1 dan Pembimbing 2 dengan nama dan foto. `examiners` dikosongkan, jadi slot "Nama dan foto menyusul" tidak tampil lagi.
- Alasan — nama dan peran diambil dari nama berkas yang dikirim. Pembimbing diberi daftar sendiri supaya tidak tercampur dengan penguji. Pemilik produk meminta bagian itu berisi tiga orang saja.

### `src/views/HomeView.vue`

- Bagian yang diubah — susunan `people`, kalimat pembuka bagian, dan dua aturan gaya `.people` dan `.person img`.
- Sebelum — urutan penulis lalu penguji, empat kolom di layar lebar, kalimat "LENTERA disusun oleh penulis dan diuji oleh dewan penguji berikut." Foto dipotong dari tengah.
- Sesudah — urutan penulis, pembimbing, lalu penguji bila nanti diisi. Tiga kolom di layar lebar, sehingga tiga orang tampil sebagai satu baris penuh. Kalimatnya menjadi "LENTERA disusun oleh penulis dengan arahan dosen pembimbing." Foto dipotong dari atas, supaya kepala pada foto potret tidak terpotong.
- Alasan — dengan tiga orang, empat kolom menyisakan satu kolom kosong; kalimat lama menyebut penguji yang tidak lagi ditampilkan.

## Kriteria penerimaan dan verifikasi

- Tiga orang tampil dengan foto dan nama yang benar — terpenuhi. Pasangan foto dan nama dicocokkan lewat ukuran berkas asal (437×650, 512×512, 1024×1024), lalu diperiksa pada tangkapan layar bagian ini di 1280 px dan 390 px.
- Latar foto biru — terpenuhi. Hasilnya diperiksa pada ketiga foto, termasuk tepi rambut, telinga, dan bahu yang diperbesar tiga kali; sisa piksel merah pekat 0,00–0,12% per foto. Pada foto Pembimbing 1 ada garis terang tipis di tepi telinga yang sudah ada di foto aslinya.
- Tata letak — di 1280 px tiga kolom satu baris; di 390 px dua kolom. Tidak ada gulir mendatar, dan ketiga kartu muncul saat digulir (3 dari 3).
- Slot penguji — tidak tampil lagi; tulisan "Nama dan foto menyusul" tidak ada di halaman.
- `npm run build` — lulus; ketiga foto ikut ke `dist/tim/`.
- `npm run check:mock` — lulus.
- Belum diuji — pembaca layar dan browser selain Chrome.

## Pekerjaan tersisa

- Peran "Penulis" untuk Ni Nyoman Trianaswari Predani, S.Pd. adalah asumsi: nama berkasnya tidak menyebut peran, sedangkan dua berkas lain menyebut "Dosen Pembimbing 1" dan "Dosen Pembimbing 2". Perlu dikonfirmasi pemilik produk.
- Nama dan foto penguji belum ada; bila sudah ada, tambahkan ke `examiners` di `src/content/people.ts`.
- Program studi atau institusi (`affiliation`) belum diisi untuk siapa pun.
