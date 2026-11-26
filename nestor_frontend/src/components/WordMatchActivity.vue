<script setup lang="ts">
import { ref, useId } from 'vue'
import draggable from 'vuedraggable'
import { type WordMatchPair, NestorCategories } from '@/models/models'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'
import { usePlacementSlots } from '@/composables/usePlacementSlots'

const props = defineProps<{
  activityId: string
  pairs: WordMatchPair[]
  allowRetry?: boolean
  categorySlugOverride?: NestorCategories | string
}>()

const { colorBorder, colorName, gradientClass } = useCategoryTheme(props.categorySlugOverride)
const dragGroup = useId()
const telemetry = useActivityTelemetry(() => props.activityId)
const {
  placeholder,
  pool,
  slots,
  results: isCorrect,
  isComplete,
  reset,
  placeFromPool,
  clearSlot,
  onSlotChange,
  canMove,
} = usePlacementSlots(
  props.pairs.map((pair) => pair.right),
  '—',
  true,
  recordPlacement,
)

function recordPlacement(itemId: number, slotId: number, isCorrect: boolean) {
  telemetry.send('termMatchPlaced', {
    itemId,
    slotId,
    isCorrect,
    placementNumber: telemetry.nextNumber(itemId),
  })
  if (isComplete.value) telemetry.complete('termMatchComplete')
}

const selectedItemId = ref<number | null>(null)

function selectPoolCard(itemId: number) {
  selectedItemId.value = selectedItemId.value === itemId ? null : itemId
}

function placeSelectedIntoSlot(slotIndex: number) {
  const itemIndex = pool.value.findIndex((item) => item.id === selectedItemId.value)
  selectedItemId.value = null
  if (itemIndex === -1) clearSlot(slotIndex)
  else placeFromPool(itemIndex, slotIndex)
}

function onPoolCardKeydown(event: KeyboardEvent, itemId: number) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    selectPoolCard(itemId)
  }
}

function onSlotKeydown(event: KeyboardEvent, slotIndex: number) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    placeSelectedIntoSlot(slotIndex)
  } else if (event.key === 'Delete' || event.key === 'Backspace') {
    event.preventDefault()
    clearSlot(slotIndex)
  }
}

function retry() {
  telemetry.restart('termMatchReset')
  selectedItemId.value = null
  reset()
}
</script>

<template>
  <div class="w-full">
    <div class="p-4 md:p-6">
      <div
        class="flex flex-col rounded-lg border p-4 md:p-5 bg-white space-y-4"
        :class="colorBorder"
      >
        <p class="mb-2 hidden md:block">
          Přetáhněte karty zprava k odpovídajícímu pojmu vlevo. Správné odpovědi se zbarví zeleně,
          chybné červeně.
        </p>
        <p class="mb-2 md:hidden">
          Klepněte na kartu níže a poté na odpovídající pojem vlevo. Správné odpovědi se zbarví
          zeleně, chybné červeně.
        </p>

        <!-- Desktop: drag-and-drop -->
        <div class="hidden md:block">
          <div class="term-grid md:grid-cols-2" :class="colorName">
            <template v-for="(pair, i) in props.pairs" :key="i">
              <div class="font-semibold flex items-center p-6">{{ pair.left }}</div>
              <draggable
                ghost-class="hidden"
                tag="div"
                v-model="slots[i]"
                :group="dragGroup"
                @change="onSlotChange($event, i)"
                :move="canMove"
                item-key="id"
                class="flex items-center min-h-[3rem] p-6 rounded-lg border"
                :class="{
                  'border-dashed border-gray-300':
                    isCorrect[i] === null && slots[i]?.[0]?.id === placeholder.id,
                }"
              >
                <template #item="{ element }">
                  <span
                    v-if="element.id !== placeholder.id"
                    :class="{
                      correct: isCorrect[i] === true,
                      incorrect: isCorrect[i] === false,
                    }"
                    class="inline-block rounded-lg border px-3 py-1.5 font-semibold cursor-move w-full text-wrap break-words"
                    role="button"
                    tabindex="0"
                    :aria-label="'Slovo: ' + element.text"
                    >{{ element.text }}</span
                  >
                  <span v-else class="text-gray-300 select-none">{{ placeholder.text }}</span>
                </template>
              </draggable>
            </template>
          </div>
        </div>

        <!-- Mobile: tap-to-select -->
        <div class="md:hidden">
          <div class="term-grid grid-cols-2" :class="colorName">
            <template v-for="(pair, i) in props.pairs" :key="i">
              <div class="font-semibold flex items-center p-4">{{ pair.left }}</div>
              <div
                class="flex items-center min-h-[3rem] p-4 rounded-lg border"
                :class="{
                  '!border-green-500 !bg-green-50': isCorrect[i] === true,
                  '!border-red-400 !bg-red-50': isCorrect[i] === false,
                  'border-dashed border-gray-300':
                    isCorrect[i] === null && slots[i]?.[0]?.id === placeholder.id,
                }"
                role="button"
                tabindex="0"
                :aria-label="
                  slots[i]?.[0]?.id === placeholder.id
                    ? 'Prázdné pole pro: ' + pair.left
                    : 'Přiřazeno: ' + slots[i]?.[0]?.text
                "
                @click="placeSelectedIntoSlot(i)"
                @keydown="onSlotKeydown($event, i)"
              >
                <span
                  v-if="slots[i]?.[0]?.id !== placeholder.id"
                  :class="{
                    correct: isCorrect[i] === true,
                    incorrect: isCorrect[i] === false,
                  }"
                  class="inline-block rounded-lg border px-3 py-1.5 font-semibold !text-sm w-full text-wrap break-words"
                  >{{ slots[i]?.[0]?.text }}</span
                >
                <span v-else class="text-gray-300 select-none">{{ placeholder.text }}</span>
              </div>
            </template>
          </div>
        </div>

        <div class="font-semibold">Karty k přiřazení</div>

        <!-- Desktop: drag-and-drop pool -->
        <div class="hidden md:block">
          <draggable
            ghost-class="hidden"
            class="flex flex-wrap gap-2"
            v-model="pool"
            :group="dragGroup"
            item-key="id"
          >
            <template #item="{ element }">
              <span
                class="rounded-lg border px-4 py-2 font-semibold cursor-move max-w-full text-wrap break-words"
                :class="gradientClass"
                role="button"
                tabindex="0"
                :aria-label="'Slovo: ' + element.text"
                >{{ element.text }}</span
              >
            </template>
          </draggable>
        </div>

        <!-- Mobile: tap-to-select pool -->
        <div class="md:hidden flex flex-wrap gap-2">
          <span
            v-for="element in pool"
            :key="element.id"
            class="rounded-lg border px-4 py-2 font-semibold max-w-full text-wrap break-words cursor-pointer"
            :class="[
              gradientClass,
              selectedItemId === element.id ? 'ring-2 ring-offset-1 ring-gray-700' : '',
            ]"
            role="button"
            tabindex="0"
            :aria-label="'Slovo: ' + element.text + (selectedItemId === element.id ? ' (vybráno)' : '')"
            :aria-pressed="selectedItemId === element.id"
            @click="selectPoolCard(element.id)"
            @keydown="onPoolCardKeydown($event, element.id)"
            >{{ element.text }}</span
          >
        </div>
      </div>
      <button v-if="allowRetry" type="button" class="button mt-4" :class="colorName" @click="retry">
        Zkusit znovu
      </button>
    </div>
  </div>
</template>
