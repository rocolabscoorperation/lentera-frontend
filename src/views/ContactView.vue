<script setup lang="ts">
import { computed, ref } from 'vue'
import { useElementBounding, useWindowSize } from '@vueuse/core'
import { Icon } from '@iconify/vue'
import arrowUpRight from '@iconify-icons/lucide/arrow-up-right'
import plus from '@iconify-icons/lucide/plus'
import { contact } from '@/content/contact'
import { vReveal } from '@/directives/reveal'
import { useAuthStore } from '@/stores/auth/auth'

const auth = useAuthStore()

// A channel without a value stays in the list and says so, instead of being hidden.
const channels = computed(() => [
  { name: 'Email', value: contact.email, href: contact.email && `mailto:${contact.email}`, hint: 'Untuk pertanyaan panjang atau yang butuh lampiran' },
  { name: 'WhatsApp', value: contact.whatsapp && `+${contact.whatsapp}`, href: contact.whatsapp && `https://wa.me/${contact.whatsapp}`, hint: 'Untuk pertanyaan singkat tentang cara memakai aplikasi' },
  { name: 'Lokasi penelitian', value: contact.address, href: '', hint: 'Tempat tim peneliti dapat ditemui' },
])

const shortcuts = computed(() => [
  { to: '/panduan#mengisi', title: 'Cara mengisi asesmen', text: '48 pertanyaan, empat pilihan, dan yang perlu disiapkan' },
  { to: '/panduan#hasil', title: 'Membaca skor dan level', text: 'Skor akhir 1,00–4,00 dan tiga level dukungan' },
  { to: '/panduan#sekolah', title: 'Rekomendasi sekolah', text: 'Sepuluh sekolah terdekat, peta, dan pilihan radius' },
  { to: '/panduan#pdf', title: 'Laporan PDF', text: 'Isi laporan yang bisa dibawa ke sekolah atau terapis' },
  ...(auth.isAuthenticated
    ? [{ to: '/profile', title: 'Profil dan lokasi rumah', text: 'Ubah data Anda atau tandai rumah di peta' }]
    : [
        { to: '/register', title: 'Buat akun', text: 'Cukup nomor telepon dan kata sandi' },
        { to: '/login', title: 'Masuk', text: 'Lanjutkan dengan akun yang sudah ada' },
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
const number = (index: number) => String(index + 1).padStart(2, '0')

// The row of large words slides sideways as it crosses the screen: 0 when it enters at the bottom, 1 when it leaves at the top.
const band = ref<HTMLElement | null>(null)
const { top, height } = useElementBounding(band)
const { height: viewport } = useWindowSize()
const drift = computed(() => Math.min(1, Math.max(0, (viewport.value - top.value) / (viewport.value + height.value || 1))))
</script>

<template>
  <div class="contact">
    <!-- Opening: a dark sheet with the question set very large -->
    <header class="dark opening">
      <div class="wrap">
        <p class="meta"><span>Kontak dan bantuan</span><span>Prototipe penelitian skripsi</span></p>
        <h1>
          <span class="line"><span>Ada yang perlu</span></span>
          <span class="line"><span class="accent">ditanyakan?</span></span>
        </h1>
        <p class="lede">
          Sebagian besar pertanyaan sudah terjawab di Panduan dan di tanya jawab di bawah.
          Untuk hal lain, hubungi tim peneliti.
        </p>
      </div>

      <!-- Channels: one wide row each -->
      <div class="wrap">
        <ul class="rows">
          <li v-for="(channel, index) in channels" :key="channel.name" v-reveal="index">
            <component :is="channel.href ? 'a' : 'div'" class="row" :class="{ 'row--link': channel.href }" :href="channel.href || undefined">
              <span class="row-number">{{ number(index) }}</span>
              <span class="row-name">{{ channel.name }}</span>
              <span class="row-value" :class="{ 'row-value--pending': !channel.value }">{{ channel.value || 'Belum tersedia' }}</span>
              <span class="row-hint">{{ channel.hint }}</span>
              <Icon v-if="channel.href" class="row-arrow" :icon="arrowUpRight" aria-hidden="true" />
            </component>
          </li>
        </ul>
        <p v-reveal class="opening-note">
          <template v-if="contact.hours">Pesan dijawab pada {{ contact.hours }}.</template>
          <template v-else>Kontak resmi sedang disiapkan. Untuk sementara, sampaikan pertanyaan melalui pihak penyelenggara penelitian yang mengundang Anda.</template>
          Sebutkan nomor telepon akun, tanggal asesmen, dan pesan yang muncul di layar bila ada.
        </p>
      </div>
    </header>

    <!-- Shortcuts: a numbered index, not cards -->
    <section class="wrap section">
      <p v-reveal class="label">Akses cepat</p>
      <ol class="index">
        <li v-for="(shortcut, index) in shortcuts" :key="shortcut.to" v-reveal="index">
          <RouterLink :to="shortcut.to" class="index-link">
            <span class="index-number">{{ number(index) }}</span>
            <span class="index-title">{{ shortcut.title }}</span>
            <span class="index-text">{{ shortcut.text }}</span>
            <Icon class="index-arrow" :icon="arrowUpRight" aria-hidden="true" />
          </RouterLink>
        </li>
      </ol>
    </section>

    <!-- A row of large words that slides with the scroll; decoration only -->
    <div ref="band" class="words" aria-hidden="true">
      <p :style="{ '--drift': drift }">Panduan <i>·</i> Tanya jawab <i>·</i> Bantuan <i>·</i> Panduan <i>·</i> Tanya jawab <i>·</i> Bantuan</p>
    </div>

    <!-- Questions -->
    <section class="wrap section faq">
      <header v-reveal class="faq-head">
        <p class="label">Tanya jawab</p>
        <h2>Pertanyaan yang sering muncul</h2>
        <p class="faq-count">{{ number(questions.length - 1) }} pertanyaan</p>
      </header>
      <div class="questions">
        <details v-for="(item, index) in questions" :key="item.q" v-reveal="index">
          <summary><span class="question-number">{{ number(index) }}</span><span>{{ item.q }}</span><Icon :icon="plus" aria-hidden="true" /></summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </section>

    <!-- Closing: one very large link -->
    <section class="dark closing">
      <div class="wrap">
        <p v-reveal class="label">Belum terjawab?</p>
        <RouterLink v-reveal="1" to="/panduan" class="closing-link">
          <span>Baca panduan lengkap</span><Icon :icon="arrowUpRight" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.wrap { max-width: 1120px; margin: 0 auto; padding-left: 1.25rem; padding-right: 1.25rem; }
.section { padding-top: 5rem; padding-bottom: 5rem; }
.label { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); margin: 0 0 1.5rem; }

/* The dark sheet. Its own text colours, because the page tokens are made for light surfaces. */
.dark { --on-dark: #F8FAFC; --on-dark-muted: #94A3B8; --on-dark-line: rgba(248, 250, 252, 0.16); --on-dark-accent: #7CB1FF; background: var(--color-text); color: var(--on-dark); }
.dark .label { color: var(--on-dark-muted); }

/* Opening */
.opening { padding: 3rem 0 4rem; }
.meta { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--on-dark-muted); margin: 0 0 clamp(3rem, 9vw, 7rem); }
h1 { font-size: clamp(2.75rem, 11vw, 8.5rem); font-weight: 750; letter-spacing: -0.055em; line-height: 0.95; margin: 0 0 2.5rem; }
/* Each line of the headline rises out of its own clipped box as the page opens. */
.line { display: block; overflow: hidden; padding-bottom: 0.08em; }
.line > span { display: inline-block; animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
.line:nth-child(2) > span { animation-delay: 0.12s; }
.accent { color: var(--on-dark-accent); }
@keyframes rise { from { transform: translateY(105%); } to { transform: none; } }
.lede { max-width: 32rem; font-size: 1.0625rem; line-height: 1.65; color: var(--on-dark-muted); margin: 0 0 clamp(3rem, 8vw, 5.5rem); }

/* Channel rows */
.rows, .index { list-style: none; margin: 0; padding: 0; }
.rows { border-top: 1px solid var(--on-dark-line); }
.row { position: relative; display: grid; grid-template-columns: 2.5rem 1fr; gap: 0.25rem 1rem; padding: 1.5rem 0; border-bottom: 1px solid var(--on-dark-line); color: inherit; isolation: isolate; }
.row-number { grid-row: span 3; font-size: 0.8125rem; font-weight: 600; color: var(--on-dark-muted); font-variant-numeric: tabular-nums; padding-top: 0.5rem; }
.row-name { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.08em; text-transform: uppercase; color: var(--on-dark-muted); }
.row-value { font-size: clamp(1.5rem, 4.2vw, 2.75rem); font-weight: 700; letter-spacing: -0.03em; line-height: 1.15; overflow-wrap: anywhere; }
/* A missing value is stated quietly; only a real address or number is set large. */
.row-value--pending { font-size: 1.25rem; font-weight: 600; letter-spacing: -0.01em; color: var(--on-dark-muted); }
.row-hint { font-size: 0.9375rem; color: var(--on-dark-muted); }
.row-arrow { position: absolute; right: 0; top: 1.75rem; font-size: 1.75rem; transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
/* A row that leads somewhere fills with the accent from the left when pointed at. */
.row--link::before { content: ''; position: absolute; inset: 0 -1.25rem; z-index: -1; background: var(--color-primary); transform: scaleX(0); transform-origin: left; transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); }
.row--link:hover { text-decoration: none; }
.row--link:hover::before, .row--link:focus-visible::before { transform: scaleX(1); }
.row--link:hover .row-arrow, .row--link:focus-visible .row-arrow { transform: translate(4px, -4px); }
.row--link:hover :is(.row-number, .row-name, .row-hint) { color: var(--on-dark); }
.opening-note { max-width: 40rem; margin: 2rem 0 0; font-size: 0.9375rem; line-height: 1.7; color: var(--on-dark-muted); }

/* Shortcut index */
.index { border-top: 1px solid var(--color-border-2); }
.index-link { position: relative; display: grid; grid-template-columns: 2.5rem 1fr 2rem; gap: 0.125rem 1rem; align-items: baseline; padding: 1.25rem 0; border-bottom: 1px solid var(--color-border-2); color: inherit; }
.index-link:hover { text-decoration: none; }
.index-number { grid-row: span 2; font-size: 0.8125rem; font-weight: 600; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.index-title { font-size: clamp(1.25rem, 3vw, 1.875rem); font-weight: 700; letter-spacing: -0.025em; line-height: 1.2; color: var(--color-text); transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.2s ease; }
.index-text { grid-column: 2; font-size: 0.9375rem; color: var(--color-text-2); }
.index-arrow { grid-column: 3; grid-row: 1 / span 2; align-self: center; font-size: 1.5rem; color: var(--color-muted); transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.2s ease; }
.index-link:hover .index-title, .index-link:focus-visible .index-title { transform: translateX(0.75rem); color: var(--color-primary); }
.index-link:hover .index-arrow, .index-link:focus-visible .index-arrow { transform: translate(4px, -4px); color: var(--color-primary); }

/* Large words */
.words { overflow: hidden; border-block: 1px solid var(--color-border); padding: 1.5rem 0; }
.words p { margin: 0; white-space: nowrap; font-size: clamp(3rem, 12vw, 9rem); font-weight: 750; letter-spacing: -0.05em; line-height: 1; transform: translateX(calc(var(--drift) * -35%)); will-change: transform;
  /* Outlined letters: the fill is the page colour and is painted over the inner half of the stroke, which also hides the seams where strokes of one letter overlap. */
  color: var(--color-background); -webkit-text-stroke: 0.03em var(--color-border-2); paint-order: stroke fill; }
.words i { font-style: normal; -webkit-text-stroke: 0; color: var(--color-primary); }

/* Questions */
.faq { display: grid; gap: 2.5rem; }
.faq h2 { font-size: clamp(1.75rem, 4vw, 2.75rem); font-weight: 750; letter-spacing: -0.035em; line-height: 1.1; margin: 0 0 1rem; text-wrap: balance; }
.faq-count { margin: 0; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.questions { border-top: 1px solid var(--color-border-2); }
details { border-bottom: 1px solid var(--color-border-2); }
summary { display: grid; grid-template-columns: 2.5rem 1fr auto; gap: 1rem; align-items: baseline; padding: 1.375rem 0; font-size: clamp(1.0625rem, 2vw, 1.3125rem); font-weight: 650; letter-spacing: -0.015em; line-height: 1.35; color: var(--color-text); cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
.question-number { font-size: 0.8125rem; font-weight: 600; color: var(--color-muted); font-variant-numeric: tabular-nums; }
summary svg { align-self: center; font-size: 1.25rem; color: var(--color-primary); transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1); }
details[open] summary svg { transform: rotate(45deg); }
details[open] summary { color: var(--color-primary); }
details p { margin: 0; padding: 0 2.25rem 1.5rem 3.5rem; color: var(--color-text-2); line-height: 1.7; max-width: 44rem; }

/* Closing */
.closing { padding: 4.5rem 0 5.5rem; }
.closing-link { display: inline-flex; align-items: center; gap: 0.25em; font-size: clamp(2rem, 7.5vw, 5.5rem); font-weight: 750; letter-spacing: -0.045em; line-height: 1.05; color: var(--on-dark); background: linear-gradient(currentColor, currentColor) left bottom / 0 0.06em no-repeat; transition: background-size 0.5s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.2s ease; padding-bottom: 0.08em; }
.closing-link:hover, .closing-link:focus-visible { text-decoration: none; background-size: 100% 0.06em; color: var(--on-dark-accent); }
.closing-link svg { flex: none; font-size: 0.8em; transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
.closing-link:hover svg { transform: translate(0.08em, -0.08em); }

@media (min-width: 760px) {
  .opening { padding-top: 3.5rem; }
  .row { grid-template-columns: 4rem 12rem 1fr 3rem; align-items: baseline; padding: 2rem 0; }
  .row-number { grid-row: auto; padding-top: 0; }
  .row-hint { grid-column: 3; }
  .row-arrow { position: static; grid-column: 4; grid-row: 1; justify-self: end; align-self: center; }
  .index-link { grid-template-columns: 4rem 1.1fr 1fr 2rem; padding: 1.75rem 0; }
  .index-number { grid-row: auto; }
  .index-text { grid-column: 3; }
  .index-arrow { grid-column: 4; grid-row: 1; }
  summary { grid-template-columns: 4rem 1fr auto; }
  details p { padding-left: 5rem; }
}
@media (min-width: 960px) {
  .faq { grid-template-columns: 0.8fr 1.2fr; gap: 5rem; align-items: start; }
  /* The heading stays beside the questions while they scroll. */
  .faq-head { position: sticky; top: 6rem; }
}
@media (prefers-reduced-motion: reduce) {
  .line > span { animation: none; }
  .words p { transform: none; }
  .row--link::before, .row-arrow, .index-title, .index-arrow, summary svg, .closing-link, .closing-link svg { transition: none; }
}
</style>
