<script setup lang="ts">
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBurn,
  faHeartPulse,
  faKitMedical,
  faSkullCrossbones,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Základní informace o první pomoci',
    description: 'Co je první pomoc, proč je důležitá a jak se zachovat v krizové situaci',
    link: '/zdravotni/prvni-pomoc/zakladni-informace',
    icon: faKitMedical,
  },
  {
    title: 'Úrazy a popáleniny',
    description: 'Jak poskytnout první pomoc při úrazech, oděrkách a popáleninách',
    link: '/zdravotni/prvni-pomoc/urazy-popaleniny',
    icon: faBurn,
  },
  {
    title: 'Otravy',
    description: 'Jak rozpoznat otravu a jaké kroky podniknout při podezření na otravu',
    link: '/zdravotni/prvni-pomoc/otravy',
    icon: faSkullCrossbones,
  },
]

const topics2 = [
  {
    title: 'Kardiopulmonální resuscitace',
    description: 'Jak správně provádět kardiopulmonální resuscitaci (KPR) a zachránit život',
    link: '/zdravotni/prvni-pomoc/kpr',
    icon: faHeartPulse,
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
          { name: 'První pomoc', to: '/zdravotni/prvni-pomoc' },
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
        alt="Ilustrace pro sekci První pomoc"
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-2xl md:text-3xl xl:text-5xl text-center bg-health-300/30 text-gray-200 backdrop-brightness-110 backdrop-blur-md p-4 md:p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faKitMedical" aria-hidden="true" />
          První pomoc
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
        <div class="w-full px-2">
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
