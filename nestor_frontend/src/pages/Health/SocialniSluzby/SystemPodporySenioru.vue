<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import Crossword from '@/components/Crossword.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import {
  TextDragSpan,
  TextDragSpanType,
  type QuizQuestion,
  QuizResult,
  QuizPointQuestion,
  QuizPointAnswer,
} from '@/models/models'
import { ref } from 'vue'
import { faLightbulb, faVideoCamera, faCheckSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import socialniVideo from '@/assets/health/socialni-sluzby/7 Pobytové zařízení poskytující sociální a zdravotní služby ČB.mp4'
import imgSit1 from '@/assets/health/system-podpory-senioru/image1.png'
import imgSit2 from '@/assets/health/system-podpory-senioru/image2.png'
import imgSit3 from '@/assets/health/system-podpory-senioru/image3.png'

const decision1: DecisionQuestion = {
  id: 'health-system-podpory-prakticky-lekar',
  question: 'Co byste v takové situaci zvažovali jako první krok?',
  options: [
    {
      id: 'moznost-1',
      text: 'Vybrat si a zaregistrovat se u praktického lékaře v novém místě',
      isCorrect: true,
      explanation:
        'Praktický lékař je základní kontakt pro běžnou zdravotní péči, preventivní prohlídky i předpis léků. Registrace usnadní návaznost péče a případná doporučení ke specialistům.',
    },
    {
      id: 'moznost-2',
      text: 'Chodit pro běžné recepty a kontroly na pohotovost',
      isCorrect: false,
      explanation:
        'Pohotovost je určena hlavně pro akutní stavy. Pro dlouhodobé kontroly a recepty není vhodná a může znamenat dlouhé čekání i zbytečný stres.',
    },
    {
      id: 'moznost-3',
      text: 'Lékaře neřešit a spoléhat se jen na léky, které má doma',
      isCorrect: false,
      explanation:
        'Odkládání pravidelné péče může vést ke zhoršení zdravotního stavu nebo k tomu, že se řešení odloží až do akutní situace.',
    },
  ],
}

const decision2: DecisionQuestion = {
  id: 'health-system-podpory-prispevek-na-peci',
  question: 'Jaké řešení by bylo možné v této situaci zvažovat jako další krok?',
  options: [
    {
      id: 'moznost-1',
      text: 'Obrátit se na sociální pracovníky / Úřad práce a zjistit podmínky příspěvku na péči',
      isCorrect: true,
      explanation:
        'Příspěvek na péči je určen lidem, kteří potřebují pomoc druhé osoby. Informace poskytne sociální pracovník nebo Úřad práce a pomůže i s podáním žádosti a dalším postupem.',
    },
    {
      id: 'moznost-2',
      text: 'Požádat zdravotní pojišťovnu o vyplácení příspěvku na péči',
      isCorrect: false,
      explanation:
        'Zdravotní pojišťovna hradí část zdravotní péče, ale příspěvek na péči je sociální dávka a řeší se jinou cestou. Vyplatí se začít u sociálních služeb.',
    },
    {
      id: 'moznost-3',
      text: 'Neřešit podporu a doufat, že se situace sama zlepší',
      isCorrect: false,
      explanation:
        'Čekání bez podpory může vést k přetížení rodiny a zhoršení stavu seniorky. Včasná orientace v možnostech pomoci může ulevit všem.',
    },
  ],
}

const decision3: DecisionQuestion = {
  id: 'health-system-podpory-prispevek-na-bydleni',
  question: 'Co byste v takové situaci zvažovali jako rozumný postup?',
  options: [
    {
      id: 'moznost-1',
      text:
        'Vyhledat sociální poradenství a zjistit, zda má nárok na příspěvek na bydlení nebo další podporu',
      isCorrect: true,
      explanation:
        'Sociální pracovník nebo poradna může pomoci zorientovat se v dávkách a službách (např. příspěvek na bydlení) a doporučit další postup. Cílem je stabilizovat situaci bezpečným způsobem.',
    },
    {
      id: 'moznost-2',
      text: 'Vzít si rychlou půjčku bez porovnání podmínek',
      isCorrect: false,
      explanation:
        'Rychlé půjčky mohou zhoršit finanční situaci kvůli vysokým poplatkům a úrokům. Pokud je potřeba řešit dluhy, je vhodnější nejdřív získat odborné poradenství.',
    },
    {
      id: 'moznost-3',
      text: 'Šetřit tak, že začne vynechávat užívání předepsaných léků',
      isCorrect: false,
      explanation:
        'Omezování zdravotní péče kvůli financím může vést ke zhoršení zdravotního stavu. Pokud jsou doplatky problém, je vhodné řešit to s lékařem, lékárníkem nebo sociální poradnou.',
    },
  ],
}

const crossword1Words = [
  {
    word: 'PRAKTICKÝ',
    description: 'Lékař, u kterého jste registrováni.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'OKRES',
    description: 'Úřad, kde se vyřizují některé sociální dávky (např. příspěvek na péči).',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'MÍSTO',
    description: 'Kde můžete najít sociální poradenství nebo pomoc.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'ODBOR',
    description: 'Specializace, na kterou vás může lékař odkázat.',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'CENTRUM',
    description: 'Zařízení, kde můžete získat poradenskou pomoc.',
    offset: 0,
    solutionLetterIndex: 0,
  },
]

const crossword2Words = [
  {
    word: 'NÁJEM',
    description: 'Měsíční částka, kterou pravidelně platíte za bydlení.',
    offset: 0,
    solutionLetterIndex: 2,
  },
  {
    word: 'PŘÍSPĚVEK',
    description: 'Finanční pomoc od státu určená například na péči nebo zvýšené náklady.',
    offset: 2,
    solutionLetterIndex: 2,
  },
  {
    word: 'ÚSPORY',
    description: 'Peníze, které si člověk odkládá stranou pro horší období.',
    offset: 0,
    solutionLetterIndex: 1,
  },
  {
    word: 'DOPLATEK',
    description: 'Částka, kterou někdy doplácíte v lékárně.',
    offset: 2,
    solutionLetterIndex: 5,
  },
  {
    word: 'DŮCHOD',
    description: 'Měsíční příjem seniora vyplácený státem.',
    offset: 0,
    solutionLetterIndex: 4,
  },
  {
    word: 'ZTP',
    description: 'Průkaz pro osoby se zdravotním postižením (zkratka).',
    offset: 3,
    solutionLetterIndex: 1,
  },
  {
    word: 'SLEVA',
    description: 'Zvýhodnění, které mohou senioři využívat (např. na dopravu nebo služby).',
    offset: 1,
    solutionLetterIndex: 4,
  },
]

const missingWords1 = ['péči', 'úřadu', 'pojišťovna', 'poradna', 'lékař']
const spans1 = [
  new TextDragSpan('Příspěvek na', TextDragSpanType.AFTER),
  new TextDragSpan(
    'je určen lidem, kteří potřebují pomoc druhé osoby.\nO sociální dávky se často žádá na',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('práce.\nZdravotní péči hradí zdravotní', TextDragSpanType.AFTER),
  new TextDragSpan('.\nSociální', TextDragSpanType.AFTER),
  new TextDragSpan(
    'vám může poradit, kam se obrátit a co vyřídit.\nPraktický',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('může vystavit doporučení nebo předpis péče.', TextDragSpanType.AFTER),
]

const missingWords2 = ['důchod', 'bydlení', 'lékařem', 'pracovníka', 'potřeb']
const spans2 = [
  new TextDragSpan('Starobní', TextDragSpanType.AFTER),
  new TextDragSpan('je pravidelný příjem vyplácený státem.\nPříspěvek na', TextDragSpanType.AFTER),
  new TextDragSpan(
    'může pomoci s úhradou nájemného a energií.\nDoplatky na léky lze řešit s',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan(
    'nebo v lékárně.\nKdyž si nevím rady, obrátím se na sociální',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('.\nPodporu je možné kombinovat podle', TextDragSpanType.AFTER),
  new TextDragSpan('člověka.', TextDragSpanType.AFTER),
]

const mythFactQuiz: QuizQuestion[] = [
  {
    question: 'Sociální dávky jsou jen pro lidi bez příjmu.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Některé dávky a příspěvky jsou vázané na konkrétní situaci (např. potřeba péče nebo vysoké náklady na bydlení), ne jen na nulový příjem.',
  },
  {
    question: 'Zdravotní péče u praktického lékaře je hrazena ze zdravotního pojištění.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Většina běžné péče u praktického lékaře je hrazena ze zdravotního pojištění. Některé služby mohou být nadstandardní nebo s doplatkem.',
  },
  {
    question: 'Příspěvek na péči se vyřizuje přes zdravotní pojišťovnu.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Příspěvek na péči je sociální dávka. Vyřizuje se přes příslušné instituce a posuzuje se míra potřebné pomoci.',
  },
  {
    question: 'Sociální poradenství může pomoci i s orientací v důchodu a dávkách.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Sociální pracovníci a poradny často pomáhají zorientovat se v možnostech podpory, vysvětli postupy a doporučí, kde žádat.',
  },
  {
    question: 'Když nemám peníze na doplatky, je lepší léky vysadit.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Pokud doplatky představují problém, je vhodné hledat řešení s lékařem, lékárníkem nebo poradnou. Vysazení léků může být nebezpečné.',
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
    'Máte potíže zorientovat se v tom, na co máte nárok (dávky, služby, pojištění)?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Potřebujete někdy pomoc s vyřizováním (telefonáty, formuláře, objednání k lékaři)?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Pečuje o vás nebo o vašeho blízkého rodinný příslušník a je často vyčerpaný?',
    testAnswers,
  ),
  new QuizPointQuestion('Trápí vás doplatky na léky nebo náklady na bydlení?', testAnswers),
  new QuizPointQuestion('Přejete si mít jasný plán, kam se obrátit jako první?', testAnswers),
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

function getTestResult() {
  return testPoints.value.reduce((s, p) => s + p, 0)
}

const checklistItems = [
  'Mám sepsané, s čím potřebuji pomoc (zdraví, služby, finance).',
  'Vím, kdo je můj praktický lékař a jak ho kontaktovat.',
  'Mám přehled o své zdravotní pojišťovně a kartičce pojištěnce.',
  'Zjistil/a jsem, zda mám nárok na příspěvek na péči nebo jiné dávky.',
  'Vím, kde najdu sociální poradenství (obec, město, nemocnice, nezisková organizace).',
  'Mám připravené základní dokumenty (občanský průkaz, rozhodnutí o důchodu, lékařské zprávy – podle potřeby).',
  'Pokud mám doplatky na léky, vím, že je mohu řešit s lékařem nebo lékárníkem.',
  'Zvážil/a jsem náklady na bydlení a možnost příspěvku na bydlení.',
  'Pokud pomáhá rodina, probrali jsme, jakou podporu by potřebovala i ona.',
  'Vím, že služby a dávky lze kombinovat podle aktuální situace.',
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
          { name: 'Systém podpory seniorů', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Systém podpory seniorů v oblasti zdravotní, sociální a finanční<br />
          <span class="text-lg">Jak se vyznat v dávkách, službách a zdravotní péči</span>
        </h1>
        <h2>
          <font-awesome-icon class="text-health-500" :icon="faVideoCamera"></font-awesome-icon>
          VIDEO
        </h2>
        <VideoWithTelemetry video-id="terenni-socialni-sluzby-kratka" :src="socialniVideo" />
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
            <div class="font-bold">SITUACE 1 – „Kam se obrátit, když potřebuji lékaře?“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Paní Alena (70 let) se přestěhovala blíž k rodině. Nemá ještě svého praktického
                lékaře v novém místě a potřebuje pravidelné kontroly i recepty. Neví, jak
                postupovat, aby měla péči dostupnou a nemusela zbytečně čekat na akutní ošetření.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgSit1" />
            </div>
            <DecisionActivity :activity="decision1" hide-correctness />
          </li>
          <li>
            <div class="font-bold">SITUACE 2 – „Potřebuji pomoc doma a nevím, na co mám nárok“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Paní Jaroslava (79 let) má omezenou pohyblivost a nezvládá některé běžné činnosti
                (například hygienu a přípravu jídla). Dcera jí pomáhá, ale začíná být vyčerpaná.
                Rodina slyšela o příspěvku na péči a službách, ale neví, kde začít.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgSit2" />
            </div>
            <DecisionActivity :activity="decision2" hide-correctness />
          </li>
          <li>
            <div class="font-bold">SITUACE 3 – „Důchod nestačí a náklady rostou“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Pan Karel (76 let) žije sám a většinu příjmů tvoří starobní důchod. V posledních
                měsících mu výrazně vzrostly výdaje (bydlení, energie, doplatky na léky). Začíná
                omezovat důležité věci, protože se bojí, že nezaplatí nájem. Neví, jaké dávky nebo
                poradenství může využít.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgSit3" />
            </div>
            <DecisionActivity :activity="decision3" hide-correctness />
          </li>
        </ol>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2>Zdravotní a sociální podpora</h2>
            <p class="py-0 m-0">
              Doplňte slova, která souvisejí se zajištěním zdravotní a sociální podpory.
            </p>
            <!-- NOTE: The crossword words/tajenka were adapted from AI-generated source material and may not fully make sense -->
            <Crossword activity-id="health-system-podpory-krizovka-1" :words="crossword1Words" />
          </div>
          <div>
            <h2>Finance a jistoty</h2>
            <p class="py-0 m-0">Vyplňte jednoduchá slova spojená s financemi a podporou seniorů.</p>
            <!-- NOTE: The crossword words/tajenka were adapted from AI-generated source material and may not fully make sense -->
            <Crossword activity-id="health-system-podpory-krizovka-2" :words="crossword2Words" />
          </div>
        </div>

        <h2>Jak se vyznat v dávkách a službách</h2>
        <p>
          Krátká orientace v pojmech vám může pomoci získat podporu rychleji a s menším stresem.
          Doplňte chybějící slova do vět.
        </p>
        <TextDragActivity
          activity-id="health-system-podpory-doplnovani-1"
          :text-spans="spans1"
          :missing-words="missingWords1"
          category-slug-override="health"
        />

        <h2>Finance a každodenní jistoty</h2>
        <p>
          I malá informace může pomoci lépe zvládnout rozpočet a neztratit přístup k péči. Doplňte
          vhodné slovo.
        </p>
        <TextDragActivity
          activity-id="health-system-podpory-doplnovani-2"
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
          quiz-name="health-system-podpory-myty-a-fakta"
        />

        <h2>Zorientujete se v možnostech podpory?</h2>
        <p>Odpovězte na následující otázky ANO / NE.</p>
        <p>
          Nejde o správné nebo špatné odpovědi – cílem je pomoci vám zorientovat se v možnostech
          podpory.
        </p>
        <PointQuiz
          shuffle-answers
          v-if="!testDone"
          :questions="testQuestions"
          @complete="completeTest"
          quiz-name="health-system-podpory-orientace-v-podpore"
        />
        <div v-if="testDone" class="flex flex-col gap-4">
          <Highlight class="mx-auto text-xl">
            <div v-if="getTestResult() >= 2">
              Odpověděli jste ANO alespoň na dvě otázky – může pro vás být užitečné zjistit více
              informací o dostupné zdravotní, sociální nebo finanční podpoře.
            </div>
            <div v-if="getTestResult() < 2">
              Zatím zřejmě nepotřebujete výraznější pomoc. Pamatujte, že i malá podpora může někdy
              ulevit – neváhejte se informovat předem.
            </div>
            <div v-if="testPoints[2] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 3 zvažte kontakt se sociální poradnou nebo sociálním
              pracovníkem.
            </div>
            <div v-if="testPoints[3] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 4 může pomoci řešit doplatky na léky a náklady na
              bydlení s poradnou nebo příslušnou institucí.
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
          ujasnit si, jaký typ podpory by pro vás mohl být vhodný. Nemusíte vše řešit najednou – i
          malá podpora může přinést úlevu vám i vašim blízkým.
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
