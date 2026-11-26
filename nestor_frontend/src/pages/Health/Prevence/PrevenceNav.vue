<script setup lang="ts">
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faUserDoctor,
  faHeartPulse,
  faPersonCane,
  faHiking,
  faBrain,
  faQuestion,
  faStethoscope,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Kvíz',
    description: 'Vyzkoušejte si své znalosti o prevenci!',
    link: '/zdravotni/prevence/kviz',
    icon: faQuestion,
  },
  {
    title: 'Význam preventivních prohlídek a prevence nádorových onemocnění',
    description: '',
    link: '/zdravotni/prevence/prohlidky-vyznam',
    icon: faStethoscope,
  },
  {
    title: 'Preventivní prohlídky u praktického lékaře',
    description: 'Jaké prohlídky jsou důležité a jak často je navštěvovat',
    link: '/zdravotni/prevence/prohlidky-praktik',
    icon: faUserDoctor,
  },
]

const topics2 = [
  {
    title: 'Aktivní stáří a stárnutí',
    description: 'Jak zůstat aktivní a zdraví i ve stáří',
    link: '/zdravotni/prevence/aktivni-stari',
    icon: faHiking,
  },
  {
    title: 'Duševní hygiena a prevence stresu',
    description: 'Jak pečovat o svou duševní pohodu a předcházet stresu',
    link: '/zdravotni/prevence/dusevni-hygiena',
    icon: faBrain,
  },
  {
    title: 'Péče o dolní končetiny',
    description: 'Jak pečovat o své nohy a proč je to důležité',
    link: '/zdravotni/prevence/pece-o-dolni-koncetiny',
    icon: faPersonCane,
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
          { name: 'Prevence', to: '/zdravotni/prevence' },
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
        alt="Ilustrace pro sekci Prevence"
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-health-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faHeartPulse" aria-hidden="true" />
          Prevence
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
