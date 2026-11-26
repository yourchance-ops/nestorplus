<script setup lang="ts">
import type { NestorCategories } from '@/models/models'
import { ref } from 'vue'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'

type Word = {
  word: string
  description: string
  offset: number
  solutionLetterIndex?: number | undefined
}

const props = defineProps<{
  activityId: string
  words: Word[]
  categorySlugOverride?: NestorCategories
}>()

// Determine category for consistent theming
const { colorName } = useCategoryTheme(props.categorySlugOverride)

const width = props.words.map((w) => w.word.length + w.offset).sort((a, b) => b - a)[0]!
const height = props.words.length
const telemetry = useActivityTelemetry(() => props.activityId)
const enteredWords = ref<string[][]>([])
const results = ref<(boolean | null)[]>([])
const evaluatedAnswers: (string | null)[] = []

function setLetter(wordIndex: number, column: number, letter: string) {
  const clue = props.words[wordIndex]!
  const letters = (enteredWords.value[wordIndex] ??= Array<string>(clue.word.length).fill(''))
  letters[column - clue.offset] = letter

  if (letters.some((value) => value === '')) {
    evaluatedAnswers[wordIndex] = null
    results.value[wordIndex] = null
    return
  }

  const answer = letters.join('').toLowerCase()
  if (evaluatedAnswers[wordIndex] === answer) return
  evaluatedAnswers[wordIndex] = answer
  const isCorrect = answer === clue.word.toLowerCase()
  results.value[wordIndex] = isCorrect
  const clueId = wordIndex + 1
  telemetry.send('crosswordClueChecked', {
    clueId,
    evaluationNumber: telemetry.nextNumber(clueId),
    isCorrect,
  })
  if (props.words.every((_, index) => results.value[index] === true)) {
    telemetry.complete('crosswordComplete')
  }
}

function focusNeighbor(
  elem: HTMLInputElement,
  direction: 'previousElementSibling' | 'nextElementSibling',
) {
  let neighbor = elem[direction]
  while (neighbor && !(neighbor instanceof HTMLInputElement)) neighbor = neighbor[direction]
  neighbor?.focus()
}

function onKeyDown(event: KeyboardEvent, wordIndex: number, column: number) {
  if (event.key !== 'Backspace') return
  event.preventDefault()
  const elem = event.target as HTMLInputElement
  setLetter(wordIndex, column, '')
  focusNeighbor(elem, 'previousElementSibling')
}

function onInput(event: InputEvent, wordIndex: number, column: number) {
  const elem = event.target as HTMLInputElement
  const letter = (event.data ?? elem.value).slice(-1)
  elem.value = letter
  setLetter(wordIndex, column, letter)
  if (letter) focusNeighbor(elem, 'nextElementSibling')
}

function reset() {
  telemetry.restart('crosswordReset')
  enteredWords.value = []
  results.value = []
  evaluatedAnswers.length = 0
}
</script>

<template>
  <ol class="list-decimal list-inside mb-4">
    <li v-for="(word, index) in props.words" :key="index">{{ word.description }}</li>
  </ol>
  <div class="crossword" role="grid">
    <template v-for="(word, wi) in words" :key="wi">
      <span>{{ wi + 1 }}.</span>
      <template v-for="i in [...Array(width).keys()]" :key="i">
        <input
          v-if="i >= word.offset && i < word.offset + word.word.length"
          :value="enteredWords[wi]?.[i - word.offset] ?? ''"
          @input="(e) => onInput(e, wi, i)"
          @keydown="(e) => onKeyDown(e, wi, i)"
          class="letter"
          type="text"
          :aria-label="'Slovo ' + (wi + 1) + ', písmeno ' + (i - word.offset + 1)"
          :class="{
            border: i >= word.offset && i < word.offset + word.word.length,
            'bg-social-500': results[wi] === true,
            'bg-health-500': results[wi] === false,
            solution:
              word.solutionLetterIndex != null
                ? i == word.solutionLetterIndex + word.offset
                : false,
          }"
        />
        <span v-if="i < word.offset || i >= word.offset + word.word.length"></span>
      </template>
    </template>
  </div>
  <div class="mt-4">
    <button @click="reset" class="button" :class="colorName">Začít znovu</button>
  </div>
</template>

<style>
.crossword {
  @apply grid select-none cursor-text;

  grid-template-columns: repeat(v-bind(width + 1), 4ch);
  grid-template-rows: repeat(v-bind(height), 1.5lh);
}

.letter {
  @apply outline-none p-2 text-center uppercase transition-all;

  &:focus-visible {
    @apply outline-none border border-primary-200;
  }
}

.solution {
  @apply bg-yellow-200;
}
</style>
