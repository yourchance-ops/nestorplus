<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'
import type { NestorCategories } from '@/models/models'
import type { DecisionAnswer, DecisionQuestion } from '@/models/decisionActivity'

const props = defineProps<{
  activity: DecisionQuestion
  categorySlugOverride?: NestorCategories | string
  hideCorrectness?: boolean
}>()

const emit = defineEmits<{
  answer: [answer: DecisionAnswer]
}>()

const { colorBorder, colorName } = useCategoryTheme(props.categorySlugOverride)
const telemetry = useActivityTelemetry(() => props.activity.id)
let selectionNumber = 0
const feedbackId = `${useId()}-feedback`
const selectedId = ref<string | null>(null)
const hasCompleted = ref(false)
const selectedOption = computed(() =>
  props.activity.options.find((option) => option.id === selectedId.value),
)
const isLocked = computed(() => hasCompleted.value && !props.hideCorrectness)
const explanation = computed(() => selectedOption.value?.explanation ?? props.activity.explanation)

function selectAnswer(optionId: string) {
  if (isLocked.value) return
  const option = props.activity.options.find((candidate) => candidate.id === optionId)
  if (!option) return

  selectedId.value = option.id
  const answer: DecisionAnswer = {
    activityId: props.activity.id,
    optionId: option.id,
    isCorrect: option.isCorrect,
  }
  telemetry.send('decisionAnswered', {
    optionId: answer.optionId,
    isCorrect: answer.isCorrect,
    selectionNumber: ++selectionNumber,
  })
  if (option.isCorrect) hasCompleted.value = true
  emit('answer', answer)
}

// A reused view must not carry an answer over to a different question.
watch(
  () => props.activity,
  () => {
    selectedId.value = null
    hasCompleted.value = false
    selectionNumber = 0
    telemetry.newAttempt()
  },
)
</script>

<template>
  <fieldset class="min-w-0 rounded-3xl border bg-white p-4 md:p-6" :class="colorBorder">
    <legend class="max-w-full px-2 font-semibold">{{ activity.question }}</legend>
    <div class="grid gap-3" :class="{ 'sm:grid-cols-2': activity.options.length === 2 }">
      <button
        v-for="option in activity.options"
        :key="option.id"
        type="button"
        class="button w-full !justify-start !text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        :class="[
          colorName,
          {
            correct: !hideCorrectness && selectedId === option.id && option.isCorrect,
            incorrect: !hideCorrectness && selectedId === option.id && !option.isCorrect,
          },
        ]"
        :aria-pressed="selectedId === option.id"
        :aria-describedby="selectedOption ? feedbackId : undefined"
        :aria-disabled="isLocked"
        :disabled="isLocked && selectedId !== option.id"
        @click="selectAnswer(option.id)"
      >
        <span v-if="option.icon" aria-hidden="true">{{ option.icon }}</span>
        <span class="whitespace-pre-line">{{ option.text }}</span>
      </button>
    </div>
    <div :id="feedbackId" role="status" aria-live="polite" aria-atomic="true">
      <div v-if="selectedOption" class="mt-4">
        <p
          v-if="!hideCorrectness"
          class="mb-2 font-semibold"
          :class="selectedOption.isCorrect ? 'text-green-700' : 'text-red-700'"
        >
          {{ selectedOption.isCorrect ? 'Správně.' : 'To není správná odpověď. Zkuste jinou možnost.' }}
        </p>
        <p v-if="explanation" class="mb-0">
          <strong v-if="hideCorrectness">Vysvětlení: </strong>{{ explanation }}
        </p>
      </div>
    </div>
  </fieldset>
</template>
