<script setup lang="ts">
import { computed, ref, type Ref } from 'vue'
import draggable from 'vuedraggable'
import { NestorCategories } from '@/models/models'
import { shuffle } from '@/arrayUtil'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'

export interface ImageOrderItem {
  src: string
  alt: string
  description?: string
}

const props = defineProps<{
  activityId: string
  items: ImageOrderItem[]
  categorySlugOverride?: NestorCategories | string
}>()

const { colorBorder } = useCategoryTheme(props.categorySlugOverride)
const telemetry = useActivityTelemetry(() => props.activityId)

// Shuffled list that the user reorders. Each entry is the original index into props.items.
const order: Ref<number[]> = ref(shuffle(props.items.map((_, i) => i)))

function isCorrect(position: number): boolean {
  return order.value[position] === position
}

const correctCount = computed(() => order.value.filter((_, i) => isCorrect(i)).length)

function checkCompletion() {
  if (correctCount.value === props.items.length) telemetry.complete('imageOrderComplete')
}

function onOrderChange(event: { moved?: { oldIndex: number; newIndex: number } }) {
  if (event.moved && event.moved.oldIndex !== event.moved.newIndex) checkCompletion()
}

// --- Mobile tap-to-select ---
// The currently selected position in the shuffled order, or null.
const selectedIndex = ref<number | null>(null)

function selectImage(position: number) {
  if (selectedIndex.value === null) {
    selectedIndex.value = position
    return
  }
  if (selectedIndex.value === position) {
    selectedIndex.value = null
    return
  }
  // Swap the two items
  const a = selectedIndex.value
  const b = position
  const tmp = order.value[a]!
  order.value[a] = order.value[b]!
  order.value[b] = tmp
  selectedIndex.value = null
  checkCompletion()
}

function onImageKeydown(event: KeyboardEvent, position: number) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    selectImage(position)
  }
}

function reset() {
  telemetry.restart('imageOrderReset')
  order.value = shuffle(props.items.map((_, i) => i))
  selectedIndex.value = null
}
</script>

<template>
  <div class="w-full">
    <div class="p-4 md:p-6">
      <p class="mb-2 hidden md:block">
        Přetáhněte obrázky do správného pořadí. Správně umístěné obrázky mají zelený rámeček, špatně
        umístěné červený rámeček.
      </p>
      <p class="mb-2 md:hidden">
        Klepněte na dva obrázky pro jejich prohození. Správně umístěné obrázky mají zelený rámeček,
        špatně umístěné červený rámeček.
      </p>

      <div
        class="flex flex-col rounded-lg border p-4 md:p-5 bg-white space-y-4"
        :class="colorBorder"
      >
        <!-- Desktop: drag-and-drop 4x3 grid -->
        <div class="hidden md:block">
          <draggable
            ghost-class="opacity-30"
            tag="div"
            v-model="order"
            :item-key="(item: number) => item"
            @change="onOrderChange"
            class="grid grid-cols-4 gap-3"
          >
            <template #item="{ element, index }">
              <div
                class="rounded-lg border-2 overflow-hidden cursor-move"
                :class="{
                  '!border-green-500': isCorrect(index),
                  '!border-red-400 !bg-red-50': !isCorrect(index),
                }"
                role="button"
                tabindex="0"
                :aria-label="
                  'Obrázek ' +
                  (index + 1) +
                  ': ' +
                  props.items[element]!.alt +
                  (isCorrect(index) ? ' (správně)' : ' (špatně)')
                "
              >
                <img
                  :src="props.items[element]!.src"
                  :alt="props.items[element]!.alt"
                  class="w-full aspect-square object-contain"
                />
                <div v-if="props.items[element]!.description" class="text-sm text-center px-2 py-1">
                  {{ props.items[element]!.description }}
                </div>
              </div>
            </template>
          </draggable>
        </div>

        <!-- Mobile: tap-to-select single column strip -->
        <div class="md:hidden flex flex-col gap-3">
          <div
            v-for="(element, index) in order"
            :key="index"
            class="rounded-lg border-2 overflow-hidden cursor-pointer"
            :class="{
              '!border-green-500': isCorrect(index),
              '!border-red-400 !bg-red-50': !isCorrect(index),
              'ring-2 ring-offset-2 ring-gray-700': selectedIndex === index,
            }"
            role="button"
            tabindex="0"
            :aria-label="
              'Obrázek ' +
              (index + 1) +
              ': ' +
              props.items[element]!.alt +
              (isCorrect(index) ? ' (správně)' : ' (špatně)') +
              (selectedIndex === index ? ' (vybráno)' : '')
            "
            :aria-pressed="selectedIndex === index"
            @click="selectImage(index)"
            @keydown="onImageKeydown($event, index)"
          >
            <img
              :src="props.items[element]!.src"
              :alt="props.items[element]!.alt"
              class="w-full aspect-square object-contain"
            />
            <div v-if="props.items[element]!.description" class="text-sm text-center px-2 py-1">
              {{ props.items[element]!.description }}
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="font-semibold">Správně: {{ correctCount }} z {{ props.items.length }}</div>
          <button class="button health" @click="reset">Zkusit znovu</button>
        </div>
      </div>
    </div>
  </div>
</template>
