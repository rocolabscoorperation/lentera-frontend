# AKU-01 Integrasikan daftar, masuk, dan sesi pengguna

## Ringkasan

Alur masuk dan pendaftaran lokal dari `ccfff31` diselaraskan dengan `main` pada `ef90bbd`, setelah FON-01 digabungkan. Form memakai komponen bersama. Service mengirim nomor dalam format yang sesuai API dan memastikan respons akun memiliki bearer token. Guard yang sudah ada menjaga rute privat, sementara form masuk mengembalikan pengguna ke rute internal yang valid. [Draft AKU-01 di Project LENTERA](https://github.com/orgs/rocolabscoorperation/projects/4?pane=issue&itemId=342009075) · [PR FON-01](https://github.com/rocolabscoorperation/lentera-frontend/pull/2) · [L02 backend](https://github.com/rocolabscoorperation/lentera-backend/issues/3)

## Perubahan per file

### `src/views/auth/LoginView.vue`

- Bagian yang diubah — form, validasi nomor, status menunggu, dan tujuan setelah masuk.
- Sebelum — form memakai komponen Base, validasi nomor berbeda dari Go, dan redirect menerima path yang belum diperiksa terhadap daftar rute.
- Sesudah — form memakai Button, Alert, Field, dan Input bersama. Nomor diperiksa dengan pola API. Tombol dan handler mencegah pengiriman ulang selama request. Redirect diperiksa oleh router dan memakai profil sebagai tujuan cadangan.
- Alasan — memungkinkan pengguna kembali ke tujuan yang valid dan mengulangi login setelah 401.

### `src/views/auth/RegisterView.vue`

- Bagian yang diubah — form, validasi, serta pemetaan konflik nomor.
- Sebelum — validasi memakai minimum enam karakter dan tampilan konflik bergantung pada detail field dari API.
- Sesudah — form memakai komponen bersama. Kata sandi diperiksa berdasarkan 8–72 byte UTF-8 dan konfirmasi wajib cocok. Status 409 memberi pesan pada field nomor. Input tetap tersedia setelah kegagalan.
- Alasan — mengikuti validasi register pada Go dan menangani konflik tanpa menghapus isian.

### `src/services/auth/auth.ts`

- Bagian yang diubah — permintaan login dan register.
- Sebelum — kedua fungsi menormalisasi nomor sendiri dan respons kosong diterima sebagai objek kosong.
- Sesudah — satu jalur di service menormalisasi nomor dan menolak respons yang tidak memiliki `accessToken` terisi.
- Alasan — form hanya dapat menganggap autentikasi berhasil setelah menerima sesi yang bisa dipakai.

### `src/types/auth/auth.ts`

- Bagian yang diubah — DTO respons akun.
- Sebelum — `accessToken` bersifat opsional.
- Sesudah — `accessToken` wajib pada respons autentikasi yang diteruskan service.
- Alasan — respons sukses Go berisi bearer token.

### `src/stores/auth/auth.ts`

- Bagian yang diubah — login dan register.
- Sebelum — penyimpanan token dilakukan jika respons kebetulan memuat token.
- Sesudah — store menyimpan token yang sudah divalidasi service. Pemulihan dan pengosongan sesi tetap memakai logika FON-01.
- Alasan — menjaga store dan local storage selaras dengan sesi yang diterima.

### `src/mocks/index.ts`

- Bagian yang diubah — panjang kata sandi pada simulator register.
- Sebelum — mock hanya mengukur panjang string minimum.
- Sesudah — mock memakai batas 8–72 byte UTF-8.
- Alasan — menyelaraskan 422 dengan validasi Go.

### `scripts/check-mock-flow.mjs`

- Bagian yang diubah — skenario akun.
- Sebelum — pemeriksaan mencakup login, token, dan logout dasar.
- Sesudah — pemeriksaan menambahkan kata sandi pendek dan terlalu panjang, duplikat 409, respons tanpa token, pemulihan sesi, dan pengosongan token yang ditolak.
- Alasan — menangkap regresi kontrak akun pada mode mock.

### `src/style.css`

- Bagian yang diubah — token tema dan layer Tailwind untuk komponen bersama.
- Sebelum — token warna halaman belum dipetakan ke utility yang dipakai komponen autentikasi.
- Sesudah — token LENTERA dipetakan ke tema, dan rule dasar memungkinkan utility mengatur tampilan form. Batas input login serta register memakai token warna teks sekunder untuk kontras yang dapat terlihat.
- Alasan — menyatukan tampilan dan fokus keyboard pada kedua form.

### `package.json`

- Bagian yang diubah — dependensi komponen bersama.
- Sebelum — dependensi shadcn-vue dan Iconify belum ada di `main`.
- Sesudah — manifest membawa dependensi yang sudah dipakai pada pekerjaan lokal AKU-01.
- Alasan — memakai komponen sebelumnya dan mempertahankan ikon lokal.

### `package-lock.json`

- Bagian yang diubah — versi paket yang dikunci npm.
- Sebelum — lockfile hanya mencakup dependensi baseline.
- Sesudah — lockfile mencakup dependensi komponen bersama dan teruji lewat `npm ci`.
- Alasan — menjaga instalasi npm dapat diulang.

### `tsconfig.json`

- Bagian yang diubah — alias `@/*` di konfigurasi akar.
- Sebelum — alias tersedia di konfigurasi aplikasi.
- Sesudah — konfigurasi akar juga mendefinisikan alias yang dipakai registry komponen.
- Alasan — CLI komponen dapat mengenali tata letak proyek.

### Komponen dan konfigurasi baru di baseline `main`

Berkas di bawah dibawa dari commit lokal AKU-01 yang sudah ada. Masing-masing belum tersedia di baseline dan kini dipakai oleh halaman akun atau komponen bersama yang mendukungnya.

| File | Bagian dan alasan |
| --- | --- |
| `components.json` | Konfigurasi shadcn-vue dan lokasi komponen. |
| `src/lib/utils.ts` | Penggabungan class utility pada komponen bersama. |
| `src/components/ui/alert/Alert.vue` | Tampilan pesan status dan kesalahan API. |
| `src/components/ui/alert/AlertDescription.vue` | Teks isi alert. |
| `src/components/ui/alert/AlertTitle.vue` | Slot judul alert dalam komponen registry. |
| `src/components/ui/alert/index.ts` | Ekspor dan varian alert. |
| `src/components/ui/button/Button.vue` | Tombol submit kedua form. |
| `src/components/ui/button/index.ts` | Ekspor dan varian tombol. |
| `src/components/ui/field/Field.vue` | Grup input, label, dan validasi. |
| `src/components/ui/field/FieldContent.vue` | Isi grup field dalam komponen registry. |
| `src/components/ui/field/FieldDescription.vue` | Deskripsi field dalam komponen registry. |
| `src/components/ui/field/FieldError.vue` | Pesan validasi yang terhubung ke input. |
| `src/components/ui/field/FieldGroup.vue` | Pengelompokan field dalam komponen registry. |
| `src/components/ui/field/FieldLabel.vue` | Label programatik pada form. |
| `src/components/ui/field/FieldLegend.vue` | Legenda fieldset dalam komponen registry. |
| `src/components/ui/field/FieldSeparator.vue` | Pemisah kelompok field dalam komponen registry. |
| `src/components/ui/field/FieldSet.vue` | Fieldset dalam komponen registry. |
| `src/components/ui/field/FieldTitle.vue` | Judul field dalam komponen registry. |
| `src/components/ui/field/index.ts` | Ekspor dan varian field. |
| `src/components/ui/input/Input.vue` | Input nomor, kata sandi, dan konfirmasi. |
| `src/components/ui/input/index.ts` | Ekspor Input. |
| `src/components/ui/label/Label.vue` | Label bersama untuk FieldLabel. |
| `src/components/ui/label/index.ts` | Ekspor Label. |
| `src/components/ui/separator/Separator.vue` | Pemisah bersama untuk FieldSeparator. |
| `src/components/ui/separator/index.ts` | Ekspor Separator. |

## Kriteria penerimaan dan verifikasi

- Register dan login berbasis nomor telepon, pemulihan sesi, serta pengosongan saat logout atau 401 — terpenuhi pada uji mock dan Chrome dengan API Go `81a638b` serta PostgreSQL terisolasi. Register memberi 201, login gagal memberi 401, nomor duplikat memberi 409, token valid pulih setelah reload, token ditolak dibuang, dan logout memberi 204.
- Rute privat dan tujuan setelah masuk — terpenuhi di Chrome. Tamu dibawa ke masuk dengan tujuan asli termasuk query. Login yang berhasil kembali ke tujuan tersebut. Redirect eksternal, rute tamu, dan rute tidak ditemukan memakai profil.
- Validasi, status menunggu, dan error API — terpenuhi. Chrome menguji nomor kurang panjang, konfirmasi tidak cocok, tombol nonaktif serta `aria-busy`, peluang mencoba ulang setelah salah kata sandi, dan pesan duplikat pada input nomor.
- `npm ci`, `npm run build`, dan `npm run check:mock` — lulus.
- Chrome pada lebar 390 dan 1280 px — halaman masuk dan daftar tidak menggulir horizontal, fokus keyboard terlihat pada input, dan batas input mencapai rasio kontras 3:1.
- Uji memakai akun khusus fixture. Laporan tidak memuat nomor uji, kata sandi, atau token.

## Pekerjaan tersisa

Go mengembalikan 204 saat logout dan frontend menghapus token lokal. Revokasi token di server masih tercatat di L02 backend. Pengujian dilakukan dengan PostgreSQL terisolasi, sementara lingkungan deployment belum diuji.

## Tindak lanjut: kolom kata sandi dan toast

Masukan setelah integrasi dengan API Go: petunjuk kata sandi masih menyebut "byte", kata sandi tidak bisa dilihat saat diketik, dan pesan berhasil sebaiknya muncul sebagai toast di bawah layar. Komponen `sonner` dan `input-group` diambil dari registry shadcn-vue yang sudah dipakai repositori ini.

### `src/components/auth/PasswordInput.vue`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada. Tiga kolom kata sandi memakai `Input` dengan `type="password"` tanpa cara melihat isinya.
- Sesudah — kolom kata sandi dengan tombol mata di sisi kanan, disusun dari `InputGroup`. Tombol berjenis `button`, punya `aria-label` "Tampilkan kata sandi" atau "Sembunyikan kata sandi" dan `aria-pressed`. `id`, `placeholder`, `autocomplete`, dan atribut `aria-*` diteruskan ke `input`.
- Alasan — satu komponen untuk tiga kolom, supaya perilaku tombol sama di halaman masuk dan daftar.

### `src/views/auth/RegisterView.vue`

- Bagian yang diubah — `validate()`, `handleSubmit()`, kolom "Kata Sandi" dan "Konfirmasi Kata Sandi".
- Sebelum — placeholder "8–72 byte" dan pesan "Kata sandi terlalu pendek" atau "terlalu panjang". Batas bawah dan atas dihitung dalam byte. Tidak ada pesan saat pendaftaran berhasil.
- Sesudah — placeholder "Minimal 8 karakter". Pesan "Kata sandi minimal 8 karakter" dihitung per karakter, dan "Kata sandi terlalu panjang, maksimal 72 karakter" tetap dihitung dalam byte. Kedua kolom memakai `PasswordInput`. Pendaftaran yang berhasil menampilkan toast "Pendaftaran berhasil."
- Alasan — "byte" bukan istilah pengguna. Batas atas tetap dalam byte karena backend menolak kata sandi di atas 72 byte; untuk huruf dan angka biasa itu sama dengan 72 karakter.

### `src/views/auth/LoginView.vue`

- Bagian yang diubah — `handleSubmit()` dan kolom "Kata Sandi".
- Sebelum — kolom memakai `Input` bertipe password. Masuk yang berhasil langsung berpindah halaman tanpa pesan.
- Sesudah — kolom memakai `PasswordInput`. Masuk yang berhasil menampilkan toast "Berhasil masuk." Peringatan "Pendaftaran berhasil. Silakan masuk" untuk `?registered=1` tetap ada karena berisi instruksi.
- Alasan — tombol lihat kata sandi dan umpan balik berhasil.

### `src/views/profile/ParentProfileView.vue`

- Bagian yang diubah — `handleSubmit()` dan templat.
- Sebelum — "Profil berhasil disimpan." tampil sebagai `BaseAlert` di atas form sampai ditutup.
- Sesudah — pesan yang sama tampil sebagai toast. State `successMessage` dihapus. Pesan gagal tetap di dalam halaman.
- Alasan — satu cara menampilkan pesan berhasil di seluruh aplikasi.

### `src/views/profile/ChildrenView.vue`

- Bagian yang diubah — `handleSubmit()`.
- Sebelum — setelah data anak ditambah atau diubah, modal tertutup tanpa pesan.
- Sesudah — toast "Data anak berhasil ditambahkan." atau "Data anak berhasil diperbarui." tampil saat modal tertutup. Pesan gagal tetap di dalam modal.
- Alasan — setiap simpan yang berhasil memberi umpan balik yang sama.

### `src/App.vue`

- Bagian yang diubah — templat dan import.
- Sebelum — tidak ada wadah toast.
- Sesudah — satu `Toaster` di `bottom-center` dengan `rich-colors`, dan `vue-sonner/style.css` dimuat.
- Alasan — toast tetap tampil saat halaman berpindah setelah masuk atau daftar.

### `src/components/ui/sonner/` dan `src/components/ui/input-group/`

- Bagian yang diubah — file baru dari `npx shadcn-vue add sonner input-group`.
- Sebelum — kedua folder belum ada.
- Sesudah — `Toaster`, `InputGroup`, `InputGroupAddon`, `InputGroupButton`, dan `InputGroupInput`. Tiga penyesuaian dari hasil CLI: import `cn` diarahkan ke `@/lib/utils` (CLI menulis paket `cn` yang tidak ada hubungannya), ikon toast memakai bawaan `vue-sonner` sehingga `@lucide/vue` tidak ikut dipasang, dan warna toast memakai token LENTERA. `InputGroupText`, `InputGroupTextarea`, dan `textarea` tidak disertakan karena tidak dipakai.
- Alasan — memakai komponen jadi tanpa menambah pustaka ikon kedua.

### `package.json` dan `package-lock.json`

- Bagian yang diubah — dependensi.
- Sebelum — tidak ada pustaka toast.
- Sesudah — `vue-sonner` ditambahkan.
- Alasan — dipakai komponen `sonner`.

### Verifikasi tindak lanjut

- `npm run build` dan `npm run check:mock` — lulus.
- Render `PasswordInput` di Node — `id`, `placeholder`, `autocomplete`, `required`, dan `aria-invalid` berada di `input` bertipe password; tombol berjenis `button` dengan label "Tampilkan kata sandi".
- Belum diuji di browser — tampilan toast, posisi tombol mata, dan perpindahan tampil/sembunyi belum dilihat langsung.
