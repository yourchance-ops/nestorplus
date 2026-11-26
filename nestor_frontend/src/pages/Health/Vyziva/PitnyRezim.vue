<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import WordMatchActivity from '@/components/WordMatchActivity.vue'
import { type QuizQuestion, type QuizResult, WordMatchPair } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGlassWater, faLightbulb, faLink } from '@fortawesome/free-solid-svg-icons'

const quizQuestions: QuizQuestion[] = [
  {
    question: 'Doporučený příjem tekutin z nápojů pro seniory je:',
    answers: [
      { text: '0,5 l', isCorrect: false },
      { text: '1,5-2 l', isCorrect: true },
      { text: '4 l', isCorrect: false },
    ],
  },
  {
    question: 'Proč je ve stáří vyšší riziko dehydratace?',
    answers: [
      { text: 'Menší pocit žízně', isCorrect: true },
      { text: 'Více vody v těle', isCorrect: false },
      { text: 'Lepší činnost ledvin', isCorrect: false },
    ],
  },
  {
    question: 'S věkem se celkové množství vody v lidském organismu:',
    answers: [
      { text: 'Zvyšuje', isCorrect: false },
      { text: 'Snižuje', isCorrect: true },
      { text: 'Zůstává stejné', isCorrect: false },
    ],
  },
  {
    question: 'Které nápoje se do pitného režimu nepočítají?',
    answers: [
      { text: 'Neslazený čaj', isCorrect: false },
      { text: 'Káva a alkohol', isCorrect: true },
      { text: 'Voda', isCorrect: false },
    ],
  },
]
const matchPairs = [
  new WordMatchPair('Zmatenost, závratě', 'mohou být důsledkem nedostatečného příjmu tekutin.'),
  new WordMatchPair('Zácpa', 'dostatečný pitný režim pomáhá jejímu předcházení.'),
  new WordMatchPair('Infekce močových cest', 'riziko jejich vzniku se zvyšuje při dehydrataci.'),
  new WordMatchPair('Zahuštění krve', 'nedostatek tekutin zvyšuje zátěž na srdce a krevní oběh.'),
]

const quizResults: QuizResult[] = [
  {
    text: 'Zkuste si znovu projít materiály a opakovat kvíz.',
    threshold: 0,
  },
  {
    text: 'Dobré! Většinu o pitném režimu už znáte.',
    threshold: 2,
  },
  {
    text: 'Výborně! V pitném režimu se vyznáte skvěle.',
    threshold: 4,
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
          { name: 'Výživa', to: '/zdravotni/vyziva' },
          { name: 'Pitný režim', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faGlassWater" />
          Pitný režim - hlava jasná, jisté nohy
        </h1>
        <h2>Na co je dobré v rámci pitného režimu nezapomínat a proč nám to někdy nejde?</h2>
        <p>
          Ve věku 65+ klesá pocit žízně, a proto mnoho seniorů pije méně, než jejich tělo skutečně
          potřebuje.
        </p>
        <p>
          S věkem se snižuje celkové množství vody v organismu, což zvyšuje riziko dehydratace. I
          mírný nedostatek tekutin může vést ke zmatenosti, závratím, únavě a vyššímu riziku pádů.
        </p>
        <p>
          Dostatečný pitný režim je nezbytný pro správnou funkci ledvin, krevního oběhu a vylučování
          odpadních látek z těla. Tekutiny také podporují trávení a pomáhají předcházet zácpě, která
          je u seniorů častým problémem.
        </p>
        <p>
          Doporučený příjem tekutin činí přibližně 1,5 až 2 litry denně ve formě nápojů, doplněných
          o tekutiny ze stravy.
        </p>
        <p>
          Důležité je pít pravidelně po menších dávkách a nečekat na pocit žízně. Nejvhodnějšími
          nápoji jsou voda a neslazené čaje, zatímco káva, alkohol a slazené nápoje by měly být
          omezeny.
        </p>

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faLightbulb" />
          Rychlý kvíz
        </h2>
        <SequentialQuiz shuffle-answers :questions="quizQuestions" :results="quizResults" />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faLink" />
          Spojování slov
        </h2>
        <p>
          Zkuste se na chvíli zamyslet – některé zdravotní potíže mohou souviset s tím, kolik během
          dne vypijeme. Dokážete je správně propojit s pitným režimem?
        </p>
        <WordMatchActivity activity-id="health-pitny-rezim-prirazovani" :pairs="matchPairs" />
      </div>
    </div>
  </div>
</template>
