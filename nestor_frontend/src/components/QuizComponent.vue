<script setup lang="ts">
import { ref, computed } from 'vue'
import { type QuizQuestion, type QuizResult, type NestorCategories } from '@/models/models'
import { getColor } from '@/models/models'
import { useRoute } from 'vue-router'
import Highlight from './Highlight.vue'

const props = defineProps<{
  questions: QuizQuestion[]
  results: QuizResult[]
  categorySlugOverride?: NestorCategories
}>()

// Determine category for consistent theming
const route = useRoute()
const categorySlug = route.params.categorySlug as NestorCategories

// Radio selections per question; we store a boolean meaning "selected answer is correct"
const answers: boolean[] = []
const resultIndex = ref(-1)
const hasChecked = ref(false)

function checkAnswers() {
  hasChecked.value = true
  const totalCorrect = answers.filter((a) => a === true).length

  // Pick the best matching result for the achieved score (assuming thresholds ascending)
  let chosenIndex = -1
  props.results.forEach((r, idx) => {
    if (totalCorrect >= r.threshold) chosenIndex = idx
  })
  resultIndex.value = chosenIndex
}

const colorBorder = computed(() =>
  getColor('border', '100', props.categorySlugOverride || categorySlug),
)
const colorBg = computed(() => getColor('bg', '50/80', props.categorySlugOverride || categorySlug))
const colorText = computed(() =>
  getColor('text', '700', props.categorySlugOverride || categorySlug),
)
const colorButton = computed(
  () =>
    `${getColor('bg', '500', props.categorySlugOverride || categorySlug)} text-white hover:brightness-95`,
)
</script>

<template>
  <div class="w-full">
    <!-- Quiz container card -->
    <div class="rounded-xl border shadow-sm p-4 md:p-6 bg-white" :class="[colorBorder, colorBg]">
      <h3 class="text-xl md:text-2xl font-semibold mb-4" :class="colorText">Kvíz</h3>

      <form class="space-y-5">
        <div
          v-for="(question, i) in questions"
          :key="i"
          class="rounded-lg border p-4 md:p-5 bg-white"
          :class="colorBorder"
        >
          <fieldset>
            <legend class="font-medium text-base md:text-lg mb-3" :class="colorText">
              {{ question.question }}
            </legend>

            <div class="space-y-2">
              <div v-for="(answer, j) in question.answers" :key="j" class="flex items-center gap-2">
                <input
                  v-model="answers[i]"
                  :id="`${i}-${j}`"
                  :value="answer.isCorrect"
                  :name="i.toString()"
                  type="radio"
                  class="h-4 w-4 text-green-600 border-gray-300 focus:ring-2 focus:ring-offset-0 focus:ring-green-500"
                />
                <label :for="`${i}-${j}`" class="text-sm md:text-base">{{ answer.text }}</label>
              </div>
            </div>
          </fieldset>
        </div>
      </form>

      <div class="mt-4">
        <button
          @click="checkAnswers"
          type="button"
          class="inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium transition-colors"
          :class="colorButton"
        >
          ✓ Zkontrolovat odpovědi
        </button>
      </div>
    </div>

    <!-- Result block using Highlight correctly -->
    <div v-if="resultIndex >= 0" class="mt-6">
      <Highlight :categorySlugOverride="categorySlugOverride">{{
        results[resultIndex]?.text
      }}</Highlight>
    </div>
  </div>
</template>
