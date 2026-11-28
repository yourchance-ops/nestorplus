<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImageOrderActivity from '@/components/ImageOrderActivity.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleQuestion, faPuzzlePiece } from '@fortawesome/free-solid-svg-icons'
import fractures from '@/assets/health/urazy-popaleniny/zlomeniny.jpeg'
import { fracturesOrder } from './urazyPopaleninyOrder'
import { fracturesYesNo, fracturesChoice, quizResults } from './urazyPopaleninyQuizzes'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'První pomoc', to: '/zdravotni/prvni-pomoc' },
          { name: 'Zlomeniny', to: '#' },
        ]"
        class="mb-4"
      />
      <h1>Zlomeniny</h1>

      <div class="rounded-3xl border border-health-300 bg-health-50 p-4 shadow-sm md:p-6">
        <ImgLightbox
          class="!mt-0"
          :src="fractures"
          alt="Typy a příznaky zlomenin, první pomoc a vykloubení"
        />
      </div>
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faCircleQuestion"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>Jak poznat zlomeninu?</span>
      </h2>
      <SequentialQuiz
        :questions="fracturesYesNo"
        :results="quizResults"
        quiz-name="health-urazy-popaleniny-zlomeniny-ano-ne"
      />
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faCircleQuestion"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>Jak postupovat při podezření na zlomeninu?</span>
      </h2>
      <SequentialQuiz
        :questions="fracturesChoice"
        :results="quizResults"
        quiz-name="health-urazy-popaleniny-zlomeniny-abc"
      />
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faPuzzlePiece"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>První pomoc při podezření na zlomeninu krok za krokem</span>
      </h2>
      <ImageOrderActivity
        activity-id="health-urazy-popaleniny-zlomeniny-razeni"
        :items="fracturesOrder"
      />
      <details class="box health !bg-health-50 mx-4 md:mx-6">
        <summary class="cursor-pointer font-semibold">Správné pořadí</summary>
        <p class="mt-3">8 → 4 → 11 → 6 → 3 → 10 → 9 → 5 → 1 → 12 → 2 → 7</p>
        <h3 class="text-lg font-semibold">Stručné odůvodnění</h3>
        <ul class="list-disc pl-6 space-y-1 font-normal">
          <li>8 – Bezpečí: Nejprve zajistíme bezpečné prostředí.</li>
          <li>4 – Kontrola stavu: Zjistíme základní stav postiženého.</li>
          <li>11 – Zjištění poranění: Zjistíme, kde je bolest.</li>
          <li>6 – Uklidnění: Postižený může být ve stresu.</li>
          <li>3 – Znehybnění: Zabrání dalšímu poškození.</li>
          <li>10 – Omezení pohybu: Pohyb může zhoršit poranění.</li>
          <li>9 – Fixace: Pomocí závěsu nebo dlahy.</li>
          <li>5 – Zastavení krvácení: Pokud jde o otevřenou zlomeninu.</li>
          <li>1 – Překrytí rány: Chrání před infekcí.</li>
          <li>12 – Pohodlná poloha: Snižuje bolest.</li>
          <li>2 – Přivolání pomoci: Při vážném poranění.</li>
          <li>7 – Sledování stavu: Do příjezdu odborné pomoci.</li>
        </ul>
      </details>
    </div>
  </div>
</template>
