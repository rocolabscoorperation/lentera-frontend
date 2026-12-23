<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { toast } from 'vue-sonner'
import ChildCard from '@/components/profile/ChildCard.vue'
import ChildForm from '@/components/profile/ChildForm.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import { useChildrenStore } from '@/stores/profile/children'
import type { Child, CreateChildRequest } from '@/types/profile/child'
import type { ApiError } from '@/types/api'
import { vReveal } from '@/directives/reveal'

const childrenStore = useChildrenStore()

const showModal = ref(false)
const editingChild = ref<Child | null>(null)
const formLoading = ref(false)
const formError = ref<string | null>(null)

onMounted(() => { childrenStore.fetchChildren() })

// One account holds one child. The limit lives here only: the API still accepts more, and an account that
// already has several keeps showing all of them, each still editable.
const MAX_CHILDREN = 1
const canAdd = computed(() => !childrenStore.isLoading && !childrenStore.error && childrenStore.children.length < MAX_CHILDREN)

function openAdd() {
  if (!canAdd.value) return
  editingChild.value = null
  formError.value = null
  showModal.value = true
}

function openEdit(child: Child) {
  editingChild.value = child
  formError.value = null
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editingChild.value = null
  formError.value = null
}

async function handleSubmit(data: CreateChildRequest) {
  formLoading.value = true
  formError.value = null
  try {
    if (editingChild.value) {
      await childrenStore.updateChild(editingChild.value.id, data)
      toast.success('Data anak berhasil diperbarui.')
    } else {
      await childrenStore.createChild(data)
      toast.success('Data anak berhasil ditambahkan.')
    }
    closeModal()
  } catch (e) {
    formError.value = (e as ApiError).message ?? 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    formLoading.value = false
  }
}
</script>

<template>
  <div class="page">
    <header class="page-head page-head--split rise">
      <div>
        <p class="eyebrow">Profil anak</p>
        <h1>Data anak</h1>
        <p class="lede">Anak yang akan mengikuti asesmen. Satu akun untuk satu anak.</p>
      </div>
      <BaseButton v-if="canAdd" variant="primary" @click="openAdd">
        Tambah anak
      </BaseButton>
    </header>

    <LoadingState v-if="childrenStore.isLoading" />

    <ErrorState
      v-else-if="childrenStore.error"
      :message="childrenStore.error.message"
      @retry="childrenStore.fetchChildren()"
    />

    <EmptyState
      v-else-if="childrenStore.children.length === 0"
      class="rise"
      style="--i: 1"
      title="Belum ada data anak"
      message="Tambahkan profil anak untuk memulai asesmen."
      cta-text="Tambah anak"
      @action="openAdd"
    />

    <div v-else class="children-list">
      <ChildCard
        v-for="(child, index) in childrenStore.children"
        :key="child.id"
        v-reveal="index + 1"
        :child="child"
        @edit="openEdit"
      />
    </div>

    <!-- Add / Edit Modal -->
    <BaseModal
      v-if="showModal"
      :title="editingChild ? 'Ubah data anak' : 'Tambah anak'"
      @close="closeModal"
    >
      <ChildForm
        :child="editingChild"
        :is-loading="formLoading"
        :error="formError"
        @submit="handleSubmit"
        @cancel="closeModal"
      />
    </BaseModal>
  </div>
</template>

<style scoped>
.children-list { display: flex; flex-direction: column; gap: 0.75rem; }
</style>
