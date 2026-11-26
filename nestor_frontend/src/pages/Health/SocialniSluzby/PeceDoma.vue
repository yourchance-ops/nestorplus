<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import {
  TextDragSpan,
  TextDragSpanType,
  type QuizQuestion,
  QuizResult,
  QuizPointQuestion,
  QuizPointAnswer,
} from '@/models/models'
import { ref } from 'vue'
import Crossword from '@/components/Crossword.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import imgO1 from '@/assets/health/socialni-sluzby/o1.png'
import imgO2 from '@/assets/health/socialni-sluzby/o2.png'
import imgO3 from '@/assets/health/socialni-sluzby/o3.png'
import { faLightbulb, faVideoCamera, faCheckSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import peceDoma from '@/assets/health/socialni-sluzby/pece-doma.mp4'

const words = [
  {
    word: 'ODLEHČOVACÍ',
    description: 'Pomáhá rodině, aby si mohla odpočinout.',
    offset: 2,
    solutionLetterIndex: 1,
  },
  {
    word: 'PEČOVATELSKÁ',
    description: 'Pomáhá s úklidem, hygienou nebo nákupem.',
    offset: 0,
    solutionLetterIndex: 3,
  },
  {
    word: 'DOMÁCÍ',
    description: 'Zdravotní péče poskytovaná doma.',
    offset: 0,
    solutionLetterIndex: 3,
  },
  {
    word: 'ASISTENCE',
    description: 'Pomoc člověka, který je s vámi po domluvený čas.',
    offset: 2,
    solutionLetterIndex: 1,
  },
  {
    word: 'LÉKAŘ',
    description: 'Odborník, který může péči předepsat.',
    offset: 0,
  },
]

const words2 = [
  {
    word: 'SESTRA',
    description: 'Zdravotník, který chodí za pacientem domů.',
    offset: 0,
    solutionLetterIndex: 5,
  },
  {
    word: 'PÉČE',
    description: 'Pomoc s běžným životem (není to léčení).',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'PŘÍSPĚVEK',
    description: 'Peníze od státu na pomoc a péči.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'PEČUJÍCÍ',
    description: 'Člověk, který se stará o blízkého doma.',
    offset: 2,
    solutionLetterIndex: 6,
  },
  {
    word: 'ZDRAVOTNÍ',
    description: 'Péče zaměřená na zdraví.',
    offset: 0,
    solutionLetterIndex: 5,
  },
]

const decision1: DecisionQuestion = {
  id: 'health-pece-doma-pomoc',
  question: 'Co byste v takové situaci zvažovali jako řešení?',
  options: [
    {
      id: 'moznost-1',
      text: 'Požádat rodinu, aby za ní chodila každý den',
      isCorrect: false,
      explanation:
        'Rodina může být důležitou oporou, ale každodenní docházení může být dlouhodobě náročné a ne vždy udržitelné.',
    },
    {
      id: 'moznost-2',
      text: 'Obrátit se na pečovatelskou službu',
      isCorrect: true,
      explanation:
        'Pečovatelská služba poskytuje pomoc s úklidem, nákupy i osobní hygienou přímo v domácím prostředí. Umožňuje seniorovi zůstat doma a zároveň ulevuje rodině.',
    },
    {
      id: 'moznost-3',
      text: 'Neřešit situaci a zkusit vše zvládnout sama',
      isCorrect: false,
      explanation:
        'Snaha zvládat vše bez pomoci může vést k přetížení, zhoršení zdravotního stavu nebo zvýšenému riziku úrazů.',
    },
  ],
}

const decision2: DecisionQuestion = {
  id: 'health-pece-doma-odlehcovaci-sluzba',
  question: 'Jaké řešení by bylo možné v této situaci zvážit?',
  options: [
    {
      id: 'moznost-1',
      text: 'Zajistit terénní odlehčovací službu',
      isCorrect: true,
      explanation:
        'Odlehčovací služba na určitou dobu převezme péči o blízkého. Pečujícím umožní odpočinek a pomáhá předcházet vyčerpání.',
    },
    {
      id: 'moznost-2',
      text: 'Přestat se o pana Nováka starat',
      isCorrect: false,
      explanation:
        'Úplné přerušení péče bez zajištění náhrady může ohrozit zdravotní stav pacienta i jeho bezpečí.',
    },
    {
      id: 'moznost-3',
      text: 'Nechat vše výhradně na rodině',
      isCorrect: false,
      explanation:
        'Rodinná péče je důležitá, ale bez podpory může vést k fyzickému i psychickému vyčerpání pečujících.',
    },
  ],
}

const decision3: DecisionQuestion = {
  id: 'health-pece-doma-domaci-zdravotni-pece',
  question: 'Jakou možnost by bylo vhodné zvážit?',
  options: [
    {
      id: 'moznost-1',
      text: 'Domácí zdravotní péči',
      isCorrect: true,
      explanation:
        'Zdravotní sestra dochází za pacientem domů, péči předepisuje lékař a je hrazena ze zdravotního pojištění.',
    },
    {
      id: 'moznost-2',
      text: 'Každodenní návštěvy pohotovosti',
      isCorrect: false,
      explanation:
        'Pohotovost je určena pro akutní stavy, nikoliv pro dlouhodobou plánovanou péči.',
    },
    {
      id: 'moznost-3',
      text: 'Pomoc sousedů',
      isCorrect: false,
      explanation:
        'Sousedé mohou pomoci s běžnými věcmi, ale nemohou nahradit odbornou zdravotní péči.',
    },
  ],
}

const missingWords1 = ['úklidem', 'času', 'pečujícím', 'lékař', 'domů']
const spans1 = [
  new TextDragSpan('Pečovatelská služba pomáhá například s', TextDragSpanType.AFTER),
  new TextDragSpan(
    'hygienou nebo nákupem.\nOsobní asistence je služba, která je poskytována podle domluveného',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('Terénní odlehčovací služba pomáhá hlavně', TextDragSpanType.AFTER),
  new TextDragSpan('osobám.\nDomácí zdravotní péči může předepsat', TextDragSpanType.AFTER),
  new TextDragSpan('Zdravotní sestra dochází za pacientem přímo', TextDragSpanType.AFTER),
]

const missingWords2 = ['domácím', 'odpočinout', 'potřebujete', 'zdravotního', 'soběstačnost']
const spans2 = [
  new TextDragSpan('Domácí péče probíhá v přirozeném', TextDragSpanType.AFTER),
  new TextDragSpan('prostředí.\nOdlehčovací služba dává rodině možnost si', TextDragSpanType.AFTER),
  new TextDragSpan('Osobní asistent pomáhá s činnostmi, které právě', TextDragSpanType.AFTER),
  new TextDragSpan('Domácí zdravotní péče je hrazena ze', TextDragSpanType.AFTER),
  new TextDragSpan(
    'pojištění.\nCílem těchto služeb je zachovat co největší',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('seniora.', TextDragSpanType.AFTER),
]

const mythFactQuiz: QuizQuestion[] = [
  {
    question: 'Pečovatelská služba je jen pro lidi, kteří už se o sebe vůbec nedokážou postarat.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Pečovatelská služba pomáhá i lidem, kteří jsou jinak soběstační, ale nezvládají některé činnosti, například úklid, nákupy nebo hygienu.',
  },
  {
    question: 'Domácí zdravotní péče je hrazena ze zdravotního pojištění.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Pokud domácí zdravotní péči předepíše lékař, je hrazena ze zdravotního pojištění.',
  },
  {
    question: 'Osobní asistence je vždy poskytována jen na konkrétní úkony.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Osobní asistence je poskytována na domluvený čas. Asistent pomáhá s tím, co člověk v danou chvíli potřebuje.',
  },
  {
    question: 'Odlehčovací služba je určena hlavně pečujícím osobám.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Odlehčovací služba pomáhá rodinám a pečujícím, aby si mohli odpočinout a načerpat nové síly.',
  },
  {
    question: 'Využívání domácích služeb znamená, že se člověk musí odstěhovat z domova.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Cílem těchto služeb je právě to, aby lidé mohli zůstat co nejdéle ve svém domácím prostředí.',
  },
]

const mythFactResults: QuizResult[] = [
  {
    text: 'Děkujeme za zamyšlení. Nyní se lépe orientujete v tom, co je mýtus a co fakt.',
    threshold: 0,
  },
]

const testAnswers: QuizPointAnswer[] = [
  { points: 1, text: 'Ano' },
  { points: 0, text: 'Ne' },
]

const testQuestions: QuizPointQuestion[] = [
  new QuizPointQuestion(
    'Máte někdy potíže zvládnout úklid, nákupy nebo osobní hygienu?',
    testAnswers,
  ),
  new QuizPointQuestion('Potřebujete občas pomoc s běžnými činnostmi během dne?', testAnswers),
  new QuizPointQuestion(
    'Pečuje o vás nebo o vašeho blízkého rodinný příslušník, který je často unavený?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Byla vám doporučena nebo předepsána zdravotní péče po propuštění z nemocnice?',
    testAnswers,
  ),
  new QuizPointQuestion('Přejete si zůstat co nejdéle ve svém domácím prostředí?', testAnswers),
]

const testPoints = ref<number[]>([])
const testDone = ref(false)

function completeTest(points: number[]) {
  testPoints.value = points
  testDone.value = true
}

function resetTest() {
  testPoints.value = []
  testDone.value = false
}

const testYesCount = ref(0)

function getTestResult() {
  const yes = testPoints.value.reduce((s, p) => s + p, 0)
  testYesCount.value = yes
  return yes
}

const checklistItems = [
  'Rozmyslel/a jsem si, s čím potřebuji doma pomoci (např. úklid, hygiena, nákupy).',
  'Vím, kolikrát týdně nebo denně bych pomoc potřeboval/a.',
  'Zvážil/a jsem, zda potřebuji sociální pomoc (pečovatelská služba, osobní asistence).',
  'Zvážil/a jsem, zda potřebuji zdravotní péči (domácí zdravotní péče od sestry).',
  'Pokud o mě pečuje rodina, přemýšlel/a jsem i o odlehčovací službě.',
  'Vím, že domácí zdravotní péči musí předepsat lékař.',
  'Mám připravené základní informace (jméno, kontakt, zdravotní omezení).',
  'Vím, na koho se obrátit pro další informace (sociální pracovník, obecní úřad, poskytovatel služby).',
  'Počítám s tím, že služby lze kombinovat podle potřeb.',
  'Vím, že cílem těchto služeb je zůstat co nejdéle doma.',
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Zdravotně sociální služby', to: '/zdravotni/zdravotne-socialni-sluzby' },
          { name: 'Péče, která Vám pomáhá zůstat doma', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Péče, která Vám pomáhá zůstat doma<br />
          <span class="text-lg"
            >Pravidelná pomoc, podpora a zdravotní péče přímo u vás doma – podle vašich potřeb</span
          >
        </h1>
        <h2>
          <font-awesome-icon class="text-health-500" :icon="faVideoCamera"></font-awesome-icon>
          VIDEO
        </h2>
        <VideoWithTelemetry video-id="pece-doma" :src="peceDoma" />
        <h2>
          <font-awesome-icon
            class="text-yellow-400 me-1"
            :icon="faLightbulb"
            aria-hidden="true"
          ></font-awesome-icon>
          Pojďte se zamyslet nad modelovou situací. Co byste udělali Vy?
        </h2>
        <p>
          Cílem není testovat správnost odpovědí, ale pomoci zorientovat se v možnostech podpory. Ke
          každé odpovědi se zobrazí vysvětlení.
        </p>
        <ol class="term-grid health ml-4">
          <li>
            <div class="font-bold">SITUACE 1 - „Začíná to doma být náročné?“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Paní Marie (72 let) žije sama ve svém bytě. Poslední dobou je pro ni obtížnější
                uklízet, nakupovat a někdy potřebuje pomoc i s osobní hygienou. Nechce se stěhovat a
                přeje si zůstat doma co nejdéle.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgO1" />
            </div>
            <DecisionActivity :activity="decision1" hide-correctness />
          </li>
          <li>
            <div class="font-bold">SITUACE 2 - „Pečující potřebuje pauzu“</div>
            <p>
              Pan Novák (78 let) je po mozkové příhodě a žije doma. O každodenní péči se stará jeho
              dcera, která je dlouhodobě vyčerpaná a potřebuje si občas odpočinout.
            </p>
            <img-lightbox class="grow object-contain" :src="imgO2" />
            <DecisionActivity :activity="decision2" hide-correctness />
          </li>
          <li>
            <div class="font-bold">SITUACE 3 - „Zdravotní péče doma“</div>
            <p>
              Paní Eva (75 let) byla propuštěna z nemocnice. Potřebuje pravidelné převazy a kontrolu
              zdravotního stavu, ale docházení do ambulance je pro ni fyzicky náročné.
            </p>
            <img-lightbox class="grow object-contain" :src="imgO3" />
            <DecisionActivity :activity="decision3" hide-correctness />
          </li>
        </ol>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2>Pomoc a péče doma</h2>
            <p class="py-0 m-0">Doplňte slova, která souvisejí s pomocí a péčí doma.</p>
            <Crossword activity-id="health-pece-doma-krizovka-1" :words="words" />
          </div>
          <div>
            <h2>Kdo se o vás stará?</h2>
            <p class="py-0 m-0">Vyplňte jednoduchá slova spojená s domácí péčí.</p>
            <Crossword activity-id="health-pece-doma-krizovka-2" :words="words2" />
          </div>
        </div>

        <h2>Jaké služby můžete využít doma</h2>
        <p>
          Každá z těchto služeb má jiný účel, ale všechny mají společný cíl – umožnit lidem zůstat
          co nejdéle doma.
        </p>
        <TextDragActivity
          activity-id="health-pece-doma-doplnovani-1"
          :text-spans="spans1"
          :missing-words="missingWords1"
          category-slug-override="health"
        />

        <h2>Pomoc podle vašich potřeb</h2>
        <p>Služby se vždy přizpůsobují konkrétní situaci člověka a jeho aktuálním potřebám.</p>
        <TextDragActivity
          activity-id="health-pece-doma-doplnovani-2"
          :text-spans="spans2"
          :missing-words="missingWords2"
          category-slug-override="health"
        />

        <h2>MÝTUS nebo FAKT?</h2>
        <p>
          U každého tvrzení vyberte, zda si myslíte, že jde o MÝTUS nebo FAKT. Po kliknutí se
          zobrazí krátké vysvětlení.
        </p>
        <SequentialQuiz
          shuffle-answers
          :questions="mythFactQuiz"
          :results="mythFactResults"
          quiz-name="health-pece-doma-myty-a-fakta"
        />

        <h2>Zorientujete se v možnostech pomoci?</h2>
        <p>Odpovězte na následující otázky ANO / NE.</p>
        <p>
          Nejde o správné nebo špatné odpovědi – cílem je pomoci vám zorientovat se v možnostech
          pomoci.
        </p>
        <PointQuiz
          shuffle-answers
          v-if="!testDone"
          :questions="testQuestions"
          @complete="completeTest"
          quiz-name="health-pece-doma-orientace-v-pomoci"
        />
        <div v-if="testDone" class="flex flex-col gap-4">
          <Highlight class="mx-auto text-xl">
            <div v-if="getTestResult() >= 2">
              Odpověděli jste ANO alespoň na dvě otázky – může pro vás být užitečné zjistit více
              informací o domácí péči nebo sociálních službách.
            </div>
            <div v-if="getTestResult() < 2">
              Zatím zřejmě nepotřebujete výraznější pomoc. Pamatujte, že i malá podpora může někdy
              ulevit – neváhejte se informovat předem.
            </div>
            <div v-if="testPoints[2] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 3 zvažte také terénní odlehčovací službu.
            </div>
            <div v-if="testPoints[3] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 4 může být vhodná domácí zdravotní péče.
            </div>
          </Highlight>
          <button class="button health" @click="resetTest">Vrátit se k otázkám</button>
        </div>

        <h2>
          <font-awesome-icon class="text-health-500 me-1" :icon="faCheckSquare"></font-awesome-icon>
          Na co nezapomenout
        </h2>
        <p>
          Postupně si projděte jednotlivé body a označte ty, které se vás týkají. Pomůže vám to
          ujasnit si, jaký typ pomoci by pro vás mohl být vhodný. Nemusíte vše řešit najednou – i
          malá pomoc může výrazně ulehčit každodenní život vám i vašim blízkým.
        </p>
        <ul class="checklist">
          <li v-for="item in checklistItems" :key="item">
            <label class="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" class="checklist-checkbox mt-1" />
              <span>{{ item }}</span>
            </label>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box {
  @apply font-semibold border rounded-lg border-health-500 my-auto p-4;
}

lightbox {
  @apply border border-health-500 rounded-lg mx-auto mt-2;
}

#phishing-list,
#tip-list {
  @apply grid md:grid-cols-2 gap-2;

  & > li:nth-child(1n) {
    @apply md:mr-4;
  }

  & > li:nth-child(2n) {
    @apply md:ml-4;
  }

  & > li {
    @apply border rounded-lg border-health-500 my-auto p-4;

    &::marker {
      @apply text-xl text-health-800;
    }
  }
}

.term-grid {
  & > li {
    @apply h-full flex flex-col;

    & lightbox {
      @apply border-none;
      max-height: 50vh;
    }
  }
}

.checklist {
  @apply ml-4 flex flex-col gap-4;

  li:not(:last-child) {
    @apply border-b pb-4;
  }

  li {
    @apply text-xl;
  }

  .checklist-checkbox {
    @apply w-6 h-6 accent-health-500 shrink-0;
  }
}
</style>
