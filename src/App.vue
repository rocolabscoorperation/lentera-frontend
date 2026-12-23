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
    <RouterView />
  </component>
  <Toaster position="bottom-center" rich-colors />
</template>
