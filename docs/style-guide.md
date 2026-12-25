# Panduan gaya halaman LENTERA

Panduan ini merangkum gaya Beranda (`src/views/HomeView.vue`) supaya halaman lain terlihat dan terbaca sama. Panduan (`src/views/GuideView.vue`) sudah mengikutinya dan bisa dipakai sebagai contoh kedua.

Yang sudah menjadi milik bersama: token warna di `src/style.css`, direktif `v-reveal`, data instrumen di `src/content/instrument.ts`, dan kelas standar halaman di `src/style.css` (lihat [Kelas bersama](#kelas-bersama)). Kelas lain di bawah ini masih berada di dalam `<style scoped>` Beranda dan Panduan. Salin polanya ke halaman baru; bila sebuah pola sudah dipakai di tiga halaman, pindahkan ke `src/style.css`.

## Kelas bersama

Semua halaman selain Beranda dan Panduan dibangun dari kelas berikut, yang ada di `src/style.css`.

| Kelas | Dipakai untuk |
| --- | --- |
| `.page`, `.page--narrow`, `.page--wide` | Pembungkus halaman aplikasi: satu kolom selebar 46rem (38rem untuk form, 60rem untuk isi lebar) |
| `.page-head`, `.page-head--split` | Kepala halaman: `.eyebrow`, `h1`, lalu `.lede`. Varian `--split` menaruh satu tombol di samping judul |
| `.page-section`, `.section-head` | Bagian halaman yang dipisah garis atas, dengan label kecil dan `h2` |
| `.panel` | Permukaan putih bergaris untuk form |
| `.rows`, `.row` | Daftar baris bergaris: isi di kiri, satu nilai atau tindakan di kanan |
| `.note`, `.note--muted` | Catatan penting dan catatan batasan |
| `.actions`, `.button`, `.text-link`, `.back-link` | Tindakan di akhir bagian, tautan berbentuk tombol, tautan teks, dan tautan kembali |
| `.eyebrow`, `.lede`, `.fine`, `.number` | Label kecil, pembuka, keterangan, dan angka sejajar |
| `.rise` | Kemunculan isi yang sudah terlihat saat halaman dibuka (lihat [Gerak](#gerak)) |

Ukuran dasar `h1`, `h2`, dan `h3` di `src/style.css` sudah mengikuti tabel tipografi di bawah, jadi halaman aplikasi tidak perlu menulis ulang ukuran judul.

## Prinsip

1. **Isi dulu, hiasan belakangan.** Setiap bagian menjawab satu pertanyaan pembaca dengan angka, contoh, atau tabel yang nyata. Bila sebuah bagian hanya berisi kalimat umum, hapus atau ganti dengan faktanya.
2. **Satu warna aksen.** Biru `--color-primary` dipakai untuk tindakan utama, label kecil di atas judul, dan penanda status aktif. Merah `--color-danger` hanya untuk penanda rumah di peta dan pesan gagal.
3. **Garis tipis, bukan bayangan.** Bagian dan baris dipisah garis 1 px. Bayangan (`--shadow-md`) hanya untuk elemen yang sedang aktif.
4. **Gerak harus punya fungsi.** Animasi dipakai untuk menunjukkan urutan, posisi, atau perubahan status, dan tidak berulang.
5. **Angka mengikuti instrumen.** Jumlah pertanyaan, arti nilai, dan tabel level diambil dari `src/content/instrument.ts`, tidak ditulis ulang di tiap halaman.

## Token

Selalu pakai variabel, jangan menulis kode warna langsung.

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `--color-primary` | `#2563EB` | Tombol utama, tautan, label kecil, status aktif |
| `--color-primary-hover` | `#1D4ED8` | Tombol utama saat disorot |
| `--color-primary-light` | `#EFF6FF` | Latar item aktif, misalnya di daftar isi |
| `--color-background` | `#F8FAFC` | Latar halaman |
| `--color-surface` | `#FFFFFF` | Latar bagian berselang (`.band`) dan kartu |
| `--color-surface-2` | `#F1F5F9` | Latar isian netral: batang kosong, kotak inisial |
| `--color-text` | `#0F172A` | Judul dan teks yang ditekankan |
| `--color-text-2` | `#334155` | Teks paragraf |
| `--color-muted` | `#64748B` | Keterangan kecil, nomor urut, catatan |
| `--color-border` | `#E2E8F0` | Garis pemisah bagian dan baris |
| `--color-border-2` | `#CBD5E1` | Garis yang perlu lebih tegas: tepi isian, garis jumlah pada tabel |
| `--color-danger` | `#DC2626` | Pesan gagal, penanda rumah |
| `--radius-sm` | 6 px | Tombol, kartu kecil, foto |
| `--radius-md` | 10 px | Kotak yang membungkus beberapa elemen |
| `--shadow-md` | — | Hanya elemen aktif |

## Tipografi

Satu keluarga huruf (`--font-sans`). Hierarki dibangun dari ukuran, ketebalan, dan warna, bukan dari huruf lain.

| Peran | Ukuran | Ketebalan | Lain-lain |
| --- | --- | --- | --- |
| Judul halaman (`h1`) | `clamp(2.5rem, 6vw, 4.25rem)` di Beranda, `clamp(2rem, 4.5vw, 3rem)` di halaman isi | 750 | `letter-spacing: -0.045em`, `line-height: 1.04`–`1.1` |
| Judul bagian (`h2`) | `clamp(1.5rem, 3.2vw, 2.25rem)` | 700 | `letter-spacing: -0.025em`, `text-wrap: balance` |
| Judul butir (`h3`) | `1.0625rem` | 650 | — |
| Label kecil (`.eyebrow`) | `0.8125rem` | 650 | Huruf besar, `letter-spacing: 0.04em`, warna aksen |
| Pembuka (`.lede`) | `1.125rem` | 400 | `line-height: 1.65`, warna `--color-text-2`, lebar maksimum 34rem |
| Paragraf | `1rem` | 400 | `line-height: 1.7`, warna `--color-text-2` |
| Keterangan (`.fine`) | `0.8125rem`–`0.875rem` | 400 | Warna `--color-muted` |
| Angka besar | `clamp(2.5rem, 6vw, 3.75rem)` | 750 | `font-variant-numeric: tabular-nums` |

- Lebar baris teks paling banyak 44rem. Paragraf yang melebar penuh di layar lebar sulit dibaca.
- Semua angka yang dibandingkan (skor, jumlah, jarak) memakai `font-variant-numeric: tabular-nums`.
- Judul bagian ditulis sebagai kalimat yang sudah memberi tahu isinya, misalnya "Tiga tingkat kebutuhan dukungan", bukan "Tentang Hasil".

## Tata letak

```css
.wrap { max-width: 1120px; margin: 0 auto; padding-left: 1.25rem; padding-right: 1.25rem; }
.section { padding-top: 4.5rem; padding-bottom: 4.5rem; }
.band { background: var(--color-surface); border-block: 1px solid var(--color-border); }
```

- Lebar isi 1120 px, sama dengan bilah navigasi.
- Bagian berselang antara latar halaman dan `.band` putih. Jangan menumpuk dua `.band` berurutan.
- Mulai dari satu kolom untuk ponsel, lalu tambah kolom di dua titik: **640 px** (kisi 2 kolom menjadi 4, daftar menjadi 3 kolom) dan **900 px** (tata letak dua kolom, elemen menempel).
- Dua kolom memakai perbandingan tidak sama, misalnya `1.05fr 0.95fr` atau `0.9fr 1.1fr`, dengan jarak 4rem. Teks di kiri, penunjang di kanan.
- Halaman tidak boleh bergulir mendatar pada lebar 390 px. Anak kisi yang berisi teks panjang diberi `min-width: 0`.

## Pola

### Kepala bagian

Label kecil, judul, lalu satu paragraf. Dipakai di awal setiap bagian.

```html
<header v-reveal class="section-head">
  <p class="eyebrow">Cara menjawab</p>
  <h2>Empat pilihan, dari belum muncul sampai mandiri</h2>
  <p>Satu paragraf yang menjelaskan bagian ini.</p>
</header>
```

```css
.section-head { max-width: 44rem; margin-bottom: 2.5rem; }
.section-head p:not(.eyebrow) { color: var(--color-text-2); line-height: 1.7; margin: 0; }
.eyebrow { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-primary); margin: 0 0 1rem; }
```

### Tindakan

Satu tombol utama per layar, ditemani paling banyak satu tautan teks.

```css
.actions { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
.button { display: inline-flex; align-items: center; min-height: 48px; padding: 0 1.25rem; border-radius: var(--radius-sm); background: var(--color-primary); color: #fff; font-weight: 650; }
.button:hover { background: var(--color-primary-hover); text-decoration: none; }
.text-link { font-weight: 600; text-underline-offset: 0.25em; }
```

Di dalam form dan halaman aplikasi (profil, asesmen, hasil), tetap pakai komponen `BaseButton` atau `Button` yang sudah ada. Kelas `.button` di atas untuk tautan yang tampil sebagai tombol di halaman publik.

### Daftar baris bergaris

Untuk daftar butir yang masing-masing punya nama, keterangan, dan satu nilai (lima aspek di Beranda). Tiap baris dipisah garis atas; nomor di kiri, nilai di kanan pada layar lebar.

```css
.aspect { display: grid; grid-template-columns: 2rem 1fr; gap: 0.5rem 1rem; padding: 1.5rem 0; border-top: 1px solid var(--color-border); }
@media (min-width: 900px) { .aspect { grid-template-columns: 2rem 1fr 12rem; } }
```

### Kisi sel bergaris

Untuk beberapa butir setara yang dibaca berdampingan (arti nilai 1–4). Garis antarsel dibuat dari celah 1 px di atas latar berwarna garis, bukan dari `border` tiap sel.

```css
.scores { display: grid; gap: 1px; background: var(--color-border); border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }
.scores li { background: var(--color-surface); padding: 1.5rem; }
```

### Kartu dengan status

Kartu polos bergaris tepi kiri. Saat aktif, garis kirinya berwarna aksen dan kartu mendapat bayangan.

```css
.level { padding: 1.5rem; border: 1px solid var(--color-border); border-left: 3px solid var(--color-border-2); border-radius: var(--radius-sm); background: var(--color-surface); transition: border-color 0.35s ease, box-shadow 0.35s ease; }
.level.is-active { border-left-color: var(--color-primary); box-shadow: var(--shadow-md); }
```

### Tabel

Tanpa garis tegak dan tanpa latar belang. Kolom angka rata kanan. Contohnya ada di Panduan.

```css
table { width: 100%; border-collapse: collapse; font-size: 0.9375rem; }
th, td { text-align: left; vertical-align: top; padding: 0.625rem 0.75rem 0.625rem 0; border-bottom: 1px solid var(--color-border); }
th { font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); border-bottom-color: var(--color-border-2); }
.number { text-align: right; font-variant-numeric: tabular-nums; }
```

### Catatan penting

Satu hal yang tidak boleh terlewat pembaca. Paling banyak satu per bagian. Contohnya ada di Panduan.

```css
.note { border-left: 3px solid var(--color-primary); padding: 0.25rem 0 0.25rem 1rem; color: var(--color-text); }
```

### Urutan langkah

Daftar bernomor dengan garis tegak di kiri (`.timeline` di Beranda). Pakai hanya bila urutannya memang penting; untuk langkah pendek di halaman isi, daftar bernomor biasa sudah cukup.

### Foto orang

Foto potret dengan perbandingan 4:5, `object-fit: cover`, sudut `--radius-sm`. Tanpa foto, tampilkan kotak `--color-surface-2` berisi inisial. Data orang ada di `src/content/people.ts`.

## Gerak

| Efek | Kapan dipakai | Cara |
| --- | --- | --- |
| Muncul saat halaman dibuka | Kepala halaman dan isi pertama yang sudah terlihat, di semua halaman | Kelas `.rise`; urutan diatur dengan `style="--i: 1"`, selisih 70 ms |
| Muncul saat masuk layar | Kepala bagian dan butir daftar yang berada di bawah lipatan | Direktif `v-reveal` |
| Halaman berganti | Setiap perpindahan rute | `Transition` bernama `page` di `src/App.vue`, pudar masuk 0,3 detik |
| Berurutan | Butir dalam satu baris atau daftar | `v-reveal="index"`, selisih 70 ms tiap butir |
| Batang terisi | Nilai yang dibandingkan antarbaris | `transform: scaleX()` yang dipicu kelas `is-visible` |
| Menempel saat digulir | Penunjang yang menemani teks panjang di sebelahnya (skala, daftar isi) | `position: sticky; top: 6rem`, hanya dari 900 px |
| Penanda mengikuti bacaan | Menunjukkan bagian atau butir yang sedang dibaca | `IntersectionObserver` dengan `rootMargin` yang menyisakan pita di tengah layar |

Cara memakai `v-reveal`:

```vue
<script setup lang="ts">
import { vReveal } from '@/directives/reveal'
</script>

<template>
  <header v-reveal class="section-head">…</header>
  <li v-for="(item, index) in items" :key="item.id" v-reveal="index">…</li>
</template>
```

Aturan:

- Durasi 0,2–0,45 detik untuk perubahan status dan 0,6–0,9 detik untuk kemunculan; garis yang tergambar boleh sampai 1,4 detik. Kurva kemunculan: `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Kemunculan dan perpindahan memakai `opacity` dan `transform`. Perubahan warna latar atau garis hanya untuk status aktif.
- Setiap animasi baru harus dimatikan di dalam `@media (prefers-reduced-motion: reduce)`. Untuk `v-reveal` ini sudah diatur di `src/style.css`.
- Isi yang sudah terlihat saat halaman dibuka memakai `.rise`, bukan `v-reveal`.
- Di halaman aplikasi, `v-reveal` hanya untuk daftar dan bagian yang dibaca (riwayat, hasil, daftar sekolah, daftar anak). Form, pilihan jawaban, dan tombol tidak dianimasikan saat muncul, supaya orang yang sedang mengisi tidak menunggu.
- Tidak ada animasi berulang, paralaks, atau angka yang menghitung naik.

## Menulis teks

- Sapa pembaca dengan "Anda". Kalimat pendek, satu gagasan per kalimat.
- Tulis yang dilakukan aplikasi, dengan angkanya: "sepuluh sekolah terdekat", bukan "rekomendasi sekolah terbaik".
- Skor tidak ditampilkan kepada orang tua, baik skor akhir maupun nilai 1–4 di pilihan jawaban. Yang ditampilkan adalah level, kebutuhan dukungan, dan penempatan dari `src/content/instrument.ts`.
- Desimal memakai koma (`0,6 km`).
- Sebut batasan secara terus terang: jarak garis lurus, daftar sekolah hanya Denpasar, hasil bukan diagnosis.
- Jangan menjanjikan hal yang belum ada di aplikasi. Bila perilaku aplikasi merepotkan pengguna, tulis apa adanya (lihat catatan tentang jawaban yang hilang di Panduan) dan catat untuk diperbaiki.
- Hindari kata pemasaran dan penguat kosong seperti "canggih", "terbaik", "solusi", "mudah dan cepat".
- Istilah mengikuti instrumen: "pertanyaan" untuk pembaca umum, "aspek" atau "bagian" untuk kelima kelompoknya, "Level 1–3", "Sekolah inklusi dengan dukungan ringan", "Sekolah inklusi dengan pendampingan rutin", "Sekolah khusus (SLB)".

## Aksesibilitas

- Tombol dan tautan utama setinggi minimal 48 px.
- Pilihan dibuat dari `input` radio atau checkbox yang sebenarnya. Bila tampilannya diganti, `input` tetap bisa difokus dan pembungkusnya menampilkan cincin fokus (`:has(:focus-visible)`).
- Unsur hiasan (batang, skala, ilustrasi) diberi `aria-hidden="true"` bila informasinya sudah ada di teks. Ilustrasi yang berdiri sendiri diberi `role="img"` dan `aria-label`.
- Foto diberi `alt` yang menyebut orangnya, serta `width`, `height`, dan `loading="lazy"`.
- Informasi tidak boleh hanya disampaikan lewat warna: status aktif juga dibedakan dengan garis, ketebalan huruf, atau teks.
- Satu `h1` per halaman, lalu `h2` untuk bagian dan `h3` untuk butir, tanpa melompati tingkat.

## Yang dihindari

- Gradien, bercak warna buram, dan latar bergambar.
- Emoji atau ikon sebagai hiasan di samping setiap judul.
- Deretan kartu seragam berisi ikon, judul dua kata, dan satu kalimat umum.
- Bayangan tebal dan sudut membulat besar pada setiap kotak.
- Lebih dari satu warna aksen, atau teks berwarna aksen untuk paragraf.
- Bagian yang ada hanya untuk mengisi halaman: testimoni karangan, angka tanpa sumber, logo mitra.

## Daftar periksa halaman baru

1. Tiap bagian punya kepala bagian dan menjawab satu pertanyaan pembaca.
2. Semua warna, sudut, dan bayangan memakai token.
3. Angka instrumen diambil dari `src/content/instrument.ts`.
4. Teks paragraf tidak lebih lebar dari 44rem.
5. Tata letak diperiksa pada 390 px dan 1280 px, tanpa gulir mendatar.
6. Setiap animasi mati pada `prefers-reduced-motion: reduce`, dan halaman tetap terbaca tanpa animasi.
7. Semua tindakan bisa dijangkau dengan papan ketik dan punya cincin fokus.
8. `npm run build` lulus.
