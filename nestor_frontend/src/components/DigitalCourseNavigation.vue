<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import type { DigitalCourseStep } from '@/models/digitalCourse'

const props = defineProps<{
  steps: DigitalCourseStep[]
  currentIndex: number
}>()

const { colorName } = useCategoryTheme()
const previous = computed(() => props.steps[props.currentIndex - 1])
const next = computed(() => props.steps[props.currentIndex + 1])
</script>

<template>
  <nav aria-label="Části kurzu" class="mt-8 border-t pt-6">
    <div class="flex flex-col gap-3 md:flex-row">
      <RouterLink
        v-if="previous"
        :to="previous.path"
        class="button min-w-0 flex-1 flex-col"
        :class="colorName"
      >
        <span class="text-sm">Předchozí část</span>
        <span>{{ previous.title }}</span>
      </RouterLink>
      <RouterLink
        v-if="next"
        :to="next.path"
        class="button min-w-0 flex-1 flex-col"
        :class="colorName"
      >
        <span class="text-sm">{{ currentIndex === 0 ? 'Začít první lekcí' : 'Další část' }}</span>
        <span>{{ next.title }}</span>
      </RouterLink>
      <RouterLink v-else to="/digitalni/digcomp" class="button flex-1" :class="colorName">
        Zpět na přehled kurzů
      </RouterLink>
    </div>
  </nav>
</template>
