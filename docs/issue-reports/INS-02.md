# INS-02 Tampilkan Komunikasi dan Interaksi Sosial di asesmen web

## Ringkasan

Simulasi bagian C.1 menampilkan 11 butir dengan empat deskripsi per butir dan menampilkan ulang opsi yang dipilih di ringkasan. Profil cara komunikasi tampil sebagai isian pendukung selama pengisian. [Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4), [L07 katalog backend](https://github.com/rocolabscoorperation/lentera-backend/issues/7).

## Perubahan per file

### `src/mocks/communication-questions.ts`

- Bagian yang diubah — fixture sumber C.1.
- Sebelum — file belum ada.
- Sesudah — memuat 11 pertanyaan dan 44 deskripsi dalam urutan dokumen sumber.
- Alasan — memeriksa isi instrumen melalui alur mock yang sama dengan service biasa.

### `src/mocks/index.ts`

- Bagian yang diubah — template, kategori, opsi dan validasi jawaban mock.
- Sebelum — template mock berisi lima pertanyaan contoh dan menerima nilai 1–5.
- Sesudah — template mock melabeli simulasi bagian C.1, menampilkan kategori dan opsi 1–4, serta menolak angka yang tidak tersedia pada butir.
- Alasan — menyelaraskan mock dengan lingkup INS-02 dan skala instrumen responden.

### `src/types/assessment/assessment.ts`

- Bagian yang diubah — `AssessmentOption` dan `AssessmentQuestion.options`.
- Sebelum — tipe pertanyaan tidak memuat opsi.
- Sesudah — opsi memiliki nilai numerik dan deskripsi. Tipe tetap dapat merepresentasikan DTO lama yang belum memuat opsi.
- Alasan — memungkinkan UI membaca opsi per butir dan menangani data yang belum lengkap.

### `src/components/assessment/AnswerScale.vue`

- Bagian yang diubah — radio jawaban dan label.
- Sebelum — opsi statis 1–5 berupa angka tanpa deskripsi.
- Sesudah — label radio memuat nilai dan deskripsi dari DTO, seluruh label dapat dipilih, dan fokus keyboard terlihat.
- Alasan — gunakan komponen pilihan bersama dengan daftar opsi per butir.

### `src/components/assessment/AssessmentReview.vue`

- Bagian yang diubah — ringkasan opsi terpilih.
- Sebelum — jawaban terlihat hanya sebagai angka.
- Sesudah — ringkasan menampilkan angka dan deskripsi dari opsi yang dipilih pada butir tersebut.
- Alasan — responden dapat meninjau makna pilihan sebelum mengirim.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — profil komunikasi dan sambungan komponen opsi.
- Sebelum — metode komunikasi tidak tampil dalam pengisian.
- Sesudah — awal kategori menampilkan Lisan, Gestur, Gambar/kartu, Tulisan, AAC, dan Kombinasi. Kombinasi menampilkan rincian. Nilainya berada di memori view dan terpisah dari peta jawaban berskor.
- Alasan — profil komunikasi adalah informasi pendukung dan backend belum menyediakan field penyimpanan.

### `src/stores/assessment/assessment.ts`

- Bagian yang diubah — validasi opsi dan pembentukan payload jawaban.
- Sebelum — store menerima nilai di luar butir.
- Sesudah — store hanya menerima nilai yang tersedia pada butir dengan empat opsi valid, lalu mengirim pasangan `questionId` dan `answer`.
- Alasan — memastikan profil komunikasi tidak mengubah skor atau payload jawaban.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — verifikasi kategori dan opsi.
- Sebelum — uji hanya mengharapkan lima pertanyaan mock.
- Sesudah — uji mengharapkan 11 butir terurut dengan 44 deskripsi terisi, nilai 1–4, dan penolakan skor di luar opsi.
- Alasan — mendeteksi perubahan fixture dan skala.

## Kriteria penerimaan dan verifikasi

- Sebelas butir dan 44 deskripsi serta tampilan pilihan di review — fixture dicocokkan dengan tabel C.1 dokumen Instrumen Versi Responden di `references/` dan draft Project. Uji mock memeriksa jumlah, urutan, dan nilai.
- Profil komunikasi di luar skor — keenam pilihan dan isian rincian tersedia di UI. Payload yang disimpan berisi pasangan ID butir dan nilai saja.
- `npm run build` — lulus.
- `npm run check:mock` — lulus.
- Uji DOM aplikasi Vue — empat opsi tersedia per butir. Pilihan Kombinasi membuka rincian tanpa mengubah progres. Review mengikuti pilihan setelah diedit.
- Uji Chrome dengan mock pada worktree hasil pembaruan — simpan profil opsional, edit dan pilih anak kedua, pengisian 11 butir, profil komunikasi, edit ringkasan, dan navigasi hasil lulus.

## Verifikasi setelah pembaruan basis

Branch ini memuat `origin/main` pada `ef90bbd` dan AKU-01 pada `4152f94`. Service, store, dan DTO mengikuti folder fitur dari FON-01.

- `npm run build` dan `npm run check:mock` — lulus pada branch ini.
- Uji fixture memeriksa 11 butir, 44 deskripsi, urutan 1–4, penolakan nilai 5, dan pemulihan jawaban.

## Penyempurnaan tampilan pengisian

Profil komunikasi dapat dibuka dari bawah daftar jawaban pada butir pertama kategori. Chrome dengan mock memverifikasi bahwa Kombinasi dan rinciannya tetap tersedia ketika butir dibuka kembali dan tidak menambah progres. Perubahan komponen dan hasil uji desktop serta ponsel tercatat di laporan ASE-02. [Laporan ASE-02](ASE-02.md#penyempurnaan-tampilan-pengisian).

## Simulasi lengkap C.1–C.5

Mode mock memuat 48 butir dan 192 deskripsi pilihan dari tabel C.1–C.5 dalam dokumen Instrumen Versi Responden di `references/`. Lima bagian berisi 11, 7, 8, 9, dan 13 butir. Petunjuk umum menyebut “butir 11” Regulasi Emosi, sedangkan tabel C.2 berakhir pada butir 7. Simulasi mengikuti baris yang tersedia pada tabel sumber.

### `src/mocks/communication-questions.ts` → `src/mocks/respondent-question-sections.ts`

- Bagian yang diubah — fixture teks instrumen untuk mode mock.
- Sebelum — berkas lama berisi 11 butir C.1 dan 44 deskripsi.
- Sesudah — berkas baru mengelompokkan 48 butir dan 192 deskripsi berdasarkan lima bagian dokumen, dengan teks dan urutan opsi sesuai tabel sumber.
- Alasan — menyediakan panjang dan keragaman pertanyaan yang akan dihadapi orang tua saat mengisi asesmen.

### `src/mocks/index.ts`

- Bagian yang diubah — metadata template dan pemetaan pertanyaan mock.
- Sebelum — template demo bernama Simulasi Komunikasi dan Interaksi Sosial dengan satu kategori.
- Sesudah — template demo memuat C.1–C.5 pada rute yang sama. Nomor butir berjalan dari 1 hingga 48 dan metadata kategori mengikuti sumber. Halaman hasil memakai nilai contoh mock.
- Alasan — menguji pengisian penuh, pengeditan, dan pengiriman tanpa membuat template tambahan di backend.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan jumlah dan urutan kategori.
- Sebelum — uji mengharapkan 11 butir C.1 dan 11 jawaban saat pemulihan.
- Sesudah — uji memastikan susunan 11/7/8/9/13, nomor urut lintas bagian, empat opsi terisi per butir, dan pemulihan 48 jawaban.
- Alasan — mendeteksi perubahan yang membuat simulasi menyimpang dari instrumen.

### Verifikasi simulasi lengkap

- Perbandingan fixture terhadap DOCX — 48 teks pertanyaan dan 192 deskripsi cocok dengan tabel C.1–C.5.
- `npm run build` dan `npm run check:mock` — lulus.
- Chrome pada 360 × 740 px — semua 48 pertanyaan ditampilkan dan dijawab. Butir 12 dan 36 sengaja dilewati, ditemukan kembali, dan dilengkapi. Semua jawaban tampil di ringkasan, butir 36 dapat diedit, dan pengiriman membuka hasil mock. Tidak ada luapan horizontal.
- Temuan pengisian — empat pilihan terpanjang menempati sekitar 919 px pada butir 12. Daftar nomor memerlukan guliran di dalam panel. Ringkasan 48 jawaban menempati sekitar 11.745 px pada viewport uji. Pengamatan ini berasal dari simulasi browser.

## Posisi profil mengikuti dokumen responden

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — profil cara komunikasi di awal C.1 dan tombol Kembali pada butir pertama.
- Sebelum — profil dibuka dari bawah pilihan jawaban butir pertama.
- Sesudah — profil opsional terlihat pada pengantar Komunikasi dan Interaksi Sosial sebelum tombol “Mulai bagian”. Pilihan Lisan, Gestur, Gambar/kartu, Tulisan, AAC, dan Kombinasi tersedia. Kombinasi menampilkan rincian. Tombol Kembali dari butir pertama membuka pengantar agar profil bisa diperbarui.
- Alasan — bagian C.1 di dokumen responden menempatkan profil sebelum tabel pertanyaan. Profil hanya menjadi informasi pendukung dan berada di luar skor.

### Verifikasi posisi profil

- `npm run build` dan `npm run check:mock` — lulus.
- Chrome pada 360 × 740 px dan 1440 × 960 px — profil hanya tampil di pengantar C.1. Pilihan Kombinasi dan rincian bisa diisi dan diedit saat kembali dari pertanyaan pertama. Jawaban butir pertama tetap terpilih dan profil tidak menambah progres. Pengisian 48 butir sampai hasil mock lulus.

## Pekerjaan tersisa

Backend `9816d90` belum menyediakan daftar opsi atau tempat penyimpanan profil komunikasi. Katalog produksi 48 butir dan penanganan versi lama tetap bergantung pada INS-01/L05–L07.
