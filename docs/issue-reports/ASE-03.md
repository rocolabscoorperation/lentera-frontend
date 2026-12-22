# ASE-03 Tampilkan deskripsi opsi di pengisian dan review

## Ringkasan

ASE-03 mengganti tombol angka pada pengisian asesmen dengan satu komponen pilihan yang menampilkan skor dan teks lengkap setiap opsi dari butir aktif. Review menampilkan skor dan deskripsi yang sama, dan opsi yang hilang atau cacat diberi pesan dengan tombol muat ulang. [Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4)

Pekerjaan dibuat di branch `feat/ase-03-option-descriptions`, di atas branch INS-01 (`feat/ins-01-respondent-template`, commit `0b87051`), karena memakai `options` dan `optionsSource` dari INS-01. Komponen yang dikerjakan mengikuti standar UI: utility Tailwind, komponen dasar shadcn-vue, ikon Iconify, dan token warna terpusat. Proyek belum punya ketiganya, sehingga task ini juga memasang fondasinya.

## Perubahan per file

### `src/components/assessment/AnswerScale.vue`

- Bagian yang diubah — seluruh komponen.
- Sebelum — tombol angka berjajar tanpa deskripsi, dengan radio native tersembunyi, CSS scoped, dan warna `#fff` serta `rgba(...)` yang ditulis langsung.
- Sesudah — `RadioGroup` shadcn-vue berisi satu kartu per opsi dengan radio, skor, dan deskripsi lengkap. Seluruh kartu adalah `<label>` sehingga bisa diklik di mana saja. Kelompok radio diberi nama dari judul pertanyaan. Kartu terpilih ditandai titik radio, border, dan latar. Kartu yang berisi fokus keyboard mendapat outline 2px. Butir `legacy` menampilkan skor dan satu baris keterangan. Butir `invalid` menampilkan pesan dan tombol “Muat ulang pilihan”. Komponen hanya meneruskan nilai yang ada pada opsi butir.
- Alasan — kriteria pertama dan ketiga.

### `src/components/assessment/AssessmentQuestion.vue`

- Bagian yang diubah — props, emit, dan template.
- Sebelum — komponen hanya menampilkan nomor, kategori, dan teks pertanyaan dengan CSS scoped. Pilihan dirender terpisah oleh view.
- Sesudah — komponen menerima `modelValue` dan merender `AnswerScale` untuk butir aktif, sehingga pertanyaan dan opsinya berasal dari objek `question` yang sama. Styling memakai utility Tailwind.
- Alasan — task meminta opsi dari DTO pertanyaan dihubungkan ke `AssessmentQuestion`.

### `src/components/assessment/AssessmentReview.vue`

- Bagian yang diubah — seluruh komponen.
- Sebelum — review menampilkan “Jawaban: 3” tanpa deskripsi, memakai emoji ⚠️ sebagai ikon, tombol “Edit” tanpa nama yang membedakan butir, dan warna border hex.
- Sesudah — setiap butir menampilkan “Skor N” dan deskripsi opsi yang dipilih, dicari dari opsi butir itu sendiri. Peringatan menyebut nomor pertanyaan yang belum dijawab. Tombol “Ubah” memakai ikon Iconify dan nama aksesibel “Ubah jawaban pertanyaan N”. Butir tanpa jawaban valid ditandai teks dan ikon, tidak hanya warna. Daftar memakai `<ol>`.
- Alasan — kriteria kedua.

### `src/stores/assessment/assessment.ts`

- Bagian yang diubah — `startAttempt()`, fungsi baru `questionsOfAttempt()` dan `reloadQuestions()`.
- Sebelum — store tidak memeriksa kecocokan template dan tidak bisa memuat ulang pertanyaan tanpa mengganti jawaban.
- Sesudah — store menolak detail attempt yang `assessmentId`-nya berbeda dari template yang dibuka atau yang memuat pertanyaan dari template lain. `reloadQuestions()` mengambil ulang pertanyaan dan opsi attempt aktif dengan jawaban yang sudah dipilih tetap tersimpan.
- Alasan — kriteria ketiga: validasi terhadap versi template dan tindak lanjut untuk opsi cacat.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — fase pertanyaan dan handler baru `handleReloadOptions()`.
- Sebelum — view merender `AssessmentQuestion` dan `AnswerScale` secara terpisah.
- Sesudah — view merender `AssessmentQuestion` dengan `v-model` jawaban, menangani event `reload`, dan menampilkan pesan jika muat ulang gagal.
- Alasan — menghubungkan komponen pilihan bersama ke alur yang ada. Urutan halaman dan submit tidak diubah.

### `src/components/ui/radio-group/` (`RadioGroup.vue`, `RadioGroupItem.vue`, `index.ts`)

- Bagian yang diubah — file baru, sebelumnya belum ada.
- Sebelum — proyek belum punya komponen radio bersama.
- Sesudah — komponen `radio-group` dari registry shadcn-vue (di atas `reka-ui`). Indikator terpilih memakai titik berwarna token `primary` sebagai pengganti ikon Lucide bawaan registry, dan kelas mode gelap dihapus karena aplikasi belum punya tema gelap.
- Alasan — standar UI meminta komponen dasar dari shadcn-vue di `src/components/ui/`.

### `src/lib/utils.ts` dan `components.json`

- Bagian yang diubah — file baru, sebelumnya belum ada.
- Sebelum — belum ada konfigurasi shadcn-vue.
- Sesudah — `cn()` untuk menggabungkan kelas, dan konfigurasi registry (alias `@/components/ui`, `@/lib/utils`, CSS di `src/style.css`).
- Alasan — dibutuhkan komponen shadcn-vue dan penambahan komponen berikutnya lewat CLI.

### `src/style.css`

- Bagian yang diubah — blok token dan aturan elemen dasar.
- Sebelum — token berada di `:root`, sehingga tidak tersedia sebagai utility Tailwind. Aturan elemen (`p`, `h1`–`h4`, `a`, `:focus-visible`) berada di luar layer dan mengalahkan utility seperti `m-0`.
- Sesudah — token warna, radius, bayangan, dan font berada di `@theme static`, sehingga nama variabel CSS tetap sama dan utility seperti `bg-primary`, `text-muted`, dan `rounded-md` tersedia. Token baru: `--color-primary-foreground` dan `--color-warning-border`. Nama shadcn-vue (`foreground`, `muted-foreground`, `input`, `ring`, `destructive`) dipetakan ke token yang ada. Aturan elemen dasar dipindah ke `@layer base`.
- Alasan — standar warna terpusat dan Tailwind. Tangkapan layar Beranda, Anak, Panduan, dan Hasil sebelum dan sesudah perubahan identik per byte.

### `package.json`, `package-lock.json`, dan `tsconfig.json`

- Bagian yang diubah — dependensi dan alias path.
- Sebelum — tidak ada `reka-ui`, `@vueuse/core`, `clsx`, `tailwind-merge`, `@iconify/vue`, atau `@iconify-icons/lucide`. Alias `@/*` hanya ada di `tsconfig.app.json`.
- Sesudah — keenam paket terpasang. `tsconfig.json` memuat alias `@/*` karena CLI shadcn-vue membacanya dari file ini.
- Alasan — dibutuhkan komponen radio, penggabungan kelas, dan ikon. Data ikon Lucide diimpor per ikon dari `@iconify-icons/lucide` agar ikon ikut ter-bundle dan tidak diambil dari API Iconify saat halaman dibuka.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — skenario baru setelah pengisian jawaban.
- Sebelum — tes belum mencakup opsi cacat pada alur store.
- Sesudah — tes memeriksa bahwa butir dengan opsi cacat tidak bisa dijawab atau dikirim, pertanyaan dari template lain ditolak, dan jawaban tetap ada setelah pilihan dimuat ulang.
- Alasan — butir uji “data opsi kosong atau rusak”.

### `docs/api-integration.md`

- Bagian yang diubah — bagian “Instrumen versi responden”.
- Sebelum — perilaku `invalid` hanya menyebut butir tanpa opsi.
- Sesudah — mencatat pesan dan tombol muat ulang, serta pemeriksaan template di store.
- Alasan — dokumentasi mengikuti perilaku baru.

## Kriteria penerimaan dan verifikasi

- Skor 1–4 dan teks lengkap tiap opsi, label bisa dipilih, fokus terlihat, terbaca di ponsel dan pembaca layar — **terpenuhi, dengan catatan pembaca layar**. Di Chrome headless 360×740: 4 radio dengan nama dari label (“1 Anak belum menoleh…”), klik pada teks deskripsi memilih opsi, tidak ada scroll horizontal atau teks terpotong, termasuk pada butir 48. Keyboard: Tab masuk ke kelompok radio, panah memindahkan dan memilih, kartu berfokus mendapat outline 2px. Kelompok radio diberi nama dari judul pertanyaan. Pembaca layar sungguhan (VoiceOver, TalkBack) belum dijalankan.
- Review menampilkan skor dan deskripsi yang sama, diperbarui setelah diedit, dan Regulasi Emosi memakai deskripsi durasi — **terpenuhi**. Pada pertanyaan 18 (Regulasi Emosi butir 7) keempat deskripsi durasi tampil. Review menampilkan “Skor 3 Anak membutuhkan waktu sekitar 5 sampai 15 menit…”. Setelah “Ubah jawaban pertanyaan 18” dan memilih opsi 4, review menampilkan “Skor 4 Anak dapat kembali tenang dalam waktu kurang dari 5 menit” dan jawaban di store menjadi `{ questionId: 'demo-question-18', answer: 4 }`.
- Validasi terhadap opsi butir dan versi template, serta pesan untuk opsi hilang atau cacat — **terpenuhi pada fixture**. Dengan opsi butir dikosongkan, layar menampilkan pesan dan tombol “Muat ulang pilihan”, tidak ada radio, “Lanjut” nonaktif, dan `setAnswer()` mengembalikan `false`. Setelah muat ulang, 4 radio kembali tampil. Penanda versi template dari backend belum ada (L05), sehingga pemeriksaan versi memakai `assessmentId`.
- `npm run build` — lulus.
- `npm run check:mock` — lulus dengan pesan “Alur mock: bearer, profil, attempt, 48 butir berskala 1–4, opsi cacat, cooldown, hasil, PDF dan logout lulus.”
- Uji browser mode mock (Chrome headless lewat Playwright, 360×740 dan 1280×800) — lulus tanpa error konsol. Alur: mulai asesmen, isi 48 butir, review, ubah satu jawaban, kirim, lalu masuk ke halaman hasil.
- Kontras — teks utama dan deskripsi memakai `--color-text` dan `--color-text-2`. Warna `--color-warning` hanya dipakai untuk ikon dan border. Teks pesan bahaya memakai `BaseAlert` yang sudah ada.
- Uji terhadap API Go dengan mock dimatikan — belum dijalankan karena backend belum mengirim `options` (L07).

## Penyelarasan setelah ASE-02 masuk main

PR [#10](https://github.com/rocolabscoorperation/lentera-frontend/pull/10) dilanjutkan pada branch yang sama di atas INS-01 `dc353d7`, yang memuat `main` pada `2260dbd`. Bagian per file sebelumnya mencatat implementasi awal. Penyelarasan memakai konfigurasi shadcn-vue, dependensi, dan token AKU-01 yang sudah ada di main.

- `src/components/assessment/AnswerScale.vue` dan `AssessmentQuestion.vue` — radio hanya dirender sekali dari butir aktif. Opsi memakai token yang sudah ada, dan nama aksesibel radio memuat skor serta deskripsi.
- `src/components/assessment/AssessmentReview.vue` — tombol Ubah dinonaktifkan selama pengiriman dan daftar tetap memiliki semantik daftar untuk teknologi bantu.
- `src/components/ui/radio-group/RadioGroupItem.vue` — indikator memakai nama token permukaan yang sesuai dengan konfigurasi dari main.
- `src/stores/assessment/assessment.ts` — muat ulang memeriksa attempt, anak, template, dan status. Pemilihan butir dipertahankan menurut ID. Opsi boleh diperbarui tanpa menghapus jawaban yang sudah dipilih, sementara progres hanya menghitung jawaban yang masih cocok dengan opsi.
- `src/views/assessment/AssessmentIntroView.vue` — integrasi opsi cacat, pesan gagal muat ulang, dan review dipadukan dengan retry finalisasi serta pengalihan hasil ASE-02.
- `scripts/check-mock-flow.mjs` — data opsi yang hilang dari katalog ditolak. Uji memastikan jawaban sebelumnya tetap terisi, penolakan katalog dari template lain tidak mengubah butir aktif, dan muat ulang data yang valid mengembalikan pilihan.
- `docs/api-integration.md` — menambahkan perilaku pesan dan pemulihan terkait opsi yang tidak valid.

### Verifikasi setelah penyelarasan

- `npm run build` dan `npm run check:mock` lulus.
- Chrome pada 360 × 740 dan 1440 × 960 px lulus. Uji mencakup klik label, navigasi panah, nama aksesibel, opsi butir kedua yang sengaja dihilangkan, muat ulang, dan jawaban sebelumnya yang tetap terpilih. Uji melewati 48 butir, memeriksa opsi durasi pada butir 18, mengubah skor dan deskripsi dari ringkasan, serta mencapai hasil mock.
- Pengujian pembaca layar dan payload katalog dari backend produksi masih menunggu perangkat dan kontrak yang tersedia.

## Verifikasi dengan API Go

- Pada branch ini, pemetaan dari INS-01 memakai kontrak versi dari backend [PR #30](https://github.com/rocolabscoorperation/lentera-backend/pull/30) (`b58dfe2`). `docs/api-integration.md` mencatat fallback legacy, data versi dan progres, serta status deployment.
- Build dan `npm run check:mock` lulus setelah pembaruan DTO.
- Chrome pada 360 × 740 px dengan mock dimatikan, Go, dan PostgreSQL terisolasi memuat 48 butir berskala 1–4, menampilkan pilihan durasi Regulasi Emosi, dan menyimpan 48 jawaban. Setelah server menjawab 503 `METHODOLOGY_NOT_CONFIGURED`, UI menampilkan bahwa jawaban sudah tersimpan. Membuka URL attempt kembali menampilkan ringkasan 48 jawaban.
- Template lama yang dikirim Go dengan `options: []` menampilkan lima skor. Memilih skor 5 menampilkan nilai yang sama di ringkasan.
- Rekomendasi dan hasil akhir masih bergantung pada [L13](https://github.com/rocolabscoorperation/lentera-backend/issues/9). Verifikasi deployment menunggu PR backend digabung dan katalog diisi.

## Pekerjaan tersisa

- Uji dengan pembaca layar sungguhan di ponsel dan desktop.
- Setelah “Ubah” dari review, pengguna masih harus menekan “Lanjut” sampai butir terakhir untuk kembali ke review. Urutan halaman adalah bagian ASE-02.
- Komponen `Base*` lama di `src/components/ui/` masih memakai CSS scoped dan beberapa warna hex. Task ini hanya mengubah komponen asesmen yang dikerjakan.
- Standar UI yang diikuti ada di `AGENTS.md` pada branch `docs/agent-rules` (commit `9a00b3b`), yang belum digabung ke `main`.
- Uji ulang terhadap payload backend nyata setelah L07 selesai.
