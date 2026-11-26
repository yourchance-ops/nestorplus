<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import draggable from 'vuedraggable'
import { shuffle } from '@/arrayUtil'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'
import type { CategorySortCategories, NestorCategories } from '@/models/models'

interface Card {
  id: number
  text: string
  categoryIndex: number
}

const props = defineProps<{
  activityId: string
  categories: CategorySortCategories
  categorySlugOverride?: NestorCategories | string
}>()

const { colorBorder, colorName, gradientClass } = useCategoryTheme(props.categorySlugOverride)
// Keep separate activities from accepting each other's cards.
const dragGroup = useId()
const telemetry = useActivityTelemetry(() => props.activityId)
const pool = ref<Card[]>([])
const buckets = ref<{ label: string; cards: Card[] }[]>([])
const selectedId = ref<number | null>(null)
const feedback = ref('')

const selectedCard = computed(() =>
  [...pool.value, ...buckets.value.flatMap((bucket) => bucket.cards)].find(
    (card) => card.id === selectedId.value,
  ),
)
const selectedIsAssigned = computed(() =>
  buckets.value.some((bucket) => bucket.cards.some((card) => card.id === selectedId.value)),
)
const isComplete = computed(
  () =>
    pool.value.length === 0 &&
    buckets.value.some((bucket) => bucket.cards.length > 0) &&
    buckets.value.every((bucket, index) =>
      bucket.cards.every((card) => card.categoryIndex === index),
    ),
)

function initialize() {
  let id = 1
  pool.value = shuffle(
    props.categories.flatMap((category, categoryIndex) =>
      category.items.map((text) => ({ id: id++, text, categoryIndex })),
    ),
  )
  buckets.value = props.categories.map((category) => ({ label: category.label, cards: [] }))
  selectedId.value = null
  feedback.value = ''
}

function reset() {
  telemetry.restart('categorySortReset')
  initialize()
}

function selectCard(card: Card) {
  selectedId.value = selectedId.value === card.id ? null : card.id
}

function announcePlacement(card: Card, categoryIndex: number) {
  const isCorrect = card.categoryIndex === categoryIndex
  const result = isCorrect ? 'Správně' : 'Nesprávně'
  feedback.value = `${card.text} — ${buckets.value[categoryIndex]!.label}: ${result}.`
  selectedId.value = null
  telemetry.send('categorySortPlaced', {
    cardId: card.id,
    categoryId: categoryIndex + 1,
    isCorrect,
    placementNumber: telemetry.nextNumber(card.id),
  })
  if (isComplete.value) telemetry.complete('categorySortComplete')
}

function placeSelected(categoryIndex: number | null) {
  const card = selectedCard.value
  if (!card) return

  // Remove by identity, so repeated phrases remain independent cards.
  const source = [pool.value, ...buckets.value.map((bucket) => bucket.cards)].find((cards) =>
    cards.some((candidate) => candidate.id === card.id),
  )!
  if (categoryIndex !== null && source === buckets.value[categoryIndex]!.cards) {
    selectedId.value = null
    return
  }
  source.splice(source.findIndex((candidate) => candidate.id === card.id), 1)
  if (categoryIndex === null) {
    pool.value.push(card)
    selectedId.value = null
    feedback.value = `${card.text} — vráceno mezi karty k roztřídění.`
  } else {
    buckets.value[categoryIndex]!.cards.push(card)
    announcePlacement(card, categoryIndex)
  }
}

function onCategoryChange(event: { added?: { element: Card } }, categoryIndex: number) {
  if (event.added) announcePlacement(event.added.element, categoryIndex)
}

function onPoolChange(event: { added?: { element: Card } }) {
  if (event.added) {
    feedback.value = `${event.added.element.text} — vráceno mezi karty k roztřídění.`
  }
}

initialize()
watch(
  () => props.categories,
  () => {
    telemetry.newAttempt()
    initialize()
  },
  { deep: true },
)
</script>

<template>
  <div class="w-full p-4 md:p-6">
    <div class="rounded-lg border bg-white p-4 md:p-5 space-y-4" :class="colorBorder">
      <p class="hidden md:block">
        Roztřiďte karty do dvou kategorií. Přetáhněte kartu do zvolené kategorie nebo na ni klikněte
        a poté klikněte na název kategorie.
      </p>
      <p class="md:hidden">
        Klepněte na kartu a poté na název kategorie, do které patří.
      </p>
      <p>
        Správné odpovědi se zbarví zeleně, chybné červeně. Pro změnu odpovědi kartu přesuňte nebo
        ji znovu vyberte a klepněte na jinou kategorii.
      </p>

      <div class="space-y-2">
        <h3 class="!m-0 font-semibold">Karty k roztřídění</h3>
        <draggable
          v-model="pool"
          :group="dragGroup"
          item-key="id"
          ghost-class="opacity-30"
          :delay="200"
          :delay-on-touch-only="true"
          :touch-start-threshold="5"
          class="flex flex-wrap gap-2 min-h-[4rem] rounded-lg border border-dashed p-3"
          :class="colorBorder"
          aria-label="Karty k roztřídění"
          @start="selectedId = null"
          @change="onPoolChange"
        >
          <template #item="{ element }">
            <button
              type="button"
              class="rounded-lg border px-4 py-2 font-semibold text-left max-w-full whitespace-normal break-words cursor-grab active:cursor-grabbing"
              :class="[
                gradientClass,
                { 'ring-2 ring-offset-2 ring-gray-700': selectedId === element.id },
              ]"
              :aria-pressed="selectedId === element.id"
              @click="selectCard(element)"
            >
              {{ element.text }}
            </button>
          </template>
          <template #footer>
            <p v-if="pool.length === 0" class="text-gray-500">Všechny karty jsou zařazené.</p>
          </template>
        </draggable>
      </div>

      <p v-if="selectedCard" class="break-words">
        Vybráno: <strong class="font-semibold">{{ selectedCard.text }}</strong>. Klepněte na
        název kategorie.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section
          v-for="(bucket, categoryIndex) in buckets"
          :key="categoryIndex"
          class="min-w-0 rounded-lg border overflow-hidden"
          :class="[
            colorBorder,
            { 'ring-2 ring-offset-2 ring-gray-400': selectedCard },
          ]"
        >
          <h3 class="!m-0">
            <button
              type="button"
              class="w-full p-4 font-semibold text-left break-words"
              :class="gradientClass"
              @click="placeSelected(categoryIndex)"
            >
              {{ bucket.label }}
            </button>
          </h3>
          <draggable
            v-model="bucket.cards"
            :group="dragGroup"
            item-key="id"
            ghost-class="opacity-30"
            :delay="200"
            :delay-on-touch-only="true"
            :touch-start-threshold="5"
            class="flex flex-col items-stretch gap-2 min-h-[8rem] p-3"
            :aria-label="bucket.label"
            @click.self="placeSelected(categoryIndex)"
            @start="selectedId = null"
            @change="onCategoryChange($event, categoryIndex)"
          >
            <template #item="{ element }">
              <button
                type="button"
                class="rounded-lg border px-4 py-2 font-semibold text-left w-full whitespace-normal break-words cursor-grab active:cursor-grabbing"
                :class="{
                  correct: element.categoryIndex === categoryIndex,
                  incorrect: element.categoryIndex !== categoryIndex,
                  'ring-2 ring-offset-2 ring-gray-700': selectedId === element.id,
                }"
                :aria-pressed="selectedId === element.id"
                :aria-label="
                  element.text +
                  (element.categoryIndex === categoryIndex ? ' — správně' : ' — nesprávně')
                "
                @click.stop="selectCard(element)"
              >
                {{ element.text }}
              </button>
            </template>
            <template #footer>
              <p
                v-if="bucket.cards.length === 0"
                class="text-gray-500 cursor-pointer"
                @click="placeSelected(categoryIndex)"
              >
                Sem patří karty této kategorie.
              </p>
            </template>
          </draggable>
        </section>
      </div>

      <p class="sr-only" aria-live="polite" aria-atomic="true">{{ feedback }}</p>
      <p v-if="isComplete" class="font-semibold" role="status">
        Výborně! Všechny karty jsou správně roztříděné.
      </p>
      <div class="flex flex-wrap gap-3">
        <button
          v-if="selectedIsAssigned"
          type="button"
          class="rounded-lg border px-4 py-2 font-semibold"
          :class="colorBorder"
          @click="placeSelected(null)"
        >
          Vrátit vybranou kartu
        </button>
        <button type="button" class="button" :class="colorName" @click="reset">
          Zkusit znovu
        </button>
      </div>
    </div>
  </div>
</template>
