<script setup lang="ts">
import { AlphabetLetterCategory } from '@/models/models.ts'
import AlphabetCard from '@/components/AlphabetCard.vue'

defineProps<{
  model: AlphabetLetterCategory
}>()
</script>

<template>
  <div class="p-2 rounded-2xl">
    <div class="category-header">
      <span class="category-letter">{{ model.letter }}</span>
      <h2 class="category-title">{{ model.title }}</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
      <AlphabetCard v-for="card in model.cards" :key="card.title" :model="card"></AlphabetCard>
    </div>
  </div>
</template>

<style scoped>
.category-header {
  @apply flex items-center gap-4 mb-4;
}

.category-letter {
  @apply text-3xl font-bold;
}

.category-title {
  @apply text-xl font-semibold;
}
</style>
