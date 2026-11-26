<script setup lang="ts">
import { useId } from 'vue'
import draggable from 'vuedraggable'
import { NestorCategories, TextDragSpan, TextDragSpanType } from '@/models/models'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useActivityTelemetry } from '@/composables/useActivityTelemetry'
import { usePlacementSlots } from '@/composables/usePlacementSlots'

const props = withDefaults(
  defineProps<{
    activityId: string
    textSpans: TextDragSpan[]
    missingWords: string[]
    validateInstantly?: boolean
    shuffleWords?: boolean
    categorySlugOverride?: NestorCategories | string
  }>(),
  {
    shuffleWords: true,
    validateInstantly: true,
  },
)

const { colorBorder, gradientClass } = useCategoryTheme(props.categorySlugOverride)
const dragGroup = useId()
const telemetry = useActivityTelemetry(() => props.activityId)
const {
  pool: assignedWords,
  slots: placeholders,
  results: isCorrect,
  isComplete,
  onSlotChange,
  canMove,
} = usePlacementSlots(props.missingWords, '.....', props.shuffleWords, recordPlacement)

function recordPlacement(wordId: number, blankId: number, isCorrect: boolean) {
  telemetry.send('fillInBlankPlaced', {
    wordId,
    blankId,
    isCorrect,
    placementNumber: telemetry.nextNumber(wordId),
  })
  if (isComplete.value) telemetry.complete('fillInBlankComplete')
}
</script>

<template>
  <div class="w-full">
    <!-- Quiz container card -->
    <div class="p-4 md:p-6">
      <p class="mb-2">
        Doplňte chybějící slova do textu. Přetáhněte slova ze seznamu pod textem na správné místo v
        textu.
      </p>
      <div
        class="flex flex-col rounded-lg border p-4 md:p-5 bg-white space-y-4"
        :class="colorBorder"
      >
        <div class="leading-[2]">
          <span v-for="(value, i) in props.textSpans" :key="i">
            <template v-if="value.lineType == TextDragSpanType.AFTER">
              <span>{{ value.text }}</span>
              <draggable
                ghost-class="hidden"
                tag="span"
                v-model="placeholders[i]"
                :group="dragGroup"
                @change="onSlotChange($event, i)"
                :move="canMove"
                item-key="id"
              >
                <template #item="{ element }">
                  <span
                    :class="{
                      incorrect: props.validateInstantly && isCorrect[i] === false,
                      correct: props.validateInstantly && isCorrect[i] === true,
                    }"
                    class="rounded-lg border px-2 py-1 mx-2 text-nowrap font-semibold cursor-move"
                    role="button"
                    tabindex="0"
                    :aria-label="'Slovo: ' + element.text"
                    >{{ element.text }}</span
                  >
                </template>
              </draggable>
              <span>.</span>
              <br />
            </template>
            <template v-if="value.lineType == TextDragSpanType.BEFORE">
              <draggable
                ghost-class="hidden"
                tag="span"
                v-model="placeholders[i]"
                :group="dragGroup"
                @change="onSlotChange($event, i)"
                :move="canMove"
                item-key="id"
              >
                <template #item="{ element }">
                  <span
                    :class="{
                      incorrect: props.validateInstantly && isCorrect[i] === false,
                      correct: props.validateInstantly && isCorrect[i] === true,
                    }"
                    class="rounded-lg border px-2 py-1 mx-2 text-nowrap font-semibold cursor-move"
                    role="button"
                    tabindex="0"
                    :aria-label="'Slovo: ' + element.text"
                    >{{ element.text }}</span
                  >
                </template>
              </draggable>
              <span>{{ value.text }}.</span>
              <br />
            </template>
            <template v-if="value.lineType == TextDragSpanType.FLOW">
              <span class="whitespace-pre-wrap">{{ value.text }}</span>
              <draggable
                ghost-class="hidden"
                tag="span"
                v-if="i != props.textSpans.length - 1"
                v-model="placeholders[i]"
                :group="dragGroup"
                @change="onSlotChange($event, i)"
                :move="canMove"
                item-key="id"
              >
                <template #item="{ element }">
                  <span
                    :class="{
                      incorrect: props.validateInstantly && isCorrect[i] === false,
                      correct: props.validateInstantly && isCorrect[i] === true,
                    }"
                    class="rounded-lg border px-2 py-1 mx-2 text-nowrap font-semibold cursor-move"
                    role="button"
                    tabindex="0"
                    :aria-label="'Slovo: ' + element.text"
                    >{{ element.text }}</span
                  >
                </template>
              </draggable>
            </template>
          </span>
        </div>
        <div class="font-semibold">Slova na doplnění</div>
        <draggable
          ghost-class="hidden"
          :class="'flex flex-wrap gap-2'"
          v-model="assignedWords"
          :group="dragGroup"
          item-key="id"
        >
          <template #item="{ element }">
            <span
              class="rounded-lg border px-4 py-2 font-semibold text-nowrap cursor-move"
              :class="gradientClass"
              role="button"
              tabindex="0"
              :aria-label="'Slovo: ' + element.text"
              >{{ element.text }}</span
            >
          </template>
        </draggable>
        <!--        Probably unneeded since the evaluation is instant rn-->
        <!--        <button class="button" :class="[buttonClass]">Zkontrolovat</button>-->
      </div>
    </div>
  </div>
</template>

<style scoped></style>
