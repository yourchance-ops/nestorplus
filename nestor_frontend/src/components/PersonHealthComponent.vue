<script setup lang="ts">
import { ref } from 'vue'
import Highlight from './Highlight.vue'
import { NestorCategories } from '@/models/models'

class PersonPopup {
  shortName: string
  name: string
  goal: string
  prevent: string[]

  constructor(shortName: string, name: string, goal: string, prevent: string[]) {
    this.shortName = shortName
    this.name = name
    this.goal = goal
    this.prevent = prevent
  }
}

const popups: PersonPopup[] = [
  {
    shortName: '🫀 Srdce',
    name: '🫀 Kardiovaskulární systém (srdce a cévy)',
    goal: 'Prevence infarktu, vysokého tlaku, mrtvice',
    prevent: [
      'Pravidelný pohyb (chůze, plavání, cvičení 30 min denně)',
      'Vyvážená strava – méně soli, živočišných tuků, více zeleniny',
      'Dostatečný pitný režim',
      'Nekouřit, omezit alkohol',
      'Kontrola tlaku a cholesterolu 1–2× ročně',
    ],
  },
  {
    shortName: '🧠 Mozek',
    name: '🧠 Nervový systém (mozek, nervy)',
    goal: 'Prevence demence, poruch paměti, stresu',
    prevent: [
      'Trénování mozku – čtení, křížovky, hry, učení novým věcem',
      'Sociální kontakt – pravidelný kontakt s rodinou, přáteli',
      'Dostatek spánku (7–8 h)',
      'Prevence depresí – pohyb, zájmy, mluvit o emocích',
      'Omezení stresu – relaxace, dechová cvičení',
    ],
  },
  {
    shortName: '🦴 Svaly',
    name: '🦴 Pohybový systém (svaly, klouby, kosti)',
    goal: 'Prevence pádů, osteoporózy, bolesti zad',
    prevent: [
      'Cvičení na rovnováhu a sílu – jóga, Tai-chi, fyziocviky',
      'Dostatek vápníku a vitamínu D',
      'Bezpečný domov – odstranit překážky, protiskluzové podložky',
      'Správná obuv',
      'Nepřetěžovat klouby, udržovat zdravou hmotnost',
    ],
  },
  {
    shortName: '🍽️ Trávení',
    name: '🍽️ Trávicí systém',
    goal: 'Prevence zácpy, špatného trávení, nedostatku živin',
    prevent: [
      'Dostatek vlákniny (ovoce, zelenina, celozrnné pečivo)',
      'Pitný režim – min. 1,5 l vody denně',
      'Pravidelné menší porce',
      'Omezení těžkých jídel, alkoholu, kávy',
      'Pravidelné kontroly u zubaře – dobré žvýkání = lepší trávení',
    ],
  },
  {
    shortName: '💨 Plíce',
    name: '💨 Dýchací systém',
    goal: 'Prevence CHOPN, infekcí, zhoršení dýchání',
    prevent: [
      'Nekouřit!',
      'Očkování – chřipka, pneumokok, covid',
      'Pobyt venku, větrání domácnosti',
      'Dechová cvičení',
      'Vyhýbat se prašnému prostředí a kouři',
    ],
  },
  {
    shortName: '🩸 Imunita',
    name: '🩸 Imunitní systém',
    goal: 'Prevence infekcí, zánětů, oslabení imunity',
    prevent: [
      'Dostatek spánku a odpočinku',
      'Pestrá strava s dostatkem vitamínů (C, D, zinek)',
      'Pravidelný pohyb',
      'Očkování dle doporučení lékaře',
      'Vyhýbat se stresu',
    ],
  },
  {
    shortName: '💧 Ledviny',
    name: '💧 Vylučovací systém (ledviny, močové cesty)',
    goal: 'Prevence zánětů, dehydratace, selhání ledvin',
    prevent: [
      'Pít dost vody (1,5–2 l denně, i když není žízeň)',
      'Nepřecházet nutkání na močení',
      'Hygiena po toaletě',
      'Kontrola močových testů a funkce ledvin u lékaře',
      'Omezit sůl',
    ],
  },
  {
    shortName: '👁️ Smysly',
    name: '👁️ Smyslové orgány (zrak, sluch, rovnováha)',
    goal: 'Prevence pádů, ztráty zraku nebo sluchu',
    prevent: [
      'Oční a ušní kontroly min. 1× ročně',
      'Dobré osvětlení doma',
      'Brýle / naslouchátko, pokud jsou potřeba',
      'Cvičení na rovnováhu',
    ],
  },
  {
    shortName: '🧴 Kůže',
    name: '🧴 Kožní systém',
    goal: 'Prevence dekubitů, infekcí, rakoviny kůže',
    prevent: [
      'Hydratace kůže, šetrné mytí',
      'Denní kontrola kůže (hlavně u méně pohyblivých seniorů)',
      'Ochrana před sluncem',
      'Dostatek bílkovin ve stravě (pro regeneraci kůže)',
    ],
  },
]

const activePopup = ref<PersonPopup>()
</script>

<template>
  <Highlight :categorySlugOverride="NestorCategories.HEALTH">
    <span v-if="!activePopup"
      >Klikněte na jednotlivé části těla nebo tlačítka a dozvíte se více o prevenci</span
    >
    <div v-if="activePopup">
      <div class="font-bold">{{ activePopup.name }}</div>
      <div class="font-bold">Cíl: {{ activePopup.goal }}</div>
      <ul class="py-2 text-sm text-gray-700">
        <li v-for="item in activePopup.prevent" :key="item">
          {{ item }}
        </li>
      </ul>
    </div>
  </Highlight>
  <div class="main flex mb-16">
    <div class="container text-white">
      <div
        v-for="popup in popups"
        @click="activePopup = popup"
        @keydown.enter="activePopup = popup"
        @keydown.space.prevent="activePopup = popup"
        role="button"
        tabindex="0"
        :aria-label="'Zobrazit prevenci pro: ' + popup.shortName"
        :key="popup.shortName"
      >
        <span>{{ popup.shortName }}</span>
      </div>
    </div>
    <div class="relative">
      <img id="person" src="@/assets/health/person.png" />
    </div>
  </div>
</template>

<style scoped>
.main {
  display: flex;
  justify-content: space-around;

  --size: 120px;
  --margin: 4px;
  --f: calc(1.732 * var(--size) + 4 * var(--margin) - 1px);
}

.container {
  font-size: 0;
  /*disable white space between inline block element */
  max-width: calc(var(--size) * 3);
}

.container div {
  width: var(--size);
  margin: var(--margin);
  height: calc(var(--size) * 1.1547);
  display: inline-block;
  font-size: initial;
  clip-path: polygon(0% 25%, 0% 75%, 50% 100%, 100% 75%, 100% 25%, 50% 0%);
  background: var(--color-health);
  margin-bottom: calc(var(--margin) - var(--size) * 0.2885);
  cursor: pointer;
}

.container div span {
  @apply text-lg;
  display: flex;
  height: 100%;
  justify-content: center;
  align-items: center;
}

.container div:nth-child(even) {
  @apply bg-health-400;
}

.container::before {
  content: '';
  width: calc(var(--size) / 2 + var(--margin));
  float: left;
  height: 120%;
  shape-outside: repeating-linear-gradient(#0000 0 calc(var(--f) - 3px), #000 0 var(--f));
}

#person {
  max-height: 500px;
}

ul {
  list-style: disc;
  margin-left: 1em;
}
</style>
