<script setup lang="ts">
import { computed } from 'vue'
import { levelOf, levels } from '@/content/instrument'
import type { AssessmentResultDetail } from '@/types/result/result'

interface Props {
  result: AssessmentResultDetail
}

const props = defineProps<Props>()

// The level the result names. Its need and placement are shown in the words of content/instrument.ts;
// a result that names none of the three levels is shown in the words the API sent.
const level = computed(() => levelOf(props.result.classification))
</script>

<template>
  <div class="result-summary">
    <div class="result-placement">
      <p class="eyebrow">Rekomendasi jenis sekolah</p>
      <p class="result-placement-value">{{ level?.placement ?? result.placement ?? 'Menunggu hasil...' }}</p>
    </div>

    <dl v-if="level || result.classification" class="result-level">
      <dt>Tingkat kebutuhan dukungan</dt>
      <dd class="result-level-name">{{ level ? `${level.name} · ${level.need}` : result.classification }}</dd>
      <dd v-if="level" class="result-level-text">{{ level.description }}</dd>
    </dl>

    <!-- Where the level sits among the three. The text above already says it. -->
    <div v-if="level" class="scale" aria-hidden="true">
      <span v-for="item in levels" :key="item.name" :class="{ 'is-active': item === level }">{{ item.name }}</span>
    </div>
  </div>
</template>

<style scoped>
.result-summary { display: grid; gap: 2rem; }

.result-placement { border-left: 3px solid var(--color-primary); padding-left: 1.25rem; }
.result-placement .eyebrow { margin-bottom: 0.5rem; }
.result-placement-value { font-size: clamp(1.5rem, 4vw, 2.25rem); font-weight: 750; letter-spacing: -0.03em; line-height: 1.15; margin: 0; text-wrap: balance; }

.result-level { margin: 0; }
.result-level dt { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
.result-level dd { margin: 0; }
.result-level-name { font-size: clamp(1.25rem, 3vw, 1.5rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; }
.result-level-text { margin-top: 0.5rem; color: var(--color-text-2); line-height: 1.65; max-width: 40rem; }

.scale { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.scale span { padding: 0.625rem 0; text-align: center; font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); background: var(--color-surface-2); border-radius: 3px; }
.scale span.is-active { background: var(--color-primary); color: var(--color-primary-foreground); }
</style>
