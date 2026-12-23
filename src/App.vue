<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css'

const route = useRoute()
const layout = computed(() => route.meta.layout === 'auth' ? AuthLayout : MainLayout)
</script>

<template>
  <component :is="layout">
    <RouterView v-slot="{ Component }">
      <!-- Keyed by route name: a page fades in when the route changes, not when only its query does.
           `out-in` removes the old page first, so two pages are never on screen together. -->
      <Transition name="page" mode="out-in" appear>
        <component :is="Component" :key="route.name" />
      </Transition>
    </RouterView>
  </component>
  <Toaster position="bottom-center" rich-colors />
</template>
