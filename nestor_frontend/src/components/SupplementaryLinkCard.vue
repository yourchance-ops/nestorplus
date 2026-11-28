<script setup lang="ts">
import { faLink, faUpRightFromSquare, type IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { getColor } from '@/models/models'

defineProps<{
  href: string
  title: string
  description: string
  source: string
  icon?: IconDefinition
  newTab?: boolean
}>()

const { colorName } = useCategoryTheme()
</script>

<template>
  <a
    :href="href"
    :target="newTab ? '_blank' : undefined"
    :rel="newTab ? 'noopener noreferrer' : undefined"
    class="group flex w-full items-start gap-2.5 rounded-xl border bg-white p-3 transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 sm:gap-3 sm:p-4"
    :class="[getColor('border', '200', colorName), getColor('ring', '650', colorName)]"
  >
    <span
      class="grid h-8 w-8 shrink-0 place-items-center rounded-lg sm:h-10 sm:w-10 sm:text-lg"
      :class="[getColor('bg', '100', colorName), getColor('text', '750', colorName)]"
    >
      <FontAwesomeIcon :icon="icon ?? faLink" aria-hidden="true" />
    </span>
    <span class="flex min-w-0 flex-1 flex-col self-stretch [overflow-wrap:anywhere]">
      <span class="text-lg font-semibold leading-snug group-hover:underline">{{ title }}</span>
      <span class="mt-1 text-gray-700">{{ description }}</span>
      <span class="mt-auto pt-2 text-sm font-medium text-gray-700">{{ source }}</span>
    </span>
    <FontAwesomeIcon
      :icon="faUpRightFromSquare"
      class="mt-1 shrink-0 text-sm"
      :class="getColor('text', '750', colorName)"
      aria-hidden="true"
    />
    <span v-if="newTab" class="sr-only">(otevře se na nové kartě)</span>
  </a>
</template>
