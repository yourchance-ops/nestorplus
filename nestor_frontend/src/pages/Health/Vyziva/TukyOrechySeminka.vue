<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import WordMatchActivity from '@/components/WordMatchActivity.vue'
import {
  TextDragSpan,
  TextDragSpanType,
  type QuizQuestion,
  type QuizResult,
  WordMatchPair,
} from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faLightbulb, faLink, faSeedling } from '@fortawesome/free-solid-svg-icons'

const missingWords = [
  'nervů',
  'nenasycené',
  'nasycenými',
  '20-30 g denně',
  'Lněná semínka',
  'ořechová másla',
  'smažení',
  'dušení',
  'páru',
]
const spans = [
  new TextDragSpan('Tuky jsou nezbytné: energie, zdraví mozku a', TextDragSpanType.FLOW),
  new TextDragSpan(', vstřebávání vitamínů A, D, E, K.\nUpřednostňuj', TextDragSpanType.FLOW),
  new TextDragSpan('tuky (rostlinné oleje, ryby, ořechy, semínka) před', TextDragSpanType.FLOW),
  new TextDragSpan(
    '(tučné maso, máslo, sádlo).\nOřechy a semínka: doporučení malá hrst',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('; vybírej nesolené a nepražené.\n', TextDragSpanType.FLOW),
  new TextDragSpan('je vhodné pomlít; při potížích s kousáním lze využít', TextDragSpanType.FLOW),
  new TextDragSpan('.\nNa vaření používej méně tuku; místo', TextDragSpanType.FLOW),
  new TextDragSpan('preferuj pečení,', TextDragSpanType.FLOW),
  new TextDragSpan(', vaření,', TextDragSpanType.FLOW),
  new TextDragSpan('.', TextDragSpanType.FLOW),
]

const quizQuestions: QuizQuestion[] = [
  {
    question: 'Doporučené množství ořechů/semínek je:',
    answers: [
      { text: '2-3 hrsti', isCorrect: false },
      { text: 'Malá hrst (20-30 g)', isCorrect: true },
      { text: '200 g', isCorrect: false },
    ],
  },
  {
    question: 'Která semínka je vhodné před konzumací pomlít?',
    answers: [
      { text: 'Lněná', isCorrect: true },
      { text: 'Chia', isCorrect: false },
      { text: 'Sezamová (vždy)', isCorrect: false },
    ],
  },
  {
    question: 'Vlašské ořechy jsou cenné hlavně kvůli:',
    answers: [
      { text: 'Omega-3', isCorrect: true },
      { text: 'Vitamínu C', isCorrect: false },
      { text: 'Sodíku', isCorrect: false },
    ],
  },
]

const matchPairs = [
  new WordMatchPair('Olivový olej', 'vhodný do studené kuchyně a na dochucení'),
  new WordMatchPair('Řepkový olej', 'vhodný na pečení a dušení díky tepelné stabilitě'),
  new WordMatchPair('Máslo', 'spíše na pečivo, ne na tepelnou úpravu'),
  new WordMatchPair('Sádlo', 'tepelně stabilní, ale nevhodné pro každodenní použití'),
]

const quizResults: QuizResult[] = [
  {
    text: 'Ještě je co zlepšovat. Zkuste si materiály projít znovu.',
    threshold: 0,
  },
  {
    text: 'Dobře! Občas tě ořechy a semínka překvapí.',
    threshold: 2,
  },
  {
    text: 'Výborně! Ořechy a semínka znáš skvěle.',
    threshold: 3,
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
          { name: 'Tuky, ořechy a semínka', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faSeedling" />
          Tuky, ořechy a semínka - „tuky nejsou vždy nepřítelem“
        </h1>
        <p>
          Tuky jsou i ve věku 65+ nezbytnou součástí stravy, protože slouží jako zdroj energie a
          umožňují vstřebávání vitamínů rozpustných v tucích. Pro zdraví srdce, cév a mozku je
          důležité upřednostňovat nenasycené tuky, zejména z rostlinných olejů, ryb, ořechů a
          semínek. Naopak příjem nasycených tuků, obsažených například v másle, sádle nebo tučném
          mase, by měl být omezen. Správná volba tuků pomáhá snižovat zánětlivé procesy v organismu
          a podporuje kognitivní funkce. Při vaření je vhodné volit tuky podle způsobu použití, tedy
          jiné na tepelnou úpravu a jiné do studené kuchyně. Celkové množství tuků by mělo být
          přiměřené, protože i kvalitní tuky jsou energeticky velmi vydatné.
        </p>

        <h2>Jasně a v bodech – Co bychom měli znát</h2>
        <TextDragActivity
          activity-id="health-tuky-orechy-seminka-doplnovani"
          :text-spans="spans"
          :missing-words="missingWords"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faLink" />
          Spojování slov
        </h2>
        <p>
          Zkuste se na chvíli zamyslet – dokážete správně propojit jednotlivé druhy tuků s jejich
          nejvhodnějším způsobem použití v kuchyni?
        </p>
        <WordMatchActivity
          activity-id="health-tuky-orechy-seminka-prirazovani"
          :pairs="matchPairs"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faLightbulb" />
          Rychlý kvíz
        </h2>
        <SequentialQuiz shuffle-answers :questions="quizQuestions" :results="quizResults" />
      </div>
    </div>
  </div>
</template>
