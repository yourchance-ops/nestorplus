<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { type QuizPointQuestion, NestorCategories } from '@/models/models'
import { telemetryService } from '@/services/telemetryService'
import router from '@/router'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { createAttemptId } from '@/composables/useActivityTelemetry'
import { useQuizAnswerOrder } from '@/composables/useQuizAnswerOrder'

const emit = defineEmits<{
  answer: [answerIndex: number]
  complete: [points: number[]]
}>()
const props = defineProps<{
  questions: QuizPointQuestion[]
  categorySlugOverride?: NestorCategories
  customColor?: string
  quizName?: string
  skipTelemetry?: boolean
  hideAnswerFeedback?: boolean
  shuffleAnswers?: boolean
}>()

// Determine category for consistent theming
const { colorBorder, colorText, colorName } = useCategoryTheme(
  props.categorySlugOverride,
  props.customColor,
)

// Total points
const points = ref<number[]>([])
const selectedAnswers = ref<number[]>([])
const resultIndex = ref(-1)
const questionIndex = ref(0)
const attemptId = createAttemptId()
const displayedAnswers = useQuizAnswerOrder(
  () => props.questions[questionIndex.value]?.answers ?? [],
  () => props.shuffleAnswers,
  attemptId,
)

const answering = ref(false)
let answerTimeout: ReturnType<typeof setTimeout> | undefined
onUnmounted(() => clearTimeout(answerTimeout))

function confirmAnswer(added: number, answerIndex: number) {
  if (answering.value) return
  answering.value = true
  points.value[questionIndex.value] = added
  selectedAnswers.value[questionIndex.value] = answerIndex
  emit('answer', answerIndex)

  if (!props.skipTelemetry) {
    telemetryService.sendEvent('quizPointAnswer', {
      quizName: props.quizName || router.currentRoute.value.path,
      attemptId,
      questionNumber: questionIndex.value,
      answerNumber: answerIndex,
      points: added,
    })
  }

  answerTimeout = setTimeout(() => {
    answering.value = false
    if (questionIndex.value >= props.questions.length - 1) {
      emit('complete', points.value)

      if (!props.skipTelemetry) {
        const maxPoints = props.questions.reduce((max, q) => {
          const questionMax = Math.max(...q.answers.map((a) => a.points))
          return max + questionMax
        }, 0)
        const earnedPoints = points.value.reduce((s, a) => s + a, 0)
        const pointsRatio = earnedPoints / maxPoints

        telemetryService.sendEvent('quizPointEnd', {
          quizName: props.quizName || router.currentRoute.value.path,
          attemptId,
          answers: selectedAnswers.value.map((answerNumber, idx) => ({
            answerNumber,
            points: points.value[idx],
          })),
          pointsRatio,
        })
      }
    } else {
      questionIndex.value++
    }
  }, 300)
}

function reset() {
  points.value = []
  selectedAnswers.value = []

  resultIndex.value = -1
  questionIndex.value = 0
}

reset()
</script>

<template>
  <div class="w-full border p-4 md:p-5 rounded-lg bg-white shadow-sm" :class="colorBorder">
    <!-- Quiz container card -->
    <fieldset class="space-y-5">
      <legend class="sr-only">Otázka {{ questionIndex + 1 }} z {{ questions.length }}</legend>
      <div class="flex flex-col space-y-4">
        <div class="font-medium text-lg" :class="colorText">
          Otázka {{ questionIndex + 1 }} z {{ questions.length }}
        </div>
        <div
          class="font-medium text-center text-3xl min-h-[3lh] whitespace-pre-wrap"
          :class="colorText"
        >
          {{ questions[questionIndex]!.question }}
        </div>
        <div class="gap-4 grid grid-cols-1 grid-rows-3">
          <button
            v-for="{ answer, originalIndex } in displayedAnswers"
            :key="originalIndex"
            type="button"
            @click="confirmAnswer(answer.points, originalIndex)"
            :disabled="answering"
            :class="{
              [colorName]: true,
              correct:
                !hideAnswerFeedback &&
                answer.points > 0 &&
                selectedAnswers[questionIndex] === originalIndex,
              incorrect:
                !hideAnswerFeedback &&
                answer.points <= 0 &&
                selectedAnswers[questionIndex] === originalIndex,
            }"
            class="button"
          >
            {{ answer.text }}
          </button>
        </div>
      </div>
    </fieldset>
  </div>
</template>
