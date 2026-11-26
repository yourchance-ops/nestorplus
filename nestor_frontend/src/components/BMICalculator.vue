<script setup lang="ts">
import { ref, computed, useId } from 'vue'
import { useCategoryTheme } from '@/composables/useCategoryTheme'

const weight = ref('')
const height = ref('')
const id = useId()
const { colorBorder, colorText, gradientClass } = useCategoryTheme()

function parseMeasurement(value: string): number | null {
  const normalized = value.trim().replace(',', '.')
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) return null
  const number = Number(normalized)
  return Number.isFinite(number) && number > 0 ? number : null
}

const parsedWeight = computed(() => parseMeasurement(weight.value))
const parsedHeight = computed(() => parseMeasurement(height.value))
const weightError = computed(() =>
  weight.value.trim() && parsedWeight.value === null
    ? 'Zadejte váhu jako kladné číslo, například 70 nebo 70,5.'
    : '',
)
const heightError = computed(() => {
  if (!height.value.trim()) return ''
  if (parsedHeight.value === null) return 'Zadejte výšku jako kladné číslo, například 1,75.'
  if (parsedHeight.value >= 3) return 'Výšku zadejte v metrech: například 1,75 místo 175.'
  return ''
})

const bmi = computed(() => {
  if (parsedWeight.value === null || parsedHeight.value === null || heightError.value) return null
  const result = parsedWeight.value / parsedHeight.value ** 2
  if (!Number.isFinite(result)) return null
  return result.toLocaleString('cs-CZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
})
</script>

<template>
  <form
    class="flex flex-col gap-2 rounded-2xl border p-4 sm:p-5"
    :class="[colorBorder, gradientClass]"
    aria-label="Kalkulačka BMI"
    @submit.prevent
  >
    <div>
      <div class="text-xl font-semibold" :class="colorText">Kalkulačka BMI</div>
    </div>
    <div class="grid gap-5 xl:grid-cols-2">
      <div class="min-w-0">
        <label class="mb-2 block font-semibold text-gray-800" :for="`${id}-weight`">
          Vaše váha
        </label>
        <div class="relative">
          <input
            :id="`${id}-weight`"
            v-model="weight"
            type="text"
            inputmode="decimal"
            name="weight"
            placeholder="70,5"
            class="bmi-input"
            :aria-invalid="Boolean(weightError)"
            :aria-describedby="`${id}-weight-hint ${id}-weight-error`"
          />
          <span class="pointer-events-none absolute right-4 top-3 text-gray-600">kg</span>
        </div>
        <p :id="`${id}-weight-hint`" class="mt-2 text-sm text-gray-600">V kilogramech.</p>
        <p :id="`${id}-weight-error`" class="mt-1 text-sm text-red-700">{{ weightError }}</p>
      </div>
      <div class="min-w-0">
        <label class="mb-2 block font-semibold text-gray-800" :for="`${id}-height`">
          Vaše výška
        </label>
        <div class="relative">
          <input
            :id="`${id}-height`"
            v-model="height"
            type="text"
            inputmode="decimal"
            name="height"
            placeholder="1,75"
            class="bmi-input"
            :aria-invalid="Boolean(heightError)"
            :aria-describedby="`${id}-height-hint ${id}-height-error`"
          />
          <span class="pointer-events-none absolute right-4 top-3 text-gray-600">m</span>
        </div>
        <p :id="`${id}-height-hint`" class="mt-2 text-sm text-gray-600">V metrech: 1,75 m = 175 cm.</p>
        <p :id="`${id}-height-error`" class="mt-1 text-sm text-red-700">{{ heightError }}</p>
      </div>
    </div>
    <div
      class="rounded-xl border bg-white p-4"
      :class="colorBorder"
      role="status"
      aria-atomic="true"
    >
      <div class="font-semibold text-gray-700">Vaše BMI</div>
      <div class="mt-1 flex flex-wrap items-baseline gap-2" :class="colorText">
        <span class="text-3xl font-bold tabular-nums">{{ bmi ?? '—' }}</span>
        <span v-if="bmi" class="text-base">kg/m²</span>
      </div>
      <p v-if="!bmi" class="mt-2 text-sm text-gray-600">
        {{ weightError || heightError ? 'Opravte prosím zadané údaje.' : 'Zadejte váhu a výšku.' }}
      </p>
    </div>
  </form>
</template>

<style scoped>
.bmi-input {
  @apply w-full rounded-xl border border-gray-300 bg-white py-3 pl-4 pr-12 text-xl text-gray-900 shadow-sm outline-none transition focus:border-gray-600 focus:ring-2 focus:ring-gray-300;
}

.bmi-input[aria-invalid='true'] {
  @apply border-red-600 focus:border-red-600 focus:ring-red-200;
}
</style>
