<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import ChildCard from '@/components/profile/ChildCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { useChildrenStore } from '@/stores/profile/children'
import { useAssessmentStore } from '@/stores/assessment/assessment'
import * as assessmentService from '@/services/assessment/assessments'
import { instrumentCardSummary, instrumentTitle } from '@/content/instrument'
import type { AssessmentTemplate } from '@/types/assessment/assessment'
import type { Child } from '@/types/profile/child'
import type { ApiError } from '@/types/api'

const router = useRouter()
const childrenStore = useChildrenStore()
const assessmentStore = useAssessmentStore()

const templates = ref<AssessmentTemplate[]>([])
const templatesLoading = ref(true)
const templatesError = ref<string | null>(null)
const selectedChild = computed(() => childrenStore.children.find((child) =>
  String(child.id) === String(assessmentStore.selectedChild?.id),
))

async function loadTemplates() {
  templatesLoading.value = true
  templatesError.value = null
  try {
    templates.value = await assessmentService.getAssessments()
  } catch (e) {
    templatesError.value = (e as ApiError).message
  } finally {
    templatesLoading.value = false
  }
}

onMounted(() => {
  void childrenStore.fetchChildren()
  void loadTemplates()
})

function selectChild(child: Child) {
  assessmentStore.setSelectedChild(child)
  childrenStore.selectChild(child)
}

function startAssessment(templateId: string | number) {
  if (!selectedChild.value) return
  router.push({ name: 'assessment-intro', params: { id: templateId }, query: { childId: String(selectedChild.value.id) } })
}
</script>

<template>
  <div class="page">
    <header class="page-head rise">
      <p class="eyebrow">Asesmen</p>
      <h1>Mulai asesmen</h1>
      <p class="lede">Pilih anak yang akan dinilai, kemudian mulai mengisi. Jawaban tersimpan otomatis selama pengisian.</p>
    </header>

    <!-- Step 1: Select child -->
    <section class="page-section rise" style="--i: 1">
      <header class="section-head">
        <p class="eyebrow">Langkah 1</p>
        <h2>Pilih anak</h2>
      </header>

      <LoadingState v-if="childrenStore.isLoading" message="Memuat data anak…" />
      <ErrorState
        v-else-if="childrenStore.error"
        :message="childrenStore.error.message"
        @retry="childrenStore.fetchChildren()"
      />
      <EmptyState
        v-else-if="childrenStore.children.length === 0"
        title="Belum ada data anak"
        message="Tambahkan profil anak terlebih dahulu."
        cta-text="Tambah anak"
        @action="router.push('/children')"
      />
      <div v-else class="children-list">
        <ChildCard
          v-for="child in childrenStore.children"
          :key="child.id"
          :child="child"
          :selectable="true"
          :selected="selectedChild?.id === child.id"
          @select="selectChild"
        />
      </div>
    </section>

    <!-- Step 2: Select template -->
    <section v-if="selectedChild && !childrenStore.isLoading && !childrenStore.error" class="page-section rise">
      <header class="section-head">
        <p class="eyebrow">Langkah 2</p>
        <h2>Pilih asesmen</h2>
      </header>

      <LoadingState v-if="templatesLoading" message="Memuat daftar asesmen…" />
      <ErrorState
        v-else-if="templatesError"
        :message="templatesError"
        @retry="loadTemplates"
      />
      <div v-else-if="templates.length === 0">
        <EmptyState title="Belum ada asesmen tersedia" message="Belum ada asesmen yang aktif." />
      </div>
      <ul v-else class="rows templates-list">
        <li v-for="t in templates" :key="t.id" class="row template-card">
          <!-- The respondent instrument is introduced in plain words; any other template in its own. -->
          <div v-if="t.version === assessmentService.RESPONDENT_VERSION">
            <h3 class="template-name">{{ instrumentTitle }}</h3>
            <p class="template-desc">
              {{ instrumentCardSummary }}. Tidak ada jawaban benar atau salah, pilih yang paling sesuai dengan kondisi anak.
            </p>
          </div>
          <div v-else>
            <h3 class="template-name">{{ t.name ?? 'Asesmen' }}</h3>
            <p v-if="t.description" class="template-desc">{{ t.description }}</p>
          </div>
          <BaseButton variant="primary" @click="startAssessment(t.id)">
            Mulai mengisi
          </BaseButton>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.children-list { display: flex; flex-direction: column; gap: 0.75rem; }
.template-name { margin: 0 0 0.25rem; }
.template-desc { color: var(--color-text-2); line-height: 1.6; margin: 0; }
@media (max-width: 479px) {
  .template-card { grid-template-columns: minmax(0, 1fr); }
  .template-card :deep(.base-btn) { justify-self: start; }
}
</style>
