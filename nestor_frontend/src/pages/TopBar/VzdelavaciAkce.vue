<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import { getCategoryDisplayName, getColor, NestorCategories } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faAddressBook,
  faCoins,
  faComputer,
  faHeartPulse,
  faPeopleGroup,
} from '@fortawesome/free-solid-svg-icons'

const sections = [
  {
    category: NestorCategories.HEALTH,
    icon: faHeartPulse,
    topics: [
      'Péče o dolní končetiny',
      'Prevence srdečněcévních onemocnění',
      'Prevence nádorových onemocnění',
      'Prevence stresu a duševní hygiena',
      'Aktivní stáří a stárnutí',
      'Měření základních zdravotních ukazatelů (krevního tlaku, glykemie, cholesterolu a procenta tuku v těle)',
      'Fyzická aktivita – základ zdraví',
    ],
  },
  {
    category: NestorCategories.SOCIAL,
    icon: faPeopleGroup,
    topics: [
      'Mezigenerační komunikace',
      'Komunikace v konfliktních situacích',
      'Nátlakové komunikační taktiky a jak jim čelit',
      'Pravidla efektivní komunikace',
    ],
  },
  {
    category: NestorCategories.FINANCE,
    icon: faCoins,
    topics: [
      'Co potřebuji vědět (tvorba domácího rozpočtu, plánování výdajů a šetření; základní terminologie spojená se světem bankovnictví)',
      'Jak se správně rozhodovat (průvodce online bankovnictvím, e-shopy a digitálními službami; rozpoznání podvodných nabídek a phishingu)',
    ],
  },
  {
    category: NestorCategories.DIGITAL,
    icon: faComputer,
    topics: [
      'Práce s chytrým telefonem a počítačem',
      'Aplikace využívané pro komunikaci (WhatsApp, Skype apod.)',
      'Vyhledávání informací a bezpečnost v online prostředí',
    ],
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Nabízené vzdělávací akce', to: '/vzdelavaci-akce' },
        ]"
        class="mb-4"
      />
      <div class="w-full">
        <h1 class="font-semibold">Nabízené vzdělávací akce</h1>

        <section
          v-for="section in sections"
          :key="section.category"
          :aria-labelledby="`heading-${section.category}`"
        >
          <h2 :id="`heading-${section.category}`" class="flex items-center gap-3">
            <FontAwesomeIcon
              :icon="section.icon"
              :class="getColor('text', '500', section.category)"
              class="shrink-0"
              aria-hidden="true"
            />
            {{ getCategoryDisplayName(section.category) }}
          </h2>
          <ul class="grid gap-3 md:grid-cols-2">
            <li
              v-for="topic in section.topics"
              :key="topic"
              :class="getColor('border', '300', section.category)"
              class="flex items-start gap-3 rounded-2xl border bg-white p-5 text-gray-700 shadow-sm"
            >
              <span
                :class="getColor('bg', '500', section.category)"
                class="mt-2 h-2.5 w-2.5 shrink-0 rounded-full"
                aria-hidden="true"
              ></span>
              <span>{{ topic }}</span>
            </li>
          </ul>
        </section>

        <h2 class="flex items-center gap-3">
          <FontAwesomeIcon
            :icon="faAddressBook"
            class="shrink-0 text-primary-500"
            aria-hidden="true"
          />
          Kontakt pro oblasti „{{ getCategoryDisplayName(NestorCategories.HEALTH) }}“ a
          „{{ getCategoryDisplayName(NestorCategories.SOCIAL) }}“
        </h2>
        <Highlight hide-parrot class="w-full">
          <p>
            Kontaktní osoba pro vzdělávací akce v obou oblastech:
          </p>
          <address class="not-italic">
            <b>doc. Ing. Iva Brabcová, Ph.D.</b><br />
            ZSF JU, U Výstaviště 26, 370 05 České Budějovice<br />
            Telefon: <a href="tel:+420605523864">+420 605 523 864</a><br />
            E-mail: <a href="mailto:brabcova@zsf.jcu.cz">brabcova@zsf.jcu.cz</a>
          </address>
        </Highlight>

        <p class="mt-6 text-sm text-gray-600">
          Tyto poradenské akce jsou realizovány se státní podporou Technologické agentury ČR v rámci
          projektu reg. č. TQ10000591 Programu SIGMA.
        </p>
      </div>
    </div>
  </div>
</template>
