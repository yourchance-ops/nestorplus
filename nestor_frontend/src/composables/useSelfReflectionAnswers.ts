import { reactive, ref } from 'vue'
import { authService } from '@/services/auth'
import { selfReflectionService } from '@/services/selfReflectionService'

export function useSelfReflectionAnswers() {
  const answerLevels = reactive(new Map<string, number>())
  const loadFailed = ref(false)
  let loading = false
  let loaded = false

  async function loadAnswers() {
    if (loading || loaded || !authService.isLoggedIn()) return

    loading = true
    loadFailed.value = false
    try {
      for (const { code, level } of await selfReflectionService.getLatestAnswers()) {
        if (typeof level === 'number' && !answerLevels.has(code)) {
          answerLevels.set(code, level)
        }
      }
      loaded = true
    } catch {
      loadFailed.value = true
    } finally {
      loading = false
    }
  }

  async function saveAnswer(id: string, level: number) {
    if (authService.isLoggedIn()) await selfReflectionService.submitResult(id, level)
    answerLevels.set(id, level)
  }

  return { answerLevels, loadFailed, loadAnswers, saveAnswer }
}
