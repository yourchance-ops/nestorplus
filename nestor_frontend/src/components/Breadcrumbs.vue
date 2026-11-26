<script setup lang="ts">
import { getCategoryDisplayName } from '@/models/models'

interface Breadcrumb {
  name?: string
  to: string
}

defineProps<{ breadcrumbs?: Breadcrumb[] }>()
</script>

<template>
  <nav class="flex" aria-label="Breadcrumb">
    <ol class="inline-flex flex-wrap items-center gap-x-1 gap-y-2">
      <li v-for="(crumb, i) in breadcrumbs" class="group inline-flex items-center" :key="i">
        <router-link
          :to="crumb.to"
          class="inline-flex items-center text-xs md:text-sm font-medium -me-1 text-gray-500 group-hover:text-green-700"
        >
          <svg
            v-if="i === 0"
            class="w-2 h-2 md:w-3 md:h-3 me-1"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z"
            />
          </svg>
          <svg
            v-else
            class="rtl:rotate-180 w-2 h-2 md:w-3 md:h-3 me-1"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 6 10"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m1 9 4-4-4-4"
            />
          </svg>
          {{ crumb.name ?? getCategoryDisplayName(crumb.to.slice(1)) }}
        </router-link>
      </li>
    </ol>
  </nav>
</template>

<style scoped></style>
