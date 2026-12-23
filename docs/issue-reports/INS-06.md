# INS-06 Tampilkan Persepsi Sensorik dan Kemampuan Motorik di asesmen web

## Ringkasan

INS-06 menyambungkan kategori Persepsi Sensorik dan Kemampuan Motorik (tabel C.5) ke alur asesmen web lewat komponen pilihan bersama. Ketiga belas butir dan 52 deskripsinya sudah tampil di pengisian dan ringkasan melalui katalog INS-01, komponen ASE-03, dan alur per bagian INS-02, sehingga task ini tidak mengubah kode aplikasi. Perubahannya adalah pemeriksaan otomatis untuk kategori ini dan verifikasi teks panjang di lebar ponsel. [Task INS-06 di Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4)

Pekerjaan dibuat di branch `feat/ins-06-sensory-motor`, di atas branch INS-03 (`feat/ins-03-emotion-regulation`, [PR #11](https://github.com/rocolabscoorperation/lentera-frontend/pull/11)), karena keduanya mengubah bagian yang berdekatan di `scripts/check-mock-flow.mjs`.

## Perubahan per file

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan katalog setelah attempt dimuat.
- Sebelum — tes hanya memeriksa jumlah butir per kategori dan nilai opsi 1–4 untuk seluruh template.
- Sesudah — tes memeriksa bahwa kategori ini berisi 13 butir pada urutan 36–48, menjadi 13 butir terakhir template, dan memuat 52 opsi. Teks pertanyaan pertama dan akhir deskripsi opsi 4-nya diperiksa agar teks yang terpotong terdeteksi.
- Alasan — butir uji task: 13 butir dan 52 deskripsi dalam urutan template, dengan teks lengkap.

## Kriteria penerimaan dan verifikasi

- Asesmen menampilkan 13 butir dengan empat opsi sesuai tabel C.5 dan urutan template aktif, dan review menampilkan deskripsi opsi yang dipilih — **terpenuhi pada fixture mock**. Di Chrome headless, pertanyaan 36–48 menampilkan label kategori, teks pertanyaan, dan empat label opsi yang sama persis dengan fixture, dalam urutan `questionOrder`. Ringkasan menampilkan angka dan deskripsi lengkap opsi yang dipilih untuk ketiga belas butir.
- Deskripsi panjang di lebar ponsel — pada 360×740, setiap butir 36–48 dijawab dengan opsi yang deskripsinya paling panjang (deskripsi terpanjang di kategori ini 259 karakter), dengan klik pada teks deskripsi, bukan pada radio. Opsi terpilih, tidak ada scroll horizontal, dan tidak ada label, judul, atau butir ringkasan yang teksnya terpotong di pengisian maupun ringkasan. Hasil yang sama diperoleh pada 1280×800.
- Perbandingan teks dengan sumber — 13 pertanyaan dan 52 deskripsi C.5 di `src/mocks/respondentInstrument.ts` dibandingkan dengan teks tabel pada draft task INS-06 di Project. Hasilnya 0 selisih.
- `npm run build` — lulus.
- `npm run check:mock` — lulus dengan pesan “Alur mock: validasi akun, pemulihan sesi, profil, attempt, cooldown, hasil dan PDF lulus.”
- Uji browser mode mock (Chrome headless lewat Playwright, 360×740 dan 1280×800) — lulus tanpa error konsol. Alur: mulai asesmen, pengantar “Bagian 5 dari 5 · 13 pertanyaan”, isi 48 butir, ringkasan, lalu kirim sampai halaman hasil. Kelompok radio diberi nama dari judul pertanyaan, dan tidak ada pilihan yang terbawa dari butir sebelumnya.
- Pembaca layar sungguhan (VoiceOver, TalkBack) — belum dijalankan. Lingkungan uji hanya menyediakan Chrome headless.
- Uji terhadap API Go dengan mock dimatikan — belum dijalankan karena backend tidak dijalankan di lingkungan uji ini dan L07 masih terbuka. Teks C.5 dari backend belum dibandingkan dengan tabel sumber.

## Pekerjaan tersisa

- Setelah katalog backend tersedia (L07), bandingkan 13 butir dan 52 deskripsi C.5 dari API dengan tabel sumber, dan ulangi uji teks panjang dengan mock dimatikan.
- Uji dengan pembaca layar sungguhan dan ponsel fisik menjadi bagian RIL-01.
