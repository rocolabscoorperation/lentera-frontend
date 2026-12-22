# ASE-02 Validasi navigasi, review, submit, dan cooldown

## Ringkasan

Alur menyimpan satu opsi yang tersedia untuk setiap butir, menghitung progres dari jumlah jawaban, memberi konfirmasi saat meninggalkan pengisian, dan memulihkan jawaban tersimpan dari detail attempt. Pengiriman mengikuti POST jawaban lalu POST finalisasi. Kontrak dibaca dari Go `9816d90`. [Project LENTERA #4](https://github.com/orgs/rocolabscoorperation/projects/4), [L08 cooldown](https://github.com/rocolabscoorperation/lentera-backend/issues/8), [L09 jawaban](https://github.com/rocolabscoorperation/lentera-backend/issues/11), [L10 finalisasi](https://github.com/rocolabscoorperation/lentera-backend/issues/13).

## Perubahan per file

### `src/stores/assessment/assessment.ts`

- Bagian yang diubah — validasi jawaban, pemulihan, dan `submitAssessment()`.
- Sebelum — nilai apa saja bisa dimasukkan, pengiriman selalu mengirim ulang jawaban, dan pemanggilan ganda tidak diblokir oleh store.
- Sesudah — nilai harus masuk skala legacy 1–5 dan terikat pada butir aktif. Store memulihkan jawaban valid dari API dan membatasi pengiriman ke satu request aktif. Retry melewati simpan batch jika jawaban sudah diakui dan belum diedit. Jika finalisasi mungkin sudah berhasil, store mencari hasil milik attempt yang sama dari API.
- Alasan — menjaga jawaban saat terjadi kegagalan parsial serta mengikuti transaksi dan status backend.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — navigasi, pemulihan, pesan cooldown, dan perpindahan hasil.
- Sebelum — peringatan hanya muncul setelah ada jawaban dan layar cooldown tidak memiliki tombol retry. Pengiriman tanpa ID valid dapat membuka daftar hasil.
- Sesudah — navigasi selama pengisian memerlukan konfirmasi. Edit dari review langsung kembali ke review. Tautan dengan ID attempt memuat jawaban yang disimpan. Cooldown memakai waktu backend dalam format lokal dan menyediakan retry. Hasil dibuka melalui ID yang tervalidasi.
- Alasan — mencegah kehilangan isian dan menunjukkan tindakan berikutnya ketika request ditolak.

### `src/components/assessment/AssessmentNavigation.vue`

- Bagian yang diubah — props navigasi.
- Sebelum — komponen memiliki props yang tidak berpengaruh ke langkah berikutnya atau status review.
- Sesudah — tombol memakai status posisi dan keberadaan jawaban dari view. Pemanggil menggunakan aksi ringkasan saat mengedit dari review.
- Alasan — memakai komponen navigasi bersama untuk pengisian biasa dan edit.

### `src/components/assessment/AssessmentProgress.vue`

- Bagian yang diubah — nilai progress bar.
- Sebelum — progres mengikuti posisi halaman dan sudah berisi satu pada awal asesmen.
- Sesudah — progres menampilkan jumlah butir yang dijawab.
- Alasan — progres tetap akurat saat kembali dan mengedit.

### `src/components/assessment/AssessmentReview.vue`

- Bagian yang diubah — tombol edit dan ringkasan jawaban.
- Sebelum — tombol edit menerima aksi saat submit dan label semua tombol identik.
- Sesudah — tombol edit nonaktif selama submit dan nama aksesibel mengikuti nomor pertanyaan. Ringkasan menampilkan deskripsi yang dipilih.
- Alasan — menjaga batch yang sedang dikirim dan memperjelas tindakan edit.

### `src/services/assessment/assessments.ts`

- Bagian yang diubah — `getAttempt()` dan tipe respons finalisasi.
- Sebelum — jawaban tersimpan tidak dapat dibaca dari tipe respons dan hanya `resultId` diasumsikan sebagai ID hasil.
- Sesudah — detail memuat jawaban tersimpan. Respons finalisasi mendukung `id` dari Go dan `resultId`.
- Alasan — menyesuaikan pemulihan dan navigasi dengan bentuk API.

### `src/services/api.ts`

- Bagian yang diubah — normalisasi error.
- Sebelum — cooldown hanya dibaca dari `cooldownUntil` pada 429 dan kode error Go berbungkus tidak terbaca.
- Sesudah — kode dari envelope Go terbaca. `retryAt` yang valid pada 409 atau 429 dan `cooldownUntil` yang tersedia digunakan untuk tampilan. 503 metodologi memberi pesan bahwa jawaban sudah disimpan.
- Alasan — memakai waktu dari backend dan membedakan kegagalan finalisasi yang diketahui.

### `src/mocks/index.ts`

- Bagian yang diubah — penyimpanan dan finalisasi attempt.
- Sebelum — attempt dihapus saat finalisasi sehingga detail yang selesai tidak bisa dibaca.
- Sesudah — mock menyimpan satu jawaban logis per butir, menolak perubahan setelah selesai, dan mengembalikan objek hasil serta status attempt yang selesai.
- Alasan — mendekati semantik simpan dan finalisasi Go dalam pengujian.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — pemeriksaan progres, retry, dan hasil.
- Sebelum — hanya alur submit berhasil yang diuji.
- Sesudah — tes mencakup skor 6 dan ID butir asing, simpan gagal sebelum finalisasi, status 503 setelah simpan, pengiriman serentak, pemulihan, hasil dengan ID cacat yang ditemukan kembali berdasarkan attempt, dan cooldown dengan `retryAt`.
- Alasan — menangkap regresi validasi, retry, dan navigasi.

## Kriteria penerimaan dan verifikasi

- Satu jawaban per butir, progres, pengeditan dan peringatan keluar — aturan jawaban dan progres lulus pada `check:mock`.
- Simpan lalu finalisasi, cegah klik ganda, pertahankan jawaban saat gagal, gunakan ID hasil yang valid — lulus pada uji mock dengan kegagalan yang disuntikkan.
- Cooldown dan pemulihan — waktu uji dari respons dan retry lulus pada mock. Pemulihan hanya mencakup jawaban yang sudah disimpan oleh backend.
- `npm run build` — lulus.
- `npm run check:mock` — lulus.
- Uji DOM aplikasi Vue — progres 0–11, kembali ke pilihan sebelumnya, konfirmasi keluar, edit dari review, dan navigasi ke hasil lulus.
- Uji Chromium — tidak berjalan karena proses browser gagal dibuka akibat pembatasan lingkungan.

## Verifikasi setelah pembaruan basis

Branch ini memuat `origin/main` pada `ef90bbd` dan AKU-01 pada `4152f94`. Service, store, dan DTO mengikuti folder fitur dari FON-01.

- `npm run build` dan `npm run check:mock` — lulus pada branch ini.
- Uji penolakan skor, cooldown berbentuk nested error, simpan 500, finalisasi 503, kirim ganda, pemulihan dan retry tanpa simpan ulang lulus.

## Penyempurnaan tampilan pengisian

Layar pengisian memakai satu panel dengan progres, area baca, dan daftar nomor yang membawa responden langsung ke butir yang ingin dibuka. Di ponsel, daftar nomor bisa dilipat agar pertanyaan langsung terlihat.

### `src/views/assessment/AssessmentIntroView.vue`

- Bagian yang diubah — tata letak pertanyaan, daftar nomor, dan perpindahan fokus.
- Sebelum — progres terpisah dan responden berpindah satu langkah pada satu waktu. Profil komunikasi tampil sebelum pertanyaan pertama kategori.
- Sesudah — daftar nomor menandai posisi aktif dan butir yang sudah dijawab. Memilih nomor atau tombol navigasi memindahkan fokus ke judul butir. Profil komunikasi dapat dibuka di bawah opsi jawaban.
- Alasan — memudahkan responden membaca butir, kembali ke pilihan sebelumnya, dan melengkapi bagian yang terlewat.

### `src/components/assessment/AssessmentProgress.vue`

- Bagian yang diubah — label progres di kepala panel.
- Sebelum — label “Progres asesmen” tampil di atas kolom pengisian.
- Sesudah — “Terjawab” menjelaskan arti jumlah di sebelah judul asesmen dan tetap terlihat di ringkasan.
- Alasan — membedakan jumlah jawaban dari posisi butir saat ini.

### `src/components/assessment/AssessmentQuestion.vue`

- Bagian yang diubah — susunan posisi, kategori, dan teks butir.
- Sebelum — posisi ditulis kapital dan kategori diberi satu baris terpisah dengan huruf miring.
- Sesudah — posisi dan kategori dapat berbagi satu baris. Judul butir mendapat fokus saat responden berpindah.
- Alasan — memprioritaskan teks pertanyaan dan memperjelas perpindahan untuk pengguna keyboard.

### `src/components/assessment/AnswerScale.vue`

- Bagian yang diubah — daftar radio, label baris, dan penanda pilihan.
- Sebelum — setiap pilihan memakai kotak dengan jarak dan batas tersendiri.
- Sesudah — pilihan memakai satu daftar dengan pemisah. Nilai, deskripsi, dan radio sejajar. Baris terpilih dan fokus keyboard memiliki penanda yang terlihat.
- Alasan — memudahkan perbandingan deskripsi dan menjaga seluruh baris bisa disentuh.

### `src/components/assessment/AssessmentNavigation.vue`

- Bagian yang diubah — tindakan utama saat mendekati ringkasan.
- Sebelum — tombol ringkasan tampil di butir terakhir atau ketika mengedit dari ringkasan.
- Sesudah — tombol ringkasan tersedia setelah seluruh butir terjawab. Jika butir terakhir dijawab lebih awal, tindakan utama mengarah ke butir pertama yang kosong.
- Alasan — memberi langkah berikutnya yang sesuai dengan status jawaban ketika berpindah lewat daftar nomor.

### `src/components/assessment/AssessmentReview.vue`

- Bagian yang diubah — susunan daftar tinjauan dan tombol edit.
- Sebelum — ringkasan menumpuk kartu terpisah bagi setiap butir.
- Sesudah — daftar bernomor menempatkan pertanyaan, deskripsi terpilih, dan tombol Edit pada baris yang sama.
- Alasan — mempercepat pemeriksaan jawaban sebelum mengirim.

### Kriteria penerimaan dan verifikasi tampilan

- Tampilan responsif — Chrome menampilkan daftar nomor terbuka pada lebar 1440 px dan terlipat pada lebar 390 px. Kedua viewport tidak mengalami luapan horizontal.
- Progres dan navigasi — Chrome memverifikasi 11 butir dengan empat opsi per butir, progres berdasarkan jawaban, lompatan dari butir terakhir ke butir kosong, pemindahan fokus, dan pemilihan radio dengan keyboard.
- Profil dan ringkasan — pilihan Kombinasi dan rincian tetap tersedia saat butir dibuka kembali. Kedua viewport berhasil mengedit jawaban dari ringkasan dan mengirim ke halaman hasil mock.
- `npm run build` dan `npm run check:mock` — lulus pada worktree INS-02 yang memuat komponen opsi per butir.

## Pekerjaan tersisa

Backend `81a638b` menonaktifkan cooldown saat startup dan mengirim `error.details.retryAt` ketika cooldown diaktifkan. Finalisasi produksi masih bergantung pada metodologi. Retry setelah transaksi sukses bergantung pada ketersediaan hasil di GET `/results`. Jawaban yang belum dikirim berada di memori halaman. Verifikasi dengan backend dan PostgreSQL uji belum dijalankan.
