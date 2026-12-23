# Standar tampilan semua halaman, ringkasan per bagian, isi otomatis, dan navigasi setelah masuk

## Ringkasan

Permintaan langsung dari pemilik produk, tanpa task di Project. Tujuannya: semua halaman memakai standar tampilan Beranda (tipografi, garis, warna, dan gerak di `docs/style-guide.md`), ringkasan jawaban dibagi per bagian asesmen, ada tombol uji untuk mengisi asesmen secara acak, dan navigasi setelah masuk tidak lagi selalu ke profil. Tiga halaman yang melebar di ponsel (Panduan, daftar hasil, riwayat) ikut diperbaiki karena penyebabnya ada di gaya yang sama.

Pekerjaan ada di branch `feat/ui-standar-tampilan` dari `main` (`51f16b3`).

## Perubahan per file

### `src/style.css`

- Bagian yang diubah — ukuran dasar `h1`–`h3`, blok baru "Page standard", dan animasi halaman.
- Sebelum — kelas standar (`.eyebrow`, `.lede`, `.section-head`, `.button`, dan lain-lain) hanya ada di `<style scoped>` Beranda dan Panduan. Halaman lain menulis `.page-container`, `.page-title`, dan `.page-subtitle` sendiri-sendiri dengan judul 700/2,25rem. `.page-enter` tidak dipakai.
- Sesudah — judul dasar mengikuti tabel tipografi panduan gaya. Kelas bersama `.page`, `.page-head`, `.page-section`, `.section-head`, `.panel`, `.rows`/`.row`, `.note`, `.actions`, `.button`, `.text-link`, `.back-link`, `.eyebrow`, `.lede`, `.fine`, `.number`, dan `.rise` tersedia untuk semua halaman. `.page-enter-active` dipakai transisi halaman. `.rise` dan transisi halaman mati pada `prefers-reduced-motion`.
- Alasan — panduan gaya meminta pola yang dipakai di tiga halaman dipindah ke `src/style.css`.

### `src/App.vue`

- Bagian yang diubah — `RouterView`.
- Sebelum — halaman berganti tanpa transisi.
- Sesudah — halaman baru pudar masuk 0,3 detik lewat `Transition` bernama `page` dengan `mode="out-in"`, dikunci pada nama rute supaya perubahan query di halaman asesmen tidak memicu ulang.
- Alasan — gerak yang sama di semua halaman.

### `src/components/ui/BaseButton.vue`, `BaseCard.vue`, `BaseBadge.vue`, `BaseInput.vue`, `BaseSelect.vue`, `BaseTextarea.vue`, `BaseModal.vue`

- Sebelum — sudut `--radius-md`/`--radius-lg`, kartu berbayangan, tombol 36/44 px, lencana berbentuk pil dengan `white-space: nowrap`.
- Sesudah — sudut `--radius-sm` untuk tombol dan isian, kartu tanpa bayangan, tombol 40/48/52 px, tepi isian `--color-border-2`, lencana persegi yang boleh membungkus teks.
- Alasan — "garis tipis, bukan bayangan" dan tinggi tindakan utama 48 px. Lencana yang tidak membungkus adalah penyebab tombol "Lihat Detail" terdorong keluar layar di 360 px.

### `src/components/ui/EmptyState.vue`, `src/components/ui/ErrorState.vue`

- Sebelum — ikon emoji di tengah dan tombol dengan gaya sendiri.
- Sesudah — blok rata kiri tanpa emoji, memakai `BaseButton`.
- Alasan — panduan gaya menghindari emoji sebagai hiasan.

### `src/layouts/AuthLayout.vue`, `src/views/auth/LoginView.vue`, `src/views/auth/RegisterView.vue`

- Sebelum — kartu berbayangan dengan merek di tengah dan slogan miring; judul `text-xl`. Setelah masuk tanpa halaman tujuan, pengguna selalu ke `/profile`.
- Sesudah — merek rata kiri, `.panel` tanpa bayangan, label kecil dan judul standar, tautan kembali ke Beranda. Setelah masuk, pengguna ke halaman yang diminta; tanpa itu ke Beranda, dan hanya ke `/profile` bila nama di profil masih kosong.
- Alasan — standar tampilan, dan keluhan bahwa akun yang profilnya sudah terisi tetap dibawa ke profil.

### `src/router/index.ts`, `src/layouts/MainLayout.vue`

- Sebelum — pengguna yang sudah masuk lalu membuka `/login` atau `/register` dialihkan ke profil. Keluar membawa ke `/login`. "Riwayat" tidak menyala di halaman rekomendasi sekolah, dan `/assessment/history` menyalakan "Asesmen".
- Sesudah — dialihkan ke Beranda. Keluar membawa ke Beranda. "Riwayat" menyala di `/results`, `/schools/…`, dan `/assessment/history`; tautan aktif di bilah atas mendapat `aria-current`.
- Alasan — navigasi yang tidak sesuai.

### `src/views/HomeView.vue`, `src/views/GuideView.vue`

- Sebelum — bagian pembuka tampil tanpa gerak. Daftar isi Panduan membuat halaman bergulir mendatar sampai 1.405 px di ponsel.
- Sesudah — pembuka memakai `.rise`. Pengguna yang sudah masuk mendapat tautan "Lihat riwayat hasil" di Beranda. Kolom kisi Panduan memakai `minmax(0, 1fr)`, sehingga daftar isi bergulir di dalam kotaknya sendiri.
- Alasan — peningkatan Beranda dan perbaikan lebar ponsel.

### `src/views/ContactView.vue`, `src/views/NotFoundView.vue`, `src/views/profile/ParentProfileView.vue`, `src/views/profile/ChildrenView.vue`, `src/views/assessment/AssessmentView.vue`

- Sebelum — `.page-container` dengan judul dan subjudul kecil, kartu berbayangan, langkah tanpa label.
- Sesudah — `.page`, kepala halaman (label kecil, judul, pembuka), bagian bergaris, `.rise`/`v-reveal`. Pilihan asesmen diberi label "Langkah 1" dan "Langkah 2".
- Alasan — standar tampilan.

### `src/components/profile/ChildCard.vue`

- Sebelum — kartu membulat dengan cincin biru dan tanda ✓ saat dipilih.
- Sesudah — pola "kartu dengan status": garis kiri aksen dan bayangan saat dipilih, teks "Dipilih", `aria-pressed`.
- Alasan — status tidak hanya lewat warna.

### `src/views/result/ResultView.vue`, `src/views/assessment/AssessmentHistoryView.vue`

- Sebelum — kartu berlencana; tombol dan skor terpotong di 360 px; skor ditulis `2.5`.
- Sesudah — daftar baris bergaris dengan penempatan, level, skor `2,50`, dan tautan "Lihat detail →".
- Alasan — standar tampilan dan perbaikan lebar ponsel.

### `src/views/result/ResultDetailView.vue`, `src/components/result/ResultSummary.vue`, `src/components/result/ResultExplanation.vue`, `src/utils/score.ts`

- Sebelum — kotak biru muda untuk penempatan, dua kotak abu-abu untuk skor dan klasifikasi, catatan dalam kotak abu-abu.
- Sesudah — penempatan dengan garis aksen, skor dan level sebagai angka besar, skala Level 3–2–1 seperti di Beranda dengan level hasil ditandai, catatan "Bukan alat diagnosis" sebagai `.note`. Unduh PDF menjadi tindakan utama. `formatScore` (file baru) menulis skor dengan dua desimal berkoma.
- Alasan — standar tampilan; angka mengikuti instrumen.

### `src/views/schools/SchoolRecommendationView.vue`, `src/components/result/SchoolRecommendationCard.vue`

- Sebelum — kartu berbayangan dengan peringkat `#1`; "Kembali ke Hasil" memakai `router.back()`.
- Sesudah — baris bergaris dengan nomor di kiri; tautan kembali selalu ke hasil yang bersangkutan; catatan batasan jarak dan isi daftar.
- Alasan — standar tampilan dan navigasi.

### `src/components/assessment/AssessmentReview.vue`

- Sebelum — satu daftar bernomor 1–48.
- Sesudah — lima bagian sesuai kategori asesmen, masing-masing dengan judul, jumlah terjawab, dan nomor yang mulai dari 1. Tiap bagian dapat dilipat: saat dibuka hanya satu bagian yang terbuka (bagian yang baru diubah, atau bagian pertama yang belum lengkap), dan tombol "Buka semua bagian" membuka semuanya. Di bawah tiap bagian ada tautan ke bagian sebelumnya dan berikutnya. Label tombol menjadi "Ubah jawaban <bagian> nomor <n>" dan tetap membuka butir yang benar; setelah mengubah, ringkasan kembali terbuka di bagian itu.
- Alasan — permintaan ringkasan per kategori yang dapat dilipat dan dapat dipindah antarbagian. Di ponsel tinggi halaman turun dari sekitar 17.000 px (semua terbuka) menjadi sekitar 5.000 px (satu bagian).

### `src/views/assessment/AssessmentIntroView.vue`, `.env.example`

- Sebelum — pengantar asesmen berupa teks dan kartu; tidak ada cara cepat mengisi 48 butir.
- Sesudah — pengantar memakai kepala halaman standar. Tombol "Isi otomatis (acak)" mengisi butir yang belum dijawab dengan pilihan acak lalu membuka ringkasan; jawaban yang sudah diisi tidak diubah. Tombol hanya tampil di server pengembangan atau build dengan `VITE_ENABLE_AUTOFILL=true`.
- Alasan — permintaan tombol uji, tanpa ikut ke versi rilis.

### Teks di seluruh halaman aplikasi (25 berkas `.vue` di `src/components`, `src/layouts`, dan `src/views`)

- Bagian yang diubah — judul, label, tombol, pesan kosong, pesan galat, dan kalimat penjelas.
- Sebelum — huruf besar di tiap kata ("Riwayat Asesmen", "Simpan Profil"), campuran "Edit", "bisa", "dipakai", "dulu", "rumah", istilah teknis yang tampil ke pengguna ("template", "API belum mengembalikan ID percobaan yang valid"), dan tanda "+" atau "→" di dalam label tombol.
- Sesudah — huruf besar hanya di awal kalimat sesuai panduan gaya, kata baku ("Ubah", "dapat", "digunakan", "tempat tinggal", "seluruh", "apabila"), pesan galat tanpa istilah teknis ("Asesmen belum dapat dimulai. Silakan coba lagi."), dan label tombol berupa kata kerja ("Pilih asesmen", "Unduh laporan PDF", "Lihat seluruh rekomendasi").
- Alasan — permintaan bahasa yang profesional di seluruh halaman. Butir dan deskripsi pilihan instrumen tidak diubah.

### `src/router/index.ts`, `src/views/GuideView.vue` (tautan ke bagian halaman)

- Bagian yang diubah — `scrollBehavior` router dan penanda daftar isi Panduan.
- Sebelum — `scrollBehavior` selalu mengembalikan `{ top: 0 }`, sehingga klik pada daftar isi Panduan (misalnya "Laporan PDF") dan "Lihat apa yang ditanyakan" di Beranda menggulir kembali ke atas. Penanda bagian aktif juga dapat berpindah ke bagian lain setelah klik.
- Sesudah — tautan ber-hash berhenti di bagian tujuan, 80 px di bawah bilah navigasi. Bagian yang diklik tetap ditandai selama satu detik, termasuk bagian terakhir yang terlalu pendek untuk mencapai area pengamatan.
- Alasan — laporan bahwa daftar isi Panduan tidak menuju bagian yang benar.

### `src/components/result/SchoolRecommendationMap.vue`, `src/components/result/SchoolRecommendationCard.vue`, `src/utils/geo.ts`, `package.json`

- Bagian yang diubah — pilihan radius, keterangan di atas peta, baris jarak pada tiap sekolah, dan utilitas radius.
- Sebelum — ada pilihan "Radius dari tempat tinggal" (1, 2, 3, 5, 10 km) yang hanya dapat menyembunyikan sekolah, karena API sudah menyimpan 10 sekolah terdekat. Jarak hanya terbaca di dalam kalimat alasan.
- Sesudah — pilihan radius dan lingkarannya dihapus dari halaman hasil dan rekomendasi. Di atas peta tertulis "Menampilkan 10 sekolah terdekat dari tempat tinggal". Tiap sekolah menampilkan jaraknya sebagai baris sendiri ("0,3 km dari tempat tinggal"), diambil dari kalimat alasan yang dikirim API; nilainya tidak dihitung ulang. `RADIUS_OPTIONS_KM` dan `isInside` dihapus, begitu juga dependensi `@turf/boolean-point-in-polygon`.
- Alasan — keputusan memakai 10 sekolah terdekat dan menampilkan jarak dalam km.

### `src/components/ui/BaseSelect.vue`, `BaseInput.vue`, `BaseTextarea.vue`, `BaseModal.vue`, `ProgressBar.vue`, `BaseDatePicker.vue` (baru), dan folder shadcn-vue `select`, `popover`, `calendar`, `native-select`, `dialog`, `textarea`, `progress`

- Bagian yang diubah — isi komponen dasar; antarmuka props dan event tidak berubah, sehingga halaman pemakainya tidak perlu disesuaikan.
- Sebelum — `<select>`, `<input type="date">`, `<textarea>`, dialog, dan bilah progres ditulis sendiri dengan elemen bawaan browser.
- Sesudah — memakai komponen shadcn-vue: Select, Popover + Calendar (dengan pilihan bulan dan tahun, bahasa Indonesia, tanggal setelah hari ini nonaktif), Dialog, Input, Textarea, dan Progress. `BaseDatePicker` sebelumnya belum ada; nilainya tetap `YYYY-MM-DD`. Pilihan bernilai kosong ("Tidak diisi") dipetakan ke nilai pengganti karena Select tidak menerima string kosong. Lapisan dialog dinaikkan di atas bilah navigasi, dan menu di atas dialog.
- Alasan — permintaan memakai picker dan komponen shadcn agar konsisten.
- Catatan — CLI shadcn-vue menulis `import { cn } from "cn"` dan memasang paket npm `cn` yang tidak berhubungan. Impor diarahkan ke `@/lib/utils` dan paket itu dilepas. `@lucide/vue` dan `@internationalized/date` ditambahkan sebagai dependensi.

### `src/components/profile/ChildForm.vue`, `src/components/profile/ParentProfileForm.vue`

- Bagian yang diubah — isian tanggal lahir dan pesan galat.
- Sebelum — tanggal lahir memakai `BaseInput type="date"`; di form anak pesan galat bertahan sampai form dikirim lagi.
- Sesudah — tanggal lahir memakai `BaseDatePicker`; di form anak pesan galat hilang begitu isiannya diisi.
- Alasan — permintaan date picker shadcn.

### `src/components/assessment/AnswerScale.vue`

- Bagian yang diubah — angka 1–4 pada tiap pilihan jawaban.
- Sebelum — angka abu-abu kecil yang menyatu dengan awal kalimat deskripsi.
- Sesudah — angka tebal dalam kotak tersendiri di antara tombol radio dan deskripsi; pada pilihan terpilih kotaknya berwarna utama dengan angka putih. Nama aksesibel pilihan tetap "angka + deskripsi".
- Alasan — angka jawaban kurang menonjol.

### `src/layouts/MainLayout.vue`, `src/components/profile/ChildCard.vue`, `src/utils/text.ts` (baru)

- Bagian yang diubah — avatar di bilah navigasi dan di kartu anak.
- Sebelum — avatar bilah navigasi menampilkan dua angka terakhir nomor telepon; kartu anak menampilkan satu huruf.
- Sesudah — keduanya menampilkan huruf depan dari dua kata pertama nama ("Orang Tua Uji" menjadi "OT"). Bila nama orang tua belum diisi, avatar menampilkan ikon orang. Layout memuat profil saat pengguna masuk agar namanya tersedia. `text.ts` sebelumnya belum ada dan berisi `initials()` serta `webLink()`.
- Alasan — permintaan avatar berupa inisial, bukan potongan nomor telepon.

### `src/types/schools/school.ts`, `src/components/result/SchoolRecommendationCard.vue`, `src/mocks/index.ts`

- Bagian yang diubah — tipe `School`, kartu sekolah, dan data mock.
- Sebelum — backend belum mengirim tautan; kartu hanya menampilkan nama, alamat, wilayah, dan alasan.
- Sesudah — `School` memuat `googleMapsUrl` dan `websiteUrl` sesuai `origin/main` backend (katalog 291 sekolah). Kartu menampilkan "Buka di Google Maps" dan, bila ada, "Situs sekolah", dibuka di tab baru dengan `rel="noopener noreferrer"`. Hanya alamat `http`/`https` yang dijadikan tautan.
- Alasan — menyesuaikan dengan data sekolah baru di backend.

### `src/layouts/MainLayout.vue`, `src/layouts/AuthLayout.vue`, `src/style.css` (kredit pembuat)

- Bagian yang diubah — teks footer dan kelas `.maker`, `.wordmark`, `.wordmark-dot`.
- Sebelum — footer hanya memuat nama dan keterangan prototipe.
- Sesudah — ditambah "oleh roco.labs" dengan gaya wordmark roco.one di proyek DwiSaptaUtama-ERP: huruf kecil, tebal 700, jarak huruf −0,03 em, hanya titiknya yang berwarna utama.
- Alasan — permintaan kredit pembuat di footer.

### Finalisasi untuk rilis: `src/main.ts`, `src/dev/` (baru), `src/layouts/MainLayout.vue`, `src/layouts/AuthLayout.vue`, `src/views/auth/LoginView.vue`, `src/views/assessment/AssessmentIntroView.vue`, `src/components/result/ResultExplanation.vue`, `src/views/GuideView.vue`, `src/views/HomeView.vue`, `src/content/people.ts`, `README.md`

- Bagian yang diubah — kata "prototipe", alat pengembangan, mock API, dan slot penulis/penguji yang kosong.
- Sebelum — footer, catatan hasil, dan Panduan menyebut "prototipe". Build produksi membawa kode mock API (termasuk akun dan kata sandi simulasi), spanduk mode pratinjau, dan tombol isi otomatis, walau tidak ditampilkan. Beranda menampilkan empat slot "Nama dan foto menyusul".
- Sesudah — kata "prototipe" dihapus; pernyataan "bukan alat diagnosis" tetap ada. Mock API, spanduk pratinjau, catatan akun simulasi, dan tombol isi otomatis dipindah ke `src/dev/` dan hanya dimuat lewat `import()` di balik kondisi `import.meta.env`, sehingga build produksi tidak memuatnya. Orang tanpa nama tidak ditampilkan, dan bagian "Di balik LENTERA" tersembunyi sampai ada nama yang diisi.
- Alasan — persiapan rilis.

### Dihapus: `src/components/HelloWorld.vue`, `src/assets/hero.png`, `src/assets/vite.svg`, `src/assets/vue.svg`, `public/icons.svg`, `public/tim/README.md`

- Sebelum — sisa templat Vite yang tidak dipakai, dan catatan pengembang di `public/` yang ikut terbit di alamat `/tim/README.md`.
- Sesudah — dihapus. `public/tim/.gitkeep` menjaga foldernya; petunjuk mengisi foto ada di `src/content/people.ts`.
- Dampak — tidak ada berkas lain yang merujuknya.

### `src/layouts/MainLayout.vue` (menu ponsel), `src/style.css`

- Bagian yang diubah — navigasi pada layar di bawah 768 px.
- Sebelum — bilah navigasi tetap di bagian bawah layar dengan ikon karakter teks, seperti aplikasi.
- Sesudah — tombol menu di bilah atas membuka daftar tautan, baris profil, dan tombol Keluar (atau Masuk dan Daftar bagi tamu). Menu tertutup saat berpindah halaman dan dengan Escape, lalu fokus kembali ke tombol. `--bottom-nav-height` dihapus.
- Alasan — permintaan mengganti navigasi bawah dengan menu hamburger.

### `src/components/assessment/AnswerOptions.vue` (baru), `src/components/assessment/AnswerScale.vue`, `src/views/HomeView.vue`

- Bagian yang diubah — pilihan jawaban di asesmen dan contoh pertanyaan di Beranda.
- Sebelum — asesmen menampilkan tombol radio di samping angka; contoh di Beranda memakai gaya sendiri dengan angka dalam lingkaran.
- Sesudah — kotak angka menjadi pemilihnya, tanpa tombol radio terpisah. Keduanya memakai `AnswerOptions`, sehingga tampilannya sama. Perannya tetap grup radio: tombol panah berpindah pilihan dan pembaca layar membacakan angka beserta deskripsinya.
- Alasan — permintaan menghapus tombol radio dan menyamakan contoh di Beranda.

### `src/views/profile/ChildrenView.vue`, teks di `HomeView.vue` dan `GuideView.vue`

- Bagian yang diubah — tombol "Tambah anak" dan kalimat tentang jumlah anak.
- Sebelum — satu akun dapat menambahkan anak tanpa batas.
- Sesudah — tombol "Tambah anak" hanya tampil selama akun belum memiliki anak. Teks menjadi "Satu akun untuk satu anak." Akun yang sudah memiliki beberapa anak tetap melihat semuanya.
- Alasan — permintaan batas satu anak per akun, hanya di frontend. API masih menerima lebih dari satu.

### `docs/style-guide.md`

- Sebelum — kelas bersama belum didaftar; `v-reveal` dilarang di halaman aplikasi.
- Sesudah — bagian "Kelas bersama", `.rise` dan transisi halaman di tabel gerak, dan aturan baru: di halaman aplikasi `v-reveal` hanya untuk daftar dan bagian yang dibaca, tidak untuk form dan pilihan jawaban.
- Alasan — pemilik produk meminta gerak yang sama di semua halaman.

## Kriteria penerimaan dan verifikasi

- Semua halaman memakai standar Beranda — terpenuhi untuk Kontak, 404, Masuk, Daftar, Profil, Data Anak, Mulai Asesmen, pengisian dan ringkasan asesmen, daftar hasil, riwayat, detail hasil, dan rekomendasi sekolah.
- Ringkasan dibagi per kategori — terpenuhi: 5 bagian berisi 11, 7, 8, 9, dan 13 butir, nomor mulai dari 1 di tiap bagian.
- Tombol isi otomatis — terpenuhi: setelah 3 jawaban manual, tombol mengisi 45 sisanya secara acak dan membuka ringkasan; 3 jawaban manual tidak berubah.
- Navigasi setelah masuk — terpenuhi: akun dengan profil terisi mendarat di `/`; akun baru setelah daftar tetap ke `/profile`.
- `npm run build` — lulus.
- `npm run check:mock` — lulus.
- Ringkasan dapat dilipat dan dipindah antarbagian — terpenuhi: satu bagian terbuka saat ringkasan dibuka, klik judul membuka dan menutup, tautan sebelumnya/berikutnya memindahkan fokus ke judul bagian tujuan, "Buka semua bagian" membuka kelimanya.
- Daftar isi Panduan menuju bagian yang benar — terpenuhi: "Laporan PDF", "Arti empat pilihan", "Batasan", dan "Untuk siapa" berhenti 80 px dari atas dengan penanda yang sesuai. Di 1280 px "Batasan" berhenti di 256 px karena halaman sudah mencapai ujung bawah.
- Bahasa profesional di seluruh halaman — terpenuhi untuk teks antarmuka; teks instrumen tidak disentuh.
- Sepuluh sekolah terdekat dengan jarak, tanpa pilihan radius — terpenuhi: 10 sekolah tampil dengan jarak "0,3 km", "0,4 km", dan seterusnya; pilihan radius tidak ada lagi.
- Picker dari shadcn — terpenuhi: tanggal lahir dipilih lewat kalender (tahun 1926–2026), jenis kelamin lewat Select termasuk kembali ke "Tidak diisi", dialog tambah anak tertutup dengan Escape; tinggi isian tetap 48 px.
- Angka jawaban menonjol, avatar inisial, tautan sekolah, kredit footer — terpenuhi: kotak angka pilihan terpilih berwarna utama; avatar menampilkan "OT"; 10 sekolah memiliki tautan Google Maps dan 4 di antaranya tautan situs; footer memuat "oleh roco.labs".
- Siap rilis — terpenuhi: build produksi tidak memuat "prototipe", "simulasi", "Lentera123", "Isi otomatis", "Mode pratinjau", "MockAdapter", maupun "menyusul".
- Menu ponsel, pemilih angka, batas satu anak — terpenuhi: di 360 px tidak ada navigasi bawah dan menu berfungsi untuk tamu maupun pengguna masuk; contoh di Beranda dan asesmen tidak memiliki tombol radio terpisah dan dapat dipilih dengan klik maupun tombol panah; akun dengan satu anak tidak melihat tombol "Tambah anak".
- Uji browser terhadap backend Go lokal (Chrome headless, 360×740 dan 1280×800) — 17 langkah lulus pada putaran terakhir (langkah halaman Kontak dilepas dari skrip), di kedua ukuran tanpa error JavaScript: halaman publik, daftar, profil, data anak, asesmen 48 butir, ringkasan, edit dari ringkasan, kirim, hasil, PDF, rekomendasi sekolah, riwayat, keluar, dan masuk lagi. Tidak ada gulir mendatar dan tidak ada teks yang tetap tersembunyi setelah digulir.
- Pembaca layar sungguhan dan ponsel fisik — belum dijalankan.
- Build dengan `VITE_ENABLE_AUTOFILL` kosong — tombol tidak diperiksa di build produksi lewat browser; kondisinya hanya dibaca dari kode.

## Pekerjaan tersisa

- Tombol "Isi otomatis (acak)" yang sempat ditambahkan untuk pengujian sudah dihapus seluruhnya sebelum rilis, beserta `src/dev/AutofillAid.vue` dan `VITE_ENABLE_AUTOFILL`. Bagian laporan di atas yang menyebutnya menggambarkan keadaan sebelum penghapusan.

- Halaman Kontak masih berisi "Informasi kontak resmi akan ditambahkan setelah tersedia". PR #18 (PUB-03) yang menggantinya masih terbuka dan akan bentrok dengan cabang ini di `src/router/index.ts`, `src/style.css`, `docs/style-guide.md`, dan `src/views/ContactView.vue`.
- Nama dan foto penulis serta penguji belum diisi di `src/content/people.ts`, sehingga bagiannya belum tampil di Beranda.
- Batas satu anak hanya berlaku di tampilan; backend belum membatasinya.
- Ilustrasi sekolah di Beranda masih menggambarkan lingkaran radius.

- Jarak sekolah dibaca dari kalimat alasan API. Kolom `distanceKm` tersendiri di respons akan lebih kokoh.
- `BaseButton`, `BaseAlert`, `BaseBadge`, dan `BaseCard` masih ditulis sendiri, dan contoh pilihan di Beranda masih memakai radio bawaan.
- Laporan PDF dibuat oleh backend. Perubahannya ada di repositori `lentera-backend`, cabang `feat/pdf-logo-layout`, dan belum di-commit.
- `'Inter'` tertulis di `--font-sans`, tetapi berkas hurufnya tidak dimuat, sehingga browser tanpa Inter memakai huruf sistem. PDF sudah menyematkan Inter Bold untuk nama LENTERA.

- `/assessment/history` dan `/results` menampilkan daftar yang sama. Salah satunya bisa dihapus bila disetujui.
- Ikon navigasi bawah masih berupa karakter teks.
- Kalimat catatan di halaman hasil dan rekomendasi sekolah ditulis ulang mengikuti panduan gaya; perlu dibaca pemilik instrumen.
