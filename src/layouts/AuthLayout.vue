<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="auth-layout">
    <div class="auth-column rise">
      <!-- Brand -->
      <RouterLink to="/" class="auth-brand">
        <img class="auth-brand-icon" src="/logo.svg" alt="" width="24" height="24" />
        <span class="auth-brand-name">LENTERA</span>
      </RouterLink>

      <!-- Card content -->
      <div class="panel auth-card">
        <slot />
      </div>

      <footer class="auth-footer">
        <p>Kenali Kebutuhan, Temukan Arah. · Sistem pendukung keputusan jalur pendidikan · <span class="maker">oleh <span class="wordmark">roco<span class="wordmark-dot">.</span>labs</span></span></p>
        <RouterLink to="/">← Kembali ke Beranda</RouterLink>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 2.5rem 1.25rem;
  background: var(--color-background);
}

.auth-column { width: 100%; max-width: 27rem; }

.auth-brand { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; margin-bottom: 1.25rem; }
.auth-brand:hover { text-decoration: none; }
.auth-brand-icon { width: 1.5rem; height: 1.5rem; }
.auth-brand-name { font-size: 1.25rem; font-weight: 800; color: var(--color-primary); letter-spacing: -0.03em; }

.auth-card :deep(h1) { font-size: clamp(1.625rem, 5vw, 2rem); letter-spacing: -0.035em; line-height: 1.15; }

.auth-footer { margin-top: 1.25rem; display: grid; gap: 0.5rem; font-size: 0.8125rem; color: var(--color-muted); }
.auth-footer p { margin: 0; }
.auth-footer a { font-weight: 600; justify-self: start; }
</style>
