<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBook,
  faBrain,
  faBuildingColumns,
  faComputer,
  faLightbulb,
  faLock,
  faWalkieTalkie,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Digitální desatero',
    description: 'Digitální desatero podle Komenského',
    link: '/digitalni/desatero',
    icon: faLightbulb,
  },
  {
    title: 'Jak na počítače a internet',
    description: 'Srozumitelný průvodce pro seniory',
    link: '/digitalni/digcomp',
    icon: faWalkieTalkie,
  },
  {
    title: 'Online nakupování',
    description: 'Jak bezpečně a výhodně nakupovat na internetu',
    link: '/digitalni/online-nakupy',
    icon: faLock,
  },
]

const topics2 = [
  {
    title: 'Jak zůstat v kontaktu s rodinou',
    description: 'Průvodce digitální komunikací pro seniory',
    link: '/digitalni/kontakt',
    icon: faBuildingColumns,
  },
  {
    title: 'Jak na nás působí digisvět?',
    description: 'Co dělají počítače a telefony s naší hlavou a duší',
    link: '/digitalni/digisvet-efekt',
    icon: faBrain,
  },
  {
    title: 'Slovník pojmů',
    description: 'Zjednodušený slovníček pojmů',
    link: '/digitalni/slovnik-pojmu',
    icon: faBook,
  },
]
</script>

<template>
  <div class="flex flex-col w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/digitalni' },
        ]"
        class="mb-4"
      ></breadcrumbs>
    </div>
    <div
      class="max-h-[25vh] lg:max-h-[50vh] w-full overflow-hidden flex flex-col justify-center items-center relative"
    >
      <img class="object-contain w-full" src="@/assets/digital/navigace.webp" />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-digital-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md mx-4 p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faComputer" />
          {{ getCategoryDisplayName(NestorCategories.DIGITAL) }}
        </h1>
      </div>
    </div>
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <div class="flex flex-col gap-2">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 w-full px-2 mt-4 lg:-mt-20"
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
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 w-full px-2">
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
