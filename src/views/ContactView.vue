<script setup lang="ts">
import { author, contact } from '@/content/people'
</script>

<template>
  <div class="page page--narrow">
    <header class="page-head rise">
      <p class="eyebrow">Kontak</p>
      <h1>Kontak LENTERA</h1>
      <p class="lede">Pertanyaan mengenai penggunaan LENTERA dapat disampaikan langsung kepada peneliti.</p>
    </header>

    <section class="page-section rise" style="--i: 1">
      <dl class="contact-list">
        <div v-if="author">
          <dt>{{ author.role }}</dt>
          <dd>{{ author.name }}</dd>
        </div>
        <div>
          <dt>WhatsApp</dt>
          <dd><a class="text-link number" :href="contact.whatsappHref" target="_blank" rel="noopener">{{ contact.phone }}</a></dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd><a class="text-link" :href="`mailto:${contact.email}`">{{ contact.email }}</a></dd>
        </div>
      </dl>
      <p class="contact-link"><RouterLink class="text-link" to="/panduan">Baca panduan penggunaan →</RouterLink></p>
    </section>
  </div>
</template>

<style scoped>
.contact-list { margin: 0; border-bottom: 1px solid var(--color-border); }
.contact-list div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.25rem 1.5rem; padding: 0.875rem 0; }
.contact-list div + div { border-top: 1px solid var(--color-border); }
.contact-list div:first-child { padding-top: 0; }
.contact-list dt { color: var(--color-muted); }
.contact-list dd { margin: 0; font-weight: 650; overflow-wrap: anywhere; }
.contact-list a { display: inline-flex; align-items: center; min-height: 44px; margin: -0.625rem 0; }
.contact-link { margin: 1.5rem 0 0; }
</style>
