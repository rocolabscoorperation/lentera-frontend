# INS-04 Tampilkan Kemandirian (ADL) di asesmen web

## Ringkasan

INS-04 menyambungkan kategori Kemandirian (Activities of Daily Living/ADL, tabel C.3) ke alur asesmen web lewat komponen pilihan bersama. Kedelapan butir dan 32 deskripsinya sudah tampil di pengisian dan ringkasan melalui katalog INS-01, komponen ASE-03, dan alur per bagian INS-02, sehingga task ini tidak mengubah kode aplikasi. Perubahannya adalah pemeriksaan otomatis untuk kategori ini dan verifikasi alur di browser. [Task INS-04 di Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4)

Pekerjaan dibuat di branch `feat/ins-04-adl` dari `origin/main` (`c2eee74`), setelah PR INS-03 dan INS-06 digabung.

## Perubahan per file

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan katalog setelah attempt dimuat, serta pemeriksaan jawaban sebelum simpan dan sesudah dimuat ulang.
- Sebelum — untuk kategori ADL, tes hanya memeriksa jumlah butir (8) dan nilai opsi 1–4 bersama seluruh template. Semua butir ADL dijawab dengan nilai yang sama (3).
- Sesudah — tes memeriksa bahwa kategori ini berisi 8 butir pada urutan 19–26, menempati posisi 19–26 template, dan memuat 32 opsi. Teks pertanyaan pertama, akhir pertanyaan terakhir, dan akhir deskripsi opsi 4 butir terakhir diperiksa agar teks yang terpotong terdeteksi. Butir ADL pertama dijawab 1 dan butir terakhir dijawab 4; tes memastikan kedua nilai itu ada di store, di payload `/answers`, dan di attempt yang dimuat ulang, sementara enam butir di antaranya tetap 3.
- Alasan — butir uji task: 8 butir dan 32 deskripsi sesuai urutan template, serta butir pertama dan terakhir dijawab dengan opsi berbeda tanpa saling menimpa.

## Kriteria penerimaan dan verifikasi

- Asesmen menampilkan 8 butir dengan empat opsi sesuai tabel C.3 dan urutan template aktif, dan review menampilkan deskripsi opsi yang dipilih — **terpenuhi pada fixture mock**. Di Chrome headless, pertanyaan 19–26 menampilkan label kategori, teks pertanyaan, dan empat label opsi yang sama persis dengan tabel C.3 pada draft task, dalam urutan template. Butir 18 dan 27 tidak berlabel ADL. Ringkasan menampilkan angka dan deskripsi lengkap opsi yang dipilih untuk kedelapan butir.
- Butir pertama dan terakhir dengan opsi berbeda — butir 19 dijawab opsi 1 dan butir 26 opsi 4 (butir di antaranya memakai opsi dengan deskripsi terpanjang), dengan klik pada teks deskripsi, bukan pada radio. Ringkasan menampilkan “1 …” untuk butir 19 dan “4 …” untuk butir 26 dengan deskripsi yang tepat. “Edit jawaban 19” membuka butir 19 dengan opsi 1 masih terpilih; setelah diganti ke opsi 2 dan “Periksa jawaban”, ringkasan butir 19 berubah menjadi opsi 2 dan butir 26 tidak berubah.
- Deskripsi panjang di lebar ponsel — pada 360×740 tidak ada scroll horizontal dan tidak ada label, judul, atau butir ringkasan yang teksnya terpotong di butir 19–26 maupun di ringkasan (deskripsi terpanjang di kategori ini 254 karakter). Hasil yang sama diperoleh pada 1280×800.
- Perbandingan teks dengan sumber — 8 pertanyaan dan 32 deskripsi C.3 di `src/mocks/respondentInstrument.ts` dibandingkan dengan teks tabel pada draft task INS-04 di Project. Hasilnya 0 selisih.
- `npm run build` — lulus, setelah `npm ci`. Sebelum itu build gagal dengan TS2307 untuk `vue-sonner` dan `geojson` karena `node_modules` lokal belum memuat dependensi yang ditambahkan PR #13 dan #14; ini bukan akibat perubahan task.
- `npm run check:mock` — lulus dengan pesan “Alur mock: validasi akun, pemulihan sesi, profil, attempt, cooldown, hasil dan PDF lulus.”
- Uji browser mode mock (Chrome headless lewat Playwright, 360×740 dan 1280×800) — lulus tanpa error konsol. Alur: masuk, pilih anak dan template, mulai asesmen, pengantar “Bagian 3 dari 5 · 8 pertanyaan”, isi 48 butir, ringkasan, edit butir 19, lalu kirim sampai halaman hasil. Kelompok radio diberi nama dari judul pertanyaan, dan tidak ada pilihan yang terbawa dari butir sebelumnya.
- Tangkapan layar uji browser — tersimpan di `docs/issue-reports/assets/INS-04/`: pengantar bagian, butir 19 (opsi 1), butir 26 (opsi 4), serta ringkasan butir 19–26 sebelum dan sesudah “Edit jawaban 19” pada 360 px dan 1280 px.
- Pembaca layar sungguhan (VoiceOver, TalkBack) — belum dijalankan. Lingkungan uji hanya menyediakan Chrome headless.
- Uji terhadap API Go dengan mock dimatikan — belum dijalankan karena backend tidak dijalankan di lingkungan uji ini dan L07 masih terbuka. Teks C.3 dari backend belum dibandingkan dengan tabel sumber.

## Pekerjaan tersisa

- Setelah katalog backend tersedia (L07), bandingkan 8 butir dan 32 deskripsi C.3 dari API dengan tabel sumber, dan ulangi uji browser dengan mock dimatikan.
- Uji dengan pembaca layar sungguhan dan ponsel fisik menjadi bagian RIL-01.
