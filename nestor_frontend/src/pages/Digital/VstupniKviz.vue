<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import { type QuizPointQuestion, NestorCategories, QuizPointAnswer } from '@/models/models'
import { ref } from 'vue'

const answers: QuizPointAnswer[] = [
  { text: 'Nevím, jak to bez pomoci udělat', points: 1 },
  { text: 'S pomocí to zvládnu', points: 2 },
  { text: 'Zvládnu to sám/a, to umím', points: 3 },
  { text: 'Zvládnu to s jistotou, v případě potřeby mohu poradit a pomoct ostatním', points: 4 },
]

const quiz: QuizPointQuestion[] = [
  {
    question:
      'Jak dobře rozumíte tomu, jak na internetu vyhledat potřebnou informaci (například jízdní řád, informaci o léku nebo o úřadu) pomocí vyhledávače jako „Seznam“ nebo „Google“?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak posoudit, zda je nalezená informace na internetu důvěryhodná (například podle toho, kdo ji zveřejnil – úřad, nemocnice, známá organizace apod.)?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak používat e mail – přečíst si ho, odpovědět na něj a případně připojit přílohu (například fotografii nebo dokument)?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak používat chat nebo videohovor (například WhatsApp, Messenger, Skype, Zoom) pro kontakt s rodinou, přáteli nebo lékařem?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak napsat krátký text v počítači nebo v mobilu (například dopis, poznámku, nákupní seznam) a uložit si ho tak, abyste ho později znovu našel/a?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak upravit jednoduchý digitální obsah – například oříznout fotografii, otočit ji, přidat popisek nebo změnit velikost písma v textu?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak si zvolit a používat bezpečné heslo (například aby nebylo příliš jednoduché a nebylo stejné pro všechny služby)?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak rozpoznat podezřelé zprávy nebo e maily (například když někdo žádá o peníze, hesla nebo osobní údaje) a jak na ně nereagovat?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak postupovat při běžném problému s počítačem nebo telefonem (například něco nefunguje) – zkusit restart, zkontrolovat připojení k internetu apod.?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak si najít návod nebo požádat o pomoc, když chcete udělat něco nového v digitálním prostředí (například objednat lístky nebo zaplatit složenku on line)?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak základně ovládat zařízení, které používáte (mobil, tablet, počítač) – zapnout, vypnout, připojit nabíječku, připojit se k internetu přes Wi Fi nebo data?',
    answers: answers,
  },
  {
    question:
      'Jak dobře rozumíte tomu, jak si nainstalovat nebo aktualizovat běžnou aplikaci (například bankovní, dopravní nebo lékařskou aplikaci), případně jak si s tím bezpečně nechat pomoci?',
    answers: answers,
  },
]

const completed = ref(false)
const total = ref(0)

function quizComplete(points: number[]) {
  total.value = points.reduce((s, p) => s + p)
  completed.value = true
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Preventivní vyšetření', to: '/zdravotni/prevence' },
          { name: 'Vstupní test', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-health-700 text-2xl">
          Vstupní test - Jak na tom jsi s digitálním světem?
        </div>
        <PointQuiz
          v-if="!completed"
          @complete="quizComplete"
          :categorySlugOverride="NestorCategories.DIGITAL"
          :questions="quiz"
        />
        <div v-if="completed">Výsledek: {{ total }} bodů</div>
      </div>
    </div>
  </div>
</template>
