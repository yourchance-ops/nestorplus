<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType, type QuizQuestion, type QuizResult } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBreadSlice, faLightbulb, faCheckCircle } from '@fortawesome/free-solid-svg-icons'

const missingWords = [
  'energii a B-vitamíny',
  'vlákninu',
  '3-5 porcí',
  'celozrnná',
  'tmavé',
  'fermentaci',
  'nižší glykemický index',
]
const spans = [
  new TextDragSpan('Pečivo a obiloviny dodávají', TextDragSpanType.FLOW),
  new TextDragSpan('; kvalitní varianty přidávají', TextDragSpanType.FLOW),
  new TextDragSpan(
    'pro trávení a stabilnější glykemii.\nDoporučení: obiloviny cca',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('denně; alespoň polovina pečiva', TextDragSpanType.FLOW),
  new TextDragSpan('nebo žitná.\nNenech se zmást barvou -', TextDragSpanType.FLOW),
  new TextDragSpan(
    'pečivo může být jen dobarvené.\nKváskový chléb může být vhodnější díky',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    '(lepší stravitelnost a využití minerálních látek).\nPečivo kombinuj s bílkovinou a zeleninou - lepší sytost a',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('jídla.', TextDragSpanType.FLOW),
]

const trueFalseQuestions: QuizQuestion[] = [
  {
    question: 'Kváskový chléb může být lépe stravitelný než běžné pečivo z droždí.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Bílé pečivo má obvykle méně vlákniny než celozrnné.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Když mám citlivé dásně, musím pečivo úplně vynechat.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
  },
  {
    question: 'Sladké pečivo je vhodné jako každodenní snídaně.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
  },
]

const trueFalseResults: QuizResult[] = [
  {
    text: 'Zkuste si znovu projít materiály a opakovat kvíz.',
    threshold: 0,
  },
  {
    text: 'Dobré! Většinu o pečivu a vláknině už znáte.',
    threshold: 2,
  },
  {
    text: 'Výborně! V pečivu a vláknině se vyznáte skvěle.',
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
          { name: 'Pečivo a vláknina', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faBreadSlice" />
          Pečivo a vláknina - energie bez výkyvů
        </h1>
        <h2>Pečivo a vláknina jsou důležitou součástí jídelníčku v každém věku</h2>
        <p>
          Pečivo je ve stravě osob 65+ důležitým zdrojem energie a vitamínů skupiny B, které
          podporují správnou funkci nervové soustavy.
        </p>
        <p>
          Vláknina pomáhá udržovat pravidelné vyprazdňování a přispívá k prevenci zácpy, která je ve
          vyšším věku častá. Zároveň podporuje pocit sytosti a pomáhá udržovat stabilnější hladinu
          cukru v krvi.
        </p>
        <Highlight>
          <div class="font-semibold">
            <font-awesome-icon class="text-health-500 mr-2" :icon="faLightbulb" />
            Pozor!
          </div>
          <p>
            Při nižším příjmu tekutin může vysoký obsah vlákniny trávicí obtíže naopak zhoršovat,
            proto je nutné dbát i na dostatečný pitný režim.
          </p>
        </Highlight>
        <p>
          U osob s problémy se zuby nebo dásněmi lze volit pečivo s měkčí kůrkou nebo alternativní
          formy, například toustový chléb.
        </p>

        <h2>Jasně a v bodech – Co bychom měli znát</h2>
        <TextDragActivity
          activity-id="health-pecivo-a-vlaknina-doplnovani"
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
      </div>
    </div>
  </div>
</template>
