<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'

defineProps<{
  title: string
  image: string
  activity: DecisionQuestion
}>()
</script>

<template>
  <li class="box health scenario-card">
    <h3 class="m-0 font-semibold">{{ title }}</h3>
    <div class="scenario-context">
      <ImgLightbox class="scenario-image" :src="image" />
      <p class="m-0"><slot /></p>
    </div>
    <DecisionActivity class="scenario-activity" :activity="activity" hide-correctness />
  </li>
</template>

<style scoped>
.scenario-card {
  @apply grid min-w-0 gap-5 font-normal md:gap-6 md:p-6;
}

.scenario-context {
  @apply grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-6;
}

.scenario-image {
  @apply mt-0 h-auto max-h-none w-full max-w-md;
}

.scenario-activity {
  @apply border-0 p-0;
}

.scenario-activity :deep(legend) {
  @apply mb-3 px-0;
}

.scenario-activity :deep(.button) {
  @apply min-h-11 px-4 py-3;
}

.scenario-activity :deep(.button[aria-pressed='true']) {
  @apply ring-2 ring-gray-700 ring-offset-2;
}

.scenario-activity :deep(.button:focus-visible) {
  @apply outline-gray-900 outline-offset-[5px];
}

.scenario-activity :deep([role='status'] p) {
  @apply rounded-lg border-l-4 border-health-300 bg-health-50 px-4 py-3;
}
</style>
