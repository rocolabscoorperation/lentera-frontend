# Peta lokasi tempat tinggal dan sekolah yang direkomendasikan

## Ringkasan

Permintaan pemilik produk setelah data sekolah Denpasar tersedia: tampilkan peta di profil untuk lokasi tempat tinggal, dan di rekomendasi sekolah. Pekerjaan ini tidak punya ID di backlog; yang terkait adalah PRO-01 (profil orang tua) dan SEK-01 (rekomendasi sekolah).

Peta memakai Leaflet dengan ubin OpenStreetMap, tanpa kunci API. Di profil, orang tua menandai tempat tinggal dengan mengetuk peta, menggeser penanda, atau memakai lokasi perangkat. Di rekomendasi, peta menampilkan tempat tinggal dan sekolah dengan nomor peringkat dari backend.

## Perubahan per file

### `src/components/map/LocationMap.vue`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada dan aplikasi tidak punya peta.
- Sesudah — komponen peta dengan penanda tempat tinggal (merah) dan penanda tempat (biru, berisi label seperti nomor peringkat) yang punya popup nama dan alamat. Dengan `editable`, ketukan pada peta atau geseran penanda memancarkan `update:home`. Tanpa penanda, peta menampilkan Denpasar. Penanda digambar dengan CSS, sehingga gambar penanda bawaan Leaflet tidak perlu dibundel.
- Alasan — satu komponen untuk dua layar yang diminta.

### `src/components/profile/ParentProfileForm.vue`

- Bagian yang diubah — bagian "Lokasi" pada form, `setHome()`, dan `requestLocation()`.
- Sebelum — lokasi hanya bisa diisi dengan tombol "Gunakan lokasi saya", tanpa tampilan dan tanpa cara menghapusnya.
- Sesudah — peta menampilkan lokasi tersimpan dan bisa diubah dengan ketukan atau geseran. Tombol "Gunakan lokasi saya" tetap ada, dan tombol "Hapus lokasi" muncul bila lokasi terisi. Koordinat tetap baru dikirim saat profil disimpan.
- Alasan — permintaan peta di profil. Tombol lokasi perangkat tetap menjadi cara mengisi tanpa penunjuk.

### `src/components/result/SchoolRecommendationMap.vue`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada.
- Sesudah — menampilkan `LocationMap` berisi tempat tinggal dari profil orang tua dan sekolah yang direkomendasikan yang punya koordinat, dengan nomor dari `rank`. Di bawah peta ada legenda, ajakan mengisi lokasi bila profil belum punya, dan jumlah sekolah yang belum punya titik lokasi. Peta tidak tampil bila tidak ada satu titik pun.
- Alasan — urutan, peringkat, dan alasan tetap dari API; frontend hanya menempatkan titiknya.

### `src/views/schools/SchoolRecommendationView.vue` dan `src/views/result/ResultDetailView.vue`

- Bagian yang diubah — templat daftar rekomendasi.
- Sebelum — hanya daftar kartu sekolah.
- Sesudah — `SchoolRecommendationMap` tampil di atas daftar kartu. State memuat, gagal, dan kosong tidak berubah.
- Alasan — permintaan peta pada rekomendasi sekolah, yang tampil di kedua layar ini.

### `package.json` dan `package-lock.json`

- Bagian yang diubah — dependensi.
- Sebelum — tidak ada pustaka peta.
- Sesudah — `leaflet` dan, untuk pengembangan, `@types/leaflet`.
- Alasan — dipakai `LocationMap`.

## Kriteria penerimaan dan verifikasi

- Peta di profil dan di rekomendasi — terpenuhi untuk tampilan. Halaman uji sementara dengan tiga peta (profil dengan lokasi, rekomendasi dengan 8 sekolah bernomor, dan peta kosong) dirender di Chrome tanpa kepala dan tangkapan layarnya diperiksa: ubin, penanda merah, penanda bernomor, dan tampilan awal Denpasar muncul. Halaman uji tidak ikut di-commit.
- `npm run build` dan `npm run check:mock` — lulus.
- Belum diuji — ketukan dan geseran penanda di browser, tampilan pada lebar ponsel, dan peta di dalam halaman profil dan hasil yang sebenarnya dengan akun masuk.

## Pekerjaan tersisa

- Ubin peta diambil langsung dari server OpenStreetMap oleh browser pengguna, sehingga area yang dilihat diketahui pihak ketiga itu. Layanan ubin publik itu cocok untuk pemakaian ringan; untuk pemakaian ramai perlu penyedia ubin sendiri.
- Peta menampilkan tempat tinggal dari profil saat ini, sedangkan peringkat dihitung backend dari lokasi saat asesmen dikirim. Bila alamat diubah setelahnya, penanda rumah pindah tetapi peringkat tidak.
- Mode mock belum punya koordinat sekolah, jadi peta rekomendasi di mode itu hanya tampil bila lokasi profil terisi.
- Backend merekomendasikan 10 sekolah terdekat hanya bila profil punya lokasi (lentera-backend PR #38), dan sekolah inklusi belum ditandai di data (PR #37).
