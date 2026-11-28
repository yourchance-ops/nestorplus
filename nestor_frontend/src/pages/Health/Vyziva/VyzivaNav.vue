<script setup lang="ts">
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBacon,
  faBreadSlice,
  faCarrot,
  faDrumstickBite,
  faGlassWater,
  faPills,
  faSeedling,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Pečivo a vláknina',
    description: 'Energie bez výkyvů',
    link: '/zdravotni/vyziva/pecivo-vlaknina',
    icon: faBreadSlice,
  },
  {
    title: 'Tuky, ořechy a semínka',
    description: 'Tuky nejsou vždy nepřítelem',
    link: '/zdravotni/vyziva/tuky-orechy-seminka',
    icon: faSeedling,
  },
]

const topics2 = [
  {
    title: 'Pitný režim',
    description: 'Jasná hlava, jisté nohy',
    link: '/zdravotni/vyziva/pitny-rezim',
    icon: faGlassWater,
  },
  {
    title: 'Bílkoviny',
    description: 'Svaly, imunita i síla',
    link: '/zdravotni/vyziva/bilkoviny',
    icon: faDrumstickBite,
  },
  {
    title: 'Masné výrobky',
    description: 'Jak je jíst chytře a s klidem',
    link: '/zdravotni/vyziva/masne-vyrobky',
    icon: faBacon,
  },
]

const topics3 = [
  {
    title: 'Zelenina a ovoce',
    description: 'Energie, imunita, trávení',
    link: '/zdravotni/vyziva/zelenina-ovoce',
    icon: faCarrot,
  },

  {
    title: 'Vitamíny a mikroživiny',
    description: '3 pilíře zdravé výživy',
    link: '/zdravotni/vyziva/vitaminy-mikroziviny',
    icon: faPills,
  },
]
</script>

<template>
  <div class="flex flex-col w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Výživa', to: '/zdravotni/vyziva' },
        ]"
        class="mb-4"
      ></breadcrumbs>
    </div>
    <div
      class="max-h-[25vh] lg:max-h-[50vh] w-full overflow-hidden flex flex-col justify-center items-center relative"
    >
      <img
        class="object-contain w-full"
        src="@/assets/health/navigace.webp"
        alt="Ilustrace pro sekci Výživa"
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-health-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faCarrot" aria-hidden="true" />
          Výživa
        </h1>
      </div>
    </div>
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <div class="flex flex-col gap-2">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full px-2 mt-4 lg:-mt-20">
          <TopicCard
            v-for="value in topics1"
            :key="value.title"
            :description="value.description"
            :icon="value.icon"
            :title="value.title"
            :link="value.link"
          />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full px-2">
          <TopicCard
            v-for="value in topics2"
            :key="value.title"
            :description="value.description"
            :icon="value.icon"
            :title="value.title"
            :link="value.link"
          />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full px-2">
          <TopicCard
            v-for="value in topics3"
            :key="value.title"
            :description="value.description"
            :icon="value.icon"
            :title="value.title"
            :link="value.link"
          />
        </div>
      </div>
    </div>
  </div>
</template>
