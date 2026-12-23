<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import arrowRight from '@iconify-icons/lucide/arrow-right'
import bookOpen from '@iconify-icons/lucide/book-open'
import chartColumn from '@iconify-icons/lucide/chart-column'
import fileText from '@iconify-icons/lucide/file-text'
import logIn from '@iconify-icons/lucide/log-in'
import mail from '@iconify-icons/lucide/mail'
import mapPin from '@iconify-icons/lucide/map-pin'
import messageCircle from '@iconify-icons/lucide/message-circle'
import plus from '@iconify-icons/lucide/plus'
import school from '@iconify-icons/lucide/school'
import userPlus from '@iconify-icons/lucide/user-plus'
import { contact } from '@/content/contact'
import { vReveal } from '@/directives/reveal'
import { useAuthStore } from '@/stores/auth/auth'

const auth = useAuthStore()

// A channel without a value is shown as not yet available instead of being hidden,
// so a visitor can see which ways of reaching the team will exist.
const channels = computed(() => [
  { icon: mail, name: 'Email', value: contact.email, href: contact.email && `mailto:${contact.email}`, hint: 'Untuk pertanyaan yang butuh penjelasan panjang atau lampiran.' },
  { icon: messageCircle, name: 'WhatsApp', value: contact.whatsapp && `+${contact.whatsapp}`, href: contact.whatsapp && `https://wa.me/${contact.whatsapp}`, hint: 'Untuk pertanyaan singkat tentang cara memakai aplikasi.' },
  { icon: mapPin, name: 'Lokasi penelitian', value: contact.address, href: '', hint: 'Tempat tim peneliti dapat ditemui.' },
])

const shortcuts = computed(() => [
  { icon: bookOpen, to: '/panduan#mengisi', title: 'Cara mengisi asesmen', text: '48 pertanyaan, empat pilihan, dan yang perlu disiapkan.' },
  { icon: chartColumn, to: '/panduan#hasil', title: 'Membaca skor dan level', text: 'Arti skor akhir 1,00–4,00 dan tiga level dukungan.' },
  { icon: school, to: '/panduan#sekolah', title: 'Rekomendasi sekolah', text: 'Sepuluh sekolah terdekat, peta, dan pilihan radius.' },
  { icon: fileText, to: '/panduan#pdf', title: 'Laporan PDF', text: 'Isi laporan yang bisa dibawa ke sekolah atau terapis.' },
  ...(auth.isAuthenticated
    ? [{ icon: logIn, to: '/profile', title: 'Profil dan lokasi rumah', text: 'Ubah data Anda atau tandai rumah di peta.' }]
    : [
        { icon: userPlus, to: '/register', title: 'Buat akun', text: 'Cukup nomor telepon dan kata sandi.' },
        { icon: logIn, to: '/login', title: 'Masuk', text: 'Lanjutkan dengan akun yang sudah ada.' },
      ]),
])

// Each answer describes what the app does today.
const questions = [
  {
    q: 'Apakah LENTERA bisa mendiagnosis autisme?',
    a: 'Tidak. LENTERA tidak menetapkan apakah seorang anak memiliki autisme. Hasilnya adalah bahan pertimbangan penempatan sekolah dan tidak menggantikan penilaian psikolog, dokter, atau terapis.',
  },
  {
    q: 'Kenapa daftar sekolah saya kosong, sedikit, atau tidak berurutan?',
    a: 'Ada tiga kemungkinan. Lokasi rumah belum ditandai di Profil saat asesmen dikirim, sehingga sekolah tampil tanpa urutan. Radius di halaman rekomendasi terlalu kecil; perbesar radiusnya. Atau rumah Anda di luar Kota Denpasar, sedangkan daftar sekolah saat ini hanya mencakup Denpasar.',
  },
  {
    q: 'Saya sudah menandai lokasi rumah, tetapi hasil lama tidak berubah.',
    a: 'Sekolah terdekat dihitung saat asesmen dikirim. Hasil yang sudah ada tidak dihitung ulang; isi asesmen baru agar lokasi yang sekarang dipakai.',
  },
  {
    q: 'Bisakah jawaban diubah setelah dikirim?',
    a: 'Tidak. Sebelum dikirim, semua jawaban tampil untuk ditinjau dan masih bisa diubah. Setelah dikirim, isi asesmen baru; hasil lama tetap tersimpan di Riwayat.',
  },
  {
    q: 'Saya lupa kata sandi.',
    a: 'Aplikasi belum punya fitur atur ulang kata sandi. Hubungi tim peneliti dengan menyebutkan nomor telepon akun Anda.',
  },
  {
    q: 'Data apa saja yang disimpan?',
    a: 'Nomor telepon, profil orang tua atau wali (nama, tanggal lahir, jenis kelamin, alamat, dan lokasi rumah bila ditandai), data anak (nama atau inisial, tanggal lahir, jenis kelamin), jawaban asesmen, serta hasilnya. Kata sandi tidak disimpan dalam bentuk aslinya.',
  },
]
</script>

<template>
  <div class="contact">
    <header class="contact-head">
      <div class="wrap">
        <p class="eyebrow">Kontak dan bantuan</p>
        <h1>Ada yang perlu ditanyakan?</h1>
        <p class="lede">
          Sebagian besar pertanyaan sudah terjawab di Panduan dan di daftar pertanyaan di bawah.
          Untuk hal lain, hubungi tim peneliti melalui jalur berikut.
        </p>
      </div>
    </header>

    <!-- Channels -->
    <section class="wrap section">
      <h2 v-reveal class="section-title">Hubungi tim peneliti</h2>
      <ul class="channels">
        <li v-for="(channel, index) in channels" :key="channel.name" v-reveal="index" class="channel" :class="{ 'channel--pending': !channel.value }">
          <span class="chip" aria-hidden="true"><Icon :icon="channel.icon" /></span>
          <h3>{{ channel.name }}</h3>
          <a v-if="channel.href" class="channel-value" :href="channel.href">{{ channel.value }}</a>
          <p v-else-if="channel.value" class="channel-value">{{ channel.value }}</p>
          <p v-else class="channel-value">Belum tersedia</p>
          <p class="channel-hint">{{ channel.hint }}</p>
        </li>
      </ul>
      <p v-reveal class="notice">
        <template v-if="contact.hours">Pesan dijawab pada {{ contact.hours }}.</template>
        <template v-else>Informasi kontak resmi sedang disiapkan. Untuk sementara, sampaikan pertanyaan melalui pihak penyelenggara penelitian yang mengundang Anda.</template>
        Saat menghubungi, sebutkan nomor telepon akun, tanggal asesmen, dan pesan yang muncul di layar bila ada.
      </p>
    </section>

    <!-- Shortcuts -->
    <section class="band">
      <div class="wrap section">
        <h2 v-reveal class="section-title">Akses cepat</h2>
        <ul class="shortcuts">
          <li v-for="(shortcut, index) in shortcuts" :key="shortcut.to" v-reveal="index">
            <RouterLink :to="shortcut.to" class="shortcut">
              <span class="chip" aria-hidden="true"><Icon :icon="shortcut.icon" /></span>
              <span class="shortcut-text"><strong>{{ shortcut.title }}</strong><span>{{ shortcut.text }}</span></span>
              <Icon class="shortcut-arrow" :icon="arrowRight" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- Questions -->
    <section class="wrap section">
      <h2 v-reveal class="section-title">Pertanyaan yang sering muncul</h2>
      <div class="questions">
        <details v-for="(item, index) in questions" :key="item.q" v-reveal="index">
          <summary>{{ item.q }}<Icon :icon="plus" aria-hidden="true" /></summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </section>
  </div>
</template>

<style scoped>
.wrap { max-width: 1120px; margin: 0 auto; padding-left: 1.25rem; padding-right: 1.25rem; }
.section { padding-top: 3.5rem; padding-bottom: 3.5rem; }
.band { background: var(--color-surface); border-block: 1px solid var(--color-border); }

/* Head: a tinted band, so the page does not open on a blank sheet. */
.contact-head { background: var(--color-primary-light); border-bottom: 1px solid var(--color-border); }
.contact-head .wrap { padding-top: 4rem; padding-bottom: 3.5rem; }
.eyebrow { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-primary); margin: 0 0 1rem; }
h1 { font-size: clamp(2rem, 4.5vw, 3rem); font-weight: 750; letter-spacing: -0.035em; line-height: 1.1; margin: 0 0 1rem; }
.lede { font-size: 1.0625rem; line-height: 1.65; color: var(--color-text-2); max-width: 40rem; margin: 0; }
.section-title { font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 1.5rem; }
h3 { font-size: 1.0625rem; font-weight: 650; margin: 0; }

.chip { display: grid; place-items: center; flex: none; width: 2.75rem; height: 2.75rem; border-radius: var(--radius-md); background: var(--color-primary-light); color: var(--color-primary); font-size: 1.25rem; }

/* Channels */
.channels, .shortcuts { list-style: none; margin: 0; padding: 0; display: grid; gap: 1rem; }
.channel { display: grid; align-content: start; gap: 0.375rem; padding: 1.5rem; background: var(--color-surface); border: 1px solid var(--color-border); border-top: 3px solid var(--color-primary); border-radius: var(--radius-md); }
.channel .chip { margin-bottom: 0.75rem; }
.channel-value { margin: 0; font-size: 1.0625rem; font-weight: 650; color: var(--color-text); overflow-wrap: anywhere; }
a.channel-value { color: var(--color-primary); }
.channel-hint { margin: 0.25rem 0 0; font-size: 0.875rem; line-height: 1.55; color: var(--color-muted); }
/* A channel that is not available yet is outlined, not filled. */
.channel--pending { border-style: dashed; border-top-style: dashed; border-color: var(--color-border-2); background: transparent; }
.channel--pending .chip { background: var(--color-surface-2); color: var(--color-muted); }
.channel--pending .channel-value { color: var(--color-muted); font-weight: 600; }
.notice { margin: 1.5rem 0 0; max-width: 44rem; padding: 0.25rem 0 0.25rem 1rem; border-left: 3px solid var(--color-primary); color: var(--color-text-2); line-height: 1.7; }

/* Shortcuts */
.shortcut { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-background); color: inherit; transition: border-color 0.2s ease, background-color 0.2s ease; }
.shortcut:hover { text-decoration: none; border-color: var(--color-primary); background: var(--color-primary-light); }
.shortcut-text { display: grid; gap: 0.125rem; min-width: 0; flex: 1; }
.shortcut-text strong { font-weight: 650; color: var(--color-text); }
.shortcut-text span { font-size: 0.875rem; line-height: 1.5; color: var(--color-text-2); }
.shortcut-arrow { flex: none; color: var(--color-muted); transition: transform 0.2s ease, color 0.2s ease; }
.shortcut:hover .shortcut-arrow { color: var(--color-primary); transform: translateX(4px); }

/* Questions */
.questions { max-width: 48rem; border-top: 1px solid var(--color-border); }
details { border-bottom: 1px solid var(--color-border); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.125rem 0; font-weight: 650; color: var(--color-text); cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary svg { flex: none; color: var(--color-primary); transition: transform 0.25s ease; }
details[open] summary svg { transform: rotate(45deg); }
details p { margin: 0; padding: 0 2rem 1.25rem 0; color: var(--color-text-2); line-height: 1.7; }

@media (min-width: 640px) {
  .shortcuts { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 900px) {
  .channels { grid-template-columns: repeat(3, 1fr); }
  .shortcuts { grid-template-columns: repeat(3, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .shortcut-arrow, summary svg { transition: none; }
}
</style>
