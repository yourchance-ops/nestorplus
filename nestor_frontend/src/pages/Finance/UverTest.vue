<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co je RPSN?',
    answers: [
      { text: 'Výše splátky', isCorrect: false },
      { text: 'Celková cena úvěru v %', isCorrect: true },
      { text: 'Poplatek za sjednání', isCorrect: false },
    ],
  },
  {
    question: 'Proč se nedívat jen na výši splátky?',
    answers: [
      { text: 'Není důležitá', isCorrect: false },
      { text: 'Neříká, kolik zaplatím celkem', isCorrect: true },
      { text: 'Je jen orientační', isCorrect: false },
    ],
  },
  {
    question: 'Kreditní karta je/jsou:',
    answers: [
      { text: 'Moje peníze', isCorrect: false },
      { text: 'Spoření', isCorrect: false },
      { text: 'Půjčka', isCorrect: true },
    ],
  },
  {
    question: 'Co udělám jako první při ztrátě karty?',
    answers: [
      { text: 'Počkám do zítra', isCorrect: false },
      { text: 'Koupím si novou', isCorrect: false },
      { text: 'Zablokuji kartu', isCorrect: true },
    ],
  },
  {
    question: 'Co nejlépe vystihuje neúčelový spotřebitelský úvěr?',
    answers: [
      { text: 'Půjčka na cokoliv', isCorrect: true },
      { text: 'Půjčka na auto', isCorrect: false },
      { text: 'Půjčka na bydlení', isCorrect: false },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte úvěrovým produktům a platebním kartám a můžete se pustit do další lekce.',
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
          { name: 'Úvěrové produkty a platební karty', to: '/financni/uverove-produkty' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">
          Závěrečný test - Úvěrové produkty a platební karty
        </div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni/online" class="button finance" v-if="showNext"
          >Přejít na další lekci</RouterLink
        >
      </div>
    </div>
  </div>
</template>
