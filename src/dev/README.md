# Alat pengembangan

Komponen di folder ini hanya dimuat lewat `import()` di balik kondisi `import.meta.env`, sehingga build produksi tidak membawanya:

- `DemoBanner.vue` dan `DemoAccount.vue` — tampil di server pengembangan dengan `VITE_USE_MOCK=true`.

Jangan mengimpor berkas di sini secara statis dari halaman.
