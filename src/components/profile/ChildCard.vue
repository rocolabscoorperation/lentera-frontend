<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import { initials } from '@/utils/text'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import { calculateAge, formatDate } from '@/utils/date'
import type { Child } from '@/types/profile/child'
import { communicationModes } from '@/content/instrument'

interface Props {
  child: Child
  selected?: boolean
  selectable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  selectable: false,
})

const emit = defineEmits<{
  select: [child: Child]
  edit: [child: Child]
}>()

// The child's ways of communicating in list order, then the parent's own description.
const communication = () => [
  ...communicationModes.filter((mode) => props.child.communicationModes?.includes(mode.value)).map((mode) => mode.label),
  ...(props.child.communicationOther ? [props.child.communicationOther] : []),
].join(', ')

const age = () => {
  const a = calculateAge(props.child.birthDate)
  return a !== null ? `${a} tahun` : null
}
</script>

<template>
  <div
    class="child-card"
    :class="{
      'child-card--selected': props.selected,
      'child-card--selectable': props.selectable,
    }"
    @click="props.selectable ? emit('select', props.child) : undefined"
    :role="props.selectable ? 'button' : undefined"
    :tabindex="props.selectable ? 0 : undefined"
    :aria-pressed="props.selectable ? props.selected : undefined"
    @keydown.enter="props.selectable ? emit('select', props.child) : undefined"
    @keydown.space.prevent="props.selectable ? emit('select', props.child) : undefined"
  >
    <!-- Avatar -->
    <div class="child-avatar" aria-hidden="true">
      {{ initials(child.name) || 'A' }}
    </div>

    <div class="child-info">
      <div class="child-name-row">
        <span class="child-name">{{ child.name ?? '—' }}</span>
        <BaseBadge v-if="child.gender" variant="default">{{ child.gender }}</BaseBadge>
      </div>
      <div class="child-meta">
        <span v-if="child.birthDate">{{ formatDate(child.birthDate) }}</span>
        <span v-if="age()" class="child-age">({{ age() }})</span>
      </div>
      <div v-if="communication()" class="child-meta">Cara komunikasi: {{ communication() }}</div>
    </div>

    <div v-if="!props.selectable" class="child-actions" @click.stop>
      <BaseButton variant="ghost" size="sm" @click="emit('edit', child)">
        Ubah
      </BaseButton>
    </div>

    <!-- Selected indicator: text as well as colour -->
    <span v-if="props.selected" class="child-selected-badge">Dipilih</span>
  </div>
</template>

<style scoped>
/* A card with a status (docs/style-guide.md): a thin border, and an accent edge with a shadow when selected. */
.child-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--color-border-2);
  border-radius: var(--radius-sm);
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
}

.child-card--selectable { cursor: pointer; }
.child-card--selectable:hover { border-left-color: var(--color-primary); }
.child-card--selected { border-left-color: var(--color-primary); box-shadow: var(--shadow-md); }

.child-avatar {
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  background: var(--color-surface-2);
  border-radius: var(--radius-sm);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-muted);
  transition: background-color 0.35s ease, color 0.35s ease;
}
.child-card--selected .child-avatar { background: var(--color-primary); color: var(--color-primary-foreground); }

.child-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.25rem; }
.child-name-row { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.child-name { font-weight: 650; font-size: 1.0625rem; color: var(--color-text); overflow-wrap: anywhere; }
.child-meta { font-size: 0.875rem; color: var(--color-muted); font-variant-numeric: tabular-nums; }
.child-age { margin-left: 0.25rem; }
.child-actions { flex-shrink: 0; }

.child-selected-badge {
  flex-shrink: 0;
  font-size: 0.8125rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-primary);
}
</style>
