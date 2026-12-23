<script setup lang="ts">
import { computed } from 'vue'
import { useWindowScroll } from '@vueuse/core'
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

// The brand mark and the rings turn a little as the page scrolls.
const { y: scrolled } = useWindowScroll()
const turn = computed(() => `${(scrolled.value * 0.06).toFixed(1)}deg`)
</script>

<template>
  <div class="contact" :style="{ '--turn': turn }">
    <!-- Shapes drawn once and reused: the LENTERA mark, a spark, and a wavy rule. -->
    <svg class="defs" aria-hidden="true">
      <symbol id="mark" viewBox="0 0 48 48"><path d="M24 4v40M4 24h40M9.9 9.9l28.2 28.2M38.1 9.9 9.9 38.1" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" /></symbol>
      <symbol id="spark" viewBox="0 0 24 24"><path d="M12 1c1 6.5 4.5 10 11 11-6.5 1-10 4.5-11 11-1-6.5-4.5-10-11-11C7.5 11 11 7.5 12 1z" fill="currentColor" /></symbol>
    </svg>

    <!-- Opening: the question set large, with the lantern's light drawn beside it -->
    <header class="opening">
      <svg class="glow" viewBox="0 0 440 440" aria-hidden="true">
        <g class="glow-rings">
          <circle cx="220" cy="220" r="210" pathLength="1" class="ring ring--dashed" />
          <circle cx="220" cy="220" r="160" pathLength="1" class="ring" />
          <circle cx="220" cy="220" r="108" pathLength="1" class="ring ring--strong" />
          <circle cx="380" cy="220" r="7" class="dot dot--blue" />
          <circle cx="107" cy="107" r="5" class="dot dot--warm" />
          <circle cx="220" cy="430" r="6" class="dot dot--warm" />
        </g>
        <circle cx="220" cy="220" r="58" class="core" />
        <use href="#mark" x="190" y="190" width="60" height="60" class="core-mark" />
        <use href="#spark" x="352" y="56" width="34" height="34" class="spark spark--warm" />
        <use href="#spark" x="44" y="318" width="22" height="22" class="spark spark--blue" />
      </svg>

      <div class="wrap">
        <p class="label"><svg aria-hidden="true"><use href="#mark" /></svg>Kontak dan bantuan</p>
        <h1>
          <span class="line"><span>Ada yang perlu</span></span>
          <span class="line">
            <span class="underlined">ditanyakan?
              <svg viewBox="0 0 320 22" aria-hidden="true"><path d="M4 13c38-13 66 9 104 0s68-11 106-1 66 8 102-3" pathLength="1" /></svg>
            </span>
          </span>
        </h1>
        <p class="lede">
          Sebagian besar pertanyaan sudah terjawab di Panduan dan di daftar pertanyaan di bawah.
          Untuk hal lain, hubungi tim peneliti.
        </p>
      </div>
    </header>

    <!-- Channels: one wide row each -->
    <section class="wrap section">
      <p v-reveal class="label"><svg aria-hidden="true"><use href="#mark" /></svg>Hubungi tim peneliti</p>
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
      <p v-reveal class="note">
        <template v-if="contact.hours">Pesan dijawab pada {{ contact.hours }}.</template>
        <template v-else>Kontak resmi sedang disiapkan. Untuk sementara, sampaikan pertanyaan melalui pihak penyelenggara penelitian yang mengundang Anda.</template>
        Sebutkan nomor telepon akun, tanggal asesmen, dan pesan yang muncul di layar bila ada.
      </p>
    </section>

    <!-- Shortcuts: a numbered index, not cards -->
    <section class="band">
      <div class="wrap section">
        <p v-reveal class="label"><svg aria-hidden="true"><use href="#mark" /></svg>Akses cepat</p>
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
      </div>
    </section>

    <!-- Questions -->
    <section class="wrap section faq">
      <header v-reveal class="faq-head">
        <svg class="faq-mark" aria-hidden="true"><use href="#mark" /></svg>
        <h2>Pertanyaan yang sering muncul</h2>
        <p class="faq-count">{{ number(questions.length - 1) }} pertanyaan, dijawab dari cara aplikasi bekerja sekarang.</p>
      </header>
      <div class="questions">
        <details v-for="(item, index) in questions" :key="item.q" v-reveal="index">
          <summary><span class="question-number">{{ number(index) }}</span><span>{{ item.q }}</span><Icon :icon="plus" aria-hidden="true" /></summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </section>

    <!-- Closing: one large link -->
    <section class="closing">
      <svg class="closing-art" viewBox="0 0 300 200" aria-hidden="true">
        <path d="M20 180C60 60 180 20 290 40" pathLength="1" class="arc" />
        <path d="M70 190C100 110 190 80 290 96" pathLength="1" class="arc arc--warm" />
        <use href="#spark" x="246" y="6" width="40" height="40" class="spark spark--warm" />
        <use href="#spark" x="18" y="118" width="24" height="24" class="spark spark--blue" />
      </svg>
      <div class="wrap">
        <p v-reveal class="label"><svg aria-hidden="true"><use href="#mark" /></svg>Belum terjawab?</p>
        <RouterLink v-reveal="1" to="/panduan" class="closing-link">
          <span>Baca panduan lengkap</span><Icon :icon="arrowUpRight" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact { overflow-x: clip; }
.defs { position: absolute; width: 0; height: 0; }
.wrap { position: relative; max-width: 1120px; margin: 0 auto; padding-left: 1.25rem; padding-right: 1.25rem; }
.section { padding-top: 4.5rem; padding-bottom: 4.5rem; }
.band { background: var(--color-surface); border-block: 1px solid var(--color-border); }
.label { display: flex; align-items: center; gap: 0.625rem; font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-text-2); margin: 0 0 1.5rem; }
/* The mark before each label turns with the scroll. */
.label svg { width: 1rem; height: 1rem; color: var(--color-primary); transform: rotate(var(--turn)); }

/* Opening */
.opening { position: relative; overflow: hidden; background: var(--color-surface); border-bottom: 1px solid var(--color-border); padding: 4rem 0 4.5rem; }
h1 { font-size: clamp(2.75rem, 9.5vw, 7rem); font-weight: 750; letter-spacing: -0.055em; line-height: 0.98; margin: 0 0 2.5rem; }
/* Each line of the headline rises out of its own clipped box as the page opens. */
.line { display: block; overflow: hidden; padding-bottom: 0.2em; margin-bottom: -0.06em; }
.line > span { display: inline-block; animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
.line:nth-child(2) > span { animation-delay: 0.12s; }
@keyframes rise { from { transform: translateY(110%); } to { transform: none; } }
.underlined { position: relative; color: var(--color-primary); }
/* A hand-drawn line under the second line, in the lantern's colour, drawn after the text has risen. */
.underlined svg { position: absolute; left: 0; top: 88%; width: 100%; height: auto; overflow: visible; }
.underlined path { fill: none; stroke: var(--color-glow); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 0.9s ease 0.9s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
.lede { max-width: 32rem; font-size: 1.0625rem; line-height: 1.65; color: var(--color-text-2); margin: 0; }

/* The lantern's light: rings around a warm core that carries the mark. */
.glow { position: absolute; top: 50%; right: -9rem; width: min(30rem, 86vw); translate: 0 -50%; opacity: 0.4; pointer-events: none; }
.glow-rings { transform-origin: 220px 220px; transform: rotate(var(--turn)); }
.ring { fill: none; stroke: var(--color-primary); stroke-width: 1.5; opacity: 0.45; stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1.6s ease 0.2s forwards; }
.ring--strong { opacity: 0.8; animation-delay: 0s; }
.ring--dashed { stroke-dasharray: 0.006 0.012; stroke-dashoffset: 0; animation: none; opacity: 0.5; }
.dot--blue { fill: var(--color-primary); }
.dot--warm { fill: var(--color-glow); }
.core { fill: var(--color-glow); }
.core-mark { color: #fff; }
.spark--warm { color: var(--color-glow); }
.spark--blue { color: var(--color-primary); }

/* Channel rows */
.rows, .index { list-style: none; margin: 0; padding: 0; }
.rows { border-top: 1px solid var(--color-border-2); }
.row { position: relative; display: grid; grid-template-columns: 2.5rem 1fr; gap: 0.25rem 1rem; padding: 1.5rem 0; border-bottom: 1px solid var(--color-border-2); color: inherit; isolation: isolate; }
.row-number { grid-row: span 3; font-size: 0.8125rem; font-weight: 600; color: var(--color-muted); font-variant-numeric: tabular-nums; padding-top: 0.5rem; }
.row-name { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); }
.row-value { font-size: clamp(1.5rem, 4.2vw, 2.75rem); font-weight: 700; letter-spacing: -0.03em; line-height: 1.15; color: var(--color-text); overflow-wrap: anywhere; }
/* A missing value is stated quietly; only a real address or number is set large. */
.row-value--pending { font-size: 1.25rem; font-weight: 600; letter-spacing: -0.01em; color: var(--color-muted); }
.row-hint { font-size: 0.9375rem; color: var(--color-text-2); }
.row-arrow { position: absolute; right: 0; top: 1.75rem; font-size: 1.75rem; color: var(--color-primary); transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
/* A row that leads somewhere fills with a tint from the left when pointed at. */
.row--link::before { content: ''; position: absolute; inset: 0 -1.25rem; z-index: -1; background: var(--color-primary-light); transform: scaleX(0); transform-origin: left; transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); }
.row--link:hover { text-decoration: none; }
.row--link:hover::before, .row--link:focus-visible::before { transform: scaleX(1); }
.row--link:hover .row-arrow, .row--link:focus-visible .row-arrow { transform: translate(4px, -4px); }
.row--link:hover .row-value { color: var(--color-primary); }
.note { max-width: 40rem; margin: 2rem 0 0; padding-left: 1rem; border-left: 3px solid var(--color-glow); font-size: 0.9375rem; line-height: 1.7; color: var(--color-text-2); }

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

/* Questions */
.faq { display: grid; gap: 2.5rem; }
.faq-head { position: relative; }
.faq-mark { width: 3rem; height: 3rem; margin-bottom: 1.25rem; color: var(--color-glow); transform: rotate(var(--turn)); }
.faq h2 { font-size: clamp(1.75rem, 4vw, 2.75rem); font-weight: 750; letter-spacing: -0.035em; line-height: 1.1; margin: 0 0 1rem; text-wrap: balance; }
.faq-count { margin: 0; max-width: 22rem; color: var(--color-text-2); line-height: 1.6; font-variant-numeric: tabular-nums; }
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
.closing { position: relative; overflow: hidden; background: var(--color-primary-light); border-top: 1px solid var(--color-border); padding: 4.5rem 0 5.5rem; }
.closing-art { position: absolute; right: -1rem; bottom: 0; width: min(26rem, 70vw); pointer-events: none; }
.arc { fill: none; stroke: var(--color-primary); stroke-width: 2; stroke-linecap: round; opacity: 0.45; stroke-dasharray: 0.012 0.02; }
.arc--warm { stroke: var(--color-glow); opacity: 0.9; stroke-dasharray: none; }
.closing-link { display: inline-flex; align-items: center; gap: 0.25em; font-size: clamp(2rem, 7vw, 5rem); font-weight: 750; letter-spacing: -0.045em; line-height: 1.05; color: var(--color-text); background: linear-gradient(var(--color-glow), var(--color-glow)) left bottom / 0 0.08em no-repeat; transition: background-size 0.5s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.2s ease; padding-bottom: 0.1em; }
.closing-link:hover, .closing-link:focus-visible { text-decoration: none; background-size: 100% 0.08em; color: var(--color-primary); }
.closing-link svg { flex: none; font-size: 0.8em; color: var(--color-primary); transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
.closing-link:hover svg { transform: translate(0.08em, -0.08em); }

@media (min-width: 760px) {
  .glow { right: -4rem; opacity: 1; }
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
  .opening { padding: 6rem 0 6.5rem; }
  .glow { right: max(1.25rem, calc((100vw - 1120px) / 2)); }
  .faq { grid-template-columns: 0.8fr 1.2fr; gap: 5rem; align-items: start; }
  /* The heading stays beside the questions while they scroll. */
  .faq-head { position: sticky; top: 6rem; }
}
@media (prefers-reduced-motion: reduce) {
  .line > span { animation: none; }
  .underlined path, .ring { animation: none; stroke-dashoffset: 0; }
  .glow-rings, .label svg, .faq-mark { transform: none; }
  .row--link::before, .row-arrow, .index-title, .index-arrow, summary svg, .closing-link, .closing-link svg { transition: none; }
}
</style>
