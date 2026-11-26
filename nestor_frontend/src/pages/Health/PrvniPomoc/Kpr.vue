<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import Highlight from '@/components/Highlight.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBolt,
  faClock,
  faHand,
  faHeartPulse,
  faLungs,
  faPhone,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons'
import { type QuizQuestion, type QuizResult } from '@/models/models'
import kpr00 from '@/assets/health/prvni-pomoc/kpr-00.png'
import kpr01 from '@/assets/health/prvni-pomoc/kpr-01.png'
import kpr02 from '@/assets/health/prvni-pomoc/kpr-02.png'
import kpr03 from '@/assets/health/prvni-pomoc/kpr-03.png'
import kpr04 from '@/assets/health/prvni-pomoc/kpr-04.png'
import kpr05 from '@/assets/health/prvni-pomoc/kpr-05.png'
import kpr06 from '@/assets/health/prvni-pomoc/kpr-06.png'
import kpr07 from '@/assets/health/prvni-pomoc/kpr-07.png'
import kpr08 from '@/assets/health/prvni-pomoc/kpr-08.png'
import kpr09 from '@/assets/health/prvni-pomoc/kpr-09.png'

const summarySteps = [
  { text: 'Zkontroluj bezpečí.', icon: faShieldHalved },
  { text: 'Oslov a zatřes rameny.', icon: faHand },
  { text: 'Zkontroluj dýchání.', icon: faLungs },
  { text: 'Zavolej 155 nebo 112.', icon: faPhone },
  { text: 'Zahaj masáž srdce.', icon: faHeartPulse },
  { text: 'Použij AED, pokud je dostupné.', icon: faBolt },
  { text: 'Pokračuj až do příjezdu pomoci.', icon: faClock },
]

const quiz: QuizQuestion[] = [
  {
    question: 'Co uděláte?',
    answers: [
      { text: '„Půjdu dál, není to moje věc.“', isCorrect: false },
      { text: '„Zavolám záchranku.“', isCorrect: false },
      { text: '„Půjdu člověka oslovit a zjistit, co se stalo.“', isCorrect: true },
    ],
    explanation:
      'Nejdříve se přesvědčíme, že je místo bezpečné pro zachránce. Poté člověka oslovíme a zjistíme, zda reaguje.',
    image: kpr00,
  },
  {
    question: 'Jak zkontrolujete stav člověka?',
    answers: [
      { text: '„Pozdravím a potichu se zeptám, zda mě slyší.“', isCorrect: false },
      { text: '„Budu hledat zrcátko nebo peříčko, abych zjistil, zda dýchá.“', isCorrect: false },
      { text: '„Nahlas ho oslovím a jemně zatřesu rameny, zda reaguje.“', isCorrect: true },
    ],
    explanation:
      'Člověka hlasitě oslovíme a jemně zatřeseme rameny. Sledujeme, zda reaguje pohybem, otevřením očí nebo řečí.',
    image: kpr01,
  },
  {
    question: 'Jaké číslo zavoláte?',
    answers: [
      { text: '155', isCorrect: true },
      { text: '158', isCorrect: false },
      { text: '112', isCorrect: true },
    ],
    explanation: 'Voláme zdravotnickou záchrannou službu na číslo 155 nebo tísňovou linku 112.',
    image: kpr02,
  },
  {
    question: 'Co řeknete do telefonu?',
    answers: [
      { text: '„Je tady člověk na zemi, nevím, co mu je, rychle přijeďte.“', isCorrect: false },
      { text: '„Jsem vedle knihkupectví, spěchám, tak sem někoho pošlete.“', isCorrect: false },
      {
        text: '„Řeknu přesné místo, co se stalo, zda člověk reaguje a jestli dýchá.“',
        isCorrect: true,
      },
    ],
    explanation:
      'Je důležité klidně sdělit: přesné místo, co se stalo, zda člověk reaguje, zda dýchá, své telefonní číslo.',
    image: kpr03,
  },
  {
    question: 'Jak správně zjistíte, zda člověk dýchá?',
    answers: [
      { text: '„Přiložím ucho k ústům a sleduji hrudník maximálně 10 sekund.“', isCorrect: true },
      { text: '„Budu čekat několik minut, zda se pohne.“', isCorrect: false },
      { text: '„Poliji ho vodou.“', isCorrect: false },
    ],
    explanation:
      'Zakloním hlavu, přiblížím tvář k ústům postiženého a současně sleduji pohyb hrudníku nejdéle 10 sekund.',
    image: kpr04,
  },
  {
    question: 'Co uděláte dál?',
    answers: [
      { text: '„Počkám na záchranku.“', isCorrect: false },
      { text: '„Začnu stlačovat hrudník.“', isCorrect: true },
      { text: '„Posadím člověka.“', isCorrect: false },
    ],
    explanation: 'Pokud člověk normálně nedýchá, ihned zahájíme resuscitaci.',
    image: kpr05,
  },
  {
    question: 'Kam položíte ruce při masáži srdce?',
    answers: [
      { text: '„Na břicho.“', isCorrect: false },
      { text: '„Doprostřed hrudníku.“', isCorrect: true },
      { text: '„Na krk.“', isCorrect: false },
    ],
    explanation: 'Dlaně položíme doprostřed hrudníku a stlačujeme silně a rychle.',
    image: kpr06,
  },
  {
    question: 'Jak rychle stlačujete hrudník?',
    answers: [
      { text: '„Pomalu.“', isCorrect: false },
      { text: '„100–120 stlačení za minutu.“', isCorrect: true },
      { text: '„Jen občas.“', isCorrect: false },
    ],
    explanation: 'Hrudník stlačujeme asi 100–120× za minutu do hloubky přibližně 5–6 cm.',
    image: kpr07,
  },
  {
    question: 'Co je AED?',
    answers: [
      { text: '„Automatický externí defibrilátor.“', isCorrect: true },
      { text: '„Přístroj na měření tlaku.“', isCorrect: false },
      { text: '„Kyslíková maska.“', isCorrect: false },
    ],
    explanation:
      'AED pomáhá obnovit činnost srdce. Přístroj mluví a navádí zachránce krok za krokem. Nebojte se ho použít – přístroj sám pozná, zda je výboj potřeba.',
    image: kpr08,
  },
  {
    question: 'Kdy ukončíte resuscitaci?',
    answers: [
      { text: '„Když přijede záchranná služba.“', isCorrect: true },
      { text: '„Po jedné minutě.“', isCorrect: false },
      { text: '„Když mě někdo natáčí.“', isCorrect: false },
    ],
    explanation:
      'Resuscitaci ukončujeme až po příjezdu záchranné služby nebo pokud člověk začne normálně dýchat.',
    image: kpr09,
  },
]

const results: QuizResult[] = [
  {
    text: 'Výborně! Znáte správný postup kardiopulmonální resuscitace. Nezapomeňte: klid, rychlost a správná technika mohou zachránit život.',
    threshold: 0,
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
          { name: 'První pomoc', to: '/zdravotni/prvni-pomoc' },
          { name: 'Kardiopulmonální resuscitace', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          První pomoc – Kardiopulmonální resuscitace<br />
          <span class="text-lg"
            >Jak rozpoznat zástavu oběhu, zavolat záchrannou službu a zahájit resuscitaci</span
          >
        </h1>

        <p>
          Nikdy nevíme, kdy se můžeme stát svědkem situace, kdy někomu přestane bít srdce. Právě
          první minuty jsou rozhodující. Nemusíte být zdravotník – stačí zachovat klid, přivolat
          pomoc a udělat několik jednoduchých kroků. Proto se krok za krokem podíváme, jak správně
          rozpoznat zástavu oběhu, zavolat záchrannou službu a zahájit resuscitaci. I vaše pomoc
          může někomu zachránit život.
        </p>

        <h2>Projděte si situaci krok za krokem</h2>
        <sequential-quiz shuffle-answers :questions="quiz" :results="results" />

        <h2>Závěrečné shrnutí</h2>
        <div class="term-grid health">
          <div v-for="(step, i) in summarySteps" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white"
                :icon="step.icon"
                aria-hidden="true"
              />
              <span>{{ step.text }}</span>
            </div>
          </div>
        </div>

        <highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon :icon="faHeartPulse" class="text-3xl text-health-500 shrink-0" />
            <div>
              Nezapomeňte: první minuty jsou rozhodující. Klid, rychlost a správná technika mohou
              zachránit život. Resuscitaci ukončete až po příjezdu záchranné služby nebo když člověk
              začne normálně dýchat.
            </div>
          </div>
        </highlight>
      </div>
    </div>
  </div>
</template>
