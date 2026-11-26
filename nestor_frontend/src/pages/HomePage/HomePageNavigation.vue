<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import DrawerCard from '@/components/DrawerCard.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faComputer,
  faCoins,
  faPeopleGroup,
  faChartPie,
  faClipboardQuestion,
  faHeartPulse,
} from '@fortawesome/free-solid-svg-icons'
</script>

<template>
  <div class="flex w-full lg:max-w-xl xl:w-1/2 flex-col items-stretch md:items-stretch gap-4">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 flex-1 auto-rows-fr">
      <DrawerCard
        :categorySlugOverride="NestorCategories.DIGITAL"
        :title="getCategoryDisplayName(NestorCategories.DIGITAL)"
        description=""
        :link="`/${NestorCategories.DIGITAL}`"
        :icon="faComputer"
      ></DrawerCard>
      <DrawerCard
        :categorySlugOverride="NestorCategories.FINANCE"
        :title="getCategoryDisplayName(NestorCategories.FINANCE)"
        description=""
        :link="`/${NestorCategories.FINANCE}`"
        :icon="faCoins"
      ></DrawerCard>
      <DrawerCard
        :categorySlugOverride="NestorCategories.SOCIAL"
        :title="getCategoryDisplayName(NestorCategories.SOCIAL)"
        description=""
        :link="`/${NestorCategories.SOCIAL}`"
        :icon="faPeopleGroup"
      ></DrawerCard>
      <DrawerCard
        :categorySlugOverride="NestorCategories.HEALTH"
        :title="getCategoryDisplayName(NestorCategories.HEALTH)"
        description=""
        :link="`/${NestorCategories.HEALTH}`"
        :icon="faHeartPulse"
      ></DrawerCard>
    </div>
    <div class="flex flex-row flex-wrap justify-around md:flex-nowrap md:justify-between">
      <router-link to="/abeceda" class="flex group flex-col items-center justify-center px-2 py-4">
        <img
          src="@/assets/CardPack.svg"
          alt="Card pack"
          class="w-20 h-20 cursor-pointer group-hover:scale-110 transition-transform"
        />
        <p class="whitespace-pre text-center underline text-white/80 text-xl mt-1 font-bold">
          Abeceda znalostí
        </p>
      </router-link>
      <router-link
        to="/intro-kviz"
        class="flex group flex-col items-center justify-center px-2 py-4"
      >
        <FontAwesomeIcon
          :icon="faChartPie"
          aria-hidden="true"
          class="w-20 h-20 cursor-pointer group-hover:scale-110 text-digital-500 transition-transform"
        />
        <p class="whitespace-pre text-center underline text-white/80 text-xl mt-1 font-bold">
          Vstupní test
        </p>
      </router-link>
      <router-link
        to="/simulatory"
        class="flex group flex-col items-center justify-center px-2 py-4"
      >
        <FontAwesomeIcon
          :icon="faClipboardQuestion"
          aria-hidden="true"
          class="w-20 h-20 cursor-pointer group-hover:scale-110 text-health-500 transition-transform"
        />
        <p class="whitespace-pre text-center underline text-white/80 text-xl mt-1 font-bold">
          Otestuj své znalosti
        </p>
      </router-link>
    </div>
  </div>
</template>
