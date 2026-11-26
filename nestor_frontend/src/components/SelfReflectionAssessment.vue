<script setup lang="ts">
import { ref, useId } from 'vue'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import type { SelfReflectionStatement } from '@/models/selfReflection'
import { authService } from '@/services/auth'

const props = defineProps<{
  statements: readonly SelfReflectionStatement[]
  answerLevels: ReadonlyMap<string, number>
  loadFailed: boolean
  saveAnswer: (id: string, level: number) => Promise<void>
}>()
const emit = defineEmits<{
  retryLoad: []
}>()

const { colorBorder, colorName, colorText } = useCategoryTheme()
const instanceId = useId()
const signedIn = authService.isLoggedIn()
const pendingLevels = ref<Record<string, number>>({})
const saveStates = ref<Record<string, 'saving' | 'failed'>>({})

function selectLevel(activityId: string, level: number) {
  pendingLevels.value[activityId] = level
  void saveSelection(activityId)
}

async function saveSelection(activityId: string) {
  const level = pendingLevels.value[activityId]
  if (level === undefined || saveStates.value[activityId] === 'saving') return

  saveStates.value[activityId] = 'saving'
  try {
    await props.saveAnswer(activityId, level)
    delete pendingLevels.value[activityId]
    delete saveStates.value[activityId]
  } catch {
    saveStates.value[activityId] = 'failed'
  }
}
</script>

<template>
  <div class="space-y-5">
    <div v-if="loadFailed">
      <p role="alert" class="mb-2">Uložené odpovědi se nepodařilo načíst.</p>
      <button type="button" class="button" :class="colorName" @click="emit('retryLoad')">
        Zkusit načíst znovu
      </button>
    </div>
    <fieldset
      v-for="statement in statements"
      :key="statement.id"
      class="min-w-0 rounded-3xl border bg-white p-4 md:p-6"
      :class="colorBorder"
      :disabled="saveStates[statement.id] === 'saving'"
    >
      <legend class="max-w-full px-2 font-semibold">{{ statement.question }}</legend>
      <div class="grid gap-3 sm:grid-cols-2">
        <label
          v-for="answer in statement.answers"
          :key="answer.level"
          class="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
          :class="colorBorder"
        >
          <input
            type="radio"
            :name="`${instanceId}-${statement.id}`"
            :value="answer.level"
            :checked="(pendingLevels[statement.id] ?? answerLevels.get(statement.id)) === answer.level"
            class="h-4 w-4 shrink-0 accent-current"
            :class="colorText"
            @change="selectLevel(statement.id, answer.level)"
          />
          {{ answer.text }}
        </label>
      </div>
      <div role="status" class="text-sm text-gray-700">
        <p v-if="signedIn && saveStates[statement.id] === 'saving'" class="mb-0 mt-3">
          Ukládání odpovědi…
        </p>
        <p
          v-else-if="!saveStates[statement.id] && signedIn && answerLevels.has(statement.id)"
          class="mb-0 mt-3"
        >
          Odpověď byla uložena.
        </p>
      </div>
      <div v-if="saveStates[statement.id] === 'failed'" class="mt-3">
        <p role="alert" class="mb-2">Odpověď se nepodařilo uložit.</p>
        <button type="button" class="button" :class="colorName" @click="saveSelection(statement.id)">
          Zkusit uložit znovu
        </button>
      </div>
    </fieldset>
  </div>
</template>
