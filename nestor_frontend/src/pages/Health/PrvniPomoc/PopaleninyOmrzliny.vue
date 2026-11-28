<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImageOrderActivity from '@/components/ImageOrderActivity.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleQuestion, faPuzzlePiece } from '@fortawesome/free-solid-svg-icons'
import burns from '@/assets/health/urazy-popaleniny/tepelna-poraneni.jpeg'
import { burnsOrder } from './urazyPopaleninyOrder'
import { burnsYesNo, burnsChoice, quizResults } from './urazyPopaleninyQuizzes'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'První pomoc', to: '/zdravotni/prvni-pomoc' },
          { name: 'Popáleniny a omrzliny', to: '#' },
        ]"
        class="mb-4"
      />
      <h1>Popáleniny a omrzliny</h1>

      <div class="rounded-3xl border border-health-300 bg-health-50 p-4 shadow-sm md:p-6">
        <ImgLightbox
          class="!mt-0"
          :src="burns"
          alt="Tepelná poranění, popáleniny, úpal, úžeh a omrzliny"
        />
      </div>
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faCircleQuestion"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>Co platí o poraněních teplem a chladem?</span>
      </h2>
      <SequentialQuiz
        :questions="burnsYesNo"
        :results="quizResults"
        quiz-name="health-urazy-popaleniny-popaleniny-ano-ne"
      />
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faCircleQuestion"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>Jak poznat tepelné poranění a jak pomoci?</span>
      </h2>
      <SequentialQuiz
        :questions="burnsChoice"
        :results="quizResults"
        quiz-name="health-urazy-popaleniny-popaleniny-abc"
      />
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faPuzzlePiece"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>První pomoc při popálení krok za krokem</span>
      </h2>
      <ImageOrderActivity
        activity-id="health-urazy-popaleniny-popaleniny-razeni"
        :items="burnsOrder"
      />
      <details class="box health !bg-health-50 mx-4 md:mx-6">
        <summary class="cursor-pointer font-semibold">Správné pořadí</summary>
        <p class="mt-3">4 → 9 → 7 → 11 → 3 → 5 → 12 → 2 → 8 → 10 → 6 → 1</p>
        <h3 class="text-lg font-semibold">Stručné odůvodnění</h3>
        <ul class="list-disc pl-6 space-y-1 font-normal">
          <li>4 – Bezpečí: Nejprve odstraníme zdroj tepla.</li>
          <li>9 – Přerušení kontaktu: Zabrání dalšímu poškození tkáně.</li>
          <li>7 – Chlazení: Okamžitě začneme chladit postižené místo.</li>
          <li>11 – Dostatečné chlazení: Chladíme minimálně 10–20 minut.</li>
          <li>3 – Odstranění šperků: Kvůli možnému otoku.</li>
          <li>5 – Nepropichovat puchýře: Chrání ránu před infekcí.</li>
          <li>12 – Ošetření rány: Jemné osušení okolí.</li>
          <li>2 – Krytí rány: Chrání před infekcí.</li>
          <li>8 – Uklidnění: Postižený může být ve stresu.</li>
          <li>10 – Prevence podchlazení: Při delším chlazení je nutná.</li>
          <li>6 – Přivolání pomoci: U závažných popálenin.</li>
          <li>1 – Sledování stavu: Do příjezdu odborné pomoci.</li>
        </ul>
      </details>
    </div>
  </div>
</template>
