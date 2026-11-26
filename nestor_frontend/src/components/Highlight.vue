<script setup lang="ts">
import { computed } from 'vue'
import { NestorCategories, getColor } from '@/models/models.ts'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faMoon } from '@fortawesome/free-solid-svg-icons'
import { useCategoryTheme } from '@/composables/useCategoryTheme'

const props = defineProps<{
  categorySlugOverride?: NestorCategories
  hideParrot?: boolean
  reverse?: boolean
}>()

const { colorBorder, colorName } = useCategoryTheme(props.categorySlugOverride)

const colorBackground = computed(() => getColor('bg', '50', colorName.value))
const colorText = computed(() => getColor('text', '600', colorName.value))
const bgIcon = computed(() => getColor('text', '50', colorName.value))
const colorShadow = computed(() => getColor('stroke', '600', colorName.value))
</script>

<template>
  <div class="flex flex-col justify-end my-4 relative overflow-visible w-fit">
    <div
      class="p-2 xl:p-4 peer transition duration-75 hover:scale-[1.01] border rounded-2xl"
      :class="`${colorText} ${colorBackground} ${colorBorder}`"
    >
      <slot />
    </div>
    <div
      v-if="!hideParrot"
      class="h-40 relative peer-hover:scale-[1.01] transition duration-75 -top-[1px]"
    >
      <div
        class="h-full relative text-white"
        :class="reverse ? 'float-start -scale-x-100' : 'float-end'"
      >
        <div class="h-16 w-16 absolute -left-10 -top-0 overflow-hidden">
          <font-awesome-icon
            :icon="faMoon"
            class="h-16 absolute left-1 -top-8 rotate-[32deg] stroke-[5]"
            :class="`${bgIcon} ${colorShadow}`"
          ></font-awesome-icon>
        </div>
        <img src="@/assets/parrotCTA.png" class="h-full" alt="talkingBird" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-drop-shadow {
  --tw-drop-shadow-color: blue;
  filter: drop-shadow(1px 0px 0px var(--tw-drop-shadow-color))
    drop-shadow(-1px 0px 0px var(--tw-drop-shadow-color))
    drop-shadow(0px 1px 0px var(--tw-drop-shadow-color))
    drop-shadow(0px -1px 0px var(--tw-drop-shadow-color));
}
</style>
