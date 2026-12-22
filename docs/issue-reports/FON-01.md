# FON-01 Integrasikan frontend dengan API lentera-backend

## Ringkasan

PR ini menerapkan FON-01 langsung di atas `main` pada `4e08da1`. Service domain dan klien Axios bersama menghubungkan frontend ke API Go. Klien menyesuaikan bearer token, error cooldown, serta respons PDF. Dua halaman riwayat memakai composable yang sama. Folder service, composable, tipe, dan store mengikuti fitur yang sama. Aturan folder, pemisahan tanggung jawab, dan konfigurasi CORS tercatat di dokumentasi integrasi. [Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4) · [L01 fondasi](https://github.com/rocolabscoorperation/lentera-backend/issues/1) · [L15 QA integrasi](https://github.com/rocolabscoorperation/lentera-backend/issues/17)

Pemetaan diperiksa terhadap router, OpenAPI, DTO Go, dan respons HTTP backend `81a638b`. Baseline `main` masih membaca respons JSON tanpa envelope, memakai field `token`, dan meminta pertanyaan dari endpoint tersendiri. Uji langsung memakai aplikasi Go dengan listener loopback dan PostgreSQL terisolasi. Skema fixture diambil dari tes backend yang tersedia dan dilengkapi kolom yang diperlukan query hasil serta rekomendasi. Data contoh memakai akun serta hasil khusus pengujian. [Kontrak backend yang diuji](https://github.com/rocolabscoorperation/lentera-backend/blob/81a638b63c590a2a3ee32a596f29ef4130f7d533/docs/api.md)

## Perubahan per file

### `src/services/api.ts`

- Bagian yang diubah — konfigurasi Axios dan interceptor.
- Sebelum — Axios meminta akses cookie lintas origin. Error cooldown belum membaca `error.details.retryAt`. Error untuk permintaan PDF belum mengurai Blob JSON. Semua 401 memicu pengosongan sesi.
- Sesudah — request privat memakai bearer token. Register dan login dikirim tanpa token lama. 401 hanya mengosongkan sesi apabila token pada request masih sama dengan token aktif. Klien membaca kode dan waktu cooldown dari envelope Go serta mengurai JSON pada error Blob. Payload JSON sukses, respons 204, dan Blob tetap dapat dibaca service.
- Alasan — agar transport kompatibel dengan CORS dan bentuk respons Go, termasuk permintaan PDF.

### `src/types/api.ts`

- Bagian yang diubah — tipe `ApiErrorResponse`.
- Sebelum — tipe error hanya mencakup bentuk yang dikonsumsi frontend.
- Sesudah — DTO transport juga mencakup envelope error dan jalur `error.details.retryAt` serta field lama yang masih diterima.
- Alasan — memisahkan bentuk HTTP dari error yang dibaca view dan store.

### `src/services/auth/auth.ts`

- Bagian yang diubah — normalisasi nomor, pemetaan sesi, dan dokumentasi `logout()`.
- Sebelum — komentar menyebut token dibatalkan.
- Sesudah — register dan login mengirim nomor yang dinormalkan ke format internasional. Service membaca `user` dari respons `/auth/me`. Komentar logout mencatat respons 204 dan penghapusan token oleh store.
- Alasan — logout Go saat ini mengakhiri sesi di frontend.

### `src/services/result/results.ts`

- Bagian yang diubah — dokumentasi detail hasil dan validasi saat mengunduh PDF.
- Sebelum — detail hasil dideskripsikan dengan rekomendasi tertanam dan nilai dari request PDF langsung diteruskan ke view.
- Sesudah — komentar merujuk ke endpoint rekomendasi tersendiri. Service hanya meneruskan Blob bertipe `application/pdf`.
- Alasan — mencegah respons JSON atau HTML sukses dibuat menjadi berkas PDF.

### `src/types/schools/school.ts`

- Bagian yang diubah — field DTO sekolah dan rekomendasi.
- Sebelum — `createdAt` wajib untuk keduanya. Tipe jenis sekolah hanya mencakup enum dan null.
- Sesudah — `createdAt` opsional sesuai respons Go. Jenis sekolah menerima string kosong ketika backend membaca nilai kosong.
- Alasan — Go tidak menerbitkan timestamp tersebut pada rekomendasi atau sekolah, dan query dapat menghasilkan jenis sekolah kosong.

### `src/composables/result/useResultHistory.ts`

- Bagian yang diubah — file baru untuk pemuatan riwayat.
- Sebelum — file belum ada. Halaman Hasil dan Riwayat Asesmen punya alur pemuatan dan percobaan ulang yang sama.
- Sesudah — kedua layar memperoleh state hasil, loading, error, dan fungsi `loadResults()` dari composable yang memanggil service hasil.
- Alasan — memberi contoh composable yang dipakai alur nyata dan mempertahankan pemetaan HTTP di service.

### `src/views/result/ResultView.vue`

- Bagian yang diubah — sumber state dan handler retry.
- Sebelum — view memanggil service dan mengelola state permintaan sendiri.
- Sesudah — view memuat dan mengulangi permintaan melalui `useResultHistory()`.
- Alasan — memakai satu perilaku pemuatan untuk kedua halaman riwayat.

### `src/views/assessment/AssessmentHistoryView.vue`

- Bagian yang diubah — sumber state dan handler retry.
- Sebelum — view mengulang implementasi pemuatan daftar hasil.
- Sesudah — view memakai `useResultHistory()`.
- Alasan — mempertahankan perilaku yang sama lewat composable bersama.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — regresi cooldown, sesi, dan unduhan.
- Sebelum — stimulus cooldown memakai `error.retryAt` dan belum ada verifikasi PDF di service.
- Sesudah — import pengujian mengikuti folder fitur. Tes memeriksa `error.details.retryAt`, 401 login yang mempertahankan sesi aktif, Blob PDF, error JSON sebagai Blob, dan respons sukses dengan format yang salah.
- Alasan — menangkap regresi pada jalur transport yang dibuktikan selama integrasi.

### `docs/api-integration.md`

- Bagian yang diubah — dokumentasi baru untuk aturan integrasi.
- Sebelum — file belum ada.
- Sesudah — mendokumentasikan tanggung jawab view, composable, store, service, dan DTO, konfigurasi backend nyata, serta peta endpoint, envelope, dan respons biner.
- Alasan — memberi acuan lokal saat menambahkan atau mengubah fitur API.

### `AGENTS.md`

- Bagian yang diubah — aturan kontrak API.
- Sebelum — aturan menyebut lokasi service dan tipe secara umum.
- Sesudah — aturan mengarahkan pekerjaan API ke dokumentasi integrasi.
- Alasan — aturan arsitektur tetap ditemukan melalui panduan repo.

### `Readme.md`

- Bagian yang diubah — petunjuk menjalankan backend dan simulasi.
- Sebelum — petunjuk masih menyebut lima pertanyaan dan kontrak awal.
- Sesudah — mode Go dan mock dijelaskan, simulasi memakai lima pertanyaan contoh, dan tautan mengarah ke dokumentasi integrasi.
- Alasan — instruksi pengujian selaras dengan implementasi dan kontrak yang diperiksa.

### `.env.example`

- Bagian yang diubah — nilai contoh `VITE_USE_MOCK`.
- Sebelum — menyalin contoh langsung memakai mock.
- Sesudah — contoh memakai API Go pada `VITE_API_BASE_URL`. Mode mock dapat diaktifkan untuk simulasi.
- Alasan — jalur penyiapan FON-01 menguji API nyata sebagai default.

### `src/services/assessment/assessments.ts`

- Bagian yang diubah — endpoint pertanyaan dan DTO finalisasi.
- Sebelum — service meminta pertanyaan sebelum attempt dibuat dan hanya mengenali `resultId` setelah submit.
- Sesudah — detail attempt membawa metadata, pertanyaan terurut, serta jawaban tersimpan. Respons submit menerima ID dari `id` pada objek hasil Go.
- Alasan — mengikuti rute dan bentuk respons backend yang tersedia.

### `src/stores/assessment/assessment.ts`

- Bagian yang diubah — pemuatan template dan attempt.
- Sebelum — pemuatan pengantar bergantung pada endpoint pertanyaan tersendiri.
- Sesudah — pengantar memuat template aktif. Setelah start, store memakai detail attempt dan mempertahankan ID yang sudah dibuat jika pembacaan detail perlu diulang.
- Alasan — menjaga urutan dari API dan menghindari membuat attempt kedua saat pembacaan pertama gagal.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — alur pemuatan pengantar, retry, dan navigasi hasil.
- Sebelum — tombol mulai mengharuskan pertanyaan tersedia sebelum POST start dan retry memuat ulang template.
- Sesudah — pertanyaan diminta setelah start, retry memakai attempt yang sudah dibuat jika sesuai, dan navigasi hasil memakai ID yang telah divalidasi.
- Alasan — menghubungkan tampilan yang sudah ada dengan kontrak Go tanpa mengganti komponen pengisian.

### `src/services/profile/parent.ts` dan `src/stores/profile/parent.ts`

- Bagian yang diubah — bentuk hasil GET dan PUT profil.
- Sebelum — service dan store mengharapkan pembungkus `{ user, profile }` pada endpoint profil.
- Sesudah — store menyimpan DTO profil yang dikembalikan langsung oleh service.
- Alasan — `/parents/me` dan `/auth/me` mengembalikan bentuk payload yang berbeda.

### `src/types/auth/auth.ts` dan `src/stores/auth/auth.ts`

- Bagian yang diubah — DTO token dan pemulihan sesi.
- Sebelum — store membaca `token` dan meminta data sesi untuk tamu.
- Sesudah — store memakai `accessToken` dan memulihkan sesi ketika token tersimpan. Interceptor mengosongkan sesi jika token aktif ditolak.
- Alasan — mencocokkan sesi bearer dari API Go.

### `src/utils/phone.ts`

- Bagian yang diubah — file baru untuk pola dan normalisasi nomor telepon.
- Sebelum — file belum ada.
- Sesudah — service dan mock memakai pola nomor internasional yang sama. Masukan lokal Indonesia dinormalkan oleh service akun.
- Alasan — DTO Go memakai format nomor internasional sementara layar lama menerima nomor lokal.

### `src/mocks/index.ts`

- Bagian yang diubah — envelope, sesi, profil, dan detail attempt.
- Sebelum — mock memakai DTO awal dan endpoint terpisah untuk pertanyaan.
- Sesudah — respons mock memakai envelope Go, `accessToken`, profil langsung, serta detail attempt dan status finalisasi. Template tetap berisi lima pertanyaan latihan.
- Alasan — mode mock menguji jalur service yang sama dengan Go.

### Pemindahan file per fitur

Bagian yang diubah adalah lokasi modul dan import internalnya. File datar dipindah ke folder fitur yang setara di setiap lapisan agar service, DTO, store, dan composable mudah ditemukan. `api.ts` dan tipe dasar tetap bersama di akar lapisan.

| Sebelum | Sesudah |
| --- | --- |
| `src/services/auth.ts` | `src/services/auth/auth.ts` |
| `src/services/children.ts` | `src/services/profile/children.ts` |
| `src/services/parent.ts` | `src/services/profile/parent.ts` |
| `src/services/assessments.ts` | `src/services/assessment/assessments.ts` |
| `src/services/results.ts` | `src/services/result/results.ts` |
| `src/services/schools.ts` | `src/services/schools/schools.ts` |
| File baru untuk FON-01 | `src/composables/result/useResultHistory.ts` |
| `src/types/auth.ts` | `src/types/auth/auth.ts` |
| `src/types/child.ts` | `src/types/profile/child.ts` |
| `src/types/parent.ts` | `src/types/profile/parent.ts` |
| `src/types/assessment.ts` | `src/types/assessment/assessment.ts` |
| `src/types/result.ts` | `src/types/result/result.ts` |
| `src/types/school.ts` | `src/types/schools/school.ts` |
| `src/stores/auth.ts` | `src/stores/auth/auth.ts` |
| `src/stores/children.ts` | `src/stores/profile/children.ts` |
| `src/stores/parent.ts` | `src/stores/profile/parent.ts` |
| `src/stores/assessment.ts` | `src/stores/assessment/assessment.ts` |

### Import pemanggil

Bagian yang diubah pada tiap file di bawah adalah jalur import. Sebelumnya pemanggil memakai modul datar atau memuat hasil dari service secara langsung. Sesudahnya, import mengikuti folder fitur agar rute dan komponen tetap memakai implementasi yang sama.

| File | Modul yang dipakai sesudah perubahan |
| --- | --- |
| `src/components/assessment/AnswerScale.vue` | `types/assessment/assessment.ts` |
| `src/components/assessment/AssessmentQuestion.vue` | `types/assessment/assessment.ts` |
| `src/components/assessment/AssessmentReview.vue` | `types/assessment/assessment.ts` |
| `src/components/profile/ChildCard.vue` | `types/profile/child.ts` |
| `src/components/profile/ChildForm.vue` | `types/profile/child.ts` |
| `src/components/profile/ParentProfileForm.vue` | `types/profile/parent.ts` |
| `src/components/result/ResultExplanation.vue` | `types/result/result.ts` |
| `src/components/result/ResultSummary.vue` | `types/result/result.ts` |
| `src/components/result/SchoolRecommendationCard.vue` | `types/schools/school.ts` |
| `src/layouts/MainLayout.vue` | `stores/auth/auth.ts` |
| `src/mocks/index.ts` | `types/auth/auth.ts`, `types/profile/child.ts`, `types/profile/parent.ts`, `types/assessment/assessment.ts`, `types/result/result.ts` |
| `src/router/index.ts` | `stores/auth/auth.ts` |
| `src/views/HomeView.vue` | `stores/auth/auth.ts` |
| `src/views/assessment/AssessmentHistoryView.vue` | `composables/result/useResultHistory.ts` |
| `src/views/assessment/AssessmentIntroView.vue` | `services/profile/children.ts`, `services/assessment/assessments.ts`, `services/result/results.ts`, `types/assessment/assessment.ts`, `stores/assessment/assessment.ts` |
| `src/views/assessment/AssessmentView.vue` | `services/assessment/assessments.ts`, `types/profile/child.ts`, `types/assessment/assessment.ts`, `stores/profile/children.ts`, `stores/assessment/assessment.ts` |
| `src/views/auth/LoginView.vue` | `stores/auth/auth.ts` |
| `src/views/auth/RegisterView.vue` | `stores/auth/auth.ts` |
| `src/views/profile/ChildrenView.vue` | `types/profile/child.ts`, `stores/profile/children.ts` |
| `src/views/profile/ParentProfileView.vue` | `types/profile/parent.ts`, `stores/auth/auth.ts`, `stores/profile/parent.ts` |
| `src/views/result/ResultDetailView.vue` | `services/result/results.ts`, `services/schools/schools.ts`, `types/result/result.ts`, `types/schools/school.ts` |
| `src/views/result/ResultView.vue` | `composables/result/useResultHistory.ts` |
| `src/views/schools/SchoolRecommendationView.vue` | `services/schools/schools.ts`, `types/schools/school.ts` |

## Kriteria penerimaan dan verifikasi

- Autentikasi, profil, anak, asesmen, hasil, sekolah, dan PDF — kontrak diuji ulang setelah pemindahan modul dengan HTTP terhadap Go dan PostgreSQL terisolasi. ID string termasuk ID pertanyaan di atas batas bilangan bulat aman JavaScript tetap utuh. Tanggal lahir format `YYYY-MM-DD` dan properti hasil yang dapat bernilai `null` cocok dengan DTO. Akun kedua mendapat 404 saat mencoba membaca anak, hasil, rekomendasi, atau PDF akun pertama.
- Envelope, `accessToken`, detail attempt, 204, dan PDF — lulus. Contoh tersanitasi yang diperiksa meliputi `{ "data": { "user": { "id": "1" }, "accessToken": "<redacted>", "tokenType": "Bearer" } }`, `{ "error": { "code": "NOT_FOUND" } }`, 204 dengan badan kosong, dan `application/pdf` dengan awalan `%PDF-`.
- `VITE_API_BASE_URL` dan error terpusat dengan mock dimatikan — uji Chrome lintas origin lulus. Login gagal menampilkan pesan, sesi pulih saat memuat halaman, kedua halaman riwayat menampilkan hasil fixture, detail dan halaman sekolah menampilkan rekomendasi, unduhan menghasilkan PDF Go, finalisasi 503 mempertahankan tampilan ringkasan, dan logout 204 menghapus token lokal.
- Template dan pengisian — rute start, detail attempt, dan simpan jawaban 204 lulus pada uji HTTP. Browser memuat pertanyaan terurut dari detail attempt dan menyimpan pilihan numerik yang tersedia pada kontrak Go. Pengiriman jawaban ke Go mempertahankan ID string.
- `npm run build` dan `npm run check:mock` — lulus.
- `go test ./internal/delivery/http -run TestAssessmentCooldown -count=1` terhadap PostgreSQL terisolasi — lulus, termasuk 409 dengan `error.details.retryAt`.

## Pekerjaan tersisa

- Backend `81a638b` belum menyertakan opsi versi responden pada detail attempt dan startup masih menonaktifkan cooldown. Simulasi PR memakai lima pertanyaan contoh. Opsi versi responden mengikuti INS-01.
- Finalisasi Go teruji mengembalikan 503 `METHODOLOGY_NOT_CONFIGURED`. Respons hasil, rekomendasi, dan PDF diuji dari hasil yang ditanam di fixture, sehingga verifikasi integrasi dengan engine produksi dan skema deployment mengikuti L15.
