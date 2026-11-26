<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co je výnos?',
    answers: [
      { text: 'Poplatek za investici', isCorrect: false },
      { text: 'Kolik vydělám na investici', isCorrect: true },
      { text: 'Riziko investice', isCorrect: false },
    ],
  },
  {
    question: 'Co znamená diverzifikace?',
    answers: [
      { text: 'Dát peníze na jedno místo', isCorrect: false },
      { text: 'Rozložit peníze na více míst', isCorrect: true },
      { text: 'Utratit všechny peníze', isCorrect: false },
    ],
  },
  {
    question: 'Je investice úplně bez rizika?',
    answers: [
      { text: 'Jen někdy', isCorrect: false },
      { text: 'Ano', isCorrect: false },
      { text: 'Ne', isCorrect: true },
    ],
  },
  {
    question: 'Co je důležité pro seniory z hlediska zhodnocení úspor?',
    answers: [
      { text: 'Nízké riziko', isCorrect: true },
      { text: 'Vysoký výnos', isCorrect: false },
      { text: 'Rychlé zbohatnutí', isCorrect: false },
    ],
  },
  {
    question: 'Kdo nabízí „zaručený výdělek“?',
    answers: [
      { text: 'Poradce', isCorrect: false },
      { text: 'Banka', isCorrect: false },
      { text: 'Podvodník', isCorrect: true },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte investicím a zhodnocení úspor a můžete se pustit do další lekce.',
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
          { name: 'Investice a zhodnocení úspor', to: '/financni/investice' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">Závěrečný test - Investice a zhodnocení úspor</div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni/krizove-situace" class="button finance" v-if="showNext"
          >Přejít na další lekci</RouterLink
        >
      </div>
    </div>
  </div>
</template>
