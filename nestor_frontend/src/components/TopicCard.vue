<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { getColor, type NestorCategories } from '@/models/models'
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { useCategoryTheme } from '@/composables/useCategoryTheme'

const props = defineProps<{
  title: string
  description: string
  link: string
  linkLabel?: string
  icon: IconDefinition
  categorySlugOverride?: NestorCategories
}>()

const isExternal = computed(() => /^https?:\/\//.test(props.link))

// Determine category for consistent theming
const { colorName } = useCategoryTheme(props.categorySlugOverride)

const colorText = computed(() => getColor('text', '500/10', colorName.value))
const colorTextHover = computed(() => getColor('group-hover:text', '500/15', colorName.value))
const colorLinkText = computed(() => getColor('text', '600', colorName.value))
const colorFrom = computed(() => getColor('from', '150', colorName.value))
const colorVia = computed(() => getColor('via', '100', colorName.value))
const colorTo = computed(() => getColor('to', '250', colorName.value))
const colorBorder = computed(() => getColor('border', '250', colorName.value))
</script>

<template>
  <component
    :is="isExternal ? 'a' : RouterLink"
    v-bind="isExternal ? { href: link } : { to: link }"
    :class="`flex-grow topic-card group ${colorFrom} ${colorVia} ${colorTo} ${colorBorder}`"
  >
    <font-awesome-icon
      :icon="icon"
      :class="`h-full w-auto ${colorText} absolute top-0 right-0 ${colorTextHover} transition duration-100 ease-in-out`"
    />
    <div class="font-bold text-2xl">{{ title }}</div>
    <div class="flex-grow mb-3">{{ description }}</div>
    <div
      :class="[colorLinkText]"
      class="flex-grow ml-auto mr-0 text font-semibold text-sm absolute right-3 bottom-2 group-hover:underline"
    >
      {{ linkLabel ?? 'Otevřít článek...' }}
    </div>
  </component>
</template>

<style scoped>
.topic-card {
  @apply p-4 bg-gradient-to-br overflow-hidden relative shadow-md border rounded-lg flex flex-col hover:shadow-lg transition duration-100 ease-in-out;
}
</style>
