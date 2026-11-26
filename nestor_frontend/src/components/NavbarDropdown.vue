<script setup lang="ts">
import { inject, type Ref, computed } from 'vue'

class MenuItem {
  name: string = ''
  to: string = '/'
  external?: boolean
}

const props = defineProps<{
  title: string
  items: Array<MenuItem>
}>()

const openDropdown = inject<Ref<string | null>>('openDropdown')!
const closeMobileMenu = inject<() => void>('closeMobileMenu')
const isOpen = computed(() => openDropdown?.value === props.title)
const dropdownId = computed(() => `dropdown-${props.title.toLowerCase().replace(/\s+/g, '-')}`)

function toggle() {
  if (!openDropdown) return
  openDropdown.value = isOpen.value ? null : props.title
}
</script>

<template>
  <li class="relative">
    <button
      type="button"
      @click="toggle"
      :aria-expanded="isOpen ? 'true' : 'false'"
      aria-haspopup="true"
      :aria-controls="dropdownId"
      class="flex items-center justify-between w-full py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 xl:hover:bg-transparent xl:border-0 xl:hover:text-green-700 xl:p-0 xl:w-auto"
    >
      {{ title }}
      <svg
        class="w-2.5 h-2.5 ms-2.5"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 10 6"
      >
        <path
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="m1 1 4 4 4-4"
        />
      </svg>
    </button>

    <!-- Submenu: inline on mobile (block within flow), absolute dropdown on xl+ -->
    <div
      :id="dropdownId"
      :class="[
        isOpen ? 'block' : 'hidden',
        'w-full xl:absolute xl:z-10 xl:font-normal xl:bg-white xl:divide-y xl:divide-gray-100 xl:rounded-lg xl:shadow-sm xl:w-max',
      ]"
    >
      <ul class="py-2 text-sm text-gray-700" :aria-labelledby="dropdownId">
        <li v-for="(item, i) in items" :key="i">
          <a
            v-if="item.external"
            :href="item.to"
            target="_blank"
            class="block px-4 py-2 hover:bg-gray-100 hover:text-green-700"
            @click="closeMobileMenu && closeMobileMenu()"
            >{{ item.name }}</a
          >
          <RouterLink
            v-else
            :to="item.to"
            class="block px-4 py-2 hover:bg-gray-100 hover:text-green-700"
            @click="closeMobileMenu && closeMobileMenu()"
            >{{ item.name }}</RouterLink
          >
        </li>
      </ul>
    </div>
  </li>
</template>
