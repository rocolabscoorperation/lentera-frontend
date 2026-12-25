<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { useResultHistory } from '@/composables/result/useResultHistory'
import { useResultPdf } from '@/composables/result/useResultPdf'
import { levelOf } from '@/content/instrument'
import { formatDateTime } from '@/utils/date'
import { vReveal } from '@/directives/reveal'

const router = useRouter()

const { results, isLoading, error, loadResults } = useResultHistory()
const { downloadingId, pdfError, downloadPdf } = useResultPdf()
// Each result with the level its classification names, if it names one of the three.
const rows = computed(() => results.value.map((result) => ({ result, level: levelOf(result.classification) })))
onMounted(loadResults)
</script>

<template>
  <div class="page">
    <header class="page-head rise">
      <p class="eyebrow">Riwayat</p>
      <h1>Riwayat asesmen</h1>
      <p class="lede">Semua asesmen yang sudah Anda kirim, mulai dari yang terbaru. Buka hasilnya untuk melihat penjelasan dan daftar sekolah.</p>
    </header>

    <LoadingState v-if="isLoading" />
    <ErrorState v-else-if="error" :message="error" @retry="loadResults" />
    <EmptyState
      v-else-if="results.length === 0"
      class="rise"
      style="--i: 1"
      title="Belum ada asesmen"
      message="Hasil akan muncul di sini setelah Anda mengirim asesmen pertama."
      cta-text="Mulai asesmen"
      @action="router.push('/assessment')"
    />
    <template v-else>
      <BaseAlert v-if="pdfError" variant="danger" dismissible class="pdf-error" @dismiss="pdfError = null">
        {{ pdfError }}
      </BaseAlert>
      <ol class="rows">
        <li v-for="({ result, level }, index) in rows" :key="result.id" v-reveal="index + 1" class="result-row">
          <p class="fine number">
            <strong v-if="result.childName" class="result-child">{{ result.childName }}</strong>
            <template v-if="result.childName"> · </template>{{ formatDateTime(result.createdAt) }}
          </p>
          <!-- The level and the placement in the words of content/instrument.ts; other results as the API sent them. -->
          <h2 class="result-level">
            {{ level ? `${level.name} · ${level.need}` : result.classification ?? 'Menunggu hasil' }}
          </h2>
          <p v-if="level || result.placement" class="result-placement">
            Rekomendasi: {{ level?.placement ?? result.placement }}
          </p>
          <div class="result-actions">
            <RouterLink class="text-link" :to="`/results/${result.id}`">Lihat hasil lengkap</RouterLink>
            <BaseButton
              variant="ghost"
              size="sm"
              :loading="downloadingId === result.id"
              :disabled="downloadingId !== null"
              @click="downloadPdf(result)"
            >
              Unduh PDF
            </BaseButton>
          </div>
        </li>
      </ol>
    </template>
  </div>
</template>

<style scoped>
.result-row { display: grid; gap: 0.25rem; padding: 1.25rem 0; border-top: 1px solid var(--color-border); }
.result-child { color: var(--color-text); font-weight: 600; overflow-wrap: anywhere; }
.result-level { font-size: 1.125rem; font-weight: 650; letter-spacing: 0; line-height: 1.35; margin: 0; overflow-wrap: anywhere; }
.result-placement { margin: 0; color: var(--color-text-2); line-height: 1.55; }
.result-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.25rem; margin-top: 0.5rem; }
.result-actions .text-link { display: inline-flex; align-items: center; min-height: 44px; }
.pdf-error { margin-bottom: 1rem; }
</style>
