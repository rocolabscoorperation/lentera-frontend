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

## Pekerjaan tersisa

Backend `81a638b` menonaktifkan cooldown saat startup dan mengirim `error.details.retryAt` ketika cooldown diaktifkan. Finalisasi produksi masih bergantung pada metodologi. Retry setelah transaksi sukses bergantung pada ketersediaan hasil di GET `/results`. Jawaban yang belum dikirim berada di memori halaman. Verifikasi dengan backend dan PostgreSQL uji belum dijalankan.
