<script setup lang="ts">
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCarrot,
  faQuestion,
  faToilet,
  faPills,
  faHeartPulse,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Kvíz',
    description: 'Vyzkoušejte si své znalosti o nejčastějších onemocněních',
    link: '/zdravotni/nejcastejsi-onemocneni/kviz',
    icon: faQuestion,
  },
  {
    title: 'Onemocnění postihující srdce a cévy',
    description: 'Prevence srdečně-cévních onemocnění',
    link: '/zdravotni/nejcastejsi-onemocneni/prevence-srdce',
    icon: faHeartPulse,
  },
  {
    title: 'Nadváha a obezita',
    description: 'Jaké jsou zdravotní důsledky nadváhy a obezity a jak se jim vyhnout',
    link: '/zdravotni/nejcastejsi-onemocneni/nadvaha-obezita',
    icon: faCarrot,
  },
]

const topics2 = [
  {
    title: 'Zácpa',
    description: 'Jak předcházet zácpě a jak ji léčit',
    link: '/zdravotni/nejcastejsi-onemocneni/zacpa',
    icon: faToilet,
  },
  {
    title: 'Bezpečné užívání léků',
    description: 'Jak bezpečně užívat léky a vyhnout se nežádoucím účinkům',
    link: '/zdravotni/nejcastejsi-onemocneni/bezpecne-uzivani-leku',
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
          { name: 'Nejčastější onemocnění', to: '/zdravotni/nejcastejsi-onemocneni' },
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
        alt="Ilustrace pro sekci Nejčastější onemocnění"
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-health-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faHeartPulse" aria-hidden="true" />
          Nejčastější onemocnění
        </h1>
      </div>
    </div>
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <div class="flex flex-col gap-2">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full px-2 mt-4 lg:-mt-20"
        >
          <TopicCard
            v-for="value in topics1"
            :key="value.title"
            :description="value.description"
            :icon="value.icon"
            :title="value.title"
            :link="value.link"
          />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full px-2">
          <TopicCard
            v-for="value in topics2"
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
