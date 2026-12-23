<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, type Directive } from 'vue'
import { useElementBounding, useWindowSize } from '@vueuse/core'
import { useAuthStore } from '@/stores/auth/auth'

const auth = useAuthStore()
const start = computed(() => auth.isAuthenticated
  ? { to: '/assessment', label: 'Mulai asesmen' }
  : { to: '/register', label: 'Buat akun dan mulai' })

// Everything below is taken from the respondent instrument in references/: the sections and their
// item counts, the meaning of the four scores, the level table, and the worked example of "Anak A".
const sample = {
  section: 'Kemandirian',
  question: 'Bagaimana kemampuan anak dalam makan sendiri sampai selesai tanpa disuap (boleh berantakan)?',
  options: [
    'Anak belum makan sendiri meskipun sudah dibantu. Anak harus disuap sepenuhnya, menolak memegang sendok, atau hanya memainkan makanan',
    'Anak baru dapat makan bila tangannya dipegang dan dituntun langsung saat menyendok dan memasukkan makanan ke mulut, atau sebagian besar makanannya masih disuapkan',
    'Anak makan sendiri dengan bantuan ringan, misalnya sendok diletakkan di tangannya, diingatkan "ayo, makan lagi", diberi contoh, dipanggil kembali ke meja makan, atau sesekali dibantu menyendok',
    'Anak makan sendiri dari awal sampai selesai tanpa disuap, dituntun, atau diingatkan, meskipun berantakan',
  ],
}
const chosen = ref(3)

const aspects = [
  { name: 'Kemampuan Komunikasi dan Interaksi Sosial', items: 11, example: 'Bagaimana kemampuan anak dalam menoleh ke arah asal suara ketika namanya dipanggil?' },
  { name: 'Regulasi Emosi', items: 7, example: 'Bagaimana kemampuan anak dalam menunjukkan perasaannya lewat ekspresi yang sesuai dengan situasinya?' },
  { name: 'Kemandirian (ADL)', items: 8, example: sample.question },
  { name: 'Kesiapan Akademik', items: 9, example: 'Bagaimana kemampuan anak dalam menunjuk huruf yang diminta, misalnya huruf B?' },
  { name: 'Persepsi Sensorik dan Kemampuan Motorik', items: 13, example: 'Bagaimana kemampuan anak dalam tetap tenang saat mendengar suara sehari-hari, misalnya suara blender?' },
]
const mostItems = Math.max(...aspects.map((aspect) => aspect.items))

const scores = [
  { value: 1, name: 'Belum muncul', meaning: 'Perilaku belum tampak, meskipun anak sudah diberi bantuan.' },
  { value: 2, name: 'Muncul dengan bantuan penuh', meaning: 'Perilaku hanya muncul bila anak dibimbing secara langsung.' },
  { value: 3, name: 'Muncul dengan bantuan sebagian', meaning: 'Perilaku muncul dengan sedikit bantuan.' },
  { value: 4, name: 'Mandiri', meaning: 'Perilaku konsisten muncul tanpa bantuan.' },
]

// Lowest score first, the order of the scale from left to right.
const levels = [
  { name: 'Level 3', range: '1,00 – 2,00', need: 'Perlu dukungan sangat substansial', placement: 'Sekolah Khusus (SLB)' },
  { name: 'Level 2', range: '2,01 – 3,00', need: 'Perlu dukungan substansial', placement: 'Sekolah Inklusi dengan bantuan tertentu' },
  { name: 'Level 1', range: '3,01 – 4,00', need: 'Perlu dukungan', placement: 'Sekolah Inklusi' },
]
const example = [
  { aspect: 'Komunikasi dan Interaksi Sosial', average: '2,73' }, { aspect: 'Regulasi Emosi', average: '2,14' },
  { aspect: 'Kemandirian', average: '3,25' }, { aspect: 'Kesiapan Akademik', average: '2,22' },
  { aspect: 'Sensorik dan Motorik', average: '2,92' },
]

const steps = [
  { title: 'Buat akun', text: 'Cukup nomor telepon dan kata sandi.' },
  { title: 'Lengkapi profil dan tandai rumah di peta', text: 'Lokasi rumah dipakai untuk mencari sekolah terdekat. Tanpa lokasi, sekolah ditampilkan tanpa urutan.' },
  { title: 'Tambahkan data anak', text: 'Nama atau inisial, tanggal lahir, dan jenis kelamin. Satu akun dapat memuat lebih dari satu anak.' },
  { title: 'Jawab 48 pertanyaan', text: 'Pilih satu dari empat penjelasan yang paling menggambarkan anak saat ini. Semua pertanyaan wajib dijawab.' },
  { title: 'Baca hasil dan lihat sekolah', text: 'Hasil dan sekolah yang direkomendasikan tampil di layar. Laporan PDF memuat rekap per aspek dan semua jawaban Anda.' },
]

// Positions of the ten schools in the diagram, as [x, y] inside a 240 by 240 box around the home.
const dots = [[150, 96], [92, 104], [134, 152], [78, 146], [170, 138], [112, 62], [186, 92], [62, 86], [152, 186], [96, 190]]

// ── Scroll effects ───────────────────────────────────────────────────────────────────────────
// Content fades up once when it enters the viewport. For a user who asked for reduced motion,
// the stylesheet shows everything at once.
let observer: IntersectionObserver | null = null
const waiting = new Set<HTMLElement>()
const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    el.classList.add('reveal')
    el.style.setProperty('--reveal-delay', `${(value ?? 0) * 70}ms`)
    waiting.add(el)
    observer?.observe(el)
  },
  unmounted(el) {
    waiting.delete(el)
    observer?.unobserve(el)
  },
}

// The level the reader is on: the card closest to the middle of the screen moves the marker on the scale.
const levelCards = ref<HTMLElement[]>([])
const activeLevel = ref(1)
// (Template refs in a v-for are not promised in source order, so each card carries its own index.)
let levelObserver: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-visible')
      observer?.unobserve(entry.target)
    }
  }, { threshold: 0.15 })
  waiting.forEach((el) => observer?.observe(el))

  levelObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) activeLevel.value = Number((entry.target as HTMLElement).dataset.level)
    }
  }, { rootMargin: '-45% 0px -45% 0px' })
  levelCards.value.forEach((card) => levelObserver?.observe(card))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  levelObserver?.disconnect()
})

// The line beside the steps fills as the list passes the middle of the screen.
const timeline = ref<HTMLElement | null>(null)
const { top, height } = useElementBounding(timeline)
const { height: viewport } = useWindowSize()
const progress = computed(() => height.value ? Math.min(1, Math.max(0, (viewport.value * 0.6 - top.value) / height.value)) : 0)
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <p class="kicker">Pendukung keputusan penempatan sekolah untuk anak dengan autisme</p>
          <h1>Kenali Kebutuhan,<br />Temukan Arah.</h1>
          <p class="lede">
            Jawab 48 pertanyaan tentang keseharian anak Anda. LENTERA menghitung tingkat kebutuhan dukungannya,
            menunjukkan jenis sekolah yang sesuai, dan menampilkan sekolah terdekat dari rumah.
          </p>
          <div class="actions">
            <RouterLink class="button" :to="start.to">{{ start.label }}</RouterLink>
            <a class="text-link" href="#pertanyaan">Lihat apa yang ditanyakan</a>
          </div>
        </div>

        <fieldset class="sample">
          <legend>Contoh pertanyaan · {{ sample.section }}</legend>
          <p class="sample-question">{{ sample.question }}</p>
          <label v-for="(option, index) in sample.options" :key="index" class="sample-option" :class="{ 'is-chosen': chosen === index + 1 }">
            <input v-model="chosen" type="radio" name="contoh" :value="index + 1" />
            <span class="sample-score">{{ index + 1 }}</span>
            <span>{{ option }}</span>
          </label>
          <p class="sample-note">Hanya contoh. Pilihan di sini tidak disimpan.</p>
        </fieldset>
      </div>
    </section>

    <!-- The instrument in four numbers -->
    <section class="wrap">
      <dl class="figures">
        <div v-reveal><dt>48</dt><dd>pertanyaan tentang perilaku sehari-hari</dd></div>
        <div v-reveal="1"><dt>5</dt><dd>aspek perkembangan</dd></div>
        <div v-reveal="2"><dt>4</dt><dd>pilihan jawaban, masing-masing dengan penjelasan</dd></div>
        <div v-reveal="3"><dt>3</dt><dd>tingkat kebutuhan dukungan</dd></div>
      </dl>
    </section>

    <!-- What is asked -->
    <section id="pertanyaan" class="wrap section">
      <header v-reveal class="section-head">
        <p class="eyebrow">Yang ditanyakan</p>
        <h2>Lima aspek, dari cara anak merespons panggilan sampai cara ia memakai alat tulis</h2>
        <p>Setiap pertanyaan menanyakan satu perilaku yang bisa Anda amati sehari-hari, dan pilihan jawabannya ditulis sebagai kejadian nyata.</p>
      </header>
      <ol class="aspects">
        <li v-for="(aspect, index) in aspects" :key="aspect.name" v-reveal="index" class="aspect">
          <span class="aspect-number">{{ index + 1 }}</span>
          <div>
            <h3>{{ aspect.name }}</h3>
            <p class="aspect-example">“{{ aspect.example }}”</p>
          </div>
          <div class="aspect-count">
            <span>{{ aspect.items }} pertanyaan</span>
            <span class="aspect-bar" aria-hidden="true"><span :style="{ '--share': aspect.items / mostItems }" /></span>
          </div>
        </li>
      </ol>
    </section>

    <!-- How to answer -->
    <section class="band">
      <div class="wrap section">
        <header v-reveal class="section-head">
          <p class="eyebrow">Cara menjawab</p>
          <h2>Empat pilihan, dari belum muncul sampai mandiri</h2>
          <p>
            Di setiap pertanyaan, keempat pilihan ditulis sebagai kejadian nyata, seperti pada contoh di atas.
            Bila sebuah perilaku belum pernah Anda amati, coba amati sebentar atau tanyakan kepada guru atau terapis anak sebelum menjawab.
          </p>
        </header>
        <ol class="scores">
          <li v-for="(score, index) in scores" :key="score.value" v-reveal="index">
            <span class="score-value">{{ score.value }}</span>
            <strong>{{ score.name }}</strong>
            <p>{{ score.meaning }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- From answers to a result -->
    <section class="wrap section result">
      <div class="result-sticky">
        <header v-reveal class="section-head">
          <p class="eyebrow">Dari jawaban ke hasil</p>
          <h2>Satu skor akhir antara 1,00 dan 4,00</h2>
          <p>
            Jawaban tiap aspek dirata-ratakan, lalu kelima rata-rata itu dirata-ratakan lagi.
            Skor yang lebih tinggi berarti kemampuan anak lebih baik, sehingga kebutuhan dukungannya lebih rendah.
          </p>
        </header>
        <div v-reveal class="scale" aria-hidden="true">
          <div class="scale-track">
            <span v-for="(level, index) in levels" :key="level.name" :class="{ 'is-active': activeLevel === index }">{{ level.name }}</span>
            <i class="scale-marker" :style="{ '--position': activeLevel }" />
          </div>
          <div class="scale-ticks"><span>1,00</span><span>2,00</span><span>3,00</span><span>4,00</span></div>
        </div>
      </div>

      <div class="levels">
        <article
          v-for="(level, index) in levels"
          :key="level.name"
          ref="levelCards"
          :data-level="index"
          class="level"
          :class="{ 'is-active': activeLevel === index }"
        >
          <p class="level-range">Skor {{ level.range }}</p>
          <h3>{{ level.name }} · {{ level.need }}</h3>
          <p>Penempatan yang disarankan: <strong>{{ level.placement }}</strong>.</p>
        </article>

        <aside v-reveal class="worked">
          <h3>Contoh hitungan</h3>
          <p>Seorang anak mendapat rata-rata berikut di tiap aspek:</p>
          <table>
            <tbody>
              <tr v-for="row in example" :key="row.aspect"><th scope="row">{{ row.aspect }}</th><td>{{ row.average }}</td></tr>
            </tbody>
            <tfoot><tr><th scope="row">Skor akhir (rata-rata kelimanya)</th><td>2,65</td></tr></tfoot>
          </table>
          <p>2,65 berada di antara 2,01 dan 3,00: Level 2, sekolah inklusi dengan bantuan tertentu.</p>
        </aside>
      </div>
    </section>

    <!-- Schools near home -->
    <section class="band">
      <div class="wrap section nearby">
        <header v-reveal class="section-head">
          <p class="eyebrow">Sekolah di sekitar rumah</p>
          <h2>Sepuluh sekolah terdekat yang jenisnya sesuai hasil</h2>
          <p>
            Tandai lokasi rumah di profil. Saat asesmen dikirim, LENTERA mengukur jarak garis lurus dari rumah ke setiap sekolah
            yang jenisnya sesuai, lalu menampilkan sepuluh yang terdekat di peta dan dalam daftar, lengkap dengan alamat dan jaraknya.
          </p>
          <p class="fine">Daftar sekolah saat ini mencakup Kota Denpasar. Jarak garis lurus bisa berbeda dari jarak tempuh di jalan.</p>
        </header>
        <figure v-reveal class="diagram">
          <svg viewBox="0 0 240 240" role="img" aria-label="Ilustrasi: rumah di tengah lingkaran radius, dikelilingi sepuluh sekolah bernomor">
            <circle class="diagram-radius" cx="120" cy="120" r="104" />
            <g v-for="([x, y], index) in dots" :key="index" class="diagram-school" :style="{ '--order': index }">
              <circle :cx="x" :cy="y" r="10" />
              <text :x="x" :y="y + 3.5">{{ index + 1 }}</text>
            </g>
            <path class="diagram-home" d="M120 104c-8 0-14 6-14 13 0 10 14 21 14 21s14-11 14-21c0-7-6-13-14-13z" />
          </svg>
          <figcaption>Ilustrasi, bukan peta sebenarnya. Nomor adalah urutan dari yang terdekat.</figcaption>
        </figure>
      </div>
    </section>

    <!-- Steps -->
    <section class="wrap section">
      <header v-reveal class="section-head">
        <p class="eyebrow">Urutan penggunaan</p>
        <h2>Dari membuat akun sampai membaca hasil</h2>
      </header>
      <ol ref="timeline" class="timeline" :style="{ '--progress': progress }">
        <li v-for="(step, index) in steps" :key="step.title" :class="{ 'is-reached': progress > index / steps.length }">
          <span class="timeline-number">{{ index + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <!-- Limits -->
    <section class="band">
      <div class="wrap section">
        <header v-reveal class="section-head">
          <p class="eyebrow">Yang perlu diingat</p>
          <h2>Hasil ini bahan pertimbangan, bukan keputusan</h2>
        </header>
        <ul class="limits">
          <li v-reveal>
            <strong>Bukan alat diagnosis.</strong>
            LENTERA tidak menetapkan apakah seorang anak memiliki autisme dan tidak menggantikan penilaian psikolog, dokter, atau terapis.
          </li>
          <li v-reveal="1">
            <strong>Bukan satu-satunya dasar.</strong>
            Hasil mendukung keputusan penempatan. Bicarakan dengan sekolah dan profesional yang mengenal anak Anda.
          </li>
          <li v-reveal="2">
            <strong>Hubungi sekolahnya.</strong>
            Daftar sekolah tidak memuat kuota, biaya, atau layanan pendamping. Tanyakan langsung sebelum memutuskan.
          </li>
        </ul>
      </div>
    </section>

    <!-- Closing action -->
    <section class="wrap closing">
      <h2 v-reveal>Mulai dari pertanyaan pertama.</h2>
      <div v-reveal="1" class="actions">
        <RouterLink class="button" :to="start.to">{{ start.label }}</RouterLink>
        <RouterLink class="text-link" to="/panduan">Baca panduan lengkap</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { color: var(--color-text); }
.wrap { max-width: 1120px; margin: 0 auto; padding-left: 1.25rem; padding-right: 1.25rem; }
.section { padding-top: 4.5rem; padding-bottom: 4.5rem; }
.band { background: var(--color-surface); border-block: 1px solid var(--color-border); }

/* Type */
h1 { font-size: clamp(2.5rem, 6vw, 4.25rem); font-weight: 750; letter-spacing: -0.045em; line-height: 1.04; margin: 0 0 1.5rem; }
h2 { font-size: clamp(1.5rem, 3.2vw, 2.25rem); font-weight: 700; letter-spacing: -0.025em; line-height: 1.18; margin: 0 0 1rem; text-wrap: balance; }
h3 { font-size: 1.0625rem; font-weight: 650; line-height: 1.35; margin: 0; }
.kicker, .eyebrow { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-primary); margin: 0 0 1rem; }
.lede { font-size: 1.125rem; line-height: 1.65; color: var(--color-text-2); max-width: 34rem; margin: 0 0 2rem; }
.section-head { max-width: 44rem; margin-bottom: 2.5rem; }
.section-head p:not(.eyebrow) { color: var(--color-text-2); line-height: 1.7; margin: 0; }
.section-head .fine, .fine { font-size: 0.875rem; color: var(--color-muted); margin-top: 0.75rem; }

/* Actions */
.actions { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
.button { display: inline-flex; align-items: center; min-height: 48px; padding: 0 1.25rem; border-radius: var(--radius-sm); background: var(--color-primary); color: #fff; font-weight: 650; }
.button:hover { background: var(--color-primary-hover); text-decoration: none; }
.text-link { font-weight: 600; text-underline-offset: 0.25em; }

/* Hero */
.hero { background: var(--color-surface); border-bottom: 1px solid var(--color-border); }
.hero-grid { display: grid; gap: 3rem; padding-top: 4rem; padding-bottom: 4rem; align-items: center; }
.sample { border: 1px solid var(--color-border-2); border-radius: var(--radius-md); padding: 1.25rem; margin: 0; min-width: 0; background: var(--color-background); }
.sample legend { padding: 0 0.5rem; font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); }
.sample-question { font-weight: 650; line-height: 1.45; margin: 0 0 1rem; }
.sample-option { display: grid; grid-template-columns: auto 1fr; gap: 0.75rem; padding: 0.75rem; border: 1px solid transparent; border-radius: var(--radius-sm); font-size: 0.875rem; line-height: 1.5; color: var(--color-text-2); cursor: pointer; transition: background-color 0.2s ease, border-color 0.2s ease; }
.sample-option input { position: absolute; opacity: 0; }
.sample-option:hover { background: var(--color-surface); }
.sample-option.is-chosen { background: var(--color-surface); border-color: var(--color-primary); color: var(--color-text); }
.sample-option:has(:focus-visible) { outline: 2px solid var(--color-primary); outline-offset: 2px; }
.sample-score { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border-radius: 50%; border: 1.5px solid var(--color-border-2); font-weight: 700; font-size: 0.8125rem; color: var(--color-muted); transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
.is-chosen .sample-score { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
.sample-note { font-size: 0.8125rem; color: var(--color-muted); margin: 0.75rem 0 0; }

/* Figures */
.figures { display: grid; grid-template-columns: repeat(2, 1fr); margin: 0; border-bottom: 1px solid var(--color-border); }
.figures div { padding: 2rem 1rem 2rem 0; }
.figures dt { font-size: clamp(2.5rem, 6vw, 3.75rem); font-weight: 750; letter-spacing: -0.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.figures dd { margin: 0.5rem 0 0; color: var(--color-text-2); font-size: 0.9375rem; line-height: 1.45; max-width: 13rem; }

/* Aspects */
.aspects, .scores, .timeline, .limits { list-style: none; margin: 0; padding: 0; }
.aspect { display: grid; grid-template-columns: 2rem 1fr; gap: 0.5rem 1rem; padding: 1.5rem 0; border-top: 1px solid var(--color-border); }
.aspect-number { font-weight: 700; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.aspect-example { color: var(--color-text-2); line-height: 1.6; margin: 0.375rem 0 0; max-width: 38rem; }
.aspect-count { grid-column: 2; display: grid; gap: 0.375rem; font-size: 0.875rem; font-weight: 600; color: var(--color-text-2); }
.aspect-bar { display: block; height: 4px; width: 100%; max-width: 12rem; background: var(--color-surface-2); border-radius: 2px; overflow: hidden; }
.aspect-bar span { display: block; height: 100%; width: calc(var(--share) * 100%); background: var(--color-primary); transform-origin: left; transform: scaleX(0); transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s; }
.aspect.is-visible .aspect-bar span { transform: scaleX(1); }

/* Scores */
.scores { display: grid; gap: 1px; background: var(--color-border); border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }
.scores li { background: var(--color-surface); padding: 1.5rem; }
.scores p { margin: 0.5rem 0 0; color: var(--color-text-2); line-height: 1.55; font-size: 0.9375rem; }
.score-value { display: block; font-size: 2rem; font-weight: 750; line-height: 1; margin-bottom: 0.75rem; color: var(--color-primary); }

/* Result */
.result { display: grid; gap: 2.5rem; }
.scale-track { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.scale-track span { padding: 0.625rem 0; text-align: center; font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); background: var(--color-surface-2); border-radius: 3px; transition: background-color 0.35s ease, color 0.35s ease; }
.scale-track span.is-active { background: var(--color-primary); color: #fff; }
.scale-marker { position: absolute; top: calc(100% + 4px); left: calc((var(--position) + 0.5) * 100% / 3); width: 0; height: 0; margin-left: -6px; border: 6px solid transparent; border-bottom-color: var(--color-text); transition: left 0.45s cubic-bezier(0.2, 0.7, 0.2, 1); }
.scale-ticks { display: flex; justify-content: space-between; margin-top: 1.25rem; font-size: 0.8125rem; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.levels { display: grid; gap: 1rem; }
.level { padding: 1.5rem; border: 1px solid var(--color-border); border-left: 3px solid var(--color-border-2); border-radius: var(--radius-sm); background: var(--color-surface); transition: border-color 0.35s ease, box-shadow 0.35s ease; }
.level.is-active { border-left-color: var(--color-primary); box-shadow: var(--shadow-md); }
.level-range { font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); margin: 0 0 0.375rem; font-variant-numeric: tabular-nums; }
.level p:last-child { margin: 0.5rem 0 0; color: var(--color-text-2); }
.worked { margin-top: 1rem; padding-top: 1.5rem; border-top: 1px solid var(--color-border); }
.worked p { color: var(--color-text-2); margin: 0.5rem 0 0; line-height: 1.6; }
.worked table { width: 100%; max-width: 26rem; margin-top: 1rem; border-collapse: collapse; font-size: 0.9375rem; }
.worked th { text-align: left; font-weight: 400; color: var(--color-text-2); padding: 0.375rem 0; }
.worked td { text-align: right; font-variant-numeric: tabular-nums; }
.worked tfoot th, .worked tfoot td { font-weight: 700; color: var(--color-text); border-top: 1px solid var(--color-border-2); padding-top: 0.625rem; }

/* Nearby */
.nearby { display: grid; gap: 2.5rem; align-items: center; }
.nearby .section-head { margin-bottom: 0; }
.diagram { margin: 0; max-width: 20rem; justify-self: center; }
.diagram svg { display: block; width: 100%; height: auto; }
.diagram-radius { fill: color-mix(in srgb, var(--color-primary) 7%, transparent); stroke: var(--color-primary); stroke-width: 1.25; stroke-dasharray: 654; stroke-dashoffset: 654; transition: stroke-dashoffset 1.4s ease; }
.diagram.is-visible .diagram-radius { stroke-dashoffset: 0; }
.diagram-school { opacity: 0; transition: opacity 0.4s ease calc(0.5s + var(--order) * 90ms); }
.diagram.is-visible .diagram-school { opacity: 1; }
.diagram-school circle { fill: var(--color-primary); stroke: #fff; stroke-width: 2; }
.diagram-school text { fill: #fff; font-size: 10px; font-weight: 700; text-anchor: middle; }
.diagram-home { fill: var(--color-danger); stroke: #fff; stroke-width: 2; }
.diagram figcaption { margin-top: 0.75rem; font-size: 0.8125rem; color: var(--color-muted); text-align: center; }

/* Timeline */
.timeline { position: relative; display: grid; gap: 2rem; padding-left: 3.25rem; max-width: 40rem; }
.timeline::before, .timeline::after { content: ''; position: absolute; left: 1rem; top: 0.5rem; bottom: 0.5rem; width: 2px; margin-left: -1px; background: var(--color-border-2); }
.timeline::after { background: var(--color-primary); transform-origin: top; transform: scaleY(var(--progress)); }
.timeline li { position: relative; }
.timeline-number { position: absolute; left: -3.25rem; top: -0.125rem; z-index: 1; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--color-background); border: 2px solid var(--color-border-2); color: var(--color-muted); font-weight: 700; font-size: 0.875rem; transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease; }
.is-reached .timeline-number { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
.timeline p { margin: 0.375rem 0 0; color: var(--color-text-2); line-height: 1.6; }

/* Limits */
.limits { display: grid; gap: 1.5rem; }
.limits li { padding-top: 1.25rem; border-top: 2px solid var(--color-text); color: var(--color-text-2); line-height: 1.65; }
.limits strong { display: block; color: var(--color-text); margin-bottom: 0.375rem; }

/* Closing */
.closing { padding-top: 5rem; padding-bottom: 6rem; }
.closing h2 { font-size: clamp(1.75rem, 4.5vw, 3rem); margin-bottom: 1.75rem; }

/* Reveal on scroll */
.reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.6s ease var(--reveal-delay, 0ms), transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) var(--reveal-delay, 0ms); }
.reveal.is-visible { opacity: 1; transform: none; }

@media (min-width: 640px) {
  .figures { grid-template-columns: repeat(4, 1fr); }
  .scores { grid-template-columns: repeat(2, 1fr); }
  .limits { grid-template-columns: repeat(3, 1fr); gap: 2rem; }
}
@media (min-width: 900px) {
  .hero-grid { grid-template-columns: 1.05fr 0.95fr; padding-top: 5.5rem; padding-bottom: 5.5rem; }
  .aspect { grid-template-columns: 2rem 1fr 12rem; align-items: start; }
  .aspect-count { grid-column: 3; text-align: right; justify-items: end; }
  .scores { grid-template-columns: repeat(4, 1fr); }
  .result { grid-template-columns: 0.9fr 1.1fr; gap: 4rem; align-items: start; }
  /* The scale stays in view while the level cards scroll past it. */
  .result-sticky { position: sticky; top: 6rem; }
  .levels { gap: 1.25rem; }
  .level { padding: 2rem; }
  .nearby { grid-template-columns: 1.2fr 0.8fr; gap: 4rem; }
}
@media (prefers-reduced-motion: reduce) {
  .reveal, .diagram-school { opacity: 1; transform: none; transition: none; }
  .diagram-radius { stroke-dashoffset: 0; transition: none; }
  .aspect-bar span { transform: none; transition: none; }
  .scale-marker, .timeline-number { transition: none; }
}
</style>
