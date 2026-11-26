<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCarrot,
  faHeartPulse,
  faKitMedical,
  faMaskFace,
  faPerson,
  faRunning,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Prevence',
    description: 'Co můžete udělat pro své zdraví každý den',
    link: '/zdravotni/prevence',
    icon: faHeartPulse,
  },
  {
    title: 'Pohyb',
    description: 'Jak se hýbat tak, aby vám pohyb prospíval',
    link: '/zdravotni/pohyb',
    icon: faRunning,
  },
  {
    title: 'Výživa',
    description: 'Jak může jídlo podpořit vaši energii a zdraví.',
    link: '/zdravotni/vyziva',
    icon: faCarrot,
  },
]

const topics2 = [
  {
    title: 'Nejčastější onemocnění',
    description: 'S čím se ve vyšším věku setkáváme nejčastěji',
    link: '/zdravotni/nejcastejsi-onemocneni',
    icon: faMaskFace,
  },
  {
    title: 'Zdravotně sociální služby',
    description: 'Jaké možnosti pomoci máte k dispozici.',
    link: '/zdravotni/zdravotne-socialni-sluzby',
    icon: faPerson,
  },
  {
    title: 'První pomoc',
    description: 'Jak se zachovat, když jde o zdraví',
    link: '/zdravotni/prvni-pomoc',
    icon: faKitMedical,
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
        alt="Ilustrace zdravého a spokojeného stáří"
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-health-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faHeartPulse" aria-hidden="true" />
          {{ getCategoryDisplayName(NestorCategories.HEALTH) }}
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
      </div>
    </div>
  </div>
</template>
