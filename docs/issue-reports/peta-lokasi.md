# Peta lokasi tempat tinggal dan sekolah yang direkomendasikan

## Ringkasan

Permintaan pemilik produk setelah data sekolah Denpasar tersedia: tampilkan peta di profil untuk lokasi tempat tinggal, dan di rekomendasi sekolah. Pekerjaan ini tidak punya ID di backlog; yang terkait adalah PRO-01 (profil orang tua) dan SEK-01 (rekomendasi sekolah).

Peta memakai Leaflet dengan ubin OpenStreetMap, tanpa kunci API. Di profil, orang tua menandai tempat tinggal dengan mengetuk peta, menggeser penanda, atau memakai lokasi perangkat. Di rekomendasi, peta menampilkan tempat tinggal dan sekolah dengan nomor peringkat dari backend.

Permintaan lanjutan: pakai Turf untuk membatasi sekolah pada radius dari rumah dan gambar buffer-nya. Peta sekarang menggambar lingkaran radius di sekitar tempat tinggal, dan halaman rekomendasi hanya menampilkan sekolah di dalam radius yang dipilih (1, 2, 3, 5, atau 10 km). Radius awalnya adalah pilihan terkecil yang memuat semua sekolah yang direkomendasikan, sehingga tidak ada yang tersembunyi sebelum orang tua mengubahnya; peta profil memakai 3 km.

## Perubahan per file

### `src/components/map/LocationMap.vue`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada dan aplikasi tidak punya peta.
- Sesudah — komponen peta dengan penanda tempat tinggal (merah) dan penanda tempat (biru, berisi label seperti nomor peringkat) yang punya popup nama dan alamat. Dengan `editable`, ketukan pada peta atau geseran penanda memancarkan `update:home`. Tanpa penanda, peta menampilkan Denpasar. Penanda digambar dengan CSS, sehingga gambar penanda bawaan Leaflet tidak perlu dibundel.
- Alasan — satu komponen untuk dua layar yang diminta.

### `src/utils/geo.ts`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada.
- Sesudah — `homeBuffer(home, km)` membuat poligon area di sekitar tempat tinggal dengan `@turf/circle`, dan `isInside(titik, buffer)` memeriksa sebuah titik dengan `@turf/boolean-point-in-polygon`. Pilihan radius dan nilai bawaannya didefinisikan di sini.
- Alasan — satu sumber untuk buffer yang digambar di peta dan yang dipakai menyaring sekolah. Buffer sebuah titik adalah lingkaran, jadi `@turf/circle` dipakai sebagai pengganti `@turf/buffer`, yang menghasilkan bentuk yang sama dengan dependensi jauh lebih besar.

### `src/components/profile/ParentProfileForm.vue`

- Bagian yang diubah — bagian "Lokasi" pada form, `setHome()`, dan `requestLocation()`.
- Sebelum — lokasi hanya bisa diisi dengan tombol "Gunakan lokasi saya", tanpa tampilan dan tanpa cara menghapusnya.
- Sesudah — peta menampilkan lokasi tersimpan dan bisa diubah dengan ketukan atau geseran, dengan lingkaran 3 km di sekitarnya. Tombol "Gunakan lokasi saya" tetap ada, dan tombol "Hapus lokasi" muncul bila lokasi terisi. Koordinat tetap baru dikirim saat profil disimpan.
- Alasan — permintaan peta di profil. Tombol lokasi perangkat tetap menjadi cara mengisi tanpa penunjuk.

### `src/components/result/SchoolRecommendationMap.vue`

- Bagian yang diubah — file baru.
- Sebelum — file belum ada.
- Sesudah — menampilkan `LocationMap` berisi tempat tinggal dari profil orang tua, lingkaran radius, dan sekolah yang direkomendasikan yang punya koordinat, dengan nomor dari `rank`. Pilihan "Radius dari tempat tinggal" menentukan lingkaran; sekolah di luar lingkaran disembunyikan dari peta dan dari daftar, dan jumlahnya disebut di bawah peta. Daftar digambar halaman lewat slot `shown`. Tanpa lokasi di profil tidak ada radius, dan semua sekolah tampil. Peta tidak tampil bila tidak ada satu titik pun.
- Alasan — urutan, peringkat, dan alasan tetap dari API; frontend menempatkan titiknya dan menyaring menurut radius yang dipilih orang tua.

### `src/views/schools/SchoolRecommendationView.vue` dan `src/views/result/ResultDetailView.vue`

- Bagian yang diubah — templat daftar rekomendasi.
- Sebelum — hanya daftar kartu sekolah.
- Sesudah — `SchoolRecommendationMap` tampil di atas daftar kartu, dan daftar berisi sekolah yang lolos radius. State memuat, gagal, dan kosong tidak berubah.
- Alasan — permintaan peta pada rekomendasi sekolah, yang tampil di kedua layar ini.

### `package.json` dan `package-lock.json`

- Bagian yang diubah — dependensi.
- Sebelum — tidak ada pustaka peta.
- Sesudah — `leaflet`, `@turf/circle`, `@turf/boolean-point-in-polygon`, `@turf/helpers`, dan, untuk pengembangan, `@types/leaflet`.
- Alasan — dipakai `LocationMap` dan `utils/geo.ts`.

## Kriteria penerimaan dan verifikasi

- Peta di profil dan di rekomendasi — terpenuhi untuk tampilan. Halaman uji sementara dengan tiga peta (profil dengan lokasi, rekomendasi dengan 8 sekolah bernomor, dan peta kosong) dirender di Chrome tanpa kepala dan tangkapan layarnya diperiksa: ubin, penanda merah, penanda bernomor, dan tampilan awal Denpasar muncul. Halaman uji tidak ikut di-commit.
- Buffer dan radius — terpenuhi. `homeBuffer` dan `isInside` diuji di Node: titik 2,2 km dari rumah berada di dalam radius 3 km, titik 3,3 km di luar, ke arah selatan maupun timur. Tangkapan layar dengan radius 2, 3, dan 5 km menunjukkan lingkaran dan 3, 7, dan 7 dari 9 sekolah contoh.
- `npm run build` dan `npm run check:mock` — lulus.
- Halaman sebenarnya dengan akun masuk — terpenuhi untuk tampilan. Tangkapan layar halaman Rekomendasi Sekolah dan Profil diambil dengan Chrome tanpa kepala terhadap API Go lokal yang berisi daftar sekolah Denpasar: peta, lingkaran radius, 10 sekolah bernomor, dan daftar kartu berperingkat tampil.
- Belum diuji — ketukan dan geseran penanda, mengganti radius lewat dropdown, dan tampilan pada lebar ponsel.

## Pekerjaan tersisa

- Radius hanya menyaring tampilan. Backend tetap memilih paling banyak 10 sekolah terdekat saat asesmen dikirim, jadi memperbesar radius tidak menambah sekolah di luar 10 itu.
- Pilihan radius tidak disimpan; setiap kali halaman dibuka kembali ke radius awal.

- Ubin peta diambil langsung dari server OpenStreetMap oleh browser pengguna, sehingga area yang dilihat diketahui pihak ketiga itu. Layanan ubin publik itu cocok untuk pemakaian ringan; untuk pemakaian ramai perlu penyedia ubin sendiri.
- Peta menampilkan tempat tinggal dari profil saat ini, sedangkan peringkat dihitung backend dari lokasi saat asesmen dikirim. Bila alamat diubah setelahnya, penanda rumah pindah tetapi peringkat tidak.
- Mode mock belum punya koordinat sekolah, jadi peta rekomendasi di mode itu hanya tampil bila lokasi profil terisi.
- Backend merekomendasikan 10 sekolah terdekat hanya bila profil punya lokasi (lentera-backend PR #38), dan sekolah inklusi belum ditandai di data (PR #37).
