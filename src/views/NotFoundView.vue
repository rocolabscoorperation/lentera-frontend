<template>
  <div class="page not-found">
    <header class="page-head rise">
      <p class="eyebrow">Halaman tidak ditemukan</p>
      <h1>404</h1>
      <p class="lede">Halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
    </header>
    <div class="actions rise" style="--i: 1">
      <RouterLink class="button" to="/">Kembali ke Beranda</RouterLink>
      <RouterLink class="text-link" to="/panduan">Baca panduan</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.not-found { min-height: 60vh; display: flex; flex-direction: column; justify-content: center; }
h1 { font-size: clamp(4rem, 14vw, 7rem); letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums; }
</style>
