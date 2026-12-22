# INS-01 Integrasikan template instrumen versi responden dan opsi skala 1–4

## Ringkasan

INS-01 menyiapkan pemetaan data template versi responden yang dipakai bersama oleh ASE-01, ASE-03, dan task kategori instrumen. Frontend sekarang membaca opsi per butir (`options: [{ value, description }]`) dari detail attempt, memvalidasi jawaban terhadap opsi butirnya, dan memakai fixture 48 butir dengan 192 deskripsi di mode mock. [Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4) · [L05](https://github.com/rocolabscoorperation/lentera-backend/issues/2) · [L06](https://github.com/rocolabscoorperation/lentera-backend/issues/4) · [L07](https://github.com/rocolabscoorperation/lentera-backend/issues/7)

Pekerjaan dibuat di branch `feat/ins-01-respondent-template` dari `main` pada `ef90bbd`. Kontrak diperiksa terhadap backend `main` pada `a2d7146`. Pada commit itu DTO `Question` belum memuat `options`, `docs/api.md` masih menyebut jawaban 1–5, dan L05–L07 masih terbuka. Bentuk `options` mengikuti rumusan L07, sehingga pemetaan ini baru teruji terhadap fixture dan belum terhadap payload backend nyata.

## Perubahan per file

### `src/types/assessment/assessment.ts`

- Bagian yang diubah — DTO pertanyaan dan detail attempt.
- Sebelum — `AssessmentQuestion` hanya memuat teks, kategori, dan urutan. Tidak ada tipe untuk opsi jawaban.
- Sesudah — ada `AnswerOption` (`value`, `description`), `AnswerOptionsSource`, serta pasangan DTO mentah (`AssessmentQuestionDto`, `AssessmentAttemptDetailDto`) dan bentuk yang sudah divalidasi (`AssessmentQuestion`, `AssessmentAttemptDetail`). `AssessmentQuestion` selalu punya `options` dan `optionsSource`.
- Alasan — ASE-01, ASE-03, dan task kategori membutuhkan satu bentuk data opsi per butir.

### `src/services/assessment/assessments.ts`

- Bagian yang diubah — fungsi baru `mapQuestion()` dan `isValidAnswer()`, serta `getAttempt()`.
- Sebelum — `getAttempt()` meneruskan pertanyaan dari API tanpa opsi.
- Sesudah — `getAttempt()` memetakan setiap pertanyaan lewat `mapQuestion()`. Daftar opsi yang valid dipakai sesuai nilai, teks, dan urutan dari API (`template`). Pertanyaan tanpa `options` memakai bilangan 1–5 tanpa deskripsi (`legacy`). Daftar yang cacat menghasilkan butir tanpa opsi (`invalid`).
- Alasan — skor dan deskripsi harus berasal dari template, dan percobaan dari template lama tetap mengikuti skala yang didokumentasikan backend.

### `src/stores/assessment/assessment.ts`

- Bagian yang diubah — `setAnswer()`, `answeredCount`, `allAnswered`, dan penyusunan payload di `submitAssessment()`.
- Sebelum — store menyimpan bilangan apa pun dan menghitung butir terjawab dari jumlah entri jawaban.
- Sesudah — `setAnswer()` hanya menyimpan nilai yang ada pada opsi butir dan mengembalikan `true` atau `false`. Jawaban tersimpan yang nilainya di luar opsi dihitung sebagai belum dijawab. Payload berisi satu jawaban per butir dalam urutan pertanyaan.
- Alasan — setiap butir menerima satu jawaban wajib dari opsinya sendiri.

### `src/mocks/respondentInstrument.ts`

- Bagian yang diubah — file baru, sebelumnya belum ada.
- Sebelum — mock memakai lima pertanyaan contoh.
- Sesudah — berisi 48 pertanyaan dan 192 deskripsi opsi dalam lima bagian, disalin dari tabel C.1–C.5 dokumen instrumen responden.
- Alasan — fixture versi responden untuk mode mock dan `npm run check:mock`.

### `src/mocks/index.ts`

- Bagian yang diubah — template, daftar pertanyaan, dan validasi `POST /assessments/attempt/:id/answers`.
- Sebelum — template “Demo” dengan lima pertanyaan tanpa opsi. Jawaban 1–5 diterima.
- Sesudah — template “Instrumen versi responden (simulasi)” dengan 48 pertanyaan berkategori, `questionOrder` 1–48, dan empat opsi bernilai 1–4. Jawaban di luar opsi butir dijawab 422.
- Alasan — mock mengikuti bentuk katalog L07 dan skala 1–4.

### `src/components/assessment/AnswerScale.vue`

- Bagian yang diubah — prop `options` dan teks legend.
- Sebelum — komponen menampilkan lima tombol statis 1–5.
- Sesudah — komponen menampilkan satu tombol per opsi butir. Deskripsi opsi belum ditampilkan.
- Alasan — tanpa perubahan ini UI masih menawarkan nilai 5 yang ditolak store dan API. Tampilan deskripsi, review, dan pesan untuk opsi yang hilang atau cacat menjadi bagian ASE-03.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — teks pengantar dan prop `options` untuk `AnswerScale`.
- Sebelum — pengantar menyebut “Gunakan skala 1–5”.
- Sesudah — pengantar meminta satu jawaban untuk setiap pertanyaan dan menyebut semua pertanyaan wajib dijawab.
- Alasan — jumlah opsi mengikuti template, dan pertanyaan baru tersedia setelah attempt dimulai.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan pertanyaan dan jawaban.
- Sebelum — tes memeriksa lima pertanyaan dan mengisi semuanya dengan nilai 3.
- Sesudah — tes memeriksa 48 ID unik, urutan 1–48, jumlah butir per bagian (11, 7, 8, 9, 13), nilai opsi 1–4 pada setiap butir, 192 deskripsi terisi, deskripsi durasi pada butir 7 Regulasi Emosi, penolakan nilai di luar opsi oleh store dan API, penggantian jawaban, serta hasil `mapQuestion()` untuk butir tanpa opsi dan opsi cacat.
- Alasan — ekspektasi mengikuti fixture baru dan butir uji pada task.

### `docs/api-integration.md`

- Bagian yang diubah — baris Asesmen pada tabel kontrak dan bagian baru “Instrumen versi responden”.
- Sebelum — dokumen belum menjelaskan opsi per butir, pemetaan identitas, atau selisih sumber.
- Sesudah — dokumen memuat bentuk data opsi, perilaku tiap `optionsSource`, jumlah butir per bagian, pemetaan identitas dan informasi pendukung ke field API, serta catatan sumber untuk pemilik instrumen.
- Alasan — kriteria ketiga meminta selisih skala dan rujukan nomor Regulasi Emosi dicatat di dokumen implementasi.

### `Readme.md`

- Bagian yang diubah — deskripsi simulasi.
- Sebelum — menyebut lima pertanyaan contoh.
- Sesudah — menyebut 48 butir versi responden dengan empat pilihan berskor 1–4.
- Alasan — selaras dengan fixture mock.

## Kriteria penerimaan dan verifikasi

- Web memuat 48 butir dan menerima satu jawaban wajib dari empat opsi per butir. Identitas responden dan profil cara komunikasi dipetakan ke data pendukung — **sebagian**. Mode mock memuat 48 butir dengan empat opsi, dan store menolak nilai di luar opsi. Profil cara komunikasi tidak menjadi butir berskor. Enam isian identitas dipetakan ke field API yang ada. Jenjang pendidikan, tempat bersekolah, hubungan dengan anak, dan profil cara komunikasi belum punya field di backend `a2d7146`, sehingga belum dikumpulkan di web.
- Frontend memakai versi template dari API dan menyelaraskan mock, DTO, validasi, dan payload dengan skala 1–4. Percobaan lama mengikuti versi dan interpretasi backend — **sebagian**. Mock, DTO, validasi, dan payload sudah selaras. `version` ditampilkan dari API. Butir tanpa `options` memakai 1–5 sesuai `docs/api.md` backend. Cara backend menandai versi lama belum ditetapkan di L05 dan backend belum menyediakan attempt lama untuk diuji.
- Selisih skala 1–5 dan rujukan nomor Regulasi Emosi dicatat sebagai catatan sumber — **terpenuhi** di `docs/api-integration.md`. Skala, teks, dan urutan fixture mengikuti tabel instrumen.
- Perbandingan fixture dengan sumber — 48 pertanyaan dan 192 deskripsi diekstrak dari tabel C.1–C.5 di dokumen `.docx`, lalu dibandingkan dengan teks pada draft Project INS-02 sampai INS-06. Hasilnya 0 selisih.
- `npm run build` — lulus. Teks fixture tidak masuk ke bundle produksi (`dist/`).
- `npm run check:mock` — lulus dengan pesan “Alur mock: bearer, profil, attempt, 48 butir berskala 1–4, cooldown, hasil, PDF dan logout lulus.”
- Render `AnswerScale` di server (SSR Vue) — butir responden menghasilkan 4 radio bernilai 1–4, butir tanpa opsi 5 radio bernilai 1–5, dan butir dengan opsi cacat 0 radio.
- Uji browser (ponsel, desktop, keyboard, pembaca layar) — belum dijalankan. Tampilan pilihan dirombak di ASE-03 dan diuji di sana.
- Uji terhadap API Go dengan mock dimatikan — belum dijalankan karena backend `a2d7146` belum mengirim `options`.

## Penyelarasan setelah ASE-02 masuk main

- `src/services/assessment/assessments.ts` — sebelumnya parser menerima setiap daftar bilangan bulat unik. Sekarang opsi harus mencakup 1–4 tepat sekali dengan deskripsi terisi. Jika sebagian butir berkatalog kehilangan opsi, butir tersebut ditandai cacat. Fallback lama 1–5 digunakan saat seluruh attempt tidak menyertakan field opsi, sesuai bentuk payload backend yang tersedia.
- `src/stores/assessment/assessment.ts` — sebelumnya branch INS-01 memakai store sebelum ASE-02. Sekarang validasi nilai per butir, scope template, dan urutan payload dipadukan dengan penanganan retry, pemulihan, serta pencegahan submit ganda dari ASE-02.
- `src/views/assessment/AssessmentIntroView.vue` — pemanggilan komponen pilihan memakai opsi dari DTO dengan alur start dan review yang sudah digabung ke main.
- `scripts/check-mock-flow.mjs` — uji katalog, opsi, dan nilai tidak valid digabung dengan pemeriksaan cooldown, simpan gagal, finalisasi gagal, pemulihan, retry, dan profil dari main. Uji payload memeriksa urutan butir saat jawaban dimasukkan dari urutan terbalik.
- `docs/api-integration.md` — contoh durasi dan tabel pemetaan mencakup keempat opsi sesuai format.
- Build dan `check:mock` lulus. Perbandingan fixture dengan DOCX memverifikasi 48 pertanyaan dan 192 deskripsi persis sesuai C.1–C.5.
- Kontrak mock terverifikasi. Backend `a2d7146` masih belum mengirim opsi dan field profil komunikasi. Penanda versi lama masih menunggu L05.

## Integrasi terhadap backend Go PR #30

Backend `main` (`a2d7146`) belum membawa katalog. Implementasi tersedia pada [L07 / PR #24](https://github.com/rocolabscoorperation/lentera-backend/pull/24), kontrak versi pada [L05 / PR #28](https://github.com/rocolabscoorperation/lentera-backend/pull/28), dan alur penyimpanan pada [L09 / PR #30](https://github.com/rocolabscoorperation/lentera-backend/pull/30).

- `src/services/assessment/assessments.ts` — sebelumnya `options: []` selalu dianggap cacat. Sekarang template lama dengan daftar kosong mendapat skala 1–5, dan attempt `responden-v1` dengan opsi kosong, hilang, atau salah tetap diblokir. Respons sebelumnya yang belum mengirim `attempt.version` masih terbaca.
- `src/types/assessment/assessment.ts` — detail attempt menampung `attempt.version` serta `progress` sesuai DTO backend. Field bersifat opsional agar respons `main` yang lebih lama tetap kompatibel.
- `src/mocks/index.ts` dan `scripts/check-mock-flow.mjs` — mock mengirim versi dan progres. Uji membedakan `options: []` pada legacy dari opsi yang kosong atau hilang pada versi responden.
- `docs/api-integration.md` — mendokumentasikan perilaku kedua versi, sumber kontrak, dan dependensi deployment.

### Verifikasi integrasi

- Build dan `check:mock` lulus.
- `go test ./internal/delivery/http -run 'Test(AttemptAnswers|Instrument|Catalog)' -count=1` lulus pada backend `b58dfe2` dengan PostgreSQL 18 lokal.
- Service frontend dengan mock dimatikan memuat template aktif dan membaca 48 soal serta 192 deskripsi asli dari Go. Skor 5 ditolak backend dengan 422 untuk responden dan diterima untuk legacy dengan `options: []`. Detail attempt memulihkan pilihan dan progres.
- Setelah menyimpan semua 48 jawaban, finalisasi memberi 503 `METHODOLOGY_NOT_CONFIGURED`. Pembacaan ulang melalui service mengonfirmasi 48 jawaban dan progres tersimpan. Metode rekomendasi sekolah dan seed produksi masih perlu tersedia pada deployment.

## Pekerjaan tersisa

- Verifikasi kembali katalog di deployment setelah PR backend digabung dan template responden diisi.
- Konfirmasi kontrak L05 setelah review dan audit data lama di deployment. Kompatibilitas frontend sudah diuji dengan respons Go untuk template lama dan responden.
- Field backend untuk jenjang pendidikan, tempat bersekolah, hubungan dengan anak, dan profil cara komunikasi perlu diputuskan di L05 sebelum web mengumpulkannya.
- Butir dengan `optionsSource: 'invalid'` belum menampilkan pesan di UI. Ini bagian kriteria ketiga ASE-03.
- `src/views/GuideView.vue` masih menyebut skala 1–5 dan menjadi bagian PUB-01.
- Mock hasil masih memakai `totalScore: 72`, sedangkan lembar rekap instrumen memakai skor akhir 1,00–4,00. Bentuk skor mengikuti HAS-01 dan backend.
