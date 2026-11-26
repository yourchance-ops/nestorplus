<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co je phishing?',
    answers: [
      { text: 'Bezpečný e-mail', isCorrect: false },
      { text: 'Podvodná zpráva', isCorrect: true },
      { text: 'Reklama', isCorrect: false },
    ],
  },
  {
    question: 'Co nikdy neříkám po telefonu?',
    answers: [
      { text: 'Jméno', isCorrect: false },
      { text: 'PIN a heslo', isCorrect: true },
      { text: 'Město', isCorrect: false },
    ],
  },
  {
    question: 'Co udělám při podezřelé SMS?',
    answers: [
      { text: 'Kliknu', isCorrect: false },
      { text: 'Odpovím', isCorrect: false },
      { text: 'Ignoruji a smažu', isCorrect: true },
    ],
  },
  {
    question: 'Jaké heslo je nejlepší?',
    answers: [
      { text: '1234', isCorrect: false },
      { text: 'Datum narození', isCorrect: false },
      { text: 'Kombinace písmen a čísel', isCorrect: true },
    ],
  },
  {
    question: 'Co udělám, když si nejsem jistý?',
    answers: [
      { text: 'Pošlu peníze', isCorrect: false },
      { text: 'Zavolám do banky nebo rodině', isCorrect: true },
      { text: 'Kliknu', isCorrect: false },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte bezpečnosti v oblasti financí a můžete se pustit do další lekce.',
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
          { name: 'Bezpečnost v oblasti financí', to: '/financni/bezpecnost' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">Závěrečný test - Bezpečnost v oblasti financí</div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni/investice" class="button finance" v-if="showNext"
          >Přejít na další lekci</RouterLink
        >
      </div>
    </div>
  </div>
</template>
