<script setup lang="ts">
import { computed } from 'vue'
import { levels } from '@/content/instrument'
import type { AssessmentResultDetail } from '@/types/result/result'
import { formatScore } from '@/utils/score'

interface Props {
  result: AssessmentResultDetail
}

const props = defineProps<Props>()

// The level the result falls in, when the classification names one of the instrument's three levels.
const activeLevel = computed(() => levels.findIndex((level) =>
  props.result.classification?.toLowerCase().includes(level.name.toLowerCase())))
const level = computed(() => levels[activeLevel.value])
</script>

<template>
  <div class="result-summary">
    <div class="result-placement">
      <p class="eyebrow">Rekomendasi jalur pendidikan</p>
      <p class="result-placement-value">{{ result.placement ?? 'Menunggu hasil...' }}</p>
    </div>

    <dl class="result-figures">
      <div v-if="result.totalScore != null">
        <dt>Skor akhir</dt>
        <dd class="result-figure number">{{ formatScore(result.totalScore) }}</dd>
      </div>
      <div v-if="result.classification">
        <dt>Tingkat kebutuhan dukungan</dt>
        <dd class="result-figure">{{ result.classification }}</dd>
        <dd v-if="level" class="result-need">{{ level.need }}</dd>
      </div>
    </dl>

    <!-- Where the level sits among the three, as on the home page. The text above already says it. -->
    <div v-if="level" class="scale" aria-hidden="true">
      <div class="scale-track">
        <span v-for="(item, index) in levels" :key="item.name" :class="{ 'is-active': activeLevel === index }">{{ item.name }}</span>
        <i class="scale-marker" :style="{ '--position': activeLevel }" />
      </div>
      <div class="scale-ticks number"><span>1,00</span><span>2,00</span><span>3,00</span><span>4,00</span></div>
      <p class="fine">Skor {{ level.range }} termasuk {{ level.name }}. Skor yang lebih tinggi berarti kebutuhan dukungan lebih rendah.</p>
    </div>
  </div>
</template>

<style scoped>
.result-summary { display: grid; gap: 2rem; }

.result-placement { border-left: 3px solid var(--color-primary); padding-left: 1.25rem; }
.result-placement .eyebrow { margin-bottom: 0.5rem; }
.result-placement-value { font-size: clamp(1.5rem, 4vw, 2.25rem); font-weight: 750; letter-spacing: -0.03em; line-height: 1.15; margin: 0; text-wrap: balance; }

.result-figures { display: grid; gap: 1.5rem 2.5rem; margin: 0; }
.result-figures dt { font-size: 0.8125rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
.result-figures dd { margin: 0; }
.result-figure { font-size: clamp(2.25rem, 6vw, 3.25rem); font-weight: 750; letter-spacing: -0.04em; line-height: 1; }
.result-need { margin-top: 0.5rem; color: var(--color-text-2); }

.scale-track { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.scale-track span { padding: 0.625rem 0; text-align: center; font-size: 0.8125rem; font-weight: 650; color: var(--color-muted); background: var(--color-surface-2); border-radius: 3px; }
.scale-track span.is-active { background: var(--color-primary); color: var(--color-primary-foreground); }
.scale-marker { position: absolute; top: calc(100% + 4px); left: calc((var(--position) + 0.5) * 100% / 3); width: 0; height: 0; margin-left: -6px; border: 6px solid transparent; border-bottom-color: var(--color-text); }
.scale-ticks { display: flex; justify-content: space-between; margin-top: 1.25rem; font-size: 0.8125rem; color: var(--color-muted); }
.scale .fine { margin-top: 0.75rem; }

@media (min-width: 640px) {
  .result-figures { grid-template-columns: auto 1fr; }
}
</style>
