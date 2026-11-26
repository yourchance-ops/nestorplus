<script setup lang="ts">
import { inject, type Ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { NestorCategories, getCategoryDisplayName, getColor } from '@/models/models.ts'
import { faCoins, faComputer, faCross, faPeopleGroup } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const props = defineProps<{
  title: string
}>()

const openDropdown = inject<Ref<string | null>>('openDropdown')!
const closeMobileMenu = inject<() => void>('closeMobileMenu')
const isOpen = computed(() => openDropdown?.value === props.title)
const dropdownId = computed(() => `dropdown-${props.title.toLowerCase().replace(/\s+/g, '-')}`)

const categories = [
  {
    slug: NestorCategories.DIGITAL,
    icon: faComputer,
  },
  {
    slug: NestorCategories.FINANCE,
    icon: faCoins,
  },
  {
    slug: NestorCategories.SOCIAL,
    icon: faPeopleGroup,
  },
  {
    slug: NestorCategories.HEALTH,
    icon: faCross,
  },
]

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
      class="hidden xl:flex items-center justify-between w-full py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 xl:hover:bg-transparent xl:border-0 xl:hover:text-green-700 xl:p-0 xl:w-auto font-bold"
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
        isOpen ? 'block' : 'xl:hidden',
        'w-full xl:absolute xl:z-10 xl:font-normal xl:bg-white xl:divide-y xl:divide-gray-100 xl:rounded-lg xl:shadow-lg xl:w-96 xl:left-0 mt-2',
      ]"
    >
      <div
        class="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700"
        :aria-labelledby="dropdownId"
      >
        <router-link
          v-for="category in categories"
          :key="category.slug"
          :to="`/${category.slug}`"
          @click="closeMobileMenu?.()"
          :class="`flex items-center justify-center topic-card group ${getColor(
            'from',
            '500',
            category.slug,
          )} ${getColor('via', '400', category.slug)} ${getColor(
            'to',
            '600',
            category.slug,
          )} ${getColor('border', '300', category.slug)}`"
        >
          <font-awesome-icon
            :icon="category.icon"
            :class="`-bottom-1 h-[calc(100%+1rem)] z-0 w-auto ${getColor(
              'text',
              '200/20',
              category.slug,
            )} absolute -top-1 right-0 ${getColor(
              'group-hover:text',
              '700/20',
              category.slug,
            )} transition duration-100 ease-in-out`"
          />
          <div
            class="relative font-bold text-xl hover:underline text-shadow-xl me-auto"
            :class="[getColor('text', '900/90', category.slug)]"
          >
            {{ getCategoryDisplayName(category.slug) }}
          </div>
        </router-link>

        <router-link
          to="/abeceda"
          @click="closeMobileMenu?.()"
          class="md:col-span-2 mt-2 px-2 py-2 flex group flex-row items-center justify-center text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
        >
          <img
            src="@/assets/CardPack.svg"
            alt="Card pack"
            class="w-8 h-8 cursor-pointer group-hover:scale-110 transition-transform me-2"
          />
          <span class="font-bold">Abeceda znalostí</span>
        </router-link>
      </div>
    </div>
  </li>
</template>

<style scoped>
.topic-card {
  @apply p-3 bg-gradient-to-br overflow-hidden relative shadow-md border rounded-lg flex flex-col hover:shadow-lg duration-[0.1s] transition duration-100 ease-in-out hover:scale-[105%];
}
</style>
