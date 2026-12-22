# Integrasi API LENTERA

## Aturan kode

- `src/views/` dan `src/components/` mengatur tampilan, interaksi, dan navigasi. Panggil composable, store Pinia, atau service domain sesuai kebutuhan.
- `src/composables/` menyimpan state reaktif dan alur yang dipakai ulang oleh view, seperti memuat riwayat, menampilkan kegagalan, dan mencoba lagi. `useResultHistory.ts` dipakai di halaman Hasil dan Riwayat Asesmen.
- `src/stores/` menyimpan state lintas halaman, seperti sesi, data profil, dan attempt aktif. Store memanggil service domain.
- `src/services/` menyimpan rute, metode, dan pemetaan payload per domain. Gunakan klien Axios bersama `src/services/api.ts` untuk seluruh endpoint Go. Klien menangani base URL, bearer token, envelope `data`, dan `ApiError`.
- `src/types/` mencerminkan DTO HTTP. Pertahankan ID BIGINT dari Go sebagai string. Gunakan tanggal lahir `YYYY-MM-DD` dan waktu kejadian RFC 3339. Cocokkan field yang dapat bernilai `null`, kosong, atau absen dengan backend.
- Go menangani otorisasi data, penyimpanan, DSS, ranking sekolah, dan pembuatan PDF.

## Folder per fitur

Gunakan nama fitur yang sama di setiap lapisan agar file untuk satu alur mudah dicari. File bersama seperti klien `api.ts` dan tipe dasar berada di akar lapisannya.

| Fitur | Service | Tipe | Store atau composable |
| --- | --- | --- | --- |
| Akun | `services/auth/auth.ts` | `types/auth/auth.ts` | `stores/auth/auth.ts` |
| Profil orang tua dan anak | `services/profile/` | `types/profile/` | `stores/profile/` |
| Asesmen | `services/assessment/assessments.ts` | `types/assessment/assessment.ts` | `stores/assessment/assessment.ts` |
| Hasil dan PDF | `services/result/results.ts` | `types/result/result.ts` | `composables/result/useResultHistory.ts` |
| Rekomendasi sekolah | `services/schools/schools.ts` | `types/schools/school.ts` | — |

## Konfigurasi pengembangan

Isi `.env.local` di frontend untuk memakai API Go lokal.

```dotenv
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_USE_MOCK=false
```

Set `FRONTEND_ORIGIN=http://localhost:5173` di backend jika frontend dibuka dari URL itu. Host, protokol, dan port harus persis sama dengan origin browser. Sesuaikan jika Vite memilih port lain atau menggunakan `127.0.0.1`. Backend membutuhkan PostgreSQL yang sudah memiliki skema LENTERA. Periksa `GET /health` dan `GET /openapi.json` di akar URL backend.

Jalankan `npm run dev` setelah backend siap. Pakai `VITE_USE_MOCK=true` untuk simulasi lokal dan `npm run check:mock` untuk memeriksa alur simulasi.

## Kontrak yang dipakai frontend

| Domain | Endpoint | Bentuk respons atau perilaku |
| --- | --- | --- |
| Akun | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout` | Register dan login memberi `{ user, accessToken, tokenType }`. Sesi dipulihkan dari `{ user, profile }`. Logout memberi 204 kosong. |
| Profil | `GET/PUT /parents/me`, `GET/POST /children`, `GET/PUT /children/:id` | Profil orang tua dibuat kosong saat register. PUT mengganti nilai profil. Koordinat opsional. Akses ke anak milik akun lain dijawab 404. |
| Asesmen | `GET /assessments`, `POST /assessments/:id/start`, `GET /assessments/attempt/:id`, `POST /assessments/attempt/:id/answers`, `POST /assessments/attempt/:id/submit` | Pertanyaan, opsi per butir, dan jawaban berada di detail attempt dalam urutan API. Nilai `answer` adalah salah satu `value` pada opsi butirnya. Simpan jawaban memberi 204. Finalisasi sukses mengembalikan objek hasil dengan `id`. |
| Hasil | `GET /results`, `GET /results/:id` | Riwayat dan detail hasil. `totalScore`, `classification`, `placement`, dan `interpretation` dapat bernilai `null`. |
| Sekolah | `GET /recommendations/result/:resultId` | Daftar rekomendasi dengan objek `school`. Gunakan urutan dan rank yang diterima. |
| PDF | `GET /results/:id/pdf` | `application/pdf` sebagai Blob. Kegagalan memakai envelope error JSON. |

Go membungkus respons JSON sukses dengan `{ "data": ... }`. Respons 204 kosong dan PDF biner langsung diteruskan ke service. Error Go berbentuk `{ "error": { "code": "...", "message": "...", "details": {} } }`. Klien memakai pesan yang sesuai untuk UI dan membaca waktu cooldown dari `error.details.retryAt` pada 409. Referensi kontrak yang diperiksa adalah backend commit `81a638b`. [Dokumentasi API Go](https://github.com/rocolabscoorperation/lentera-backend/blob/81a638b63c590a2a3ee32a596f29ef4130f7d533/docs/api.md)

Backend commit ini memuat detail pertanyaan tanpa opsi per butir, menonaktifkan cooldown saat startup, dan menjawab 503 `METHODOLOGY_NOT_CONFIGURED` saat engine hasil belum tersedia. Data tersebut menentukan bagian alur asesmen yang bisa diuji pada tiap lingkungan.

## Instrumen versi responden

Acuan isi adalah `references/Instrumen Rekomendasi Penentuan Keputusan Versi Responden (WEB DEVELOPER).docx`. Acuan kontrak adalah [L05](https://github.com/rocolabscoorperation/lentera-backend/issues/2), [L06](https://github.com/rocolabscoorperation/lentera-backend/issues/4), dan [L07](https://github.com/rocolabscoorperation/lentera-backend/issues/7) di backend.

### Bentuk data

Pada backend [PR #24](https://github.com/rocolabscoorperation/lentera-backend/pull/24), detail attempt membawa daftar opsi terurut. Backend [PR #30](https://github.com/rocolabscoorperation/lentera-backend/pull/30) juga mengirim `attempt.version` dan `progress: { answered, total }`. Frontend menampilkan versi dari template dan memakai penanda `responden-v1` untuk memastikan katalog lengkap. Progres layar dihitung dari jawaban yang dipulihkan dan perubahan pengguna selama pengisian.

```json
{
  "id": "12",
  "assessmentId": "1",
  "category": "Regulasi Emosi",
  "questionOrder": 18,
  "questionText": "Setelah tantrum, berapa lama biasanya anak membutuhkan waktu hingga kembali tenang?",
  "options": [
    {"value": 1, "description": "Anak membutuhkan waktu lebih dari 30 menit untuk kembali tenang setelah tantrum"},
    {"value": 2, "description": "Anak membutuhkan waktu sekitar 15 sampai 30 menit untuk kembali tenang"},
    {"value": 3, "description": "Anak membutuhkan waktu sekitar 5 sampai 15 menit untuk kembali tenang"},
    {"value": 4, "description": "Anak dapat kembali tenang dalam waktu kurang dari 5 menit"}
  ]
}
```

`mapQuestion()` di `services/assessment/assessments.ts` memeriksa `options` dan memberi setiap pertanyaan `options` serta `optionsSource`. Komponen dan store memakai hasil ini dan `isValidAnswer()`.

| `optionsSource` | Kondisi dari API | Perilaku frontend |
| --- | --- | --- |
| `template` | `options` berisi masing-masing nilai 1–4 tepat satu kali dengan deskripsi terisi | Nilai, teks, dan urutan dipakai sesuai kiriman API. |
| `legacy` | Attempt tanpa katalog mengirim `options: []` atau versi API sebelumnya tidak mengirim field tersebut | Butir memakai bilangan 1–5 tanpa deskripsi, sesuai `docs/api.md` backend untuk template sebelum versi responden. |
| `invalid` | `options` kosong atau hilang pada attempt `responden-v1` atau berkatalog, atau formatnya di luar 1–4 | Butir tidak punya opsi, sehingga tidak ada nilai yang bisa disimpan. |

Store asesmen hanya menyimpan jawaban yang nilainya ada pada opsi butir. Jawaban tersimpan dari API yang nilainya di luar opsi dihitung sebagai belum dijawab. Payload simpan tetap `{ "answers": [{ "questionId": "12", "answer": 3 }] }`.

Backend `main` pada `a2d7146` masih belum membawa katalog. Kontrak di atas diverifikasi dengan backend PR #30 pada `b58dfe2` dan PostgreSQL lokal. Database yang dipakai deployment perlu berisi template dan butir `responden-v1` agar katalog muncul. Pada PR #30 jawaban bisa disimpan. Finalisasi masih mendapat 503 `METHODOLOGY_NOT_CONFIGURED` karena metode rekomendasi sekolah belum terpasang.

### Isi instrumen

| Bagian | Tabel sumber | Butir | Deskripsi opsi |
| --- | --- | --- | --- |
| Kemampuan Komunikasi dan Interaksi Sosial | C.1 | 11 | 44 |
| Regulasi Emosi | C.2 | 7 | 28 |
| Kemandirian (Activities of Daily Living/ADL) | C.3 | 8 | 32 |
| Kesiapan Akademik | C.4 | 9 | 36 |
| Persepsi Sensorik dan Kemampuan Motorik | C.5 | 13 | 52 |
| Total | | 48 | 192 |

Semua butir wajib dijawab dengan satu dari empat opsi berskor 1–4. Mode mock memakai salinan tabel ini di `src/mocks/respondentInstrument.ts`, dengan `questionOrder` 1–48 mengikuti urutan bagian dan baris tabel.

### Identitas dan informasi pendukung

Bagian A dan profil cara komunikasi adalah informasi pendukung dan tidak menjadi butir berskor. Frontend mengirim data ini hanya lewat field yang sudah ada di API.

| Isian instrumen | Data di API saat ini |
| --- | --- |
| Inisial anak | `name` pada anak |
| Usia anak | dihitung dari `birthDate` anak |
| Jenis kelamin anak | `gender` pada anak |
| Alamat tempat tinggal anak | `address` pada profil orang tua |
| Nama/inisial pengisi | `name` pada profil orang tua |
| Tanggal pengisian | `startedAt` dan `completedAt` pada attempt |
| Jenjang pendidikan anak saat ini | belum ada field |
| Tempat bersekolah anak saat ini | belum ada field |
| Hubungan dengan anak | belum ada field |
| Profil cara komunikasi anak (Lisan, Gestur, Gambar/kartu, Tulisan, AAC, Kombinasi) | belum ada field |

### Catatan sumber untuk pemilik instrumen

- **Skala.** Instrumen responden memakai skor 1–4. `references/LENTERA FRONTEND IMPLEMENTATION.docx` dan `docs/api.md` backend masih menyebut skala 1–5. Frontend mengikuti opsi per butir dari API, sehingga versi responden memakai 1–4.
- **Butir durasi Regulasi Emosi.** Petunjuk B menyebut “butir 11 pada bagian Regulasi Emosi”, sedangkan tabel C.2 hanya berisi 7 butir dan pertanyaan durasi kembali tenang berada di baris 7. Frontend mengikuti tabel C.2.
- **Halaman Panduan.** `src/views/GuideView.vue` masih berjudul “Cara menjawab skala 1–5” dan menjadi bagian PUB-01.
