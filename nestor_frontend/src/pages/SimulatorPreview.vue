<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { articleCategories, getColor } from '@/models/models.ts'
</script>

<template>
  <div class="px-4 border-t bg-white">
    <div class="w-full md:w-4/5 mx-auto content-evenly py-16">
      <h1 class="text-3xl font-bold mb-8">Otestuj své znalosti</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RouterLink
          v-for="category in articleCategories"
          :key="category.slug"
          :to="`/${category.slug}/simulatory`"
          :class="[
            getColor('bg', '50', category.slug),
            getColor('border', '200', category.slug),
            'rounded-xl p-6 transition-colors',
          ]"
        >
          <h2 :class="getColor('text', '600', category.slug)">
            {{ category.display_name }}
          </h2>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
