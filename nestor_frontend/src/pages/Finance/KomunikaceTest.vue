<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult } from '@/models/models'
import { ref } from 'vue'

const showNext = ref(false)

const quiz: QuizQuestion[] = [
  {
    question: 'Co je hlavní výhoda mobilního bankovnictví?',
    answers: [
      { text: 'Mohu přes ní prodat mobil', isCorrect: false },
      { text: 'Mám přehled a mohu platit odkudkoliv', isCorrect: true },
      { text: 'Banka mi dá za aplikaci prémii', isCorrect: false },
    ],
  },
  {
    question: 'Jak potvrdím platbu v aplikaci?',
    answers: [
      { text: 'Telefonátem', isCorrect: false },
      { text: 'Kódem nebo otiskem prstu', isCorrect: true },
      { text: 'Papírovým formulářem', isCorrect: false },
    ],
  },
  {
    question: 'K čemu slouží bankovní chatbot?',
    answers: [
      { text: 'K posílání reklamy', isCorrect: false },
      { text: 'K rychlé pomoci a odpovědím', isCorrect: true },
      { text: 'K vybírání peněz', isCorrect: false },
    ],
  },
  {
    question: 'Co mohu řešit přes e-government?',
    answers: [
      { text: 'Pouze daně', isCorrect: false },
      { text: 'Nic, získám jen informace a na úřad musím osobně', isCorrect: false },
      { text: 'Různé úřední záležitosti online', isCorrect: true },
    ],
  },
  {
    question: 'Co udělám, když si v aplikaci nevím rady?',
    answers: [
      { text: 'Nic', isCorrect: false },
      { text: 'Zavřu aplikaci', isCorrect: false },
      { text: 'Použiji nápovědu nebo kontaktuji banku', isCorrect: true },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: 'Ještě to není ideální! Zkuste si znovu projít materiály a spusťte si test znovu.',
    threshold: 0,
  },
  {
    text: 'Výborně! Rozumíte moderním finančním a komunikačním prostředkům a můžete se pustit do další lekce.',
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
          { name: 'Moderní finanční a komunikační prostředky', to: '/financni/online' },
          { name: 'Závěrečný test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-finance-700 text-2xl">
          Závěrečný test - Moderní finanční a komunikační prostředky
        </div>
        <SequentialQuiz @complete="onComplete" :questions="quiz" :results="results" />
        <RouterLink to="/financni/bezpecnost" class="button finance" v-if="showNext"
          >Přejít na další lekci</RouterLink
        >
      </div>
    </div>
  </div>
</template>
