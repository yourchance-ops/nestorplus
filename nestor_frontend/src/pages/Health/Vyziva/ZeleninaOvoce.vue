<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType, type QuizQuestion, type QuizResult } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCarrot,
  faLightbulb,
  faCheckCircle,
  faTimesCircle,
} from '@fortawesome/free-solid-svg-icons'

const trueFalseQuestions: QuizQuestion[] = [
  {
    question:
      'Zelenina dodává vitamíny, minerální látky, antioxidanty a vlákninu, přitom má málo energie.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Jedna porce zeleniny jsou přibližně dvě plné dlaně.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
  },
  {
    question: 'Poměr zeleniny k ovoci má být 2:1 ve prospěch zeleniny.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
  {
    question: 'Když se hůř žvýká, je lepší zeleninu úplně vynechat.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
  },
  {
    question: 'Džusy, mošty a smoothie mohou být významným zdrojem jednoduchých cukrů.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
  },
]

const trueFalseResults: QuizResult[] = [
  {
    text: 'Zkuste si znovu projít materiály a opakovat kvíz.',
    threshold: 0,
  },
  {
    text: 'Dobré! Většinu toho, co se týká zeleniny a ovoce, už znáte.',
    threshold: 3,
  },
  {
    text: 'Výborně! V zelenině a ovoci se vyznáte skvěle.',
    threshold: 5,
  },
]

const missingWords = [
  '400',
  '250',
  'Ovoce',
  'dvou porcí',
  'dusit nebo vařit v páře',
  'polévky',
  'přírodní látky',
]
const spans = [
  new TextDragSpan('Doporučené množství zeleniny je ideálně', TextDragSpanType.FLOW),
  new TextDragSpan('g denně (často stačí i okolo', TextDragSpanType.FLOW),
  new TextDragSpan('g).\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    'by mělo tvořit zhruba 200 g denně a ideálně rozdělit do',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.\nPři problémech se žvýkáním pomůže zeleninu', TextDragSpanType.FLOW),
  new TextDragSpan('nebo připravit krémové', TextDragSpanType.FLOW),
  new TextDragSpan('.\nBarevná zelenina obsahuje různé', TextDragSpanType.FLOW),
  new TextDragSpan('(např. karotenoidy), které působí jako antioxidanty.', TextDragSpanType.FLOW),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Výživa', to: '/zdravotni/vyziva' },
          { name: 'Zelenina a ovoce', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faCarrot" />
          Zelenina a ovoce - energie, imunita a trávení
        </h1>
        <h2>Jaký je význam zeleniny a ovoce ve vyšším věku?</h2>
        <p>
          Zelenina a ovoce hrají ve věku 65+ zásadní roli, protože dodávají tělu vitamíny, minerální
          látky, antioxidanty a vlákninu při minimálním energetickém zatížení.
        </p>
        <p>
          Zelenina je důležitá zejména pro prevenci zácpy, která je u seniorů častá v důsledku
          zpomaleného trávení a nižšího příjmu tekutin. Díky obsahu draslíku a vlákniny přispívá ke
          zdraví srdce a cév a pomáhá udržovat krevní tlak i hladinu cholesterolu. Zelenina rovněž
          podporuje imunitní systém, jehož funkce se s přibývajícím věkem přirozeně oslabuje.
        </p>
        <p>
          Ovoce je cenným zdrojem vitamínu C, antioxidantů a vody a poskytuje rychle dostupnou
          energii. Vzhledem k vyššímu obsahu přirozených cukrů by však mělo tvořit menší část příjmu
          než zelenina, ideálně v poměru 2 : 1 ve prospěch zeleniny.
        </p>

        <Highlight>
          <h2><font-awesome-icon class="text-health-500 mr-2" :icon="faLightbulb" />Víte, že?</h2>
          <p>
            Pravidelná konzumace ovoce a zeleniny může přispívat ke snížení rizika
            kardiovaskulárních onemocnění.
          </p>
          <p>
            Při potížích se žvýkáním je vhodné volit tepelně upravenou zeleninu, pyré nebo kompoty,
            které jsou lépe stravitelné.
          </p>
          <p>
            Zelenina a ovoce představují jednoduchý a účinný způsob, jak ve vyšším věku podpořit
            vitalitu, imunitu a celkovou kvalitu života.
          </p>
        </Highlight>

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faCheckCircle" />
          Pravda nebo nepravda?
        </h2>
        <SequentialQuiz
          shuffle-answers
          :questions="trueFalseQuestions"
          :results="trueFalseResults"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faTimesCircle" />
          Doplňování slov do textu
        </h2>
        <TextDragActivity
          activity-id="health-zelenina-ovoce-doplnovani"
          :text-spans="spans"
          :missing-words="missingWords"
        />
      </div>
    </div>
  </div>
</template>
