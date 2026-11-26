<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import Highlight from '@/components/Highlight.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faFire,
  faHandcuffs,
  faKitMedical,
  faPhone,
  faTriangleExclamation,
  faTruckMedical,
} from '@fortawesome/free-solid-svg-icons'
import { ref, type Ref } from 'vue'
import { type QuizQuestion, type QuizResult } from '@/models/models'
import img1 from '@/assets/health/prvni-pomoc/img1.jpg'
import img2 from '@/assets/health/prvni-pomoc/img2.png'
import img3 from '@/assets/health/prvni-pomoc/img3.png'

const introChoice: Ref<number | null> = ref(null)
const introCorrectIndex = 1

const introExplanation =
  'První pomoc nezačíná příjezdem zdravotnické záchranné služby. Začíná člověkem, který je na místě a správně zareaguje.'

const introAnswers = [
  'Všichni potřebují lékaře.',
  'Ve všech situacích může pomoci člověk, který je poblíž.',
  'Ve všech situacích je nutné volat 155.',
  'Ve všech situacích je potřeba nemocnice.',
]

const emergencyNumbers = [
  {
    number: '150',
    title: 'Hasiči',
    icon: faFire,
    mnemonic:
      '0 na konci si můžeme zapamatovat jako například rybník, ze kterého berou hasiči vodu, pro hašení požárů nebo jako hasičskou hadici.',
  },
  {
    number: '155',
    title: 'Záchranná služba',
    icon: faTruckMedical,
    mnemonic:
      '5 na konci telefonního čísla si můžeme zapamatovat například jako vozíček pro poraněného člověka.',
  },
  {
    number: '158',
    title: 'Policie',
    icon: faHandcuffs,
    mnemonic:
      '8 na konci telefonního čísla si můžeme zapamatovat jako pouta. Policie chytá zloděje a na ruce jim přikládá pouta.',
  },
  {
    number: '112',
    title: 'Evropské tísňové volání',
    icon: faTriangleExclamation,
    mnemonic:
      'Evropské číslo tísňového volání. Můžete přivolat všechny složky najednou. Funguje ve všech státech Evropské unie, zdarma, bez SIM, bez kreditu. Operátor Vás přepojí na vhodnou linku. Vhodné, když potřebujeme více záchranných složek.',
  },
]

const otherNumbers = [
  { number: '156', title: 'Městská policie' },
  { number: '1210', title: 'Horská služba' },
  { number: '116 111', title: 'Linka bezpečí pro děti' },
]

const tfQuiz: QuizQuestion[] = [
  {
    question: 'Je pravda, že se máme zastavit před každým úkonem na 10 minut?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      '10 minut je příliš dlouhá doba, pravidlo je 10 sekund. Čas je jen příklad, ale za 10 minut už může být opravdu pozdě.',
  },
  {
    question: 'Je bezpečné vystoupit z auta při nehodě směrem do vozovky?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Hrozí sražení projíždějícím autem.',
  },
  {
    question:
      'Patří mezi povinné vybavení auta lékárnička, reflexní vesta a výstražný trojúhelník?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Jsou to základní bezpečnostní prvky vyžadované zákonem.',
  },
  {
    question: 'V autě není vhodné mít i hasicí přístroj nebo čelovku?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      'Ve tmě čelovka výrazně zvyšuje viditelnost i bezpečnost, hasicí přístroj nám může v provozu též velice pomoci.',
  },
  {
    question: 'Při požáru je lepší držet se narovnaný co nejvýše kvůli menšímu množství kouře?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Držíme se co nejvíce u země, protože u země je méně kouře.',
  },
  {
    question: 'Je bezpečné otevírat dveře, které jsou horké na dotek?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Za dveřmi může být oheň a prudký závan plamenů.',
  },
  {
    question: 'Při úniku toxických látek je správné co nejrychleji opustit kontaminovaný prostor?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Minimalizuje se doba vystavení škodlivinám.',
  },
  {
    question: 'Trojúhelník u autonehody pokládám 10 metrů od auta vždy?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      'Pokládáme minimálně 50 m, na dálnici 100 m, od nehody. Pokud je na místě události zatáčka, dáváme na její začátek.',
  },
  {
    question: 'Při tonutí je ideální zachraňovat bez vstupu do vody, pokud to jde?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Snižuje to riziko, že tě tonoucí stáhne pod hladinu.',
  },
  {
    question: 'Může PET lahev posloužit jako improvizovaná pomůcka pro tonoucího?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Plave a může krátkodobě nahradit záchrannou pomůcku.',
  },
  {
    question:
      'Při úrazu elektrickým proudem se postiženého můžeme dotknout, i když není jisté, zda je proud vypnutý?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Hrozí, že se proud přenese i na nás.',
  },
  {
    question:
      'Kontakt s elektřinou lze přerušit nevodivým předmětem, například suchou násadou od koštěte?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Dřevo nebo plast nevedou proud a jsou bezpečné.',
  },
]

const tfResults: QuizResult[] = [
  {
    text: 'První pomoc znáte lépe, než si myslíte. Každá správná odpověď může jednou pomoci zachránit život.',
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
          { name: 'Základní informace o první pomoci', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Základní informace o první pomoci<br />
          <span class="text-lg"
            >Co je první pomoc, proč je důležitá a jak se zachovat v krizové situaci</span
          >
        </h1>

        <p>
          Zkuste se nejdříve zamyslet, kdy jste se s první pomocí ve svém životě setkali. Podívejte
          se na jednotlivé situace na obrázku. Zamyslete se nad tím, co mají všechny obrázky
          společné a označte správnou odpověď:
        </p>

        <img-lightbox :src="img1" alt="Situace vyžadující první pomoc" />

        <div class="flex flex-col gap-2">
          <button
            v-for="(answer, i) in introAnswers"
            :key="i"
            @click="introChoice = i"
            :disabled="introChoice != null"
            class="button health grow"
            :class="[
              introChoice != null && i === introCorrectIndex ? 'correct' : '',
              introChoice != null && i === introChoice && i !== introCorrectIndex
                ? 'incorrect'
                : '',
            ]"
          >
            {{ answer }}
          </button>
        </div>
        <Highlight v-if="introChoice != null" class="font-semibold text-xl mx-auto">
          {{ introExplanation }}
        </Highlight>

        <h2>Co tedy představuje první pomoc?</h2>
        <p>
          Schopnost poskytnout první pomoc patří k základním dovednostem každého člověka. Včasná a
          správná reakce může zachránit život, zmírnit následky úrazu nebo náhlého onemocnění a
          zabránit dalším komplikacím do příjezdu zdravotnické záchranné služby. Poskytnutí první
          pomoci nevyžaduje zdravotnické vzdělání – důležité je jednat klidně, bezpečně a přiměřeně
          svým schopnostem.
        </p>

        <h2>Základní pravidla první pomoci a důležitá čísla</h2>
        <p>
          Integrovaný záchranný systém České republiky používá speciální tísňová telefonní čísla, na
          která mohou lidé volat v případě mimořádné události.
        </p>
        <div class="term-grid health">
          <div v-for="item in emergencyNumbers" :key="item.number">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white"
                :icon="item.icon"
                aria-hidden="true"
              />
              <span>{{ item.title }}</span>
            </div>
            <div class="text-3xl font-bold text-health-600 my-2 flex items-center gap-2">
              <font-awesome-icon :icon="faPhone" class="text-health-400" />
              {{ item.number }}
            </div>
            <div>{{ item.mnemonic }}</div>
          </div>
        </div>

        <h3>Další důležitá telefonní čísla</h3>
        <div class="term-grid health">
          <div v-for="item in otherNumbers" :key="item.number">
            <div>{{ item.title }}</div>
            <div class="text-2xl font-bold text-health-600 my-1">{{ item.number }}</div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img-lightbox :src="img2" alt="Tísňová telefonní čísla" />
          <img-lightbox :src="img3" alt="První pomoc" />
        </div>

        <h2>Zkuste si, jak první pomoc znáte</h2>
        <sequential-quiz shuffle-answers :questions="tfQuiz" :results="tfResults" />

        <highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon :icon="faKitMedical" class="text-3xl text-health-500 shrink-0" />
            <div>
              Nezapomeňte: první pomoc začíná člověkem, který je na místě a správně zareaguje. Klid,
              bezpečnost a přiměřenost svým schopnostem jsou klíčem k tomu, aby první pomoc pomohla.
            </div>
          </div>
        </highlight>
      </div>
    </div>
  </div>
</template>
