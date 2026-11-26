<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { getColor, type NestorCategories } from '@/models/models'
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { useCategoryTheme } from '@/composables/useCategoryTheme'

const props = defineProps<{
  title: string
  link: string
  icon: IconDefinition
  categorySlugOverride?: NestorCategories
}>()

// Determine category for consistent theming
const { colorBorder, colorName } = useCategoryTheme(props.categorySlugOverride)

const colorText = computed(() => getColor('text', '200/20', colorName.value))
const colorTitle = computed(() => getColor('text', '900/90', colorName.value))
const colorTextHover = computed(() => getColor('group-hover:text', '700/20', colorName.value))
const colorFrom = computed(() => getColor('from', '500', colorName.value))
const colorVia = computed(() => getColor('via', '400', colorName.value))
const colorTo = computed(() => getColor('to', '600', colorName.value))
</script>

<template>
  <RouterLink
    :to="link"
    :class="`flex items-center justify-center topic-card group ${colorFrom} ${colorVia} ${colorTo} ${colorBorder}`"
  >
    <font-awesome-icon
      :icon="icon"
      :class="`-bottom-2 h-[calc(100%+2rem)] z-0 w-auto ${colorText} absolute -top-2 right-0 ${colorTextHover} transition duration-100 ease-in-out`"
    />
    <div
      class="relative font-bold text-3xl hover:underline text-shadow-xl me-auto"
      :class="[colorTitle]"
    >
      {{ title }}<slot></slot>
    </div>
  </RouterLink>
</template>

<style scoped>
.topic-card {
  @apply p-3 bg-gradient-to-br overflow-hidden relative shadow-md border rounded-lg flex flex-col hover:shadow-lg duration-[0.1s] transition duration-100 ease-in-out hover:scale-[105%];
}
</style>
