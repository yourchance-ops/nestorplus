<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { DigitalCourseStep } from '@/models/digitalCourse'
import { useCategoryTheme } from '@/composables/useCategoryTheme'

defineProps<{
  steps: DigitalCourseStep[]
  currentIndex: number
}>()

const { colorBorder, colorText } = useCategoryTheme()
</script>

<template>
  <nav aria-label="Obsah kurzu" class="my-6">
    <details class="overflow-hidden rounded-3xl border bg-white" :class="colorBorder">
      <summary
        class="cursor-pointer p-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4"
        :class="colorText"
      >
        Obsah kurzu
        <span class="ml-2 inline-block text-sm font-normal text-gray-600">
          Část {{ currentIndex + 1 }} z {{ steps.length }}
        </span>
      </summary>
      <ol class="grid gap-1 border-t p-2 sm:grid-cols-2" :class="colorBorder">
        <li v-for="(step, index) in steps" :key="step.path">
          <RouterLink
            :to="step.path"
            :aria-current="index === currentIndex ? 'step' : undefined"
            class="flex items-baseline gap-3 rounded-xl !p-3 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
            :class="index === currentIndex ? [colorText, 'bg-gray-100 font-semibold'] : ''"
          >
            <span class="w-6 shrink-0 text-sm text-gray-600">{{ index + 1 }}.</span>
            <span>{{ step.title }}</span>
            <span v-if="index === currentIndex" class="sr-only">(právě čtete)</span>
          </RouterLink>
        </li>
      </ol>
    </details>
  </nav>
</template>
