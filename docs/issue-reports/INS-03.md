# INS-03 Tampilkan Regulasi Emosi di asesmen web

## Ringkasan

INS-03 menyambungkan kategori Regulasi Emosi (tabel C.2) ke alur asesmen web lewat komponen pilihan bersama. Ketujuh butir dan 28 deskripsinya sudah tampil di pengisian dan ringkasan melalui katalog INS-01, komponen ASE-03, dan alur per bagian INS-02, sehingga task ini tidak mengubah kode aplikasi. Perubahannya adalah pemeriksaan otomatis untuk kategori ini dan verifikasi di browser. [Task INS-03 di Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4)

Pekerjaan dibuat di branch `feat/ins-03-emotion-regulation`, di atas branch INS-02 (`feat/ins-02-social-communication`, commit `fe68f3d`, [PR #9](https://github.com/rocolabscoorperation/lentera-frontend/pull/9)), karena INS-02 merombak alur pengisian yang dipakai kategori ini.

## Perubahan per file

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan katalog setelah attempt dimuat, pengisian jawaban, payload simpan, dan jawaban tersimpan.
- Sebelum — tes mengambil butir durasi dari posisi tetap (`questions[17]`) dan hanya memeriksa deskripsi pertama dan terakhir. Penggantian pilihan durasi tidak diperiksa sampai ke payload.
- Sesudah — tes memeriksa bahwa kategori Regulasi Emosi berisi 7 butir pada urutan 12–18 dengan 28 opsi. Butir durasi dicari dari teks pertanyaan, harus tepat satu, dan harus butir ketujuh kategori. Keempat deskripsi durasinya diperiksa berurutan (lebih dari 30, 15 sampai 30, 5 sampai 15, kurang dari 5 menit). Setelah pilihan durasi diganti dari 3 ke 4, payload simpan harus memuat tepat satu entri `{ questionId, answer: 4 }` dengan ID dari template, dan jawaban yang tersimpan di attempt harus 4.
- Alasan — butir uji task: 7 butir dan 28 deskripsi, serta payload yang mengikuti nilai dan ID pilihan terbaru.

## Kriteria penerimaan dan verifikasi

- Asesmen menampilkan 7 butir dengan empat opsi sesuai tabel C.2, dan review menampilkan deskripsi opsi yang dipilih — **terpenuhi pada fixture mock**. Di Chrome headless, pertanyaan 12–18 menampilkan label kategori “Regulasi Emosi”, teks pertanyaan, dan empat label opsi yang sama persis dengan fixture. Ringkasan menampilkan angka dan deskripsi opsi yang dipilih untuk ketujuh butir.
- Butir kembali tenang setelah tantrum menampilkan empat deskripsi durasi dari baris 7 dan menyimpan pilihan dengan ID pertanyaan dari template — **terpenuhi pada fixture mock**. Pertanyaan 18 menampilkan keempat durasi. Ringkasan menampilkan “3 Anak membutuhkan waktu sekitar 5 sampai 15 menit untuk kembali tenang”. Setelah “Edit jawaban 18” dan memilih opsi 4, ringkasan menampilkan “4 Anak dapat kembali tenang dalam waktu kurang dari 5 menit” dan jawaban di store menjadi `{ questionId: 'demo-question-18', answer: 4 }`. Kode tidak memuat ID atau nomor butir durasi; ID berasal dari daftar pertanyaan attempt.
- Perbandingan teks dengan sumber — 7 pertanyaan dan 28 deskripsi C.2 di `src/mocks/respondentInstrument.ts` dibandingkan dengan teks tabel pada draft task INS-03 di Project. Hasilnya 0 selisih.
- `npm run build` — lulus.
- `npm run check:mock` — lulus dengan pesan “Alur mock: validasi akun, pemulihan sesi, profil, attempt, cooldown, hasil dan PDF lulus.”
- Uji browser mode mock (Chrome headless lewat Playwright, 360×740 dan 1280×800) — lulus tanpa error konsol. Alur: mulai asesmen, pengantar “Bagian 2 dari 5 · 7 pertanyaan”, isi 48 butir dengan klik pada teks deskripsi untuk butir 12–18, ringkasan, ubah jawaban 18, lalu kirim sampai halaman hasil. Tidak ada scroll horizontal atau teks terpotong di pengisian dan ringkasan. Kelompok radio diberi nama dari judul pertanyaan, dan tidak ada pilihan yang terbawa dari butir sebelumnya.
- Keyboard (360×740, pertanyaan 13) — Tab masuk ke kelompok radio, panah bawah memindahkan dan memilih opsi, dan kartu yang berfokus mendapat outline 2px.
- Pembaca layar sungguhan (VoiceOver, TalkBack) — belum dijalankan. Lingkungan uji hanya menyediakan Chrome headless.
- Uji terhadap API Go dengan mock dimatikan — belum dijalankan karena backend tidak dijalankan di lingkungan uji ini dan L07 masih terbuka. Teks C.2 dari backend belum dibandingkan dengan tabel sumber.

## Pekerjaan tersisa

- Setelah katalog backend tersedia (L07), bandingkan 7 butir dan 28 deskripsi C.2 dari API dengan tabel sumber dan ulangi uji ubah pilihan durasi dengan mock dimatikan.
- Petunjuk bagian B dokumen instrumen merujuk butir durasi sebagai “butir 11”, sedangkan tabel C.2 menempatkannya di baris 7. Web mengikuti tabel. Selisih ini sudah dicatat di `docs/api-integration.md` untuk pemilik instrumen.
- Uji dengan pembaca layar sungguhan menjadi bagian RIL-01.
