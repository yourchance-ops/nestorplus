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
import { faBacon, faCheckCircle, faLink } from '@fortawesome/free-solid-svg-icons'

const missingWords = [
  'bílkovin',
  'soli a nasycených tuků',
  'vysokému krevnímu tlaku',
  'ledviny',
  'konzervaci',
  'barvě',
  'vysoce průmyslově zpracovaných výrobků',
  'domácí přípravu',
  'cca 90 % a více',
]
const spans = [
  new TextDragSpan('Masné výrobky mohou být zdrojem', TextDragSpanType.FLOW),
  new TextDragSpan(', ale často obsahují hodně', TextDragSpanType.FLOW),
  new TextDragSpan('.\nVysoký příjem soli může přispívat k', TextDragSpanType.FLOW),
  new TextDragSpan('a zatěžovat', TextDragSpanType.FLOW),
  new TextDragSpan('.\nDusitany/dusičnany se používají ke', TextDragSpanType.FLOW),
  new TextDragSpan('a', TextDragSpanType.FLOW),
  new TextDragSpan('; u', TextDragSpanType.FLOW),
  new TextDragSpan('je vhodné konzumaci omezit.\nPreferuj libové maso a', TextDragSpanType.FLOW),
  new TextDragSpan(
    '; z masných výrobků je lepší volba šunka s vysokým podílem masa (',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    ') a hlídaným množstvím soli.\nČti etikety a porovnávej sůl, tuk a podíl masa.',
    TextDragSpanType.FLOW,
  ),
]

const trueFalseQuestions: QuizQuestion[] = [
  {
    question: 'Uzeniny mohou mít vysoký obsah soli a zvyšovat krevní tlak.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Tučné salámy a paštiky často obsahují hodně nasycených tuků.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Šunka nejvyšší jakosti mívá obvykle vyšší podíl masa (kolem 90 % a více).',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Etikety u masných výrobků nemá smysl číst.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
  },
]

const matchPairs = [
  new WordMatchPair('Sůl (sodík)', 'může zvyšovat krevní tlak a zatěžovat ledviny'),
  new WordMatchPair('Nasycené tuky', 'mohou zatěžovat cévy a srdce'),
  new WordMatchPair('Dusitany / dusičnany', 'používají se ke konzervaci a udržení barvy'),
  new WordMatchPair(
    'Kvalitní šunka',
    'je často lepší volba mezi uzeninami (přesto je třeba hlídat obsah soli)',
  ),
]

const trueFalseResults: QuizResult[] = [
  {
    text: 'Zkuste si znovu projít materiály a opakovat kvíz.',
    threshold: 0,
  },
  {
    text: 'Dobré! Většinu o masných výrobcích už znáte.',
    threshold: 2,
  },
  {
    text: 'Výborně! V masných výrobcích se vyznáte skvěle.',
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
          { name: 'Masné výrobky', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faBacon" />
          Masné výrobky aneb „jak je jíst chytře a s klidem“
        </h1>
        <p>
          Masné výrobky jsou ve stravě seniorů tradiční součástí jídelníčku. Jejich konzumace by
          však měla být uvážlivá. Často obsahují vysoké množství soli a nasycených tuků, které mohou
          zvyšovat riziko vysokého krevního tlaku a kardiovaskulárních onemocnění. Některé masné
          výrobky rovněž obsahují dusitany a dusičnany používané ke konzervaci a udržení barvy.
          Vhodnější volbou jsou výrobky s vysokým obsahem masa, zejména kvalitní šunka, u níž lze
          lépe kontrolovat množství soli. Masné výrobky by měly sloužit spíše jako doplněk
          jídelníčku, nikoli jeho každodenní základ. Přednost je vhodné dávat čerstvému libovému
          masu, rybám, vejcím a mléčným výrobkům jako zdrojům bílkovin.
        </p>

        <h2>Jasně a v bodech – Co bychom měli znát</h2>
        <TextDragActivity
          activity-id="health-masne-vyrobky-doplnovani"
          :text-spans="spans"
          :missing-words="missingWords"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faCheckCircle" />
          Pravda nebo nepravda?
        </h2>
        <SequentialQuiz
          shuffle-answers
          :questions="trueFalseQuestions"
          :results="trueFalseResults"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faLink" />
          Spojování slov
        </h2>
        <p>
          Zkuste se na chvíli zamyslet. Dokážete správně propojit jednotlivé složky masných výrobků
          s jejich dopadem na zdraví nebo doporučením?
        </p>
        <WordMatchActivity activity-id="health-masne-vyrobky-prirazovani" :pairs="matchPairs" />
      </div>
    </div>
  </div>
</template>
