<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { NestorCategories, getColor } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheckCircle, faRotateRight, faPuzzlePiece } from '@fortawesome/free-solid-svg-icons'
import { telemetryService } from '@/services/telemetryService'
import router from '@/router'
import { useCategoryTheme } from '@/composables/useCategoryTheme'

interface Placement {
  word: string
  row: number
  col: number
  dRow: number
  dCol: number
}

const props = defineProps<{
  words: string[]
  size?: number
  categorySlugOverride?: NestorCategories
  quizName?: string
  skipTelemetry?: boolean
}>()

const gridSize = props.size ?? 12

const {
  categorySlug,
  colorBorder,
  colorText,
  colorName: buttonClass,
} = useCategoryTheme(props.categorySlugOverride)

const colorBg50 = computed(() => getColor('bg', '50', categorySlug))
const colorText600 = computed(() => getColor('text', '600', categorySlug))
const colorBg100 = computed(() => getColor('bg', '100', categorySlug))
const colorBg300 = computed(() => getColor('bg', '300', categorySlug))
const colorBg500 = computed(() => getColor('bg', '500', categorySlug))
const colorText100 = computed(() => getColor('text', '100', categorySlug))

const DIRECTIONS: [number, number][] = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
  [1, 1],
  [-1, -1],
  [1, -1],
  [-1, 1],
]

const CZECH_LETTER_FREQUENCIES: Record<string, number> = {
  a: 8.4,
  o: 7.3,
  e: 7.1,
  i: 6.3,
  n: 5.9,
  s: 5.6,
  t: 5.3,
  r: 4.7,
  l: 4.0,
  k: 3.7,
  u: 3.0,
  d: 3.0,
  v: 2.9,
  p: 2.9,
  m: 2.9,
  c: 2.4,
  h: 2.0,
  j: 1.9,
  z: 1.9,
  b: 1.5,
  y: 1.4,
  č: 1.3,
  á: 0.8,
  š: 0.7,
  ě: 0.7,
  ž: 0.7,
  é: 0.6,
  ř: 0.5,
  ů: 0.4,
  ý: 0.4,
  ď: 0.2,
  ť: 0.2,
  ň: 0.2,
  ó: 0.1,
  ú: 0.1,
}

let weightedLetterPool: string[] = []

function buildWeightedPool() {
  weightedLetterPool = []
  for (const [letter, freq] of Object.entries(CZECH_LETTER_FREQUENCIES)) {
    const count = Math.round(freq * 100)
    for (let i = 0; i < count; i++) {
      weightedLetterPool.push(letter)
    }
  }
}

buildWeightedPool()

function randomFillLetter(): string {
  return weightedLetterPool[Math.floor(Math.random() * weightedLetterPool.length)] ?? 'a'
}

function randomDirection(): [number, number] {
  return DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)]!
}

function canPlace(
  grid: string[][],
  word: string,
  row: number,
  col: number,
  dRow: number,
  dCol: number,
): boolean {
  for (let i = 0; i < word.length; i++) {
    const r = row + i * dRow
    const c = col + i * dCol
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) return false
    const existing = grid[r]![c]
    if (existing !== '' && existing !== word[i]) return false
  }
  return true
}

function placeWord(
  grid: string[][],
  word: string,
  row: number,
  col: number,
  dRow: number,
  dCol: number,
): Placement {
  for (let i = 0; i < word.length; i++) {
    grid[row + i * dRow]![col + i * dCol] = word[i]!
  }
  return { word, row, col, dRow, dCol }
}

function generateGrid(): { grid: string[][]; placements: Placement[] } {
  const grid: string[][] = Array.from({ length: gridSize }, () =>
    Array.from({ length: gridSize }, () => ''),
  )
  const placements: Placement[] = []
  const sortedWords = [...props.words].sort((a, b) => b.length - a.length)

  for (const word of sortedWords) {
    const lower = word.toLowerCase()
    let placed = false
    for (let attempt = 0; attempt < 200 && !placed; attempt++) {
      const dir = randomDirection()
      const dRow = dir[0]!
      const dCol = dir[1]!
      const maxRow = dRow > 0 ? gridSize - lower.length : dRow < 0 ? lower.length - 1 : gridSize - 1
      const minRow = dRow < 0 ? lower.length - 1 : 0
      const maxCol = dCol > 0 ? gridSize - lower.length : dCol < 0 ? lower.length - 1 : gridSize - 1
      const minCol = dCol < 0 ? lower.length - 1 : 0
      const row = minRow + Math.floor(Math.random() * (maxRow - minRow + 1))
      const col = minCol + Math.floor(Math.random() * (maxCol - minCol + 1))
      if (canPlace(grid, lower, row, col, dRow, dCol)) {
        placements.push(placeWord(grid, lower, row, col, dRow, dCol))
        placed = true
      }
    }
  }

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (grid[r]![c] === '') {
        grid[r]![c] = randomFillLetter()
      }
    }
  }

  return { grid, placements }
}

let gridData = generateGrid()
const grid = ref(gridData.grid)
const placements = ref(gridData.placements)

const foundWords = ref<Set<string>>(new Set())
const foundCells = ref<Set<string>>(new Set())

const isComplete = computed(() => foundWords.value.size === props.words.length)

function cellsForPlacement(p: Placement): string[] {
  const cells: string[] = []
  for (let i = 0; i < p.word.length; i++) {
    cells.push(`${p.row + i * p.dRow},${p.col + i * p.dCol}`)
  }
  return cells
}

const isDragging = ref(false)
const dragStart = ref<[number, number] | null>(null)
const dragCurrent = ref<[number, number] | null>(null)

function cellKey(r: number, c: number): string {
  return `${r},${c}`
}

const selectedCells = computed<string[]>(() => {
  if (!dragStart.value || !dragCurrent.value) return []
  const [r1, c1] = dragStart.value
  const [r2, c2] = dragCurrent.value
  const dr = r2 - r1
  const dc = c2 - c1
  if (dr === 0 && dc === 0) return [cellKey(r1, c1)]

  const absDr = Math.abs(dr)
  const absDc = Math.abs(dc)
  let stepR: number, stepC: number, length: number

  if (dr === 0) {
    stepR = 0
    stepC = Math.sign(dc)
    length = absDc + 1
  } else if (dc === 0) {
    stepR = Math.sign(dr)
    stepC = 0
    length = absDr + 1
  } else if (absDr === absDc) {
    stepR = Math.sign(dr)
    stepC = Math.sign(dc)
    length = absDr + 1
  } else {
    return []
  }

  const cells: string[] = []
  for (let i = 0; i < length; i++) {
    cells.push(cellKey(r1 + i * stepR, c1 + i * stepC))
  }
  return cells
})

const selectedText = computed(() => {
  return selectedCells.value
    .map((key) => {
      const parts = key.split(',').map(Number)
      const r = parts[0]!
      const c = parts[1]!
      return grid.value[r]![c]
    })
    .join('')
})

function isCellSelected(r: number, c: number): boolean {
  return selectedCells.value.includes(cellKey(r, c))
}

function isCellFound(r: number, c: number): boolean {
  return foundCells.value.has(cellKey(r, c))
}

function startDrag(r: number, c: number) {
  isDragging.value = true
  dragStart.value = [r, c]
  dragCurrent.value = [r, c]
}

function updateDrag(r: number, c: number) {
  if (!isDragging.value) return
  dragCurrent.value = [r, c]
}

function endDrag() {
  if (!isDragging.value) return
  isDragging.value = false

  if (selectedCells.value.length >= 2) {
    const text = selectedText.value
    const reversed = text.split('').reverse().join('')

    for (const p of placements.value) {
      if (p.word === text || p.word === reversed) {
        if (!foundWords.value.has(p.word)) {
          foundWords.value.add(p.word)
          for (const cell of cellsForPlacement(p)) {
            foundCells.value.add(cell)
          }
          if (!props.skipTelemetry) {
            const quizName = props.quizName || router.currentRoute.value.path
            telemetryService.sendEvent('wordSearchFound', {
              quizName,
              word: p.word,
              foundCount: foundWords.value.size,
              totalCount: props.words.length,
            })
            if (isComplete.value) {
              telemetryService.sendEvent('wordSearchComplete', {
                quizName,
                totalWords: props.words.length,
              })
            }
          }
        }
        break
      }
    }
  }

  dragStart.value = null
  dragCurrent.value = null
}

function reset() {
  if (!props.skipTelemetry) {
    telemetryService.sendEvent('wordSearchReset', {
      quizName: props.quizName || router.currentRoute.value.path,
    })
  }
  gridData = generateGrid()
  grid.value = gridData.grid
  placements.value = gridData.placements
  foundWords.value = new Set()
  foundCells.value = new Set()
}

function onGlobalMouseUp() {
  if (isDragging.value) endDrag()
}

onMounted(() => {
  window.addEventListener('mouseup', onGlobalMouseUp)
})

onUnmounted(() => {
  window.removeEventListener('mouseup', onGlobalMouseUp)
})
</script>

<template>
  <div class="word-search select-none">
    <div class="flex flex-col gap-4">
      <div class="rounded-lg border p-4" :class="colorBorder">
        <p class="text-sm text-gray-600 mb-3">
          Držením levého tlačítka myši přejeďte písmena, která tvoří hledané slovo. Slova mohou
          vodorovně, svisle i diagonálně a to oběma směry.
        </p>

        <div class="flex flex-wrap gap-2 mb-3">
          <span
            v-for="word in props.words"
            :key="word"
            class="px-3 py-1 rounded-full text-sm font-medium transition-colors border"
            :class="[
              foundWords.has(word.toLowerCase())
                ? `${colorBg300} ${colorText100} border-transparent`
                : `${colorBg50} ${colorText600} ${colorBorder}`,
            ]"
          >
            <font-awesome-icon
              v-if="foundWords.has(word.toLowerCase())"
              :icon="faCheckCircle"
              class="me-1"
            />
            {{ word }}
          </span>
        </div>

        <div
          class="grid gap-px mx-auto"
          :style="{
            gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
            maxWidth: `${gridSize * 2.8}rem`,
          }"
        >
          <div v-for="r in gridSize" :key="`row-${r}`" class="contents">
            <div
              v-for="c in gridSize"
              :key="`cell-${r}-${c}`"
              class="aspect-square flex items-center justify-center text-lg font-bold cursor-pointer transition-colors uppercase"
              :class="[
                isCellFound(r - 1, c - 1)
                  ? `${colorBg300} ${colorText100}`
                  : isCellSelected(r - 1, c - 1)
                    ? `${colorBg500} ${colorText100}`
                    : `bg-white ${colorText} hover:${colorBg100}`,
              ]"
              @mousedown.prevent="startDrag(r - 1, c - 1)"
              @mouseenter="updateDrag(r - 1, c - 1)"
            >
              {{ grid[r - 1]![c - 1] }}
            </div>
          </div>
        </div>
      </div>

      <div v-if="isComplete" class="text-center">
        <div class="text-2xl font-bold mb-2" :class="colorText">
          <font-awesome-icon :icon="faPuzzlePiece" class="me-2" />
          Výborně! Našli jste všechna slova!
        </div>
      </div>

      <button @click="reset" class="button" :class="buttonClass">
        <font-awesome-icon :icon="faRotateRight" class="me-1" />
        Vygenerovat novou osmisměrku
      </button>
    </div>
  </div>
</template>
