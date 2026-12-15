# Backlog GitHub Project LENTERA

Target [LENTERA Frontend, Project #4](https://github.com/orgs/rocolabscoorperation/projects/4). Setiap task memiliki satu penanggung jawab, field Modul, dan status awal Todo.

Acuan modul adalah LENTERA FRONTEND IMPLEMENTATION. Acuan final butir, skala 1–4, dan deskripsi pilihan adalah Instrumen Rekomendasi Penentuan Keputusan Versi Responden (WEB DEVELOPER). Kedua dokumen tersedia di folder `references`.

Tim frontend mengintegrasikan instrumen yang disediakan pemiliknya ke web. Kriteria penerimaan instrumen menguji tampilan dan alur jawaban berdasarkan sumber tersebut.

Bagian **Panduan implementasi** memberi titik awal, acuan, batas, dan skenario uji untuk setiap task. Gunakan `AGENTS.md` untuk aturan kerja, pemeriksaan, dan laporan per issue.

Jalankan `python3 scripts/import-lentera-project.py` untuk memeriksa backlog secara lokal. Tambahkan `--apply` untuk mengimpor ke Project dengan GitHub CLI yang sudah login dan memiliki akses tulis Project. Skrip membuat draft di Project privat, memeriksa duplikat, mengatur Modul dan Todo, lalu memverifikasi assignment.

## [FON-01] Integrasikan frontend dengan API lentera-backend

- Modul **Fondasi**
- Penanggung jawab **@akangromeo**
- Dependensi —

Sambungkan `src/services`, `src/types`, dan Axios ke API Go + Fiber di `rocolabscoorperation/lentera-backend`. Gunakan router dan OpenAPI backend sebagai acuan pemetaan endpoint dan DTO. Koordinasikan perubahan melalui [L01 fondasi API](https://github.com/rocolabscoorperation/lentera-backend/issues/1) dan [L15 QA integrasi](https://github.com/rocolabscoorperation/lentera-backend/issues/17).

### Kriteria penerimaan

- [ ] Verifikasi autentikasi, profil, anak, asesmen, hasil, sekolah, dan PDF terhadap contoh respons nyata. Catat ID string/angka, nullability, format tanggal, dan bentuk error.
- [ ] Selaraskan pembacaan respons JSON berbungkus `data`, token `accessToken`, serta pemuatan pertanyaan sesuai rute dan payload backend. Pertahankan penanganan respons kosong dan PDF sesuai kontrak masing-masing.
- [ ] Atur `VITE_API_BASE_URL` dan normalisasi error di service terpusat. Verifikasi dari web dengan mock dimatikan dan backend berjalan. DSS, otorisasi data, dan PostgreSQL berada di backend.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/api.ts`, service domain di `src/services/`, tipe di `src/types/`, dan `src/mocks/index.ts`.
- **Acuan** [router Fiber](https://github.com/rocolabscoorperation/lentera-backend/blob/main/internal/delivery/http/router.go) dan `/openapi.json` dari backend yang berjalan. Catat commit backend yang diperiksa, rute, contoh respons tersanitasi, tipe ID, dan kode error untuk diteruskan ke task modul.
- **Batas** Tangani transport bersama dan pemetaan kontrak. Serahkan perilaku form, router, dan layar domain kepada task modul. Selaraskan mock transport dan kontrak bersama dengan pemakaiannya.
- **Uji** Dengan mock dimatikan, periksa login (`data.accessToken`), satu GET terautentikasi, error JSON, respons 204, dan respons PDF. Tegaskan bahwa JSON dibuka sesuai envelope, 204 tidak dipaksa dibaca sebagai JSON, dan PDF tetap berupa blob. Catat rute yang belum tersedia.

## [AKU-01] Integrasikan daftar, masuk, dan sesi pengguna

- Modul **Akun**
- Penanggung jawab **@Boy-Brahmanda03**
- Dependensi FON-01

Selesaikan integrasi `services/auth.ts`, store autentikasi, form, dan guard router.

### Kriteria penerimaan

- [ ] Pendaftaran dan masuk mengikuti kontrak akun berbasis nomor telepon. Pulihkan sesi dari endpoint pengguna dan kosongkan sesi saat logout atau 401.
- [ ] Route privat mengarahkan pengguna ke login dan kembali ke tujuan yang valid setelah berhasil masuk. Form menangani validasi, status menunggu, dan error API.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/auth.ts`, `src/stores/auth.ts`, `src/router/index.ts`, `src/views/auth/LoginView.vue`, dan `src/views/auth/RegisterView.vue`.
- **Acuan** Pemetaan FON-01 dan [L02 akun dan sesi](https://github.com/rocolabscoorperation/lentera-backend/issues/3) untuk register, login, `/auth/me`, dan logout. Periksa bentuk profil, token, serta perilaku sesi aktual.
- **Batas** Tangani form, penyimpanan sesi, dan navigasi pengguna. Gunakan klien bersama dari FON-01. Tujuan setelah login harus rute internal yang valid.
- **Uji** Daftarkan akun uji, masuk, muat ulang rute privat, lalu logout. Sesi yang valid pulih, permintaan tanpa izin mengarahkan ke login, dan token ditolak mengosongkan sesi. Coba kredensial salah dan pastikan form tetap bisa dipakai.

## [PRO-01] Selesaikan profil orang tua

- Modul **Profil**
- Penanggung jawab **@Boy-Brahmanda03**
- Dependensi FON-01, AKU-01

Selaraskan tampilan dan perubahan profil di `ParentProfileView`, form, dan service profil.

### Kriteria penerimaan

- [ ] Form memuat dan menyimpan nama, tanggal lahir, jenis kelamin, alamat, dan koordinat sesuai DTO. Usia diturunkan dari tanggal lahir dan nomor telepon berasal dari akun.
- [ ] Geolokasi bersifat opsional sesuai kontrak. Alamat dapat diisi manual dan penolakan izin ditangani. Field yang disimpan mengikuti DTO yang disepakati.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/views/profile/ParentProfileView.vue`, `src/components/profile/ParentProfileForm.vue`, `src/stores/parent.ts`, `src/services/parent.ts`, dan `src/types/parent.ts`.
- **Acuan** GET dan PUT `/parents/me` dari FON-01 dan [L03 profil orang tua](https://github.com/rocolabscoorperation/lentera-backend/issues/6). Cek nilai opsional, format tanggal, dan field koordinat yang diterima.
- **Batas** Tangani profil orang tua. Baca nomor telepon dari sesi dan turunkan usia dari tanggal lahir di UI. Simpan field yang didukung DTO.
- **Uji** Buka profil kosong dan profil terisi. Tolak izin lokasi, isi alamat manual, simpan, lalu muat ulang. Alamat tersimpan, usia tampil dari tanggal lahir, dan kegagalan simpan menyisakan input untuk dicoba lagi.

## [PRO-02] Kelola profil banyak anak dan pemilihan anak

- Modul **Profil**
- Penanggung jawab **@Boy-Brahmanda03**
- Dependensi FON-01, AKU-01

Selesaikan daftar anak, tambah, edit, dan pilih anak untuk asesmen melalui store serta service yang ada.

### Kriteria penerimaan

- [ ] Akun dapat mengelola lebih dari satu anak dan memilih anak yang tepat. Tampilkan usia dari tanggal lahir. Payload anak mengikuti field profil yang tersedia dalam API.
- [ ] Tangani daftar kosong, kegagalan simpan, dan penolakan akses terhadap child ID di luar akun.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/views/profile/ChildrenView.vue`, `src/components/profile/ChildForm.vue`, `src/stores/children.ts`, dan `src/services/children.ts`. Telusuri perpindahan dari `src/views/assessment/AssessmentView.vue`.
- **Acuan** `/children` dan `/children/:id` dari FON-01 serta [L04 profil anak dan kepemilikan](https://github.com/rocolabscoorperation/lentera-backend/issues/10).
- **Batas** Tangani daftar, tambah, edit, dan pengiriman ID anak terpilih ke alur asesmen. Pembuatan attempt berada di ASE-01 dan kepemilikan anak ditegakkan oleh backend.
- **Uji** Mulai dari daftar kosong, tambah dua anak, edit satu, lalu pilih anak lainnya. ID yang diteruskan harus milik anak yang dipilih. Gunakan dua akun uji untuk memastikan ID anak akun lain menghasilkan state akses gagal tanpa menampilkan datanya.

## [ASE-01] Selesaikan pemilihan anak, template, dan awal asesmen

- Modul **Asesmen**
- Penanggung jawab **@Boy-Brahmanda03**
- Dependensi FON-01, PRO-02, INS-01

Sambungkan daftar template aktif, pengantar, dan pembuatan attempt di `AssessmentIntroView`, `AssessmentView`, dan service asesmen.

### Kriteria penerimaan

- [ ] Pengantar menampilkan petunjuk dari versi instrumen yang dipilih, lalu memulai attempt untuk anak dan template yang benar.
- [ ] Pertanyaan mengikuti urutan API. Tangani template atau daftar pertanyaan kosong, request gagal, serta akses langsung ke tautan pengantar.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/views/assessment/AssessmentView.vue`, `src/views/assessment/AssessmentIntroView.vue`, `src/stores/assessment.ts`, dan `src/services/assessments.ts`.
- **Acuan** FON-01 dan INS-01 untuk sumber pertanyaan. Cocokkan GET `/assessments` dan POST `/assessments/:id/start` dengan [L06 template](https://github.com/rocolabscoorperation/lentera-backend/issues/4) serta [L09 attempt](https://github.com/rocolabscoorperation/lentera-backend/issues/11).
- **Batas** Kerjakan pemilihan hingga attempt berhasil dimulai. Pakai ID anak dari PRO-02 dan template dari INS-01. Navigasi setelah mulai, review, serta submit berada di ASE-02 dan ASE-03.
- **Uji** Pilih anak kedua dan template aktif, lalu cek request mulai membawa kedua ID yang dipilih. Coba deep link valid, ID tidak valid, template kosong, dan request gagal. Halaman memberi tindakan yang jelas dan hanya membuka pengisian setelah attempt berhasil.

## [ASE-02] Validasi navigasi, review, submit, dan cooldown

- Modul **Asesmen**
- Penanggung jawab **@Boy-Brahmanda03**
- Dependensi ASE-01, ASE-03

Selesaikan alur di store dan view asesmen dari pengisian hingga hasil backend.

### Kriteria penerimaan

- [ ] Satu jawaban valid per butir, progres akurat, pilihan tetap saat kembali atau mengedit dari review, dan pengguna diperingatkan sebelum meninggalkan pengisian aktif.
- [ ] Kirim jawaban lalu finalisasi attempt sesuai kontrak. Cegah klik ganda, uji kegagalan parsial dan retry sesuai semantik backend, lalu arahkan ke `resultId` yang valid.
- [ ] Tampilkan waktu cooldown dari backend dengan format lokal dan uji percobaan ulang. Selaraskan pemulihan attempt dengan kemampuan API.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/stores/assessment.ts`, `src/views/assessment/AssessmentIntroView.vue`, `src/components/assessment/AssessmentNavigation.vue`, dan `src/services/assessments.ts`.
- **Acuan** [L08 cooldown](https://github.com/rocolabscoorperation/lentera-backend/issues/8), [L09 simpan jawaban](https://github.com/rocolabscoorperation/lentera-backend/issues/11), dan [L10 finalisasi](https://github.com/rocolabscoorperation/lentera-backend/issues/13). Konfirmasi bentuk error, waktu coba ulang, status attempt, dan respons hasil pada backend yang dipakai.
- **Batas** Kelola progres, perpindahan, submit, dan pemulihan sesuai kontrak. Pakai komponen pilihan/review dari ASE-03. Jika integrasi menemukan aturan retry atau cooldown yang belum didefinisikan, catat kondisi dan bukti untuk issue backend terkait.
- **Uji** Jawab, kembali, edit dari review, lalu klik submit dua kali. Coba kegagalan simpan jawaban dan kegagalan finalisasi setelah jawaban tersimpan. Pilihan tetap tersedia, UI mencegah submit serentak, dan hasil hanya dibuka dengan ID yang valid. Uji cooldown dengan waktu dari backend.

## [ASE-03] Tampilkan deskripsi opsi di pengisian dan review

- Modul **Asesmen**
- Penanggung jawab **@akangromeo**
- Dependensi INS-01

Ganti skala statis pada `AnswerScale`, lalu hubungkan opsi dari DTO pertanyaan ke `AssessmentQuestion` dan `AssessmentReview`.

### Kriteria penerimaan

- [ ] Tampilkan skor 1–4 dan teks lengkap tiap opsi dari butir aktif. Radio dapat dipilih melalui seluruh label, fokus terlihat, dan teks terbaca pada ponsel serta lewat pembaca layar.
- [ ] Review menampilkan skor dan deskripsi pilihan yang sama. Setelah diedit, pilihan dan ringkasan diperbarui. Opsi khusus Regulasi Emosi memakai deskripsi durasi dari tabel instrumen.
- [ ] Validasi pilihan terhadap opsi butir dan versi template. Tangani opsi API yang hilang atau cacat dengan pesan yang dapat ditindaklanjuti.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/components/assessment/AnswerScale.vue`, `AssessmentQuestion.vue` dan `AssessmentReview.vue` di folder yang sama, serta `src/types/assessment.ts`.
- **Acuan** DTO dan fixture versi responden dari INS-01. Gunakan daftar opsi untuk butir aktif, termasuk teks durasi pada Regulasi Emosi.
- **Batas** Kerjakan satu komponen pilihan dan satu pola review yang dipakai semua kategori. Serahkan urutan halaman dan submit attempt kepada ASE-02.
- **Uji** Pilih opsi melalui klik label dan keyboard pada satu butir biasa dan butir durasi. Di review, skor serta deskripsi harus sama dengan pilihan. Ubah jawaban, lalu uji data opsi kosong atau rusak; UI memberi pesan dan tidak menyimpan nilai di luar opsi butir.

## [INS-01] Integrasikan template instrumen versi responden dan opsi skala 1–4

- Modul **Instrumen**
- Penanggung jawab **@akangromeo**
- Dependensi FON-01

Hubungkan frontend ke template instrumen versi responden yang disediakan `lentera-backend`. Selaraskan kontrak `questionId`, kategori, urutan, versi template, serta skor dan deskripsi tiap opsi dengan [L05 kontrak instrumen](https://github.com/rocolabscoorperation/lentera-backend/issues/2), [L06 template asesmen](https://github.com/rocolabscoorperation/lentera-backend/issues/4), dan [L07 katalog butir](https://github.com/rocolabscoorperation/lentera-backend/issues/7).

### Kriteria penerimaan

- [ ] Web memuat 48 butir untuk versi responden dan menerima satu jawaban wajib dari empat opsi per butir. Identitas responden dan profil cara komunikasi dipetakan ke data pendukung sesuai kontrak. Profil cara komunikasi berada di luar skor.
- [ ] Frontend menggunakan versi template dari API serta menyelaraskan mock, DTO, validasi, dan payload dengan skala 1–4. Untuk percobaan lama, ikuti versi dan interpretasi yang diberikan backend.
- [ ] Catat selisih skala 1–5 di dokumen implementasi dan rujukan nomor Regulasi Emosi di petunjuk sebagai catatan sumber. Gunakan skala, teks, dan urutan dari tabel instrumen yang telah disediakan.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/types/assessment.ts`, `src/services/assessments.ts`, dan `src/mocks/index.ts`. Jika fixture berubah, sesuaikan ekspektasi terkait di `scripts/check-mock-flow.mjs`.
- **Acuan** Hasil pemetaan FON-01, kontrak L05–L07, serta dokumen Instrumen Versi Responden di `references/`. Catat sumber kategori, versi, urutan, dan deskripsi per opsi pada payload backend yang diuji.
- **Batas** Sediakan pemetaan data template bersama untuk ASE-01, ASE-03, dan kategori instrumen. Isi dan urutan mengikuti sumber yang disediakan. Jika API dan tabel berbeda, dokumentasikan selisih untuk pemilik instrumen.
- **Uji** Dengan fixture dan API yang tersedia, cek 48 butir, 192 deskripsi, empat opsi per butir, urutan stabil, dan profil komunikasi di luar skor. Bila backend menyediakan attempt lama, cek bahwa UI mengikuti versi asalnya.

## [INS-02] Tampilkan Komunikasi dan Interaksi Sosial di asesmen web

- Modul **Instrumen**
- Penanggung jawab **@Boy-Brahmanda03**
- Dependensi INS-01, ASE-03

Sambungkan kategori Komunikasi dan Interaksi Sosial dari template ke alur asesmen web melalui komponen pilihan bersama. Gunakan 11 butir dan 44 deskripsi yang disediakan.

### Kriteria penerimaan

- [ ] Asesmen menampilkan 11 butir dengan empat opsi sesuai tabel C.1. Review menampilkan deskripsi opsi yang dipilih.
- [ ] Tampilkan profil cara komunikasi sebagai data pendukung di luar skor, dengan pilihan Lisan, Gestur, Gambar/kartu, Tulisan, AAC, dan Kombinasi serta isian rincian sesuai sumber.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/types/assessment.ts` dan `src/components/assessment/AssessmentQuestion.vue`. Telusuri lokasi data pendukung melalui alur profil atau asesmen sesuai pemetaan INS-01.
- **Acuan** Tabel C.1 di bawah, data template INS-01, dan komponen bersama ASE-03. Gunakan tempat penyimpanan profil komunikasi yang didukung kontrak.
- **Batas** Sambungkan kategori dan data pendukung melalui komponen bersama. Profil komunikasi tetap di luar payload jawaban berskor. Catat gap bila kontrak belum menyediakan tempat untuk menyimpan data pendukung.
- **Uji** Cek 11 butir dan 44 deskripsi pada kategori, pilih satu opsi dan verifikasi review, lalu uji metode komunikasi dan isian rincian. Mengubah profil komunikasi tidak mengubah jawaban berskor.

### Pertanyaan dan deskripsi opsi dari instrumen

#### Butir 1

Bagaimana kemampuan anak dalam menoleh ke arah asal suara ketika namanya dipanggil?

- **1** Anak belum menoleh ketika namanya dipanggil, meskipun kepalanya sudah diarahkan ke sumber suara
- **2** Anak baru menoleh ke asal suara bila kepala/dagunya diarahkan langsung dengan tangan
- **3** Anak menoleh setelah diberi bantuan ringan, misalnya namanya dipanggil berulang kali, bahunya ditepuk, atau orang tua melambaikan tangan
- **4** Anak langsung menoleh ke arah sumber suara hanya dengan dipanggil namanya satu kali

#### Butir 2

Bagaimana kemampuan anak dalam melaksanakan instruksi satu langkah, misalnya "duduk"?

- **1** Anak belum melaksanakan instruksi, meskipun sudah dituntun, anak malah menolak, berlari, atau tidak merespons sama sekali
- **2** Anak baru melaksanakan instruksi bila dibantu secara fisik, misalnya dituntun ke kursi atau didudukkan langsung oleh orang tua
- **3** Anak melaksanakan instruksi setelah diberi bantuan ringan, misalnya instruksi diulang, ditunjukkan kursinya, kursinya ditepuk, atau diberi contoh gerakan duduk
- **4** Anak langsung melaksanakan instruksi hanya dengan diberi perintah lisan satu kali, tanpa isyarat apa pun

#### Butir 3

Bagaimana kemampuan anak dalam menyampaikan keinginan melalui cara komunikasinya?

- **1** Anak belum menyampaikan keinginan dengan cara apa pun, meskipun sudah dibantu. Anak menangis, tantrum, atau diam saja
- **2** Anak baru menyampaikan keinginan bila dibantu secara fisik, misalnya tangannya dituntun untuk menunjuk, memberikan kartu gambar, atau menekan tombol alat bantu komunikasi
- **3** Anak menyampaikan keinginan setelah diberi bantuan ringan, misalnya ditanya "mau apa?", diberi pilihan benda, diberi contoh kata, atau dipancing dengan suku kata awal ("ma…" untuk "makan")
- **4** Anak menyampaikan keinginan atas inisiatif sendiri, tanpa ditanya atau dibantu, dengan cara komunikasinya, misalnya kata, isyarat, menunjuk, gambar, atau alat bantu

#### Butir 4

Bagaimana kemampuan anak dalam menyampaikan penolakan secara jelas melalui cara komunikasinya?

- **1** Anak belum menyampaikan penolakan secara jelas, meskipun sudah dibantu. Saat tidak mau, anak menangis, tantrum, berteriak, memukul, melempar benda, atau lari menghindar
- **2** Anak baru menyampaikan penolakan bila dibantu secara fisik, misalnya tangannya dituntun untuk mendorong benda menjauh, kepalanya dibantu menggeleng, atau tangannya diarahkan ke kartu/tombol "tidak"
- **3** Anak menyampaikan penolakan setelah diberi bantuan ringan, misalnya ditanya "mau atau tidak?", diberi contoh menggeleng atau mengucapkan "tidak", ditunjukkan kartu "tidak", atau dipancing dengan suku kata awal ("ti…")
- **4** Anak menyampaikan penolakan atas inisiatif sendiri dengan cara yang jelas, misalnya mengatakan "tidak/nggak mau", menggeleng, mendorong benda pelan, atau memakai kartu/alat bantu, tanpa ditanya atau dibantu

#### Butir 5

Bagaimana kemampuan anak dalam menyampaikan pesan secara konsisten sehingga dapat dipahami oleh orang di luar lingkungan terdekatnya?

- **1** Pesan anak belum dapat dipahami oleh orang di luar lingkungan terdekat, meskipun sudah dibantu dijelaskan oleh orang tua
- **2** Pesan anak baru dapat dipahami orang lain bila orang tua menerjemahkan atau menjelaskan sepenuhnya, misalnya "maksudnya dia minta minum"
- **3** Pesan anak dapat dipahami orang lain dengan sedikit bantuan, misalnya anak diminta mengulang, orang tua memberi petunjuk singkat, atau orang lain perlu melihat situasi/benda yang dimaksud
- **4** Pesan anak langsung dapat dipahami oleh orang di luar lingkungan terdekat, misalnya guru, tetangga, atau kerabat yang jarang bertemu, tanpa perlu diterjemahkan atau dijelaskan orang tua

#### Butir 6

Bagaimana kemampuan anak dalam meminta bantuan ketika mengalami kesulitan, misalnya saat tidak dapat membuka kemasan?

- **1** Anak belum meminta bantuan meskipun sudah dibantu. Saat kesulitan, anak menyerah dan meninggalkan benda, menangis, tantrum, menggigit atau membanting kemasan tanpa melibatkan orang lain
- **2** Anak baru meminta bantuan bila dibantu secara fisik, misalnya tangannya dituntun untuk memberikan kemasan ke orang tua, menyentuh tangan orang tua, atau menekan kartu/tombol "tolong"
- **3** Anak meminta bantuan setelah diberi bantuan ringan, misalnya orang tua mendekat dan bertanya "perlu dibantu?", mengulurkan tangan, memberi contoh ucapan "tolong", atau memancing dengan suku kata awal ("to…")
- **4** Anak meminta bantuan atas inisiatif sendiri, misalnya mendatangi orang tua sambil menyodorkan kemasan, mengatakan "tolong/buka", memberi isyarat, atau memakai kartu/alat bantu, tanpa ditanya atau dibantu

#### Butir 7

Bagaimana kemampuan anak dalam meminta orang lain mengulangi informasi ketika belum memahami instruksi?

- **1** Anak belum meminta pengulangan meskipun sudah dibantu. Saat tidak paham, anak diam saja, pergi, melakukan hal yang salah, atau menebak-nebak
- **2** Anak baru meminta pengulangan bila dibantu secara fisik, misalnya tangannya dituntun untuk menyentuh lengan orang tua atau menekan kartu/tombol "ulangi"
- **3** Anak meminta pengulangan setelah diberi bantuan ringan, misalnya ditanya "sudah paham?" atau "mau diulang?", diberi contoh ucapan "apa?", atau dipancing dengan suku kata awal ("u…" untuk "ulang")
- **4** Anak meminta pengulangan atas inisiatif sendiri, misalnya mengatakan "apa?", "hah?", "ulang", atau "nggak ngerti", memberi isyarat, atau memakai kartu/alat bantu, tanpa ditanya atau dibantu

#### Butir 8

Bagaimana kemampuan anak dalam memberikan respons ketika disapa oleh orang lain?

- **1** Anak belum merespons sapaan meskipun sudah dibantu. Anak diam saja, tidak melihat orang yang menyapa, berpaling, bersembunyi, atau pergi
- **2** Anak baru merespons sapaan bila dibantu secara fisik, misalnya tangannya digerakkan untuk melambai, diarahkan untuk salim, atau tubuhnya dihadapkan ke orang yang menyapa
- **3** Anak merespons sapaan setelah diberi bantuan ringan, misalnya diingatkan "ayo, dadah", diberi contoh melambai oleh orang tua, sapaan diulang, atau orang yang menyapa mendekat dan masuk ke bidang pandangnya
- **4** Anak langsung merespons sapaan atas inisiatif sendiri, misalnya melambai, mengucapkan "hai/halo", tersenyum sambil melihat orang yang menyapa, salim, atau tos, tanpa diingatkan atau dibantu

#### Butir 9

Bagaimana kemampuan anak dalam menunjukkan respons ketika orang lain mengajaknya melakukan suatu aktivitas?

- **1** Anak belum merespons ajakan meskipun sudah dibantu. Anak tetap asyik dengan kegiatannya sendiri, tidak melihat orang yang mengajak, berpaling, atau pergi
- **2** Anak baru merespons ajakan bila dibantu secara fisik, misalnya dituntun ke tempat aktivitas, tangannya dipegang dan diarahkan ke benda/mainan, atau tubuhnya dihadapkan ke orang yang mengajak
- **3** Anak merespons ajakan setelah diberi bantuan ringan, misalnya ajakan diulang, ditunjukkan benda atau mainan yang akan dipakai, diberi contoh memulai aktivitas, atau orang yang mengajak mendekat dan masuk ke bidang pandangnya
- **4** Anak langsung merespons ajakan atas inisiatif sendiri, misalnya mendekat, ikut bergabung, mengangguk, mengatakan "ayo/mau", atau menolak dengan jelas, tanpa perlu diulang atau dibantu

#### Butir 10

Bagaimana kemampuan anak dalam bergabung dalam kegiatan kelompok, misalnya bermain bersama?

- **1** Anak belum bergabung dalam kegiatan kelompok meskipun sudah dibantu. Anak bermain sendiri, menjauh, menangis, menolak didekatkan, atau langsung pergi saat dibawa ke kelompok
- **2** Anak baru bergabung bila dibantu secara fisik, misalnya dituntun masuk ke kelompok dan terus didampingi sambil dipegang selama kegiatan
- **3** Anak bergabung setelah diberi bantuan ringan, misalnya diajak dan ditunjukkan kelompoknya, diberi mainan/peran tertentu, diberi contoh cara ikut bermain, atau didampingi dari dekat tanpa dipegang
- **4** Anak bergabung atas inisiatif sendiri, misalnya mendekati kelompok, ikut bermain, mengikuti giliran atau aturan sederhana, tanpa diajak atau didampingi

#### Butir 11

Bagaimana kemampuan anak dalam mengikuti aturan dalam kegiatan bersama?

- **1** Anak belum mengikuti aturan meskipun sudah dibantu. Anak merebut mainan, tidak mau menunggu giliran, keluar dari kegiatan, memaksakan cara bermainnya sendiri, atau tantrum saat diminta mengikuti aturan
- **2** Anak baru mengikuti aturan bila dibantu secara fisik, misalnya dipegang agar tetap menunggu giliran, tangannya dituntun untuk memberikan mainan ke teman, atau dibimbing langsung di setiap langkah permainan
- **3** Anak mengikuti aturan setelah diberi bantuan ringan, misalnya diingatkan "tunggu giliran ya", diberi isyarat atau contoh, ditunjukkan kartu gambar/jadwal giliran, atau dipakaikan penanda waktu
- **4** Anak mengikuti aturan atas kesadaran sendiri, misalnya menunggu giliran, bergantian memakai mainan, tetap di tempat yang ditentukan, atau mengikuti langkah permainan sederhana, tanpa diingatkan atau dibantu

## [INS-03] Tampilkan Regulasi Emosi di asesmen web

- Modul **Instrumen**
- Penanggung jawab **@akangromeo**
- Dependensi INS-01, ASE-03

Sambungkan kategori Regulasi Emosi dari template ke alur asesmen web melalui komponen pilihan bersama. Gunakan 7 butir dan 28 deskripsi yang disediakan.

### Kriteria penerimaan

- [ ] Asesmen menampilkan 7 butir dengan empat opsi sesuai tabel C.2. Review menampilkan deskripsi opsi yang dipilih.
- [ ] Pada pertanyaan kembali tenang setelah tantrum, tampilkan empat deskripsi durasi yang disediakan pada baris 7 tabel dan gunakan ID pertanyaan dari template API untuk menyimpan pilihan.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/components/assessment/AssessmentQuestion.vue` dan `AssessmentReview.vue` di folder yang sama, serta pemetaan template di `src/services/assessments.ts`.
- **Acuan** Tabel C.2 di bawah dan opsi dari INS-01. Identifikasi butir durasi dari data pertanyaan dan ID template.
- **Batas** Pakai komponen bersama ASE-03. Empat durasi berasal dari opsi butir yang disediakan, dengan nilai dan ID mengikuti template.
- **Uji** Cek 7 butir dan 28 deskripsi. Pilih satu opsi durasi, buka review, lalu ubah pilihannya. Review dan payload harus mengikuti deskripsi, nilai, dan ID pilihan terbaru.

### Pertanyaan dan deskripsi opsi dari instrumen

#### Butir 1

Bagaimana kemampuan anak dalam menunjukkan perasaannya lewat ekspresi yang sesuai dengan situasinya?

- **1** Anak belum menunjukkan ekspresi yang sesuai situasi meskipun sudah dibantu. Wajah anak datar di hampir semua situasi, atau ekspresinya tidak cocok, misalnya anak malah tertawa saat terjatuh dan kesakitan, atau marah besar saat ditawari hal yang disukai
- **2** Ekspresi yang sesuai baru muncul bila orang tua mencontohkan secara langsung lalu anak menirukannya, misalnya orang tua memperagakan wajah senang sambil berkata "senang!" dan anak ikut tersenyum
- **3** Ekspresi yang sesuai muncul setelah diberi petunjuk ringan, misalnya anak ditanya "kamu senang ya?", ditunjukkan kartu gambar emosi, atau diingatkan tentang situasinya ("kuenya enak ya")
- **4** Anak menunjukkan ekspresi yang sesuai situasi secara spontan, misalnya tersenyum atau tertawa saat senang, cemberut atau menangis saat sedih atau sakit, dan terlihat kesal saat keinginannya tidak terpenuhi, tanpa dicontohkan atau dipancing

#### Butir 2

Bagaimana kemampuan anak dalam menyebutkan nama emosi yang tepat pada sebuah gambar?

- **1** Anak belum menyebutkan nama emosi yang tepat meskipun sudah dibantu. Anak malah diam, menjawab salah, menirukan pertanyaan, atau menyebutkan hal lain yang ada di gambar (misalnya "orang", "mata")
- **2** Anak baru menyebutkan nama emosi bila orang tua mengucapkan jawabannya lebih dulu lalu anak menirukan, misalnya orang tua berkata "sedih" dan anak ikut berkata "sedih"
- **3** Anak menyebutkan nama emosi setelah diberi bantuan ringan, misalnya dipancing dengan suku kata awal ("se…"), diberi pilihan ("senang atau sedih?"), atau diberi petunjuk tentang gambar ("lihat, dia menangis")
- **4** Anak langsung menyebutkan nama emosi yang tepat ketika ditanya "ini perasaannya apa?", tanpa perlu dicontohkan, dipancing, atau diberi pilihan

#### Butir 3

Bagaimana kemampuan anak dalam berpindah ke kegiatan berikutnya setelah diberi instruksi?

- **1** Anak belum mampu berpindah kegiatan, meskipun sudah dibantu. Anak tetap bertahan pada kegiatannya, atau baru mau pindah setelah tantrum, menangis keras dalam waktu lama, menjatuhkan diri, memukul, membanting benda, atau kabur
- **2** Anak baru berpindah kegiatan bila dibantu secara fisik, misalnya dituntun, digendong, atau mainannya diambil sambil anak diarahkan ke kegiatan berikutnya
- **3** Anak berpindah kegiatan setelah diberi bantuan ringan, misalnya diberi peringatan sebelumnya ("5 menit lagi ya"), hitung mundur, timer, ditunjukkan jadwal bergambar, diberi benda dari kegiatan berikutnya, atau instruksinya diulang
- **4** Anak langsung berpindah ke kegiatan berikutnya setelah diberi instruksi satu kali, tanpa penolakan berlebihan dan tanpa bantuan lain

#### Butir 4

Bagaimana kemampuan anak dalam menerima perubahan jadwal yang diberitahukan lebih dulu?

- **1** Anak belum mampu menerima perubahan jadwal meskipun sudah diberi tahu dan dibantu. Anak tantrum, menangis lama, menyakiti diri, terus menuntut jadwal semula, atau gerakan berulangnya (misalnya mengepak tangan, bergoyang) meningkat tajam
- **2** Anak baru dapat menerima perubahan bila didampingi dan ditenangkan secara langsung terus-menerus, misalnya dipeluk, dipangku, atau dipegang tangannya sambil ditenangkan sampai mau menjalani jadwal baru
- **3** Anak menerima perubahan setelah diberi bantuan ringan, misalnya perubahan dijelaskan ulang, ditunjukkan pada jadwal bergambar, diberi pilihan, atau diizinkan membawa benda kesukaannya
- **4** Anak menerima perubahan jadwal cukup dengan diberi tahu sebelumnya, tanpa tampak sangat tertekan dan tanpa bantuan lain

#### Butir 5

Ketika cara menenangkan dirinya sendiri belum berhasil, bagaimana kemampuan anak dalam memberi tanda bahwa ia butuh bantuan?

- **1** Anak belum memberi tanda butuh bantuan meskipun sudah dibantu. Saat emosinya memuncak, anak terus tantrum, menyendiri sambil menangis, menyakiti diri, membanting benda, atau menolak didekati
- **2** Anak baru memberi tanda butuh bantuan bila dibantu secara fisik, misalnya dituntun mendekat ke orang dewasa, atau tangannya diarahkan ke kartu "tolong/peluk"
- **3** Anak memberi tanda butuh bantuan setelah diberi bantuan ringan, misalnya orang dewasa mendekat dan bertanya "mau dibantu?" atau "mau dipeluk?", membuka tangan menawarkan pelukan, atau menunjukkan kartu bantuan/kartu emosi
- **4** Anak memberi tanda butuh bantuan atas inisiatif sendiri, misalnya mendekati orang dewasa yang dipercaya, menarik tangannya, minta dipeluk atau dipangku, mengatakan "tolong", atau menunjukkan kartu/alat bantu, tanpa ditanya atau dibantu

#### Butir 6

Bagaimana kemampuan anak dalam menerima penenangan dari orang dewasa yang dipercaya hingga emosinya mereda?

- **1** Emosi anak belum mereda meskipun sudah ditenangkan dengan berbagai cara. Anak menolak didekati, mendorong atau memukul orang yang menenangkan, atau terus tantrum dan menangis
- **2** Emosi anak baru mereda dengan penenangan yang intensif dan lama, misalnya harus dipeluk erat atau digendong dalam waktu lama, dibawa pindah ke tempat lain, atau ditenangkan oleh lebih dari satu orang
- **3** Emosi anak mereda dengan penenangan sedang, misalnya dipeluk atau dipangku sebentar, diusap punggungnya, diberi benda kesukaan, atau diajak ke pojok tenang
- **4** Emosi anak cepat mereda hanya dengan penenangan sederhana, misalnya mendengar kata-kata menenangkan, sentuhan singkat, atau kehadiran orang dewasa di dekatnya

#### Butir 7

Setelah tantrum, berapa lama biasanya anak membutuhkan waktu hingga kembali tenang?

- **1** Anak membutuhkan waktu lebih dari 30 menit untuk kembali tenang setelah tantrum
- **2** Anak membutuhkan waktu sekitar 15 sampai 30 menit untuk kembali tenang
- **3** Anak membutuhkan waktu sekitar 5 sampai 15 menit untuk kembali tenang
- **4** Anak dapat kembali tenang dalam waktu kurang dari 5 menit

## [INS-04] Tampilkan Kemandirian (ADL) di asesmen web

- Modul **Instrumen**
- Penanggung jawab **@krisnajuniartha**
- Dependensi INS-01, ASE-03

Sambungkan kategori Kemandirian (ADL) dari template ke alur asesmen web melalui komponen pilihan bersama. Gunakan 8 butir dan 32 deskripsi yang disediakan.

### Kriteria penerimaan

- [ ] Asesmen menampilkan 8 butir dengan empat opsi sesuai tabel C.3 dan urutan template aktif. Review menampilkan deskripsi opsi yang dipilih.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/assessments.ts`, lalu ikuti data ke `src/components/assessment/AssessmentQuestion.vue` dan review.
- **Acuan** Tabel C.3 di bawah, pemetaan INS-01, dan komponen bersama ASE-03.
- **Batas** Kerjakan pemetaan dan tampilan kategori ADL dalam alur yang sama dengan kategori lain. Gunakan ID, urutan, dan deskripsi dari template.
- **Uji** Cek 8 butir dan 32 deskripsi sesuai urutan template. Jawab butir pertama dan terakhir, masing-masing dengan opsi berbeda. Review harus menunjukkan pilihan yang tepat untuk kedua butir.

### Pertanyaan dan deskripsi opsi dari instrumen

#### Butir 1

Bagaimana kemampuan anak dalam makan sendiri sampai selesai tanpa disuap (boleh berantakan)?

- **1** Anak belum makan sendiri meskipun sudah dibantu. Anak harus disuap sepenuhnya, menolak memegang sendok, atau hanya memainkan makanan
- **2** Anak baru dapat makan bila tangannya dipegang dan dituntun langsung saat menyendok dan memasukkan makanan ke mulut, atau sebagian besar makanannya masih disuapkan
- **3** Anak makan sendiri dengan bantuan ringan, misalnya sendok diletakkan di tangannya, diingatkan "ayo, makan lagi", diberi contoh, dipanggil kembali ke meja makan, atau sesekali dibantu menyendok
- **4** Anak makan sendiri dari awal sampai selesai tanpa disuap, dituntun, atau diingatkan, meskipun berantakan

#### Butir 2

Bagaimana kemampuan anak dalam minum sendiri dari botol minum?

- **1** Anak belum minum sendiri dari botol meskipun sudah dibantu. Anak menolak memegang botol, hanya memainkannya, atau harus diminumkan sepenuhnya oleh orang lain
- **2** Anak baru dapat minum bila tangannya dipegang dan dituntun langsung untuk mengangkat botol ke mulut, atau botolnya dipegangkan oleh orang tua selama anak minum
- **3** Anak minum sendiri dengan bantuan ringan, misalnya botol didekatkan atau diletakkan di tangannya, diingatkan "ayo, minum", diberi contoh, atau botolnya sesekali ditahan agar tidak tumpah
- **4** Anak mengambil botol minum, mengangkatnya, dan minum sendiri tanpa dituntun, dipegangkan, atau diingatkan, meskipun sedikit tumpah

#### Butir 3

Bagaimana kemampuan anak dalam menunjukkan bahwa ia perlu ke toilet?

- **1** Anak belum memberi tanda perlu ke toilet meskipun sudah dibantu. Anak langsung buang air di celana/popok, hanya tampak gelisah tanpa menyampaikannya ke orang lain
- **2** Anak baru memberi tanda bila dibantu secara fisik, misalnya tangannya dituntun untuk menunjuk kartu gambar toilet, menekan tombol "toilet" pada alat bantu komunikasi, atau menunjuk ke arah kamar mandi
- **3** Anak memberi tanda setelah diberi bantuan ringan, misalnya ditanya "mau pipis?", ditunjukkan kartu gambar toilet, diberi contoh isyarat/kata "pipis", atau dipancing dengan suku kata awal ("pi…")
- **4** Anak memberi tanda perlu ke toilet atas inisiatif sendiri sebelum buang air, misalnya mengatakan "pipis/pup", memberi isyarat, menunjuk kartu gambar, menarik tangan orang tua ke kamar mandi, atau pergi ke toilet sendiri, tanpa ditanya atau dibantu

#### Butir 4

Bagaimana kemampuan anak dalam buang air kecil di toilet?

- **1** Anak belum buang air kecil di toilet meskipun sudah dibantu. Anak tetap buang air kecil di celana/popok, menolak masuk atau duduk di toilet, atau takut berada di kamar mandi
- **2** Anak baru dapat buang air kecil di toilet bila dibantu secara fisik di hampir semua langkah, misalnya dituntun ke toilet, celananya diturunkan dan dinaikkan oleh orang tua, serta didudukkan atau dipegangi selama di toilet
- **3** Anak buang air kecil di toilet dengan bantuan ringan, misalnya diantar ke toilet, diberi isyarat atau contoh, ditunjukkan urutan langkah dengan gambar, atau dibantu sedikit saat menurunkan/menaikkan celana
- **4** Anak buang air kecil di toilet tanpa dibantu, mulai dari masuk ke toilet, menurunkan celana, buang air kecil, sampai menaikkan celana kembali

#### Butir 5

Bagaimana kemampuan anak dalam mandi sendiri?

- **1** Anak belum mandi sendiri meskipun sudah dibantu. Anak harus dimandikan sepenuhnya, menolak masuk kamar mandi, menolak terkena air atau sabun, atau hanya bermain air
- **2** Anak baru dapat mandi bila dibantu secara fisik di hampir semua langkah, misalnya tangannya dipegang dan dituntun saat menyiram badan, menyabuni, membilas, dan mengeringkan badan
- **3** Anak mandi sendiri dengan bantuan ringan, misalnya diingatkan langkah berikutnya ("sekarang sabunan"), ditunjukkan urutan langkah dengan gambar, diberi contoh, atau hanya dibantu di bagian yang sulit seperti punggung
- **4** Anak mandi sendiri tanpa dibantu, mulai dari menyiram badan, menyabuni, membilas, sampai mengeringkan badan dengan handuk

#### Butir 6

Bagaimana kemampuan anak dalam masuk kelas tanpa menangis?

- **1** Anak belum mampu masuk kelas tanpa menangis meskipun sudah dibantu. Anak menangis keras, tantrum, menolak masuk, memeluk erat orang tua, atau berusaha kabur
- **2** Anak baru dapat masuk kelas tanpa menangis bila dibantu secara fisik dan didampingi penuh, misalnya digendong atau dituntun sampai ke dalam kelas, dan orang tua harus ikut masuk menemani
- **3** Anak masuk kelas tanpa menangis dengan bantuan ringan, misalnya diberi tahu sebelumnya, diantar sampai pintu kelas, dijemput guru di pintu, diizinkan membawa benda kesayangan, ditunjukkan jadwal bergambar, atau melakukan salam perpisahan dengan orang tua
- **4** Anak masuk kelas sendiri tanpa menangis setelah diantar sampai area sekolah, tanpa perlu dituntun, dibujuk, atau ditemani

#### Butir 7

Bagaimana kemampuan anak dalam keluar dari sekolah?

- **1** Anak belum mampu keluar sekolah bersama pendamping meskipun sudah dibantu. Anak berlari menjauh atau ke arah jalan, berkeliaran, menolak pulang, tantrum, atau tidak mau ikut pendampingnya
- **2** Anak baru dapat keluar sekolah bila dibantu secara fisik terus-menerus, misalnya harus digandeng erat atau digendong dari kelas sampai ke kendaraan agar tidak lari
- **3** Anak keluar sekolah bersama pendamping dengan bantuan ringan, misalnya dipanggil atau dijemput ke dalam kelas, diingatkan "ayo pulang, jalan sama Ibu", ditunjukkan arah, atau digandeng ringan sesekali
- **4** Anak menghampiri pendamping atau penjemputnya saat waktu pulang, lalu berjalan keluar sekolah bersamanya dengan tertib tanpa perlu digandeng, diingatkan, atau dibujuk

#### Butir 8

Bagaimana kemampuan anak dalam mendekati orang dewasa yang dipercaya (misal guru, pengasuh, orang tua, atau terapis) saat berada dalam bahaya?

- **1** Anak belum mendekati orang dewasa yang dipercaya saat berada dalam bahaya, meskipun sudah dibantu. Anak membeku di tempat, berlari menjauh tanpa arah, menjerit, tantrum, atau menyakiti diri
- **2** Anak baru berada di dekat orang dewasa bila dibantu secara fisik, misalnya dijemput, dituntun, atau digendong oleh orang dewasa tersebut
- **3** Anak mendekati orang dewasa setelah diberi bantuan ringan, misalnya dipanggil ("sini, sama Ibu"), orang dewasa membuka tangan menawarkan pelukan, atau orang dewasa mendekat sebagian lalu anak menghampiri
- **4** Anak langsung mendekati orang dewasa yang dipercaya atas inisiatif sendiri saat berada dalam bahaya, misalnya berlari menghampiri, memeluk, minta digendong, berlindung di belakangnya, atau memegang tangannya

## [INS-05] Tampilkan Kesiapan Akademik di asesmen web

- Modul **Instrumen**
- Penanggung jawab **@krisnajuniartha**
- Dependensi INS-01, ASE-03

Sambungkan kategori Kesiapan Akademik dari template ke alur asesmen web melalui komponen pilihan bersama. Gunakan 9 butir dan 36 deskripsi yang disediakan.

### Kriteria penerimaan

- [ ] Asesmen menampilkan 9 butir dengan empat opsi sesuai tabel C.4 dan urutan template aktif. Review menampilkan deskripsi opsi yang dipilih.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/assessments.ts`, lalu ikuti data ke `src/components/assessment/AssessmentQuestion.vue` dan review.
- **Acuan** Tabel C.4 di bawah, pemetaan INS-01, dan komponen bersama ASE-03.
- **Batas** Kerjakan tampilan kategori Kesiapan Akademik memakai alur dan komponen yang sama. Urutan dan ID mengikuti template aktif.
- **Uji** Cek 9 butir dan 36 deskripsi. Pilih jawaban, pindah ke butir berikutnya, lalu kembali. Pilihan bertahan dan review mengambil deskripsi dari opsi butir yang benar.

### Pertanyaan dan deskripsi opsi dari instrumen

#### Butir 1

Bagaimana kemampuan anak dalam menunjuk huruf yang diminta, misalnya "Mana huruf B?"

- **1** Anak belum menunjuk huruf yang diminta meskipun sudah dibantu. Anak tidak menunjuk, menunjuk sembarangan, menunjuk semua huruf, atau hanya memainkan kartu huruf
- **2** Anak baru menunjuk huruf yang benar bila tangannya dipegang dan dituntun langsung ke huruf tersebut
- **3** Anak menunjuk huruf yang benar setelah diberi bantuan ringan, misalnya orang tua melirik atau menunjuk ke arah huruf, huruf yang benar didekatkan ke anak, atau pilihan hurufnya dikurangi
- **4** Anak langsung menunjuk huruf yang benar di antara beberapa huruf ketika ditanya "Mana huruf …?", tanpa dituntun, diberi isyarat, atau diberi petunjuk lain

#### Butir 2

Bagaimana kemampuan anak dalam membaca kata sederhana, misalnya "bola" dan "buku"?

- **1** Anak belum membaca kata meskipun sudah dibantu. Anak diam, menyebut huruf secara acak, menebak kata lain, atau hanya memainkan kartu kata
- **2** Anak baru membaca kata bila orang tua membacakannya lebih dulu lalu anak menirukan, misalnya orang tua berkata "bola" dan anak ikut berkata "bola"
- **3** Anak membaca kata setelah diberi bantuan ringan, misalnya dibacakan suku kata pertama ("bo…"), dieja bersama, ditunjuk huruf atau suku katanya satu per satu, atau ditunjukkan gambar benda yang dimaksud
- **4** Anak langsung membaca kata dengan benar ketika ditunjukkan kartu kata dan ditanya "Ini bacanya apa?", tanpa dicontohkan, dieja bersama, atau diberi petunjuk lain

#### Butir 3

Bagaimana kemampuan anak dalam melakukan kegiatan sesuai gambar yang ditunjukkan, misalnya gambar mandi berarti waktunya mandi?

- **1** Anak belum melakukan kegiatan sesuai gambar meskipun sudah dibantu. Anak tidak memperhatikan gambar, hanya memainkan kartunya, atau melakukan kegiatan lain yang tidak sesuai
- **2** Anak baru melakukan kegiatan sesuai gambar bila dibantu secara fisik, misalnya setelah gambar ditunjukkan, anak dituntun langsung ke tempat kegiatan, seperti ke kamar mandi
- **3** Anak melakukan kegiatan sesuai gambar setelah diberi bantuan ringan, misalnya gambar disertai instruksi lisan ("ayo mandi"), orang tua menunjuk ke arah tempat kegiatan, atau diberi benda yang berkaitan (misalnya handuk)
- **4** Anak langsung memahami gambar dan memulai kegiatan yang sesuai, misalnya menuju kamar mandi setelah melihat gambar mandi, tanpa instruksi lisan, dituntun, atau diberi petunjuk lain

#### Butir 4

Bagaimana kemampuan anak dalam menghitung benda satu per satu sampai 10 sambil menunjuk?

- **1** Anak belum menghitung benda satu per satu meskipun sudah dibantu. Anak hanya menyebut angka tanpa menunjuk, menunjuk tanpa menyebut angka, angka dan benda yang ditunjuk tidak cocok, atau anak hanya memainkan bendanya
- **2** Anak baru dapat menghitung bila tangannya dipegang dan dituntun menunjuk setiap benda, sambil orang tua menyebutkan angkanya lalu anak menirukan
- **3** Anak menghitung dengan bantuan ringan, misalnya orang tua menyebut angka pertama atau ikut menghitung bersama, mengingatkan "satu-satu ya", menggeser benda yang sudah dihitung, atau membantu saat anak melewatkan benda atau angka
- **4** Anak menghitung 10 benda sendiri sambil menunjuk setiap benda, satu angka untuk satu benda, tanpa ada yang terlewat atau terhitung dua kali, dan tanpa dibantu

#### Butir 5

Setelah diberi contoh, bagaimana kemampuan anak dalam menyusun balok?

- **1** Anak belum mengerjakan tugas sesuai contoh meskipun sudah dibantu. Anak tidak memperhatikan contoh, menyusun sembarangan, menyusun dengan caranya sendiri, melempar balok, atau hanya memainkannya
- **2** Anak baru dapat mengerjakan tugas sesuai contoh bila tangannya dipegang dan dituntun langsung untuk mengambil dan meletakkan setiap balok
- **3** Anak mengerjakan tugas sesuai contoh dengan bantuan ringan, misalnya contoh diperagakan ulang langkah demi langkah, orang tua menunjuk balok yang tepat, balok diberikan satu per satu, atau anak diingatkan "lihat contohnya" saat mulai keliru
- **4** Setelah diberi contoh satu kali, anak langsung menyusun balok sama seperti contoh tanpa dituntun, diulangi contohnya, atau diberi petunjuk lain

#### Butir 6

Bagaimana kemampuan anak dalam mulai mengerjakan tugas setelah diberi perintah?

- **1** Anak belum mulai mengerjakan tugas meskipun sudah dibantu. Anak tetap asyik dengan kegiatan lain, menghindar, pergi dari tempat duduk, menolak, atau tantrum
- **2** Anak baru mulai mengerjakan tugas bila dibantu secara fisik, misalnya tangannya dipegang dan dituntun untuk mengambil alat dan melakukan langkah pertama
- **3** Anak mulai mengerjakan tugas setelah diberi bantuan ringan, misalnya perintah diulang, orang tua menunjuk alat atau bahan, alat diletakkan di tangan anak, diberi contoh langkah pertama, diberi hitung mundur, atau ditunjukkan kartu "kerja dulu, lalu main"
- **4** Anak langsung mulai mengerjakan tugas dalam waktu singkat (kurang dari 10 detik) setelah diberi perintah satu kali, tanpa diulang, dituntun, atau diberi petunjuk lain

#### Butir 7

Bagaimana kemampuan anak dalam tetap fokus pada satu kegiatan belajar selama sekitar 5 sampai 10 menit?

- **1** Anak belum mampu fokus selama 5 sampai 10 menit meskipun sudah dibantu. Anak sering pergi dari tempat duduk, beralih ke kegiatan lain, menolak melanjutkan, atau tantrum sebelum waktunya
- **2** Anak baru dapat fokus selama 5 sampai 10 menit bila dibantu secara fisik terus-menerus, misalnya didudukkan kembali setiap kali beranjak, tangannya dituntun untuk melanjutkan, atau dipangku selama kegiatan
- **3** Anak dapat fokus selama 5 sampai 10 menit dengan bantuan ringan, misalnya dipanggil namanya, diingatkan "ayo lanjut", ditunjuk ke tugasnya, diberi pujian atau hadiah kecil, ditunjukkan timer, atau diberi jeda singkat
- **4** Anak tetap fokus pada satu kegiatan belajar selama 5 sampai 10 menit tanpa dipanggil, diingatkan, dituntun, atau diberi bantuan lain

#### Butir 8

Bagaimana kemampuan anak untuk kembali mengerjakan tugas setelah diingatkan?

- **1** Anak belum kembali mengerjakan tugas meskipun sudah diingatkan dan dibantu. Anak tetap melakukan kegiatan lain, menolak, pergi menjauh, atau tantrum
- **2** Anak baru kembali mengerjakan tugas bila dibantu secara fisik, misalnya dituntun kembali ke tempat duduk dan tangannya dipegang untuk melanjutkan tugas
- **3** Anak kembali mengerjakan tugas setelah diberi bantuan ringan, misalnya diingatkan berulang kali, orang tua menunjuk tugasnya, alat diletakkan kembali di tangannya, diberi hitung mundur, atau dijanjikan hadiah kecil
- **4** Anak langsung kembali mengerjakan tugas setelah diingatkan satu kali, tanpa perlu diulang, dituntun, atau diberi bantuan lain

#### Butir 9

Bagaimana kemampuan anak dalam menyelesaikan seluruh bagian tugas yang diberikan?

- **1** Anak belum menyelesaikan tugas meskipun sudah dibantu. Anak berhenti di tengah jalan, meninggalkan tugas, menolak melanjutkan, merusak hasil kerjanya, atau tantrum
- **2** Anak baru dapat menyelesaikan tugas bila dibantu secara fisik di sebagian besar bagian, misalnya tangannya dituntun untuk mengerjakan bagian yang tersisa, atau orang tua ikut mengerjakan sebagian tugasnya
- **3** Anak menyelesaikan tugas dengan bantuan ringan, misalnya diingatkan "sedikit lagi", ditunjukkan bagian yang belum selesai, tugas dipecah menjadi bagian kecil, diberi pujian atau hadiah kecil, atau ditunjukkan kartu "kerja dulu, lalu main"
- **4** Anak menyelesaikan seluruh bagian tugas sampai tuntas tanpa diingatkan, dituntun, atau diberi bantuan lain

## [INS-06] Tampilkan Persepsi Sensorik dan Kemampuan Motorik di asesmen web

- Modul **Instrumen**
- Penanggung jawab **@akangromeo**
- Dependensi INS-01, ASE-03

Sambungkan kategori Persepsi Sensorik dan Kemampuan Motorik dari template ke alur asesmen web melalui komponen pilihan bersama. Gunakan 13 butir dan 52 deskripsi yang disediakan.

### Kriteria penerimaan

- [ ] Asesmen menampilkan 13 butir dengan empat opsi sesuai tabel C.5 dan urutan template aktif. Review menampilkan deskripsi opsi yang dipilih.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/assessments.ts`, lalu ikuti data ke `src/components/assessment/AssessmentQuestion.vue` dan review.
- **Acuan** Tabel C.5 di bawah, pemetaan INS-01, dan komponen bersama ASE-03.
- **Batas** Kerjakan tampilan kategori Persepsi Sensorik dan Kemampuan Motorik melalui komponen bersama. Gunakan teks lengkap dan ikuti urutan template.
- **Uji** Cek 13 butir dan 52 deskripsi. Pilih opsi dengan deskripsi panjang pada lebar layar ponsel. Seluruh teks tetap terbaca di pengisian dan review, dan label bisa dipilih.

### Pertanyaan dan deskripsi opsi dari instrumen

#### Butir 1

Bagaimana kemampuan anak dalam tetap tenang saat mendengar suara sehari-hari, misalnya suara blender?

- **1** Anak belum mampu tetap tenang meskipun sudah dibantu. Anak panik, menjerit, menangis keras, tantrum, berlari menjauh, atau menyakiti diri saat mendengar suara tersebut
- **2** Anak baru dapat tenang bila ditenangkan secara langsung dan intensif, misalnya dipeluk erat, digendong menjauh dari sumber suara, atau ditemani terus sampai suara berhenti
- **3** Anak tetap tenang dengan bantuan ringan, misalnya diberi tahu sebelum suara muncul ("Ibu mau nyalakan blender ya"), dipakaikan penutup telinga, diberi jarak dari sumber suara, atau diberi benda kesayangan untuk dipegang
- **4** Anak tetap tenang saat mendengar suara sehari-hari tanpa perlu ditenangkan, diberi tahu sebelumnya, atau dibantu dengan cara lain. Kaget sebentar masih wajar

#### Butir 2

Bagaimana kemampuan anak dalam menyelesaikan tugas meskipun ada suara di sekitarnya?

- **1** Anak belum menyelesaikan tugas saat ada suara di sekitarnya meskipun sudah dibantu. Anak berhenti mengerjakan, terus mencari sumber suara, pergi menjauh, gelisah, atau tantrum
- **2** Anak baru dapat menyelesaikan tugas bila dibantu secara fisik, misalnya tangannya dituntun untuk melanjutkan setiap kali terganggu suara, atau anak harus dipindahkan ke ruangan yang sepi sambil terus didampingi
- **3** Anak menyelesaikan tugas dengan bantuan ringan, misalnya diingatkan "ayo lanjut", dipakaikan penutup telinga, posisi duduknya dijauhkan dari sumber suara, suara dikecilkan, atau ditunjukkan bagian tugas yang belum selesai
- **4** Anak menyelesaikan tugas sampai tuntas meskipun ada suara di sekitarnya, tanpa diingatkan, dipindahkan, atau dibantu dengan cara lain

#### Butir 3

Bagaimana kemampuan anak dalam melanjutkan aktivitas di tempat yang bising, misalnya keadaan kelas yang sedang ramai?

- **1** Anak belum dapat melanjutkan aktivitas di tempat bising meskipun sudah dibantu, termasuk setelah dipindahkan. Anak panik, menangis keras, tantrum, berlari keluar, menyakiti diri, atau minta pulang terus-menerus
- **2** Anak baru dapat melanjutkan aktivitas bila dipindahkan ke tempat yang lebih tenang, misalnya ke sudut ruangan, ke luar sebentar, atau ke dalam mobil, atau harus terus dipeluk atau digendong selama berada di tempat itu
- **3** Anak tetap di tempat dan melanjutkan aktivitas dengan bantuan ringan, misalnya dipakaikan penutup telinga, diberi tahu sebelumnya bahwa tempatnya ramai, diberi benda kesayangan, diingatkan atau diajak bicara, atau didampingi dari dekat
- **4** Anak tetap di tempat dan melanjutkan aktivitasnya di tempat bising tanpa perlu dipindahkan, ditenangkan, atau dibantu dengan cara lain

#### Butir 4

Bagaimana kemampuan anak dalam tetap berada di tempat yang terang?

- **1** Anak belum mampu tetap berada di tempat terang meskipun sudah dibantu. Anak terus menutup mata, menangis, tantrum, menolak keluar ruangan, atau berlari mencari tempat gelap
- **2** Anak baru dapat bertahan bila dibantu secara langsung dan terus-menerus, misalnya digendong sambil wajahnya dilindungi, dipeluk sepanjang waktu, atau harus dipindahkan ke bagian yang teduh dari cahaya
- **3** Anak tetap berada di tempat terang dengan bantuan ringan, misalnya dipakaikan topi atau kacamata hitam, dipayungi, diberi tahu sebelumnya bahwa tempatnya terang, atau didampingi dari dekat
- **4** Anak tetap berada di tempat terang tanpa dipakaikan pelindung, ditenangkan, atau dibantu dengan cara lain. Menyipitkan mata sebentar masih wajar

#### Butir 5

Bagaimana kemampuan anak dalam menyelesaikan satu tugas di ruangan yang ramai hiasan?

- **1** Anak belum menyelesaikan tugas di ruangan yang ramai hiasan meskipun sudah dibantu. Anak berhenti mengerjakan, terus melihat-lihat atau menyentuh hiasan di dinding, berkeliling ruangan, gelisah, atau tantrum
- **2** Anak baru dapat menyelesaikan tugas bila dibantu secara fisik, misalnya tangannya dituntun untuk melanjutkan setiap kali teralihkan, atau anak harus dipindahkan ke ruangan yang polos sambil terus didampingi
- **3** Anak menyelesaikan tugas dengan bantuan ringan, misalnya diingatkan "ayo lanjut", posisi duduknya dihadapkan ke dinding yang polos, diberi pembatas atau sekat di meja, benda yang menarik perhatian disingkirkan, atau ditunjukkan bagian tugas yang belum selesai
- **4** Anak menyelesaikan tugas sampai tuntas di ruangan yang ramai hiasan, tanpa diingatkan, dipindahkan, atau dibantu dengan cara lain

#### Butir 6

Bagaimana kemampuan anak dalam menyentuh plastisin yang lembut dan tidak lengket saat bermain?

- **1** Anak belum mau menyentuh plastisin meskipun sudah dibantu. Anak menarik tangannya, menjauh, menangis, tantrum, tampak sangat jijik, atau terus mengelap tangan setelah tersentuh
- **2** Anak baru menyentuh plastisin bila tangannya dipegang dan diarahkan langsung oleh orang tua untuk memegang plastisin
- **3** Anak menyentuh plastisin dengan bantuan ringan, misalnya diberi contoh, plastisin disodorkan ke dekat tangannya, diajak menyentuh dengan alat atau cetakan lebih dulu, diajak menyentuh dengan satu jari dulu, ditemani bermain, atau disediakan lap di dekatnya
- **4** Anak menyentuh dan memainkan plastisin dengan tangannya atas inisiatif sendiri, misalnya meremas, menggulung, atau memipihkan, tanpa diberi contoh, dibujuk, atau dibantu

#### Butir 7

Bagaimana kemampuan anak dalam memakai baju sehari-hari tanpa merasa terganggu, misalnya oleh label baju?

- **1** Anak belum dapat memakai baju dengan nyaman meskipun sudah dibantu. Anak menolak memakai baju, terus melepasnya, terus menggaruk atau menarik-narik baju, menangis, atau tantrum
- **2** Anak baru dapat memakai baju bila dilakukan banyak penyesuaian, misalnya hanya mau memakai satu atau dua baju tertentu, bajunya harus dibalik agar jahitan di luar, harus berbahan khusus, atau harus terus dibujuk dan ditenangkan
- **3** Anak memakai baju dengan nyaman setelah diberi bantuan ringan, misalnya label bajunya digunting, dipilihkan baju berbahan lembut, diberi tahu sebelumnya, atau diberi pilihan baju yang ingin dipakai
- **4** Anak memakai baju sehari-hari dengan nyaman, termasuk baju yang masih ada label, tanpa perlu disesuaikan atau dibujuk

#### Butir 8

Bagaimana kemampuan anak dalam membuka mulut saat giginya disikat dengan sikat gigi yang lembut?

- **1** Anak belum mau membuka mulut meskipun sudah dibantu. Anak menutup mulut rapat, memalingkan wajah, menggigit sikat gigi, mendorong tangan orang tua, menangis, tantrum, atau sampai tersedak dan muntah
- **2** Anak baru dapat disikat giginya bila dibantu secara fisik, misalnya kepala atau tubuhnya dipegangi, dibaringkan di pangkuan, atau dagu dan mulutnya dibuka perlahan oleh orang tua
- **3** Anak membuka mulut dengan bantuan ringan, misalnya diberi contoh ("aaa"), diberi tahu sebelumnya, diiringi hitungan atau lagu, diizinkan memegang sikat gigi lebih dulu, menyikat sambil melihat cermin, atau dipakaikan pasta gigi yang rasanya tidak tajam
- **4** Anak membuka mulut sendiri dan membiarkan giginya disikat sampai selesai tanpa dipegangi, dibujuk, atau dibantu dengan cara apapun

#### Butir 9

Bagaimana kemampuan anak dalam membuat coretan dengan alat tulis?

- **1** Anak belum membuat coretan meskipun sudah dibantu. Anak tidak mau memegang alat tulis, melemparnya, memasukkannya ke mulut, atau hanya mengetuk-ngetukkannya tanpa meninggalkan bekas di kertas
- **2** Anak baru membuat coretan bila tangannya dipegang dan digerakkan langsung oleh orang tua di atas kertas
- **3** Anak membuat coretan dengan bantuan ringan, misalnya diberi contoh mencoret, alat tulis diletakkan di tangannya, kertasnya ditahan atau ditempel ke meja, diajak "ayo coret", atau posisi tangannya dibetulkan sekali di awal
- **4** Anak mengambil alat tulis, memegangnya, lalu membuat coretan di kertas atas inisiatif sendiri, tanpa diberi contoh, dituntun, atau dibantu

#### Butir 10

Bagaimana kemampuan anak dalam mewarnai selama sekitar 5 menit?

- **1** Anak belum mampu mewarnai selama 5 menit meskipun sudah dibantu. Anak hanya mewarnai sebentar lalu berhenti, menolak, pergi, melempar krayon, atau tantrum
- **2** Anak baru dapat mewarnai selama 5 menit bila tangannya dipegang dan digerakkan oleh orang tua di sebagian besar waktu
- **3** Anak mewarnai selama 5 menit dengan bantuan ringan, misalnya diberi contoh, diingatkan "ayo warnai lagi", ditunjuk bagian yang belum diwarnai, kertasnya ditahan, atau diberi pujian berkala
- **4** Anak mewarnai terus selama 5 menit tanpa dituntun, diingatkan, atau dibantu dengan cara lain

#### Butir 11

Bagaimana kemampuan anak dalam menggunting kertas mengikuti garis sederhana?

- **1** Anak belum mampu menggunting mengikuti garis meskipun sudah dibantu. Anak belum bisa membuka-menutup gunting, hanya merobek kertas dengan tangan, menggunting sembarangan jauh dari garis, atau menolak memegang gunting
- **2** Anak baru dapat menggunting mengikuti garis bila tangannya dipegang dan digerakkan langsung oleh orang tua untuk membuka-menutup gunting dan mengarahkannya sepanjang garis
- **3** Anak menggunting mengikuti garis dengan bantuan ringan, misalnya diberi contoh, posisi jarinya di gunting dibetulkan, kertasnya dipegangi atau diputar oleh orang tua, diingatkan "ikuti garisnya"
- **4** Anak memegang gunting dan kertas sendiri, lalu menggunting mengikuti garis sampai ujung tanpa dituntun, diingatkan, atau dibantu. Sedikit keluar garis masih wajar

#### Butir 12

Bagaimana kemampuan anak dalam berjalan 20 langkah tanpa terjatuh?

- **1** Anak belum mampu berjalan 20 langkah tanpa terjatuh meskipun sudah dibantu. Anak terjatuh, menolak berjalan, minta digendong, atau duduk di tengah jalan
- **2** Anak baru dapat berjalan 20 langkah tanpa terjatuh bila dibantu secara fisik penuh, misalnya dipegang kedua tangannya, badannya ditopang, atau memakai alat bantu jalan
- **3** Anak berjalan 20 langkah tanpa terjatuh dengan bantuan ringan, misalnya dipegang satu tangan atau satu jari, berpegangan pada dinding atau perabot, atau diberi contoh dan diajak "ayo jalan ke sini"
- **4** Anak berjalan sendiri 20 langkah tanpa terjatuh, tanpa dipegang, berpegangan, atau dibantu dengan cara lain. Sedikit goyah atau tersandung tetapi tidak jatuh masih wajar

#### Butir 13

Bagaimana kemampuan anak dalam mengikuti permainan sederhana, misal melempar bola, sesuai arahan?

- **1** Anak belum mengikuti permainan meskipun sudah dibantu. Anak tidak melakukan gerakan yang diminta, bermain dengan caranya sendiri, pergi menjauh, menolak, atau tantrum
- **2** Anak baru dapat mengikuti permainan bila tubuhnya dibantu secara fisik, misalnya tangannya dipegang untuk melempar bola
- **3** Anak mengikuti permainan dengan bantuan ringan, misalnya diberi contoh gerakan lebih dulu, arahan diulang, gerakan dipecah menjadi langkah kecil, diberi isyarat tangan, atau didampingi dari dekat
- **4** Anak langsung mengikuti permainan sesuai arahan lisan yang diberikan satu kali, tanpa diberi contoh, dituntun, atau dibantu

## [HAS-01] Integrasikan detail hasil dan riwayat asesmen

- Modul **Hasil**
- Penanggung jawab **@krisnajuniartha**
- Dependensi FON-01

Selaraskan `ResultView`, `ResultDetailView`, dan `AssessmentHistoryView` dengan `GET /results` serta `GET /results/:id` yang sudah diverifikasi.

### Kriteria penerimaan

- [ ] Daftar menampilkan tanggal, anak, klasifikasi/skor jika tersedia, jalur, dan tautan detail. Detail memakai interpretasi dan penjelasan dari backend serta menjelaskan fungsi pendukung keputusan.
- [ ] Uji state kosong, gagal, memuat, hasil milik akun lain, dan nilai opsional yang absen.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/results.ts`, `src/types/result.ts`, `src/views/result/ResultView.vue`, `src/views/result/ResultDetailView.vue`, dan `src/views/assessment/AssessmentHistoryView.vue`.
- **Acuan** Pemetaan FON-01, [L11 riwayat dan detail hasil](https://github.com/rocolabscoorperation/lentera-backend/issues/15), dan [L12 DSS](https://github.com/rocolabscoorperation/lentera-backend/issues/5) untuk bentuk hasil yang diproduksi backend.
- **Batas** Tampilkan hasil dan interpretasi dari API. Unduhan PDF berada di HAS-02 dan daftar sekolah berada di SEK-01. Tampilkan nilai opsional hanya bila tersedia.
- **Uji** Buka riwayat kosong, lalu hasil milik sendiri melalui riwayat dan URL langsung. Gunakan contoh tanpa skor opsional dan ID hasil akun uji lain. UI menampilkan state yang sesuai tanpa bocoran data atau nilai yang diisi sendiri.

## [HAS-02] Integrasikan unduhan PDF hasil

- Modul **Hasil**
- Penanggung jawab **@krisnajuniartha**
- Dependensi FON-01, HAS-01

Unduh dokumen dari endpoint PDF backend di detail hasil.

### Kriteria penerimaan

- [ ] Uji unduhan PDF yang valid, nama file, status menunggu, kegagalan, dan akses terhadap hasil milik akun lain.
- [ ] Cocokkan isi PDF dari backend dengan identitas, pertanyaan, jawaban, hasil, dan rekomendasi yang tersedia.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/results.ts` dan tombol unduh di `src/views/result/ResultDetailView.vue`.
- **Acuan** GET `/results/:id/pdf` dan header respons pada backend aktual, serta [L14 unduhan PDF](https://github.com/rocolabscoorperation/lentera-backend/issues/16).
- **Batas** Frontend menangani permintaan, blob, nama file, status tombol, dan pesan gagal. Backend menghasilkan dokumen. Ketidaksesuaian isi contoh PDF dicatat ke L14.
- **Uji** Dengan hasil akun uji, unduh PDF dan buka dokumennya. Pastikan nama mengikuti header yang tersedia atau menggunakan nama fallback yang konsisten. Uji respons gagal dan akses hasil akun lain; UI memberi pesan dan tidak menyimpan respons error sebagai PDF.

## [SEK-01] Integrasikan rekomendasi sekolah dari backend

- Modul **Sekolah**
- Penanggung jawab **@krisnajuniartha**
- Dependensi FON-01, HAS-01

Hubungkan kartu rekomendasi dan halaman sekolah ke endpoint berdasarkan `resultId`.

### Kriteria penerimaan

- [ ] Tampilkan nama, tipe, alamat, kota, peringkat, dan alasan jika disediakan. Peringkat dan tipe sekolah mengikuti API.
- [ ] Tampilan menangani daftar kosong, data opsional, dan error. Skor internal rekomendasi mengikuti keputusan produk untuk publikasi.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/services/schools.ts`, `src/types/school.ts`, `src/views/schools/SchoolRecommendationView.vue`, dan `src/components/result/SchoolRecommendationCard.vue`.
- **Acuan** GET `/recommendations/result/:id` dari FON-01 dan [L13 rekomendasi sekolah](https://github.com/rocolabscoorperation/lentera-backend/issues/9). Gunakan daftar, peringkat, dan urutan dari API.
- **Batas** Tampilkan data yang ditetapkan untuk pengguna. Tampilkan skor internal hanya jika ada keputusan produk untuk memublikasikannya. Hasil asesmen utama berada di HAS-01.
- **Uji** Gunakan satu hasil dengan rekomendasi, satu daftar kosong, dan satu respons gagal. Pastikan urutan sama dengan API, ketiadaan kolom opsional ditangani, dan perpindahan ke hasil lain memuat rekomendasi berdasarkan ID baru.

## [PUB-01] Selaraskan Beranda, Panduan, dan Kontak

- Modul **Halaman Publik**
- Penanggung jawab **@krisnajuniartha**
- Dependensi INS-01

Perbarui `HomeView`, `GuideView`, dan `ContactView` sesuai dokumen implementasi dan skala 1–4 dari instrumen responden.

### Kriteria penerimaan

- [ ] Beranda menjelaskan tujuan dan alur serta memiliki CTA. Panduan menjelaskan cara memilih jawaban, proses kirim, hasil DSS, rekomendasi sekolah, dan batas penggunaan.
- [ ] Kontak memakai informasi resmi jika tersedia atau pesan yang menyatakan informasi kontak belum tersedia. Uji tautan, navigasi, dan tampilan ponsel.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `src/views/HomeView.vue`, `src/views/GuideView.vue`, `src/views/ContactView.vue`, dan `src/router/index.ts` untuk memeriksa tujuan tautan.
- **Acuan** Dokumen Implementasi Frontend dan Instrumen Versi Responden di `references/`. Informasi kontak resmi menggunakan sumber yang diberikan pemilik proyek.
- **Batas** Kerjakan salinan dan navigasi halaman publik. Jelaskan skala 1–4 dan batas penggunaan sesuai sumber. Gunakan pesan ketersediaan jika informasi kontak belum disediakan.
- **Uji** Buka setiap halaman sebagai pengunjung, ikuti CTA dan tautan navigasi, lalu cek pada lebar layar ponsel. Tujuan tautan valid, langkah pengisian terbaca, dan informasi kontak sesuai sumber atau state yang tersedia.

## [RIL-01] Verifikasi aksesibilitas dan alur sebelum rilis

- Modul **Rilis**
- Penanggung jawab **@akangromeo**
- Dependensi AKU-01, PRO-01, PRO-02, ASE-02, INS-02, INS-03, INS-04, INS-05, INS-06, HAS-01, HAS-02, SEK-01, PUB-01

Jalankan verifikasi rilis bersama Boy untuk alur akun hingga pengisian dan Krisna untuk hasil, rekomendasi, PDF, serta halaman publik.

### Kriteria penerimaan

- [ ] `npm run build` dan `npm run check:mock` lulus. Uji di staging dengan mock dimatikan, akun baru/lama, 48 butir dan 192 deskripsi, submit ulang/cooldown, hasil, PDF, serta rekomendasi.
- [ ] Periksa keyboard, label radio dan form, fokus, pesan validasi, pembaca layar, ponsel, dan state memuat/gagal/kosong. Uji tautan langsung ke route SPA dan tangani temuan sebelum rilis.

### Panduan implementasi

Ikuti [AGENTS.md](https://github.com/rocolabscoorperation/lentera-frontend/blob/main/AGENTS.md) dan tautkan laporan perubahan serta hasil uji di respons akhir.

- **Mulai dari** `Readme.md`, `scripts/check-mock-flow.mjs`, `src/router/index.ts`, `vercel.json`, dan laporan task pendahulu di `docs/issue-reports/`.
- **Acuan** [L15 QA integrasi](https://github.com/rocolabscoorperation/lentera-backend/issues/17) dan [L18 checkpoint rilis](https://github.com/rocolabscoorperation/lentera-backend/issues/18). Catat versi frontend/backend, lingkungan yang diuji, dan data akun uji yang digunakan tanpa kredensial.
- **Batas** Jalankan pemeriksaan lintas modul dan kaitkan temuan ke task pemilik. Catat pemeriksaan staging yang tertunda bila URL, backend, atau akun uji belum tersedia. Gunakan hasil pengujian aktual sebagai bukti.
- **Uji** Jalankan build dan mock, lalu gunakan backend nyata dengan mock dimatikan untuk akun baru dan lama, profil, 48 butir/192 deskripsi, submit/cooldown, hasil, PDF, dan sekolah. Jalankan keyboard dan pembaca layar untuk alur pilihan, serta buka langsung URL hasil. Rekam bukti lulus/gagal per skenario.
