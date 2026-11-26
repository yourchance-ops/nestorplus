<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { shuffle } from '@/arrayUtil'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'
import type { NestorCategories, WordMatchPair } from '@/models/models'
import PexesoTile from './PexesoTile.vue'

interface Tile {
  id: number
  pairIndex: number
  text: string
  solved: boolean
}

const props = defineProps<{
  activityId: string
  pairs: WordMatchPair[]
  categorySlugOverride?: NestorCategories
}>()

const { colorName, colorText } = useCategoryTheme(props.categorySlugOverride)
const telemetry = useActivityTelemetry(() => props.activityId)
const tiles = ref<Tile[]>([])
const revealedIds = ref<number[]>([])
const isMismatch = ref(false)
let flipBackTimeout: ReturnType<typeof setTimeout> | undefined
let turnCount = 0

const foundPairs = computed(() => tiles.value.filter((tile) => tile.solved).length / 2)
const isComplete = computed(() => props.pairs.length > 0 && foundPairs.value === props.pairs.length)

function flip(tile: Tile) {
  if (tile.solved || revealedIds.value.includes(tile.id) || revealedIds.value.length === 2) return

  revealedIds.value.push(tile.id)
  if (revealedIds.value.length !== 2) return
  turnCount++

  const first = tiles.value.find((candidate) => candidate.id === revealedIds.value[0])!
  if (first.pairIndex === tile.pairIndex) {
    first.solved = true
    tile.solved = true
    revealedIds.value = []
    if (isComplete.value) {
      telemetry.complete('pexesoComplete', { turnCount, totalPairs: props.pairs.length })
    }
    return
  }

  isMismatch.value = true
  flipBackTimeout = setTimeout(() => {
    isMismatch.value = false
    revealedIds.value = []
    flipBackTimeout = undefined
  }, 1800)
}

function initialize() {
  clearTimeout(flipBackTimeout)
  flipBackTimeout = undefined
  turnCount = 0
  revealedIds.value = []
  isMismatch.value = false
  tiles.value = shuffle(
    props.pairs.flatMap((pair, pairIndex) => [
      { id: pairIndex * 2, pairIndex, text: pair.left, solved: false },
      { id: pairIndex * 2 + 1, pairIndex, text: pair.right, solved: false },
    ]),
  )
}

function reset() {
  telemetry.restart('pexesoReset')
  initialize()
}

initialize()
watch(
  () => props.pairs,
  () => {
    telemetry.newAttempt()
    initialize()
  },
)
onUnmounted(() => clearTimeout(flipBackTimeout))
</script>

<template>
  <div class="flex flex-col gap-4">
    <p>
      Otočte vždy dvě karty a najděte pojem a jeho odpovídající popis. Správné dvojice zůstanou
      odkryté, ostatní karty se zatřesou a zase otočí.
    </p>
    <p class="font-semibold">Nalezené dvojice: {{ foundPairs }} z {{ pairs.length }}</p>
    <div
      class="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl mx-auto"
      role="group"
      aria-label="Pexeso"
    >
      <PexesoTile
        v-for="(tile, index) in tiles"
        :key="tile.id"
        letter=""
        :text="tile.text"
        :flipped="tile.solved || revealedIds.includes(tile.id)"
        :correct="tile.solved"
        :class="{ 'pexeso-mismatch': isMismatch && revealedIds.includes(tile.id) }"
        role="button"
        tabindex="0"
        :aria-disabled="tile.solved || revealedIds.length === 2"
        :aria-label="
          tile.solved
            ? `Nalezená dvojice: ${tile.text}`
            : revealedIds.includes(tile.id)
              ? `Otočená karta: ${tile.text}`
              : `Karta ${index + 1}, otočit`
        "
        @click="flip(tile)"
        @keydown.enter="flip(tile)"
        @keydown.space.prevent="flip(tile)"
      />
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p v-if="isComplete" class="font-bold" :class="colorText">
        Výborně! Našli jste všech {{ pairs.length }} dvojic!
      </p>
    </div>
    <button type="button" class="button self-start" :class="colorName" @click="reset">
      Zamíchat a hrát znovu
    </button>
  </div>
</template>

<style scoped>
.pexeso-mismatch {
  animation: pexeso-shake 450ms ease-in-out 1100ms;
}

@keyframes pexeso-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20%,
  60% {
    transform: translateX(-5px);
  }
  40%,
  80% {
    transform: translateX(5px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pexeso-mismatch {
    animation: none;
    @apply ring-2 ring-red-400 rounded-lg;
  }
}
</style>
