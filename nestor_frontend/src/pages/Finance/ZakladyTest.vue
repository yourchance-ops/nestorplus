<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co je běžný účet?',
    answers: [
      { text: 'Účet na investování', isCorrect: false },
      { text: 'Účet na každodenní placení', isCorrect: true },
      { text: 'Účet jen pro spoření', isCorrect: false },
    ],
  },
  {
    question: 'K čemu slouží spořicí účet?',
    answers: [
      { text: 'Na rezervu a peníze stranou', isCorrect: true },
      { text: 'Jen na výběry z bankomatu', isCorrect: false },
      { text: 'Na splácení půjček', isCorrect: false },
    ],
  },
  {
    question: 'Můžu peníze z termínovaného vkladu vybrat kdykoli bez sankce?',
    answers: [
      { text: 'Ano', isCorrect: false },
      { text: 'Ne', isCorrect: true },
    ],
  },
  {
    question: 'Jsou investice do cenných papírů úplně bez rizika?',
    answers: [
      { text: 'Ano', isCorrect: false },
      { text: 'Ne', isCorrect: true },
    ],
  },
  {
    question: 'Je dobré podepsat smlouvu hned na první schůzce?',
    answers: [
      { text: 'Ano', isCorrect: false },
      { text: 'Ne', isCorrect: true },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte základům financí a můžete se pustit do další lekce.',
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
          { name: 'Základy financí', to: '/financni/zaklady' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">Závěrečný test - Základy financí</div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni/planovani" class="button finance" v-if="showNext"
          >Přejít na další lekci</RouterLink
        >
      </div>
    </div>
  </div>
</template>
