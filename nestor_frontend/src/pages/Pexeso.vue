<script setup lang="ts">
import exampleTilesData from '@/assets/pexeso/social_digital.json'
import PexesoTile from '@/components/Pexeso/PexesoTile.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { NestorCategories, PexesoPair, PexesoTileDetails, QuizPointAnswer } from '@/models/models'
import { computed, onUnmounted, ref } from 'vue'
import PointQuiz from '@/components/PointQuiz.vue'
import { shuffle } from '@/arrayUtil'
import { Dialog, DialogPanel, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'

type PexesoTileState = {
  pair: PexesoPair
  tile: PexesoTileDetails
  flipped: boolean
  solved: boolean
}

const boardPairs = (exampleTilesData as PexesoPair[]).slice(0, 18)
const telemetry = useActivityTelemetry(() => 'abeceda-pexeso')
const tiles = ref<PexesoTileState[]>([])
const flipped = computed(() => tiles.value.filter((v) => v.flipped))
const showingModal = ref(false)
const flipping = ref(false)
let turnCount = 0
let questionTimeout: ReturnType<typeof setTimeout> | undefined

function clearFlipped() {
  for (const tile of flipped.value) tile.flipped = false
}

function flip(tile: PexesoTileState) {
  if (tile.flipped) return
  if (tile.solved) return
  if (flipping.value || showingModal.value) return

  if (flipped.value.length === 2) clearFlipped()

  tile.flipped = true
  if (flipped.value.length !== 2) return
  turnCount++

  if (flipped.value[0]!.pair.letter === flipped.value[1]!.pair.letter) {
    flipping.value = true
    questionTimeout = setTimeout(() => {
      showingModal.value = true
      flipping.value = false
    }, 800)
  }
}

function answerQuestion(answerIndex: number) {
  const pair = flipped.value[0]!.pair
  telemetry.send('pexesoQuestionAnswered', {
    questionId: pair.letter,
    optionId: answerIndex + 1,
    isCorrect: answerIndex === pair.correctAnswer,
    turnNumber: turnCount,
  })
}

function finishQuestion(answer: number[]) {
  showingModal.value = false
  if (answer[0]! > 0) {
    for (const tile of flipped.value) tile.solved = true
    if (tiles.value.every((tile) => tile.solved)) {
      telemetry.complete('pexesoComplete', { turnCount, totalPairs: boardPairs.length })
    }
  }
  clearFlipped()
}

function initialize() {
  clearTimeout(questionTimeout)
  turnCount = 0
  showingModal.value = false
  flipping.value = false
  tiles.value = shuffle(
    boardPairs.flatMap((pair) =>
      [pair.tile1, pair.tile2].map((tile) => ({ pair, tile, flipped: false, solved: false })),
    ),
  )
}

function reset() {
  telemetry.restart('pexesoReset')
  initialize()
}

initialize()
onUnmounted(() => clearTimeout(questionTimeout))
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Abeceda', to: '/abeceda' },
          { name: 'Pexeso', to: '/abeceda/pexeso' },
        ]"
        class="mb-4"
      />
      <div class="flex flex-col w-full gap-2">
        <h1>Pexeso (Demo verze)</h1>
        <div class="grid grid-cols-6 grid-rows-6 gap-2" role="grid" aria-label="Pexeso">
          <PexesoTile
            v-for="value in tiles"
            @click="flip(value)"
            :key="`${value.pair.letter}-${value.tile.key}`"
            :flipped="value.solved || value.flipped"
            :correct="value.solved"
            :letter="value.pair.letter"
            :text="value.tile.key"
            role="button"
            :aria-label="
              value.solved
                ? 'Správně vyřešeno'
                : value.flipped
                  ? `Otočená karta: ${value.pair.letter}`
                  : 'Karta pexesa, kliknutím otočíte'
            "
            tabindex="0"
            @keydown.enter="flip(value)"
            @keydown.space.prevent="flip(value)"
          />
        </div>
        <button type="button" class="button self-start" @click="reset">
          Zamíchat a hrát znovu
        </button>
      </div>
    </div>
    <TransitionRoot as="template" :show="showingModal">
      <Dialog class="relative z-10">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0"
          enter-to=""
          leave="ease-in duration-200"
          leave-from=""
          leave-to="opacity-0"
        >
          <div class="fixed inset-0 bg-gray-500/75 transition-opacity"></div>
        </TransitionChild>

        <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div
            class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0"
          >
            <TransitionChild
              as="template"
              enter="ease-out duration-300"
              enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enter-to=" translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leave-from=" translate-y-0 sm:scale-100"
              leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <DialogPanel
                class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg"
              >
                <div v-if="showingModal">
                  <PointQuiz
                    @answer="answerQuestion"
                    @complete="finishQuestion"
                    :skip-telemetry="true"
                    :category-slug-override="NestorCategories.CUSTOM"
                    :questions="[
                      {
                        question: flipped[0]!.pair.question,
                        answers: flipped[0]!.pair.answers.map((a: string, i: number) => {
                          return new QuizPointAnswer(a, flipped[0]!.pair.correctAnswer == i ? 1 : 0)
                        }),
                      },
                    ]"
                  />
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
  </div>
</template>

<style scoped></style>
