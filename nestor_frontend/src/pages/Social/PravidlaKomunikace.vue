<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Crossword from '@/components/Crossword.vue'
import Highlight from '@/components/Highlight.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import WordMatchActivity from '@/components/WordMatchActivity.vue'
import WordSearch from '@/components/WordSearch.vue'
import { type QuizQuestion, type QuizResult, WordMatchPair } from '@/models/models'
import { faVideoCamera } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import pravidlaKomunikace from '@/assets/social/pravidla-komunikace/pravidla-komunikace.mp4'

const osmismerkaWords = [
  'KOMUNIKACE',
  'CÍL',
  'MOTIVACE',
  'DŮVĚRA',
  'UPŘÍMNOST',
  'POTŘEBY',
  'POCITY',
  'NASLOUCHAT',
  'KLID',
  'ÚSMĚV',
  'TÓN',
]

const quizQuestions: QuizQuestion[] = [
  {
    question: 'Dobrá komunikace stojí podle textu na:',
    answers: [
      { text: 'empatii, zkušenosti a autoritě', isCorrect: false },
      { text: 'cíli, motivaci a důvěryhodnosti', isCorrect: true },
      { text: 'informacích, emocích a vztazích', isCorrect: false },
    ],
    explanation:
      'Dobrá komunikace stojí na třech pilířích: mít jasný cíl, umět motivovat druhého a působit důvěryhodně.',
  },
  {
    question: 'Který z následujících cílů je formulován správně?',
    answers: [
      { text: '„Chci, aby mi někdo někdy pomohl.“', isCorrect: false },
      { text: '„Chci se domluvit, aby mi vnuk pomohl s nákupem.“', isCorrect: true },
      { text: '„Bylo by fajn, kdyby mi někdo pomohl.“', isCorrect: false },
    ],
    explanation:
      'Cíl má být jasný, reálný, smysluplný a časově ohraničený. V textu je příklad domluvy s vnukem, aby zítra pomohl s nákupem.',
  },
  {
    question: 'Vnitřní motivace znamená, že:',
    answers: [
      { text: 'děláme něco kvůli odměně', isCorrect: false },
      { text: 'děláme něco proto, že musíme', isCorrect: false },
      { text: 'děláme něco proto, že sami chceme', isCorrect: true },
    ],
    explanation:
      'Při vnitřní motivaci děláme něco proto, že sami chceme, máme radost nebo smysl v tom, co děláme.',
  },
  {
    question: 'Důvěru v komunikaci NEposiluje:',
    answers: [
      { text: 'klidný tón hlasu', isCorrect: false },
      { text: 'vyhýbání se očnímu kontaktu', isCorrect: true },
      { text: 'upřímnost', isCorrect: false },
    ],
    explanation:
      'Důvěru budujeme upřímností, klidným tónem hlasu a řečí těla, například úsměvem a pohledem do očí.',
  },
]

const quizResults: QuizResult[] = [
  {
    text: 'Zkuste si znovu projít pravidla komunikace v textu a opakovat kvíz.',
    threshold: 0,
  },
  {
    text: 'Výborně! Znáte pravidla dobré komunikace.',
    threshold: 4,
  },
]

const trueFalseQuestions: QuizQuestion[] = [
  {
    question: 'Cíl v komunikaci nemusí být časově ohraničený.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Cíl má být časově ohraničený: kdy to má být hotové?',
  },
  {
    question: 'Motivace druhého souvisí s jeho potřebami a pocity.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation:
      'Aby nám druzí naslouchali, komunikovali s námi a spolupracovali, musíme myslet i na jejich potřeby a pocity.',
  },
  {
    question: 'Vnější motivace je silnější než vnitřní v každé situaci.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      'Vnější motivace vychází z povinnosti či dohody, vnitřní z vlastní chuti, radosti nebo smyslu. Nelze říci, že vnější motivace je silnější v každé situaci.',
  },
  {
    question: 'Řeč těla má vliv na důvěryhodnost mluvčího.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation:
      'Důvěru budujeme i řečí těla: úsměvem, pohledem do očí a přátelským postojem.',
  },
]

const matchPairs = [
  new WordMatchPair('CÍL', 'co chci sdělit'),
  new WordMatchPair('VNĚJŠÍ MOTIVACE', 'povinnost, dohoda'),
  new WordMatchPair('VNITŘNÍ MOTIVACE', 'radost, chuť'),
  new WordMatchPair('DŮVĚRYHODNOST', 'upřímnost, klidný hlas, řeč těla'),
]

const crosswordWords = [
  {
    word: 'CÍL',
    description: 'Jak nazýváme to, co chceme druhému sdělit?',
    offset: 0,
  },
  {
    word: 'DŮVĚRA',
    description: 'Pokud druhému věříme, říkáme, že mezi námi je …',
    offset: 0,
  },
  {
    word: 'VNITŘNÍ',
    description: 'Když něco děláme rádi a dobrovolně, jde o motivaci …',
    offset: 0,
  },
  {
    word: 'UPŘÍMNOST',
    description: 'Jak nazýváme mluvení pravdivě a otevřeně?',
    offset: 0,
  },
  {
    word: 'NASLOUCHAT',
    description: 'Co bychom měli dělat, když s námi někdo mluví?',
    offset: 0,
  },
  {
    word: 'ŘEČTĚLA',
    description: 'Co kromě slov hodně ovlivňuje komunikaci (úsměv, pohled, postoj)?',
    offset: 0,
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Pravidla komunikace', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="flex flex-col gap-2">
        <h1 class="font-semibold">
          Komunikujeme podle pravidel<br />
          <span class="text-lg"
            >Jaká pravidla můžeme nacházet ve vzájemné komunikaci s druhými?</span
          >
        </h1>
        <p>
          Dobrá komunikace stojí na třech pilířích -
          <b>mít jasný cíl, umět motivovat druhého a působit důvěryhodně.</b>
        </p>

        <ol id="tip-list">
          <li>
            <h3 class="text-center my-1">1</h3>
            <p>
              Když s někým mluvíme, je dobré vědět, <b>co vlastně chceme říct a proč.</b> Teprve
              podle toho volíme, jakým způsobem to řekneme.
            </p>
            <ul class="list-disc ml-4 grow">
              <li>Cíl by měl být jasný: <b>Co chci sdělit?</b></li>
              <li>Reálný: <b>Je to uskutečnitelné?</b></li>
              <li>Smysluplný: <b>Proč to říkám?</b></li>
              <li>Časově ohraničený: <b>Kdy to má být hotové?</b></li>
            </ul>
            <Highlight
              ><b class="text-social-500">Příklad:</b> „Chci se domluvit s vnukem, aby mi zítra
              pomohl s nákupem.“</Highlight
            >
          </li>
          <li>
            <h3 class="text-center my-1">2</h3>
            <p>
              Aby nám druzí naslouchali, komunikovali s námi a spolupracovali, musíme myslet i na
              <b>jejich potřeby a pocity.</b>
            </p>
            <ul class="list-disc ml-4 grow">
              <li>
                <b>Vnější motivace</b> - děláme něco proto, že musíme (předpisy, dohoda, povinnost).
              </li>
              <li>
                <b>Vnitřní motivace</b> - děláme něco proto, že sami chceme, máme radost nebo smysl
                v tom, co děláme.
              </li>
            </ul>
            <Highlight
              ><b class="text-social-500">Příklad:</b> Pokud vnuk cítí, že mu babička důvěřuje a je
              rád, že jí pomáhá, má chuť to udělat sám od sebe – nejen proto, že „musí“.</Highlight
            >
          </li>
          <li>
            <h3 class="text-center my-1">3</h3>
            <p>
              Komunikace funguje tehdy, když je mezi lidmi důvěra. Pokud nám druhý věří, snáz přijme
              náš názor.
            </p>
            <span>Důvěru budujeme:</span>
            <ul class="list-disc ml-4 grow">
              <li>upřímností</li>
              <li>klidným tónem hlasu</li>
              <li>řečí těla (úsměv, pohled do očí, přátelský postoj)</li>
            </ul>
            <Highlight
              ><b class="text-social-500">Příklad:</b> Když mluvíme s lékařem, důvěřujeme mu,
              protože působí klidně, rozumí nám a vysvětluje srozumitelně.</Highlight
            >
          </li>
        </ol>
        <h2>
          <font-awesome-icon class="text-social-500" :icon="faVideoCamera"></font-awesome-icon>
          VIDEO: Komunikujeme podle pravidel
        </h2>
        <VideoWithTelemetry video-id="pravidla-komunikace" :src="pravidlaKomunikace" />
        <h2>Osmisměrka: Komunikujeme podle pravidel</h2>
        <p>Najděte 11 slov, která souvisejí s dobrou komunikací.</p>
        <p class="text-sm text-gray-500 md:hidden">
          Osmisměrka je určena pro počítač s myší — na mobilu ji lze těžko ovládat.
        </p>
        <div class="hidden md:block">
          <WordSearch
            :words="osmismerkaWords"
            quiz-name="social-pravidla-komunikace-osmismerka"
          />
        </div>
        <h2>Kvíz: Komunikujeme podle pravidel</h2>
        <SequentialQuiz
          :questions="quizQuestions"
          :results="quizResults"
          quiz-name="social-pravidla-komunikace-kviz"
        />
        <h2>Pravda, nebo nepravda?</h2>
        <SequentialQuiz
          :questions="trueFalseQuestions"
          :results="quizResults"
          quiz-name="social-pravidla-komunikace-pravda-nepravda"
        />
        <h2>Spojování pojmů</h2>
        <WordMatchActivity
          activity-id="social-pravidla-komunikace-prirazovani"
          :pairs="matchPairs"
        />
        <h2>Křížovka – JAK SI DOBŘE ROZUMĚT</h2>
        <p>Odpovědi pište s diakritikou, bez mezer.</p>
        <div class="overflow-x-auto">
          <Crossword activity-id="social-pravidla-komunikace-krizovka" :words="crosswordWords" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
#tip-list {
  @apply grid md:grid-cols-3 gap-2;

  & > li {
    @apply h-full flex flex-col;

    & > img {
      @apply border-none;
      max-height: 50vh;
    }
  }

  & > :first-child {
    @apply md:rounded-l-3xl;
  }
  & > :last-child {
    @apply md:rounded-r-3xl;
  }

  & > :first-child {
    @apply max-md:rounded-t-3xl;
  }

  & > :last-child {
    @apply max-md:rounded-b-3xl;
  }

  & > li {
    @apply border rounded-lg border-social-300 p-6 bg-white shadow-sm list-inside;

    &::marker {
      @apply text-3xl font-bold text-social-600;
    }
  }
}
</style>
