# LENTERA frontend

Frontend Vue 3, Vite, dan TypeScript untuk prototipe sistem pendukung keputusan jalur pendidikan. Perhitungan DSS, otorisasi data, rekomendasi sekolah, dan PDF berada di backend Go.

## Menjalankan

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Konfigurasi contoh memakai API Go. Isi `VITE_API_BASE_URL` dengan URL backend uji Anda. Untuk mencoba simulasi UI di mode pengembangan, set `VITE_USE_MOCK=true`. [Konfigurasi dan aturan integrasi](docs/api-integration.md)

- **Pengguna kembali:** masuk dengan `081234567890` / `Lentera123`. Akun fiktif Nadia Putri memiliki profil, dua anak, dan satu hasil terdahulu. Pilih salah satu anak untuk membuat hasil simulasi baru.
- **Pengguna baru:** daftar dengan nomor lain untuk mencoba alur dari profil orang tua kosong hingga menambahkan anak pertama.

Simulasi memuat 48 butir instrumen versi responden dengan empat pilihan berskor 1–4 per butir. Skor `72`, jalur `Sekolah Inklusi`, dan dua sekolah fiktif adalah **respons tetap dari mock API** untuk latihan UI. Data akun yang dibuat dan hasil baru hilang saat halaman dimuat ulang. Unduhan PDF memakai endpoint backend.

Periksa produksi dengan `npm run build` dan uji alur mock dengan `npm run check:mock`. `vercel.json` mengarahkan URL SPA langsung, seperti `/results/:id`, ke `index.html`.
