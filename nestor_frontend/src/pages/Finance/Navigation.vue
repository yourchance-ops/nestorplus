<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import TopicCard from '@/components/TopicCard.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { gameUrl } from '@/settings'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCreditCard,
  faExclamationTriangle,
  faEye,
  faGamepad,
  faCoins,
  faMobileScreen,
  faMoneyBill,
  faMoneyBillTrendUp,
} from '@fortawesome/free-solid-svg-icons'

const topics1 = [
  {
    title: 'Základy financí',
    description: 'Přehled o základních pojmech a principech správy financí',
    link: '/financni/zaklady',
    icon: faMoneyBill,
  },
  {
    title: 'Finanční plánování a rozpočet domácnosti',
    description: 'Jak sledovat své příjmy a výdaje',
    link: '/financni/planovani',
    icon: faEye,
  },
  {
    title: 'Úvěrové produkty a platební karty',
    description: 'Jak fungují úvěrové produkty',
    link: '/financni/uverove-produkty',
    icon: faCreditCard,
  },
]

const topics2 = [
  {
    title: 'Moderní finanční a komunikační prostředky',
    description: 'Bankovnictví, komunikace a online nákupy',
    link: '/financni/online',
    icon: faMobileScreen,
  },
  {
    title: 'Bezpečnost v oblasti financí',
    description: 'Ochrana před podvody a nekalými praktikami',
    link: '/financni/bezpecnost',
    icon: faMoneyBill,
  },
  {
    title: 'Investice a zhodnocení úspor',
    description: 'Investice rozumně a konzervativně',
    link: '/financni/investice',
    icon: faMoneyBillTrendUp,
  },
  {
    title: 'Krizové finanční situace a jejich řešení',
    description: 'Jak postupovat při finančním problému',
    link: '/financni/krizove-situace',
    icon: faExclamationTriangle,
  },
  {
    title: 'Hra o rozpočtu domácnosti',
    description: 'Procvičte si plánování rozpočtu a rozhodování o příjmech a výdajích domácnosti',
    link: gameUrl,
    linkLabel: 'Zahrát si hru...',
    icon: faGamepad,
  },
]
</script>

<template>
  <div class="flex flex-col w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
        ]"
        class="mb-4"
      ></breadcrumbs>
    </div>
    <div
      class="max-h-[25vh] lg:max-h-[50vh] w-full overflow-hidden flex flex-col justify-center items-center relative"
    >
      <img class="object-contain w-full rounded-lg blur-sm" src="@/assets/finance/navigace.webp" />
      <div class="absolute self-center xl:mb-6">
        <h1
          class="font-bold text-3xl xl:text-5xl text-center bg-finance-300/30 backdrop-brightness-110 backdrop-blur-md p-8 drop-shadow-2xl rounded-full"
        >
          <FontAwesomeIcon :icon="faCoins" />
          {{ getCategoryDisplayName(NestorCategories.FINANCE) }}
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
            :link-label="value.linkLabel"
          />
        </div>
      </div>
    </div>
  </div>
</template>
