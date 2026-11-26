<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TopicCard from '@/components/TopicCard.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faAngry,
  faBrain,
  faBullhorn,
  faCheck,
  faComment,
  faCouch,
  faDizzy,
  faExclamationCircle,
  faNoteSticky,
  faPeopleGroup,
  faSkullCrossbones,
} from '@fortawesome/free-solid-svg-icons'

const topicsPositive = [
  {
    title: 'Pravidla komunikace',
    description:
      'Dobrá komunikace stojí na třech pilířích – mít jasný cíl, umět motivovat druhého a působit důvěryhodně',
    link: '/socialni/pravidla-komunikace',
    icon: faBullhorn,
  },
  {
    title: 'Různé sociální situace',
    description:
      'Prosociální jednání a komunikace, empatie, naslouchání a dovednosti pro dobré vztahy',
    link: '/socialni/ruzne-socialni-situace',
    icon: faComment,
  },
  {
    title: 'Asertivita',
    description:
      'Povaha nalezení přiměřeného způsobu komunikace - Co je asertivita a jak se chovat asertivně',
    link: '/socialni/asertivita',
    icon: faCheck,
  },
  {
    title: 'Sociální a emoční inteligence',
    description: 'Povaha vnitřního potenciálu pro komunikaci s druhými',
    link: '/socialni/socialni-a-emocni-inteligence',
    icon: faBrain,
  },
  {
    title: 'Well-being - Nervozita a klid v sobě',
    description: 'Jaké jsou zdroje naší nervozity, neklidu a jak nervozitu regulovat',
    link: '/socialni/well-being',
    icon: faCouch,
  },
]

const topicsNegative = [
  {
    title: 'Konfliktní situace',
    description: 'Jak reagovat v konfliktu a co v komunikaci nefunguje',
    link: '/socialni/konfliktni-situace',
    icon: faAngry,
  },
  {
    title: 'Napětí a stres',
    description: 'Kdy vzniká a jak poznat stres. Zvládání stresu - znaky odolného člověka',
    link: '/socialni/napeti-a-stres',
    icon: faDizzy,
  },
  {
    title: 'Časté chyby',
    description: 'Povaha správné komunikace a různé chyby v komunikaci s druhými',
    link: '/socialni/caste-chyby',
    icon: faExclamationCircle,
  },
  {
    title: 'Manipulace',
    description: 'Co je manipulace, jak ji poznat a jak se bránit vůči různým typům',
    link: '/socialni/manipulace',
    icon: faSkullCrossbones,
  },
  {
    title: 'Řešení stížností a námitek',
    description: 'Povaha stížností a námitek a jak na ně reagovat',
    link: '/socialni/reseni-stiznosti-a-namitek',
    icon: faNoteSticky,
  },
]
</script>

<template>
  <div class="flex flex-col w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
        ]"
        class="mb-4"
      ></breadcrumbs>
    </div>
    <div
      class="max-h-[25vh] lg:max-h-[50vh] w-full overflow-hidden flex flex-col justify-center items-center relative"
    >
      <img
        class="object-contain w-full rounded-lg blur-sm brightness-75 mt-[25vw]"
        src="@/assets/social/navigace1.png"
        alt=""
      />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-3xl xl:text-5xl text-center text-gray-200 bg-social-300/30 backdrop-brightness-90 backdrop-blur-md p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faPeopleGroup" aria-hidden="true" />
          {{ getCategoryDisplayName(NestorCategories.SOCIAL) }}
        </h1>
      </div>
    </div>
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 relative">
      <h2 class="font-bold lg:text-white box-shadow-md lg:-mt-32">Lepší komunikace</h2>
      <div class="flex flex-wrap md:flex-nowrap justify-center gap-2 mt-4 mb-2">
        <TopicCard
          v-for="value in topicsPositive.slice(0, 3)"
          :key="value.title"
          :title="value.title"
          :description="value.description"
          :link="value.link"
          :icon="value.icon"
        />
      </div>
      <div class="flex flex-wrap sm:flex-nowrap justify-center gap-2 mb-4">
        <TopicCard
          v-for="value in topicsPositive.slice(3, 5)"
          :key="value.title"
          :title="value.title"
          :description="value.description"
          :link="value.link"
          :icon="value.icon"
        />
      </div>
      <h2 class="font-bold box-shadow-md">Čemu se vyvarovat?</h2>
      <div class="flex flex-wrap md:flex-nowrap relative justify-center gap-2 mt-4 mb-2">
        <TopicCard
          v-for="value in topicsNegative.slice(0, 3)"
          :key="value.title"
          :title="value.title"
          :description="value.description"
          :link="value.link"
          :icon="value.icon"
        />
      </div>
      <div class="flex flex-wrap sm:flex-nowrap justify-center gap-2 w-full">
        <TopicCard
          v-for="value in topicsNegative.slice(3, 5)"
          :key="value.title"
          :title="value.title"
          :description="value.description"
          :link="value.link"
          :icon="value.icon"
        />
      </div>
    </div>
  </div>
</template>
