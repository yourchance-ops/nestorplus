<script setup lang="ts">
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faHandshake, faHome, faPerson, faWheelchair } from '@fortawesome/free-solid-svg-icons'

const topics = [
  {
    title: 'Péče, která Vám pomáhá zůstat doma',
    description:
      'Pravidelná pomoc, podpora a zdravotní péče přímo u vás doma - podle vašich potřeb',
    link: '/zdravotni/zdravotne-socialni-sluzby/pece-doma',
    icon: faHome,
  },
  {
    title: 'Podpůrná a úlevová péče při vážném onemocnění',
    description:
      'Hospicová péče, péče, která pomáhá zvládat bolest, obtíže a nejistotu, aby se dalo žít co nejlépe',
    link: '/zdravotni/zdravotne-socialni-sluzby/podpurna-ulevova-pece',
    icon: faWheelchair,
  },
  {
    title: 'Systém podpory seniorů v oblasti zdravotní, sociální a finanční',
    description: 'Jak se vyznat v dávkách, službách a zdravotní péči',
    link: '/zdravotni/zdravotne-socialni-sluzby/system-podpory-senioru',
    icon: faHandshake,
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
          { name: 'Zdravotně sociální služby', to: '/zdravotni/zdravotne-socialni-sluzby' },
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
        alt="Ilustrace pro sekci Zdravotně sociální služby"
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-health-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faPerson" aria-hidden="true" />
          Zdravotně sociální služby
        </h1>
      </div>
    </div>
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <div class="flex flex-col gap-2">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full px-2 mt-4 lg:-mt-20"
        >
          <TopicCard
            v-for="value in topics"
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
