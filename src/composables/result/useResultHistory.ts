import { ref } from 'vue'
import { getResults } from '@/services/result/results'
import type { ApiError } from '@/types/api'
import type { AssessmentResult } from '@/types/result/result'

export function useResultHistory() {
  const results = ref<AssessmentResult[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function loadResults() {
    if (isLoading.value) return
    isLoading.value = true
    error.value = null
    try {
      results.value = await getResults()
    } catch (cause) {
      error.value = (cause as ApiError).message
    } finally {
      isLoading.value = false
    }
  }

  return { results, isLoading, error, loadResults }
}
