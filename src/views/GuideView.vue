<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { aspects, levels, retakeWait, scores } from '@/content/instrument'

const sections = [
  { id: 'untuk-siapa', title: 'Untuk siapa' },
  { id: 'persiapan', title: 'Sebelum mulai' },
  { id: 'mengisi', title: 'Mengisi asesmen' },
  { id: 'skor', title: 'Arti empat pilihan' },
  { id: 'hasil', title: 'Membaca hasil' },
  { id: 'sekolah', title: 'Rekomendasi sekolah' },
  { id: 'pdf', title: 'Laporan PDF' },
  { id: 'mengulang', title: 'Mengulang asesmen' },
  { id: 'batasan', title: 'Yang perlu diingat' },
]

// The table of contents marks the section that is crossing the upper part of the screen.
const active = ref(sections[0].id)
let observer: IntersectionObserver | null = null
let chosenUntil = 0
function choose(id: string) {
  active.value = id
  chosenUntil = Date.now() + 1000
}
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    // Just after a click the chosen section stays marked: the last ones are too short to reach the band the
    // observer watches, and the sections scrolled past on the way would take the mark.
    if (Date.now() < chosenUntil) return
    for (const entry of entries) {
      if (entry.isIntersecting) active.value = entry.target.id
    }
  }, { rootMargin: '-20% 0px -70% 0px' })
  for (const { id } of sections) {
    const section = document.getElementById(id)
    if (section) observer.observe(section)
  }
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="guide">
    <header class="guide-head rise">
      <p class="eyebrow">Panduan</p>
      <h1>Cara memakai LENTERA dan membaca hasilnya</h1>
      <p>Panduan langkah demi langkah, mulai dari membuat akun, mengisi asesmen, hingga memahami hasil dan rekomendasi sekolah.</p>
    </header>

    <div class="guide-body">
      <nav class="toc" aria-label="Daftar isi panduan">
        <ol>
          <li v-for="(section, index) in sections" :key="section.id">
            <a :href="`#${section.id}`" @click="choose(section.id)" :class="{ 'is-active': active === section.id }" :aria-current="active === section.id ? 'true' : undefined">
              <span>{{ index + 1 }}</span>{{ section.title }}
            </a>
          </li>
        </ol>
      </nav>

      <div class="guide-content">
        <section id="untuk-siapa">
          <h2>1. Untuk siapa</h2>
          <p>
            LENTERA dibuat untuk orang tua atau wali anak dengan autisme yang sedang menimbang jenis sekolah:
            sekolah inklusi dengan dukungan ringan, sekolah inklusi dengan pendampingan rutin, atau sekolah khusus (SLB).
          </p>
          <p>
            Yang mengisi sebaiknya orang yang paling sering mendampingi anak sehari-hari, karena pertanyaannya menanyakan
            perilaku yang terlihat di rumah dan di sekolah.
          </p>
        </section>

        <section id="persiapan">
          <h2>2. Sebelum mulai</h2>
          <ol class="steps">
            <li><strong>Buat akun</strong> dengan nomor telepon dan kata sandi minimal 8 karakter.</li>
            <li>
              <strong>Lengkapi profil dan tandai lokasi rumah.</strong> Di halaman Profil, ketuk peta, geser penandanya, atau pakai tombol
              "Gunakan lokasi saya", lalu simpan. Lokasi dipakai untuk mencari sekolah terdekat. Tanpa lokasi, sekolah tetap tampil tetapi tidak diurutkan.
            </li>
            <li><strong>Tambahkan data anak:</strong> nama atau inisial, tanggal lahir, dan jenis kelamin. Satu akun bisa untuk lebih dari satu anak.</li>
          </ol>
          <p class="note">
            Lokasi rumah bisa diganti kapan saja di halaman Profil. Sekolah terdekat dihitung saat asesmen dikirim, jadi pastikan lokasinya benar sebelum mengirim. Hasil yang sudah ada tidak berubah bila lokasi diganti kemudian.
          </p>
        </section>

        <section id="mengisi">
          <h2>3. Mengisi asesmen</h2>
          <p>Asesmen berisi 48 pertanyaan dalam lima bagian. Semuanya wajib dijawab, masing-masing dengan satu pilihan.</p>
          <table>
            <thead><tr><th scope="col">Bagian</th><th scope="col" class="number">Pertanyaan</th></tr></thead>
            <tbody>
              <tr v-for="aspect in aspects" :key="aspect.name"><td>{{ aspect.name }}</td><td class="number">{{ aspect.items }}</td></tr>
            </tbody>
            <tfoot><tr><td>Jumlah</td><td class="number">48</td></tr></tfoot>
          </table>
          <ul>
            <li>Pilih penjelasan yang paling menggambarkan anak <strong>saat ini</strong>, bukan yang Anda harapkan atau yang pernah terjadi sekali.</li>
            <li>Bila sebuah perilaku belum pernah Anda amati, amati sebentar atau tanyakan kepada guru atau terapis anak sebelum menjawab.</li>
            <li>Pertanyaan boleh dilewati dulu, tetapi semuanya harus terisi sebelum dikirim.</li>
            <li>Setelah pertanyaan terakhir, ringkasan jawaban tampil per bagian dan jawaban masih bisa diubah.</li>
            <li>Setelah dikirim, jawaban tidak bisa diubah lagi.</li>
          </ul>
          <p class="note">
            Jawaban tersimpan otomatis setiap kali Anda memilih. Bila pengisian terhenti, buka kembali asesmen di perangkat yang sama dan pilih "Lanjutkan pengisian".
          </p>
        </section>

        <section id="skor">
          <h2>4. Arti empat pilihan</h2>
          <p>
            Setiap pertanyaan punya empat pilihan, berurutan dari belum muncul sampai mandiri. Di asesmen, tiap pilihan ditulis sebagai
            contoh perilaku untuk pertanyaan itu. Arti umumnya sama di semua pertanyaan:
          </p>
          <table>
            <thead><tr><th scope="col">Pilihan</th><th scope="col">Penjelasan</th></tr></thead>
            <tbody>
              <tr v-for="score in scores" :key="score.value"><td><strong>{{ score.name }}</strong></td><td>{{ score.meaning }}</td></tr>
            </tbody>
          </table>
        </section>

        <section id="hasil">        </section>

        <section id="hasil">
          <h2>5. Membaca hasil</h2>
          <p>
            Dari 48 jawaban Anda, LENTERA menentukan satu dari tiga tingkat kebutuhan dukungan. Kelima bagian berbobot sama.
            Setiap tingkat disertai jenis sekolah yang disarankan untuk dipertimbangkan.
          </p>
          <table>
            <thead><tr><th scope="col">Level</th><th scope="col">Kebutuhan dukungan</th><th scope="col">Gambaran anak</th><th scope="col">Penempatan</th></tr></thead>
            <tbody>
              <tr v-for="level in levels" :key="level.name">
                <td class="nowrap"><strong>{{ level.name }}</strong></td><td>{{ level.need }}</td><td>{{ level.description }}</td><td>{{ level.placement }}</td>
              </tr>
            </tbody>
          </table>
          <p>Halaman hasil menampilkan skor akhir, level, penempatan, dan penjelasannya.</p>
        </section>

        <section id="sekolah">
          <h2>6. Rekomendasi sekolah</h2>
          <p>LENTERA menampilkan sekolah yang jenisnya sesuai dengan penempatan pada hasil.</p>
          <ul>
            <li><strong>Bila lokasi rumah terisi:</strong> sepuluh sekolah terdekat, diberi nomor dari yang paling dekat, dengan jarak dari rumah.</li>
            <li><strong>Bila lokasi rumah kosong:</strong> semua sekolah yang jenisnya sesuai, tanpa urutan.</li>
          </ul>
          <p>
            Di atas daftar ada peta dengan penanda rumah dan sekolah. Pilihan "Radius dari tempat tinggal" membatasi peta dan daftar pada sekolah di dalam
            lingkaran 1 sampai 10 km; perbesar radius bila ada sekolah yang tersembunyi.
          </p>
          <p class="note">
            Jarak diukur garis lurus, jadi bisa berbeda dari jarak tempuh di jalan. Daftar sekolah saat ini mencakup Kota Denpasar dan tidak memuat kuota, biaya,
            atau layanan pendamping. Hubungi sekolah untuk memastikannya.
          </p>
        </section>

        <section id="pdf">
          <h2>7. Laporan PDF</h2>
          <p>Di halaman detail hasil dan di Riwayat ada tombol unduh. Saat ditekan, pilih versi lengkap atau versi ringkas. Versi lengkap memuat:</p>
          <ul>
            <li>identitas anak dan orang tua atau wali serta tanggal hasil;</li>
            <li>cara anak berkomunikasi, bila diisi di data anak;</li>
            <li>level, penempatan, dan penjelasannya;</li>
            <li>level kebutuhan dukungan pada tiap aspek yang diamati;</li>
            <li>semua pertanyaan dengan jawaban yang Anda pilih;</li>
            <li>sekolah yang direkomendasikan beserta alamat dan jaraknya.</li>
          </ul>
          <p>Versi ringkas memuat hal yang sama tanpa daftar pertanyaan dan jawaban.</p>
          <p>Laporan ini bisa dibawa saat berdiskusi dengan sekolah, psikolog, atau terapis.</p>
        </section>

        <section id="mengulang">
          <h2>8. Mengulang asesmen</h2>
          <p>
            Asesmen untuk anak yang sama baru bisa diisi lagi setelah {{ retakeWait }}. Jeda ini memberi waktu agar perkembangan anak dapat terlihat.
            Bila Anda mencoba lebih awal, aplikasi menampilkan tanggal asesmen berikutnya tersedia. Hasil sebelumnya tetap bisa dilihat di Riwayat.
          </p>
        </section>

        <section id="batasan">
          <h2>9. Yang perlu diingat</h2>
          <ul>
            <li><strong>Bukan alat diagnosis.</strong> LENTERA tidak menentukan apakah seorang anak memiliki autisme dan tidak menggantikan penilaian psikolog, dokter, atau terapis.</li>
            <li><strong>Bukan satu-satunya dasar.</strong> Gunakan hasil ini sebagai bahan diskusi dengan sekolah dan profesional yang mengenal anak Anda.</li>
            <li><strong>Bergantung pada jawaban.</strong> Hasil hanya seakurat pengamatan yang dipakai untuk menjawab.</li>
            <li><strong>Berbasis penelitian.</strong> Instrumen dan aturan penempatan LENTERA disusun dalam penelitian tesis.</li>
          </ul>
          <RouterLink class="guide-action" to="/assessment">Mulai asesmen</RouterLink>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.guide { max-width: 1120px; margin: 0 auto; padding: 3.5rem 1.25rem 5rem; }
.guide-head { max-width: 44rem; margin-bottom: 3rem; }
.eyebrow { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-primary); margin: 0 0 1rem; }
h1 { font-size: clamp(2rem, 4.5vw, 3rem); font-weight: 750; letter-spacing: -0.035em; line-height: 1.1; margin: 0 0 1rem; text-wrap: balance; }
.guide-head p:last-child { font-size: 1.0625rem; color: var(--color-text-2); line-height: 1.65; margin: 0; }

.guide-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2.5rem; }
.toc ol { list-style: none; margin: 0; padding: 0; display: flex; gap: 0.25rem; overflow-x: auto; }
.toc a { display: flex; gap: 0.5rem; align-items: baseline; padding: 0.5rem 0.75rem; border-radius: var(--radius-sm); color: var(--color-text-2); font-size: 0.9375rem; font-weight: 500; white-space: nowrap; transition: background-color 0.2s ease, color 0.2s ease; }
.toc a:hover { text-decoration: none; background: var(--color-surface-2); }
.toc a span { color: var(--color-muted); font-variant-numeric: tabular-nums; }
.toc a.is-active { color: var(--color-primary); background: var(--color-primary-light); font-weight: 650; }
.toc a.is-active span { color: inherit; }

.guide-content { max-width: 44rem; min-width: 0; }
.guide-content section { padding: 2.5rem 0; border-top: 1px solid var(--color-border); scroll-margin-top: 5rem; }
.guide-content section:first-child { padding-top: 0; border-top: 0; }
h2 { font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 1rem; }
h3 { font-size: 1.0625rem; font-weight: 650; margin: 1.75rem 0 0.5rem; }
.guide-content p, .guide-content li { color: var(--color-text-2); line-height: 1.7; }
.guide-content ul, .guide-content ol { padding-left: 1.25rem; margin: 0 0 1rem; display: grid; gap: 0.5rem; }
/* The base stylesheet removes list markers; a guide needs them. */
.guide-content ul { list-style: disc; }
.guide-content ol { list-style: decimal; }
.guide-content strong { color: var(--color-text); }
.note { border-left: 3px solid var(--color-primary); padding: 0.25rem 0 0.25rem 1rem; color: var(--color-text); }

table { width: 100%; border-collapse: collapse; margin: 0 0 1.25rem; font-size: 0.9375rem; }
th, td { text-align: left; vertical-align: top; padding: 0.625rem 0.75rem 0.625rem 0; border-bottom: 1px solid var(--color-border); color: var(--color-text-2); line-height: 1.5; }
th { font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); border-bottom-color: var(--color-border-2); }
tfoot td { font-weight: 700; color: var(--color-text); border-bottom: 0; }
.number { text-align: right; font-variant-numeric: tabular-nums; width: 6rem; }
.nowrap { white-space: nowrap; }

.guide-action { display: inline-flex; align-items: center; min-height: 48px; margin-top: 1rem; padding: 0 1.25rem; border-radius: var(--radius-sm); background: var(--color-primary); color: #fff; font-weight: 650; }
.guide-action:hover { background: var(--color-primary-hover); text-decoration: none; }

@media (min-width: 900px) {
  .guide-body { grid-template-columns: 15rem minmax(0, 1fr); gap: 4rem; align-items: start; }
  /* The table of contents stays beside the text while it scrolls. */
  .toc { position: sticky; top: 6rem; }
  .toc ol { flex-direction: column; overflow: visible; }
  .toc a { white-space: normal; }
}
</style>
