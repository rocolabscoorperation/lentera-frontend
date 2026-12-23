# Pratinjau tautan berlogo LENTERA (Open Graph)

## Ringkasan

Tautan situs yang dibagikan lewat WhatsApp atau media sosial sebelumnya tampil tanpa gambar. Halaman kini membawa tag Open Graph dan Twitter Card beserta gambar pratinjau berlogo LENTERA, sehingga aplikasi tersebut dapat menampilkan logo, judul, dan deskripsi. Permintaan ini datang langsung dari pemilik proyek dan tidak memiliki ID task di Project.

## Perubahan per file

### `index.html`

- Bagian yang diubah — isi `<head>`, setelah `<title>`.
- Sebelum — hanya ada `description` dan `title`; tidak ada tag `og:*`, `twitter:*`, `canonical`, atau `theme-color`.
- Sesudah — ditambahkan `theme-color`, `canonical`, `og:type`, `og:site_name`, `og:locale`, `og:url`, `og:title`, `og:description`, `og:image` (beserta tipe, ukuran, dan teks alternatif), serta `twitter:card`, `twitter:title`, `twitter:description`, dan `twitter:image`. Alamat ditulis lengkap ke domain produksi `lentera-frontend-flax.vercel.app`.
- Alasan — perayap WhatsApp dan media sosial membaca tag ini dari HTML awal tanpa menjalankan JavaScript, dan hanya menerima alamat gambar yang lengkap.

### `public/og.png`

- Bagian yang diubah — file baru; sebelumnya belum ada.
- Sebelum — tidak ada gambar pratinjau.
- Sesudah — gambar PNG 1200 × 630 piksel (sekitar 40 KB) berisi tanda ✳ dan tulisan LENTERA berwarna `#2563EB` dalam Inter Bold seperti di navbar, slogan "Kenali Kebutuhan, Temukan Arah.", dan satu kalimat deskripsi.
- Alasan — ukuran 1200 × 630 adalah ukuran yang dipakai untuk pratinjau besar; ukuran file kecil supaya diterima WhatsApp.

## Kriteria penerimaan dan verifikasi

- Tautan yang dibagikan membawa logo LENTERA — terpenuhi di sisi kode; tampilan di WhatsApp baru dapat dipastikan setelah deploy.
- `npm run build` — lulus; `dist/og.png` ada dan `dist/index.html` memuat tag `og:image`.
- `npm run check:mock` — tidak dijalankan; perubahan tidak menyentuh alur pengguna.
- Pemeriksaan di WhatsApp atau alat uji pratinjau — belum dijalankan karena perubahan belum di-deploy.

## Pekerjaan tersisa

- Alamat domain ditulis tetap di `index.html`. Jika situs pindah ke domain lain, tujuh alamat di bagian itu perlu diganti.
- Semua halaman memakai pratinjau yang sama, karena situs ini aplikasi satu halaman dan perayap hanya membaca `index.html`.
- WhatsApp menyimpan pratinjau lama; tautan yang pernah dikirim sebelumnya mungkin baru menampilkan gambar setelah beberapa waktu.
