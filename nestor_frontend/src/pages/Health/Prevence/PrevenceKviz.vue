<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult, NestorCategories } from '@/models/models'

const quiz: QuizQuestion[] = [
  {
    question: 'Jak lze nejlépe předcházet pádům u seniorů?',
    answers: [
      { text: 'Pravidelným cvičením rovnováhy a odstraněním překážek doma', isCorrect: true },
      { text: 'Nošením těžkých bot', isCorrect: false },
      { text: 'Zvýšením příjmu cukru', isCorrect: false },
    ],
    explanation:
      'Pravidelné cvičení pomáhá zlepšit sílu, rovnováhu a stabilitu, čímž snižuje riziko pádu. Stejně důležité je odstranit doma překážky, jako jsou volně položené koberce nebo špatně osvětlená místa. Pády patří mezi nejčastější příčiny úrazů u seniorů, ale mnoha z nich lze správnou prevencí předejít.',
  },
  {
    question: 'Který návyk nejlépe podporuje zdraví srdce?',
    answers: [
      { text: 'Denní chůze a omezení soli', isCorrect: true },
      { text: 'Časté sezení a málo tekutin', isCorrect: false },
      { text: 'Slaná jídla pro lepší tlak', isCorrect: false },
    ],
    explanation:
      'Pravidelná chůze posiluje srdce a zlepšuje krevní oběh. Omezení soli pomáhá udržovat zdravý krevní tlak. Pro zdravé srdce jsou důležité také pestrá strava a dostatek pohybu.',
  },
  {
    question: 'Jak lze předcházet zácpě?',
    answers: [
      { text: 'Dostatek vlákniny a tekutin', isCorrect: true },
      { text: 'Omezení ovoce a zeleniny', isCorrect: false },
      { text: 'Více sladkostí', isCorrect: false },
    ],
    explanation:
      'Vláknina z ovoce, zeleniny a celozrnných potravin podporuje správnou činnost střev. Dostatek tekutin pomáhá změkčit stolici a usnadňuje její odchod. Pravidelný pohyb účinek ještě zvyšuje.',
  },
  {
    question: 'Co pomáhá zlepšit paměť a mozek?',
    answers: [
      { text: 'Křížovky a společenské aktivity', isCorrect: true },
      { text: 'Izolace a pasivita', isCorrect: false },
      { text: 'Dlouhodobý stres', isCorrect: false },
    ],
    explanation:
      'Paměti prospívá pravidelné procvičování a kontakt s ostatními lidmi. Křížovky, čtení, nové dovednosti i společenské aktivity podporují paměť a myšlení. Dlouhodobá izolace a stres mohou naopak činnost mozku zhoršovat.',
  },
  {
    question: 'Jaká prevence je vhodná pro zdravé ledviny?',
    answers: [
      { text: 'Dostatečný pitný režim a omezení soli', isCorrect: true },
      { text: 'Pít co nejméně vody', isCorrect: false },
      { text: 'Vyhýbat se lékařským kontrolám', isCorrect: false },
    ],
    explanation:
      'Dostatek tekutin pomáhá ledvinám odvádět odpadní látky z těla. Nadměrný příjem soli může zatěžovat ledviny a zvyšovat krevní tlak. Důležité jsou také pravidelné preventivní prohlídky.',
  },
  {
    question: 'Jak se dá chránit pokožka seniora?',
    answers: [
      { text: 'Pravidelným promazáváním a kontrolou kůže', isCorrect: true },
      { text: 'Častým opalováním bez krému', isCorrect: false },
      { text: 'Silnými mýdly a horkou vodou', isCorrect: false },
    ],
    explanation:
      'S přibývajícím věkem je pokožka sušší a citlivější. Pravidelné promazávání pomáhá předcházet vysychání, prasklinám i vzniku poranění. Kůži je vhodné pravidelně kontrolovat a chránit před nadměrným sluncem.',
  },
  {
    question: 'Co pomáhá posilovat imunitní systém?',
    answers: [
      { text: 'Pestrá strava, spánek a pohyb', isCorrect: true },
      { text: 'Kouření a noční ponocování', isCorrect: false },
      { text: 'Vyhýbání se lidem a stresu', isCorrect: false },
    ],
    explanation:
      'Silnou imunitu podporuje vyvážená strava, pravidelný pohyb a dostatek kvalitního spánku. Kouření a dlouhodobý nedostatek spánku obranyschopnost organismu oslabují. Zdravý životní styl pomáhá lépe odolávat infekcím.',
  },
  {
    question: 'Jak předcházet problémům se zrakem?',
    answers: [
      { text: 'Oční prohlídka 1× ročně a dobré osvětlení', isCorrect: true },
      { text: 'Čtení při špatném světle', isCorrect: false },
      { text: 'Dlouhé koukání do slunce', isCorrect: false },
    ],
    explanation:
      'Pravidelné oční prohlídky mohou včas odhalit onemocnění očí. Dobré osvětlení při čtení snižuje namáhání zraku. Oči je také vhodné chránit před silným slunečním zářením.',
  },
  {
    question: 'Jak se starat o zdravý trávicí systém?',
    answers: [
      { text: 'Jíst menší porce, pít vodu a jíst vlákninu', isCorrect: true },
      { text: 'Jíst rychle a málo pít', isCorrect: false },
      { text: 'Vynechávat zeleninu a ovoce', isCorrect: false },
    ],
    explanation:
      'Vláknina z ovoce, zeleniny a celozrnných potravin podporuje správnou činnost střev. Dostatek tekutin pomáhá změkčit stolici a usnadňuje její odchod. Pravidelný pohyb účinek ještě zvyšuje. Pravidelná strava, dostatek tekutin a vlákniny podporují správné trávení. Menší porce bývají pro organismus lépe stravitelné. Ovoce, zelenina a celozrnné výrobky přispívají ke zdraví střev.',
  },
  {
    question: 'Co je důležité pro zdravé plíce?',
    answers: [
      { text: 'Nekouřit a pravidelně větrat', isCorrect: true },
      { text: 'Vyhýbat se pohybu', isCorrect: false },
      { text: 'Zadržovat dech při chůzi', isCorrect: false },
    ],
    explanation:
      'Nekouření je nejúčinnější ochranou plic. Pravidelné větrání a pohyb na čerstvém vzduchu podporují správnou funkci dýchacího systému. Při dlouhodobém kašli nebo dušnosti je vhodné vyhledat lékaře.',
  },
]

const results: QuizResult[] = [
  {
    text: '🚑 Pozor! Zdraví máš jen jedno – přečti si doporučení znovu.',
    threshold: 0,
  },
  {
    text: '️⚠ Ještě je co zlepšovat – zkus si zopakovat prevence podle systémů.',
    threshold: 3,
  },
  {
    text: '🥈 Dobře! Znáš většinu zásad prevence.',
    threshold: 6,
  },
  {
    text: '🥇 Výborně! Máš zdraví pevně v rukou.',
    threshold: 9,
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Preventivní vyšetření', to: '/zdravotni/prevence' },
          { name: 'Kvíz', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-health-700 text-2xl">Kvíz - Jak jsi na tom s prevencí?</div>
        <SequentialQuiz
          shuffle-answers
          :categorySlugOverride="NestorCategories.HEALTH"
          :questions="quiz"
          :results="results"
        />
      </div>
    </div>
  </div>
</template>
