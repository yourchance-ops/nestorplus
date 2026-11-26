<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType, type QuizQuestion, type QuizResult } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faDrumstickBite, faCheckCircle, faFish } from '@fortawesome/free-solid-svg-icons'

const missingWords = [
  'úbytku svalové hmoty',
  'omega-3 (EPA, DHA)',
  '2x týdně',
  'Mléčné výrobky',
  'probiotické kultury',
  'nízký glykemický index',
  'menší nadímání',
  'slij',
]
const spans = [
  new TextDragSpan('Ve vyšším věku roste riziko', TextDragSpanType.FLOW),
  new TextDragSpan('; bílkoviny patří ke každému jídlu.\nRyby jsou zdrojem', TextDragSpanType.FLOW),
  new TextDragSpan(
    'pro srdce a mozek a také vitamínu D; doporučení alespoň',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('(porce 150-200 g).\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    '(zejména fermentované) dodají bílkoviny, dobře vstřebatelný vápník a',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('; doporučení 2-3 porce denně.\nLuštěniny mají', TextDragSpanType.FLOW),
  new TextDragSpan('a hodně vlákniny; doporučení alespoň 2x týdně.\nPro', TextDragSpanType.FLOW),
  new TextDragSpan(
    ': začni červenou čočkou; fazole/hrách namáčej cca 12 h a vodu před vařením',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.', TextDragSpanType.FLOW),
]

const trueFalseQuestions: QuizQuestion[] = [
  {
    question: 'Ryby by měly být v jídelníčku alespoň 2x týdně.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Tučné mořské ryby (např. losos, makrela) mají více omega-3 než libové ryby.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Konzervované ryby jsou vždy nevhodné.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
  },
  {
    question: 'Fermentované mléčné výrobky (jogurt, kefír) podporují střevní mikrobiom.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Červená čočka nemá slupku a často méně nadýmá.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
]

const trueFalseResults: QuizResult[] = [
  {
    text: 'Zkuste si znovu projít materiály a opakovat kvíz.',
    threshold: 0,
  },
  {
    text: 'Dobré! Většinu o bílkovinách už znáte.',
    threshold: 3,
  },
  {
    text: 'Výborně! V bílkovinách se vyznáte skvěle.',
    threshold: 5,
  },
]

const fishQuizQuestions: QuizQuestion[] = [
  {
    question: 'Losos je:',
    answers: [
      { text: 'Tučná ryba', isCorrect: true },
      { text: 'Méně tučná ryba', isCorrect: false },
    ],
  },
  {
    question: 'Treska je:',
    answers: [
      { text: 'Tučná ryba', isCorrect: false },
      { text: 'Méně tučná ryba', isCorrect: true },
    ],
  },
  {
    question: 'Makrela je:',
    answers: [
      { text: 'Tučná ryba', isCorrect: true },
      { text: 'Méně tučná ryba', isCorrect: false },
    ],
  },
  {
    question: 'Candát je:',
    answers: [
      { text: 'Tučná ryba', isCorrect: false },
      { text: 'Méně tučná ryba', isCorrect: true },
    ],
  },
  {
    question: 'Sardinky jsou:',
    answers: [
      { text: 'Tučné ryby', isCorrect: true },
      { text: 'Méně tučné ryby', isCorrect: false },
    ],
  },
  {
    question: 'Kapr je:',
    answers: [
      { text: 'Tučná ryba', isCorrect: false },
      { text: 'Méně tučná ryba', isCorrect: true },
    ],
  },
  {
    question: 'Mořská štika je:',
    answers: [
      { text: 'Tučná ryba', isCorrect: false },
      { text: 'Méně tučná ryba', isCorrect: true },
    ],
  },
]

const fishQuizResults: QuizResult[] = [
  {
    text: 'Ještě je co zlepšovat. Zkuste si materiály projít znovu.',
    threshold: 0,
  },
  {
    text: 'Dobře! Ryby máš skoro pevně v rukou.',
    threshold: 5,
  },
  {
    text: 'Výborně! V rybách se vyznáš.',
    threshold: 7,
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
          { name: 'Bílkoviny', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faDrumstickBite" />
          Bílkoviny - svaly, imunita a síla
        </h1>
        <h2>Bílkoviny, klíč k udržení svalové hmoty a tělesné síly</h2>
        <p>
          Bílkoviny jsou ve věku 65+ klíčové pro udržení svalové hmoty a tělesné síly, která s
          přibývajícím věkem přirozeně ubývá.
        </p>
        <p>
          Bílkoviny jsou také nezbytné pro regeneraci tkání a správnou funkci imunitního systému. Ve
          vyšším věku je vhodné rozložit příjem bílkovin rovnoměrně do celého dne a zařazovat je ke
          každému hlavnímu jídlu.
        </p>
        <p>
          Dobře využitelné jsou jak živočišné zdroje bílkovin, například mléčné výrobky, vejce, ryby
          a libové maso, tak zdroje rostlinné, zejména luštěniny. Rybí maso má navíc výhodu dobré
          stravitelnosti a vysokého obsahu kvalitních aminokyselin.
        </p>
        <p>
          Nedostatečný příjem bílkovin může u seniorů vést ke ztrátě svalové síly, únavě a zvýšenému
          riziku pádů.
        </p>

        <h2>Jasně a v bodech – Co bychom měli znát</h2>
        <TextDragActivity
          activity-id="health-bilkoviny-doplnovani"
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
          quiz-name="health-bilkoviny-pravda-nepravda"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faFish" />
          Není ryba jako ryba
        </h2>
        <SequentialQuiz
          shuffle-answers
          :questions="fishQuizQuestions"
          :results="fishQuizResults"
          quiz-name="health-bilkoviny-ryby"
        />
      </div>
    </div>
  </div>
</template>
