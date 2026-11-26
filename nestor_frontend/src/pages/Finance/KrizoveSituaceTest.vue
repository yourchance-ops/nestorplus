<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co udělám jako první při podezření na podvod?',
    answers: [
      { text: 'Pošlu peníze', isCorrect: false },
      { text: 'Počkám', isCorrect: false },
      { text: 'Zablokuji kartu a kontaktuji banku', isCorrect: true },
    ],
  },
  {
    question: 'Je dobré podepsat smlouvu hned?',
    answers: [
      { text: 'Dát peníze na jedno místo', isCorrect: false },
      { text: 'Rozložit peníze na více míst', isCorrect: true },
      { text: 'Utratit všechny peníze', isCorrect: false },
    ],
  },
  {
    question: 'Co si mám uložit jako důkaz?',
    answers: [
      { text: 'Jen SMS', isCorrect: false },
      { text: 'Jen e-maily', isCorrect: false },
      { text: 'SMS, e-maily a výpisy', isCorrect: true },
    ],
  },
  {
    question: 'Kam se mohu obrátit o pomoc?',
    answers: [
      { text: 'Na banku, policii i poradny', isCorrect: true },
      { text: 'Jen na banku', isCorrect: false },
      { text: 'Jen na policii', isCorrect: false },
    ],
  },
  {
    question: 'Co nikdy nedělám?',
    answers: [
      { text: 'Kliknu na odkazy', isCorrect: true },
      { text: 'Kontaktuji banku', isCorrect: false },
      { text: 'Ukládám důkazy', isCorrect: false },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte krizovým finančním situacím a jejich řešení.',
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
          { name: 'Krizové finanční situace a jejich řešení', to: '/financni/krizove-situace' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">
          Závěrečný test - Krizové finanční situace a jejich řešení
        </div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni" class="button finance" v-if="showNext"
          >Přejít na rozcestník</RouterLink
        >
      </div>
    </div>
  </div>
</template>
