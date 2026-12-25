# Kontak peneliti di halaman Kontak

**Status** Selesai

Butir 9 revisi INSIGHTS WEBSITE (24 Desember 2026): "Kontak sebaiknya nomor handphone atau email peneliti? Atau keduanya?" Pemilik produk memberi keduanya.

## Perubahan

### `src/content/people.ts`

- Sebelum — hanya memuat nama dan peran tim.
- Sesudah — tambahan `contact` berisi nomor WhatsApp dan email peneliti. Nomor ditulis dua kali: bentuk yang dibaca orang, dan tautan `wa.me` dengan bentuk internasionalnya.
- Alasan — kontak disimpan bersama data peneliti, jadi cukup diubah di satu tempat.

### `src/views/ContactView.vue`

- Sebelum — "Informasi kontak resmi akan ditambahkan setelah tersedia."
- Sesudah — nama peneliti, nomor WhatsApp, dan email. Nomor membuka percakapan WhatsApp di tab baru dan email membuka aplikasi email saat disentuh.
- Alasan — 9; pemilik produk menyatakan nomor itu nomor WhatsApp.

## Verifikasi

- `npm run build` lulus.
- `npm run check:mock` lulus.
- Halaman `/contact` dibuka di browser pada lebar desktop dan 390 px.
