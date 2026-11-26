<script setup lang="ts">
import { ref } from 'vue'
import {
  NestorCategories,
  type QuizQuestion,
  type QuizResult,
  type QuizAnswer,
} from '@/models/models'
import Highlight from './Highlight.vue'
import ImgLightbox from './ImgLightbox.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faMedal, faExclamationCircle } from '@fortawesome/free-solid-svg-icons'
import { telemetryService } from '@/services/telemetryService'
import router from '@/router'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { createAttemptId } from '@/composables/useActivityTelemetry'
import { useQuizAnswerOrder } from '@/composables/useQuizAnswerOrder'

const emit = defineEmits(['complete'])
const props = defineProps<{
  questions: QuizQuestion[]
  results: QuizResult[]
  categorySlugOverride?: NestorCategories
  successThreshold?: number
  quizName?: string
  skipTelemetry?: boolean
  shuffleAnswers?: boolean
}>()

const successThreshold = props.successThreshold ?? props.questions.length

// Determine category for consistent theming
const { colorBorder, colorText, colorName } = useCategoryTheme(props.categorySlugOverride)

// Radio selections per question; we store a boolean meaning "selected answer is correct"
const answers = ref<boolean[]>([])
const selectedAnswers = ref<number[]>([])
const resultIndex = ref(-1)
const hasChecked = ref(false)
const hasAnsweredQuestion = ref(false)
const questionIndex = ref(0)
const attemptId = ref(createAttemptId())
const displayedAnswers = useQuizAnswerOrder(
  () => props.questions[questionIndex.value]?.answers ?? [],
  () => props.shuffleAnswers,
  attemptId,
)

function checkAnswers() {
  hasChecked.value = true
  const totalCorrect = answers.value.filter((a) => a === true).length
  emit('complete', totalCorrect)

  if (!props.skipTelemetry) {
    telemetryService.sendEvent('quizEnd', {
      quizName: props.quizName || router.currentRoute.value.path,
      attemptId: attemptId.value,
      answers: selectedAnswers.value.map((answerNumber, idx) => ({
        answerNumber,
        isCorrect: answers.value[idx],
      })),
      correctRatio: totalCorrect / props.questions.length,
    })
  }

  // Pick the best matching result for the achieved score (assuming thresholds ascending)
  let chosenIndex = -1
  props.results.forEach((r, idx) => {
    if (totalCorrect >= r.threshold) chosenIndex = idx
  })
  resultIndex.value = chosenIndex
}

const lastChosenIndex = ref(-1)

function confirmAnswer(answer: QuizAnswer, originalIndex: number) {
  if (hasAnsweredQuestion.value) return

  lastChosenIndex.value = originalIndex
  selectedAnswers.value[questionIndex.value] = originalIndex
  answers.value[questionIndex.value] = answer.isCorrect
  hasAnsweredQuestion.value = true
}

function moveNext() {
  if (!hasAnsweredQuestion.value || hasChecked.value) return

  if (!props.skipTelemetry) {
    telemetryService.sendEvent('quizAnswer', {
      quizName: props.quizName || router.currentRoute.value.path,
      attemptId: attemptId.value,
      questionNumber: questionIndex.value,
      answerNumber: lastChosenIndex.value,
      isCorrect: answers.value[questionIndex.value],
    })
  }

  if (questionIndex.value >= props.questions.length - 1) checkAnswers()
  else {
    questionIndex.value++
    hasAnsweredQuestion.value = false
  }
}

function reset() {
  answers.value = []
  selectedAnswers.value = []
  hasAnsweredQuestion.value = false
  hasChecked.value = false
  resultIndex.value = -1
  questionIndex.value = 0
}

function retry() {
  if (!props.skipTelemetry) {
    telemetryService.sendEvent('quizRetry', {
      quizName: props.quizName || router.currentRoute.value.path,
      attemptId: attemptId.value,
    })
  }

  attemptId.value = createAttemptId()
  reset()
}

function pluralizePoints(points: number) {
  if (points == 0) return 'bodů'
  if (points == 1) return 'bod'
  if (points >= 2 && points <= 4) return 'body'
  if (points >= 5) return 'bodů'
}

reset()
</script>

<template>
  <div class="w-full">
    <!-- Quiz container card -->
    <div class="p-4 md:p-6">
      <form v-if="!hasChecked" class="space-y-5">
        <fieldset
          class="flex flex-col rounded-3xl border p-4 md:p-5 bg-white space-y-4"
          :class="colorBorder"
        >
          <legend class="sr-only">Otázka {{ questionIndex + 1 }} z {{ questions.length }}</legend>
          <div class="font-medium text-lg" :class="colorText">
            Otázka {{ questionIndex + 1 }} z {{ questions.length }}
          </div>
          <img-lightbox
            v-if="questions[questionIndex]!.image"
            :src="questions[questionIndex]!.image!"
            class="max-h-[80vh] mx-auto"
          />
          <div class="font-medium text-center text-3xl" :class="colorText">
            {{ questions[questionIndex]!.question }}
          </div>
          <div class="gap-4 grid grid-cols-1 grid-rows-3">
            <button
              v-for="{ answer, originalIndex } in displayedAnswers"
              :key="originalIndex"
              type="button"
              @click="confirmAnswer(answer, originalIndex)"
              class="button"
              :disabled="hasAnsweredQuestion"
              :class="[
                hasAnsweredQuestion && answer.isCorrect ? 'correct' : '',
                hasAnsweredQuestion && !answer.isCorrect ? 'incorrect' : '',
                hasAnsweredQuestion ? '' : colorName,
              ]"
            >
              {{ answer.text }}
            </button>
          </div>
          <div>
            <hr class="mb-1.5" />
            <div
              class="font-bold text-2xl mb-3 text-center text-green-600"
              :class="[answers[questionIndex] ? 'text-green-600' : 'text-red-600']"
            >
              <template v-if="hasAnsweredQuestion">
                <template v-if="answers[questionIndex]"> Správně! </template>
                <template v-else> Špatně, správná možnost je označená zeleně! </template>
                <p
                  class="text-gray-800 text-left mx-4 mt-2 text-xl"
                  v-if="questions[questionIndex]!.explanation != null"
                >
                  {{ questions[questionIndex]!.explanation }}
                </p>
              </template>
              <template v-else></template>
            </div>
            <button
              type="button"
              :disabled="!hasAnsweredQuestion"
              class="button transition ms-auto"
              :class="colorName"
              @click="moveNext"
            >
              {{ questionIndex === questions.length - 1 ? 'Zobrazit výsledek' : 'Další otázka' }}
            </button>
          </div>
        </fieldset>
      </form>

      <!-- Result block using Highlight correctly -->
      <div v-if="hasChecked" class="mt-6">
        <div class="font-medium text-xl mb-3" :class="colorText">
          Váš výsledek: {{ answers.filter((a) => a === true).length }}
          {{ pluralizePoints(answers.filter((a) => a === true).length) }} z {{ questions.length }}
        </div>
        <Highlight
          class="font-semibold text-xl mx-auto"
          :categorySlugOverride="categorySlugOverride"
        >
          <font-awesome-icon
            v-if="
              answers.filter((a) => a === true).length >= (successThreshold ?? questions.length)
            "
            :icon="faMedal"
            class="mr-2"
          ></font-awesome-icon>
          <font-awesome-icon v-else :icon="faExclamationCircle" class="mr-2"></font-awesome-icon>
          {{ results[resultIndex]!.text }}
        </Highlight>
        <button @click="retry" class="button" :class="colorName">Zkusit kvíz znovu</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.correct,
.button.correct:disabled {
  @apply bg-gradient-to-br !from-social-400 !via-social-600 !to-social-500 border-social-600 cursor-not-allowed;
}

.incorrect,
.button.incorrect:disabled {
  @apply bg-gradient-to-br !from-red-100 !via-red-300 !to-red-200 border-red-300 text-red-600 cursor-not-allowed;
}
</style>
