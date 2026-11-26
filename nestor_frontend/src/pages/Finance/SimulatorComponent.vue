<script setup lang="ts">
import type { QuizModel } from '@/models/quizzes.ts'
import { ref } from 'vue'
import { faBrain } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { simulatorService } from '@/services/simulatorService'
import { authService } from '@/services/auth'

const props = defineProps<{
  model: QuizModel
  visualClass?: string
}>()

const emit = defineEmits<{
  answered: [id: string]
}>()

const completed = ref(false)
const selectedIndex = ref<number | null>(null)
const submitting = ref(false)
const submissionError = ref(false)
const saved = ref(false)

async function selectAnswer(index: number) {
  if (completed.value) return
  selectedIndex.value = index
  completed.value = true

  if (!authService.isLoggedIn() || authService.isAnonymous()) {
    emit('answered', props.model.id)
    return
  }

  await submitAnswer()
}

async function submitAnswer() {
  if (submitting.value || saved.value || selectedIndex.value === null) return
  const index = selectedIndex.value
  const answer = props.model.answers[index]
  if (!answer) return

  submitting.value = true
  submissionError.value = false
  try {
    await simulatorService.submitResult(props.model.id, index, answer.isCorrect)
    saved.value = true
    emit('answered', props.model.id)
  } catch {
    submissionError.value = true
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <h3>
      <font-awesome-icon :class="`text-${visualClass}-500`" :icon="faBrain"></font-awesome-icon>
      {{ model.name }}
    </h3>
    <div
      :class="[`bg-${visualClass}-50`, `border-${visualClass}-200`, `text-${visualClass}-900`]"
      class="mt-4 rounded-xl border p-4"
    >
      <p class="mt-2 text-gray-700 leading-relaxed">
        {{ model.text }}
      </p>
      <p class="font-semibold text-lg leading-relaxed mb-0">{{ model.question }}</p>
    </div>
    <ol class="term-grid mt-6" :class="visualClass">
      <li v-for="(option, index) in model.answers" :key="index">
        <div></div>
        <div>
          {{ option.text }}
        </div>
        <div class="flex mt-3">
          <button
            @click="selectAnswer(index)"
            :disabled="completed"
            :class="[
              visualClass,
              {
                incorrect: completed && !option.isCorrect,
                correct: completed && option.isCorrect,
                'selected-answer': completed && selectedIndex === index,
              },
            ]"
            class="button grow"
          >
            Možnost {{ String.fromCharCode('A'.charCodeAt(0) + index) }}
          </button>
        </div>
      </li>
    </ol>
    <div
      v-if="completed"
      :class="[`bg-${visualClass}-50`, `border-${visualClass}-200`, `text-${visualClass}-900`]"
      class="mt-6 rounded-xl border p-6"
    >
      <p class="font-semibold text-lg mb-2">Vysvětlení</p>
      <p class="leading-relaxed">{{ model.explanation }}</p>
      <p v-if="submitting" role="status">Ukládání výsledku…</p>
      <p v-if="saved" role="status">Výsledek byl uložen do PGN.</p>
      <div v-if="submissionError" role="alert">
        <p>Výsledek se nepodařilo uložit do PGN. Zkuste uložení znovu.</p>
        <button @click="submitAnswer" :class="visualClass" class="button">
          Zkusit uložit znovu
        </button>
      </div>
    </div>
  </div>
</template>
