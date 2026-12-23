<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { toast } from 'vue-sonner'
import ParentProfileForm from '@/components/profile/ParentProfileForm.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import { useParentStore } from '@/stores/profile/parent'
import { useAuthStore } from '@/stores/auth/auth'
import type { UpdateParentProfileRequest } from '@/types/profile/parent'
import type { ApiError } from '@/types/api'

const parentStore = useParentStore()
const authStore = useAuthStore()

const formError = ref<string | null>(null)

// Fetch once per session: a refetch landing while the user types would overwrite their input.
onMounted(() => { if (!parentStore.hasLoaded) parentStore.fetchProfile() })

async function handleSubmit(data: UpdateParentProfileRequest) {
  formError.value = null
  try {
    await parentStore.updateProfile(data)
    toast.success('Profil berhasil disimpan.')
  } catch (e) {
    formError.value = (e as ApiError).message ?? 'Gagal menyimpan profil.'
  }
}
</script>

<template>
  <div class="page page--narrow">
    <header class="page-head rise">
      <p class="eyebrow">Profil</p>
      <h1>Profil saya</h1>
      <p class="lede">Data diri Anda dan lokasi tempat tinggal. Lokasi digunakan untuk mengurutkan sekolah dari yang terdekat.</p>
    </header>

    <LoadingState v-if="parentStore.isLoading && !parentStore.hasLoaded" />

    <ErrorState
      v-else-if="parentStore.error && !parentStore.hasLoaded"
      :message="parentStore.error.message"
      @retry="parentStore.fetchProfile()"
    />

    <div v-else class="panel profile-panel rise" style="--i: 1">
      <BaseAlert v-if="parentStore.error" variant="danger">
        {{ parentStore.error.message }}
      </BaseAlert>

      <ParentProfileForm
        :profile="parentStore.profile"
        :phone-number="authStore.user?.phoneNumber"
        :is-loading="parentStore.isLoading"
        :error="formError"
        @submit="handleSubmit"
      />
    </div>
  </div>
</template>

<style scoped>
.profile-panel { display: flex; flex-direction: column; gap: 1.25rem; }
</style>
