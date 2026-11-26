<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co je domácí rozpočet?',
    answers: [
      { text: 'Seznam dluhů', isCorrect: false },
      { text: 'Přehled příjmů a výdajů', isCorrect: true },
      { text: 'Spořicí účet', isCorrect: false },
    ],
  },
  {
    question: 'Proč je dobré mít finanční rezervu?',
    answers: [
      { text: 'Na dárky', isCorrect: false },
      { text: 'Na nečekané výdaje', isCorrect: true },
      { text: 'Na půjčky', isCorrect: false },
    ],
  },
  {
    question: 'Když plánuju Vánoce, je lepší:',
    answers: [
      { text: 'Utratit vše najednou v prosinci', isCorrect: false },
      { text: 'Spořit si postupně během roku', isCorrect: true },
      { text: 'Půjčit si', isCorrect: false },
    ],
  },
  {
    question: 'Co mám udělat, když mám větší výdaj?',
    answers: [
      { text: 'Neřešit to', isCorrect: false },
      { text: 'Podívat se do rozpočtu', isCorrect: true },
      { text: 'Okamžitě si půjčit', isCorrect: false },
    ],
  },
  {
    question: 'Je dobré přidat k plánu rezervu 10–20 %?',
    answers: [
      { text: 'Ano', isCorrect: true },
      { text: 'Ne', isCorrect: false },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte plánování a rozpočtu domácnosti a můžete se pustit do další lekce.',
    threshold: 5,
  },
]

function onComplete(points: number) {
  showNext.value = points == 5
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Finanční plánování a rozpočet domácnosti', to: '/financni/planovani' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">
          Závěrečný test - Finanční plánování a rozpočet domácnosti
        </div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni/uver" class="button finance" v-if="showNext"
          >Přejít na další lekci</RouterLink
        >
      </div>
    </div>
  </div>
</template>
