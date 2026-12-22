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

## Pekerjaan tersisa

Backend `9816d90` belum menyediakan daftar opsi atau tempat penyimpanan profil komunikasi. Simulasi hanya mencakup bagian C.1 sesuai lingkup draft. Katalog 48 butir dan penanganan versi lama tetap bergantung pada INS-01/L05–L07.
