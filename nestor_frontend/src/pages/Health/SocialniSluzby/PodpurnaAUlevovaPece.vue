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
import hospicVideo from '@/assets/health/socialni-sluzby/Ledax - Domácí hospic - krátká verze - FullHD - v3 - bez úvodního loga.mp4'
import imgSit1 from '@/assets/health/podpurna-pece/image1.png'
import imgSit2 from '@/assets/health/podpurna-pece/image2.png'
import imgSit3 from '@/assets/health/podpurna-pece/image3.png'

const decision1: DecisionQuestion = {
  id: 'health-podpurna-pece-paliativni-tym',
  question: 'Co byste v takové situaci zvažovali jako první krok?',
  options: [
    {
      id: 'moznost-1',
      text: 'Počkat, až to bude „opravdu špatné“',
      isCorrect: false,
      explanation:
        'Čekání může vést k tomu, že se obtíže zhorší a rodina i pacient zůstanou bez podpory. Podpůrná (paliativní) péče se může zapojit i dříve – cílem je úleva od potíží a lepší kvalita života.',
    },
    {
      id: 'moznost-2',
      text: 'Obrátit se na paliativní tým / ambulanci paliativní medicíny',
      isCorrect: true,
      explanation:
        'Paliativní tým pomáhá zvládat bolest a další symptomy, podporuje komunikaci o přáních pacienta a koordinuje péči (doma i v zařízení). Nejde jen o „poslední dny“, ale o podporu při vážném onemocnění.',
    },
    {
      id: 'moznost-3',
      text: 'Řešit vše jen sám/sama v rodině bez odborné pomoci',
      isCorrect: false,
      explanation:
        'Rodina je důležitá opora, ale bez odborné pomoci může být péče fyzicky i psychicky vyčerpávající. Zapojení podpůrných služeb může rodině ulevit a zlepšit komfort pacienta.',
    },
  ],
}

const decision2: DecisionQuestion = {
  id: 'health-podpurna-pece-hospic',
  question: 'Jaké řešení by bylo možné v této situaci zvážit?',
  options: [
    {
      id: 'moznost-1',
      text: 'Mobilní hospic / domácí hospicová péče',
      isCorrect: true,
      explanation:
        'Mobilní hospic poskytuje odbornou péči doma – lékaře, sestry, pomůcky i podporu pro rodinu. Pomáhá zvládat symptomy a nabízí doprovázení v závěru života v domácím prostředí.',
    },
    {
      id: 'moznost-2',
      text: 'Nechat situaci „běžet“ a doufat, že se to nějak zvládne',
      isCorrect: false,
      explanation:
        'Bez plánování se mohou rychle objevit krizové situace (bolest, dušnost, úzkost), které vedou k zbytečným převozům a stresu. Včasné zapojení podpory pomáhá krizím předcházet.',
    },
    {
      id: 'moznost-3',
      text: 'Požadovat trvalou péči rodiny bez jakékoli pomoci zvenčí',
      isCorrect: false,
      explanation:
        'Rodina může hodně, ale bez podpory často dlouhodobě nevydrží. Hospicová péče nabízí pomoc tak, aby rodina nebyla na vše sama.',
    },
  ],
}

const decision3: DecisionQuestion = {
  id: 'health-podpurna-pece-podpora-pecujicich',
  question: 'Jakou možnost by bylo vhodné zvážit?',
  options: [
    {
      id: 'moznost-1',
      text: 'Odbornou psychologickou podporu / krizovou intervenci / podpůrnou skupinu',
      isCorrect: true,
      explanation:
        'Podpora psychologa, terapeuta nebo podpůrné skupiny může pomoci zvládnout úzkost, vyčerpání a smutek. Je běžné, že pečující potřebují oporu – nejde o selhání.',
    },
    {
      id: 'moznost-2',
      text: 'Ignorovat vlastní potřeby a „zatnout zuby“',
      isCorrect: false,
      explanation:
        'Dlouhodobé přetížení může vést k vyhoření, zdravotním potížím a zhoršení péče. Péče o sebe je součástí péče o blízkého.',
    },
    {
      id: 'moznost-3',
      text: 'Izolovat se a nemluvit o situaci s nikým',
      isCorrect: false,
      explanation:
        'Osamělost může zvyšovat stres a nejistotu. Sdílení s odborníkem nebo blízkými často přináší úlevu a praktické tipy.',
    },
  ],
}

const crossword1Words = [
  {
    word: 'ÚZKOST',
    description:
      'Co lidé často prožívají při vážné nemoci a může s tím pomoci odborník nebo rozhovor.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'LÉKAŘ',
    description: 'Odborník, který může předepsat léky a pomoci s léčbou bolesti.',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'EMPATIE',
    description: 'Lidský přístup – pochopení, vlídnost a podpora v těžké situaci.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'VÝŽIVA',
    description: 'Pomoc s jídlem a pitím, když člověk slábne (např. doporučení vhodné stravy).',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'ASISTENCE',
    description: 'Pomoc člověka, který je s vámi a pomáhá podle potřeby (doma i v zařízení).',
    offset: 0,
    solutionLetterIndex: 0,
  },
]

const crossword2Words = [
  {
    word: 'TRUCHLENÍ',
    description: 'Proces vyrovnávání se se ztrátou.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'PRÁVNÍ',
    description: 'Pomoc při vyřizování formalit po úmrtí.',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'KAPLAN',
    description: 'Člověk, který poskytuje duchovní oporu (podle přání rodiny).',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'DOKLAD',
    description: 'Dokument, který se řeší po úmrtí (např. na úřadech).',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'KONZULTACE',
    description: 'Setkání s odborníkem, kde lze vše probrat.',
    offset: 0,
    solutionLetterIndex: 0,
  },
  {
    word: 'POMOC',
    description:
      'Co můžete získat od služeb nebo lidí kolem, když potřebujete něco zařídit nebo zvládnout.',
    offset: 2,
    solutionLetterIndex: 0,
  },
  {
    word: 'OPORA',
    description: 'Podpora, porozumění a blízkost ze strany okolí.',
    offset: 0,
    solutionLetterIndex: 0,
  },
]

const missingWords1 = ['bolest', 'domácím', 'koordinací', 'jistěji', 'duchovními']
const spans1 = [
  new TextDragSpan('Podpůrná (paliativní) péče pomáhá zvládat', TextDragSpanType.AFTER),
  new TextDragSpan('a další obtíže.\nHospicová péče může probíhat i v', TextDragSpanType.AFTER),
  new TextDragSpan('prostředí.\nTým může pomoci s plánem péče a s', TextDragSpanType.AFTER),
  new TextDragSpan(
    'návazných služeb.\nRodina může získat podporu, aby se cítila více',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('.\nSoučástí podpory může být i pomoc s', TextDragSpanType.AFTER),
  new TextDragSpan('potřebami.', TextDragSpanType.AFTER),
]

const missingWords2 = ['vyřizováním', 'dědickém', 'příspěvek', 'konzultace', 'nejistotu']
const spans2 = [
  new TextDragSpan('Po úmrtí blízkého je možné potřebovat pomoc s', TextDragSpanType.AFTER),
  new TextDragSpan(
    'na úřadech.\nPrávní poradna může vysvětlit, jak postupovat při',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('řízení.\nJe možné řešit také nárok na', TextDragSpanType.AFTER),
  new TextDragSpan('nebo dávky.\nPokud si nejste jistí, pomůže krátká', TextDragSpanType.AFTER),
  new TextDragSpan(
    's odborníkem.\nNemusíte na to být sami – pomoc může snížit',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan('.', TextDragSpanType.AFTER),
]

const mythFactQuiz: QuizQuestion[] = [
  {
    question: 'Hospicová péče znamená, že už se nedá nic dělat.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Hospicová péče dělá hodně – pomáhá s úlevou od bolesti a dalších obtíží, podporuje rodinu a zajišťuje důstojnou péči podle přání člověka.',
  },
  {
    question: 'Paliativní péče se může zapojit i dříve, nejen v posledních dnech života.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Podpůrná (paliativní) péče může být užitečná kdykoli při vážném onemocnění, když jsou obtíže, nejistota nebo potřeba plánovat další péči.',
  },
  {
    question: 'Psychická podpora pro pečující je „zbytečný luxus“.',
    answers: [
      { text: 'MÝTUS', isCorrect: true },
      { text: 'FAKT', isCorrect: false },
    ],
    explanation:
      'Pečování je náročné a psychická podpora může zabránit vyčerpání. Uleví, pomůže najít síly a zorientovat se v emocích i praktických krocích.',
  },
  {
    question: 'Mobilní hospic může pomoci udržet péči doma a zároveň být oporou rodině.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Mobilní hospic nabízí odborný tým, pomůcky a doprovázení v domácím prostředí, aby rodina nebyla na vše sama.',
  },
  {
    question: 'Po úmrtí blízkého je možné využít poradenství i pro vyřizování formalit.',
    answers: [
      { text: 'MÝTUS', isCorrect: false },
      { text: 'FAKT', isCorrect: true },
    ],
    explanation:
      'Právní nebo sociální poradenství pomáhá s orientací v postupech (např. dávky, dědické řízení, úřady) a může snížit stres v náročném období.',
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
    'Máte nebo má váš blízký obtíže, které se nedaří dobře zvládat (např. bolest, dušnost, nevolnost, úzkost)?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Máte pocit nejistoty, co bude dál, a potřebujete plán péče a podporu v rozhodování?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Přejete si (nebo si váš blízký přeje) být co nejdéle doma, ale rodina se obává, že péči nezvládne?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Cítíte se jako pečující dlouhodobě vyčerpaní, pod tlakem nebo často bezradní?',
    testAnswers,
  ),
  new QuizPointQuestion(
    'Potřebujete poradit s formalitami a postupem v době ztráty (např. úřady, dávky, dědické řízení)?',
    testAnswers,
  ),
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
  'Ujasnil/a jsem si, jaké obtíže nebo symptomy potřebuji lépe zvládat (např. bolest, dušnost, úzkost).',
  'Vím, koho mohu kontaktovat pro informace o podpůrné (paliativní) péči (praktický lékař, nemocnice, paliativní tým).',
  'Mám sepsaná přání a priority (co je pro mě důležité, kde chci být, koho chci mít u sebe).',
  'Zvážil/a jsem možnost hospicové péče (mobilní hospic / hospicové zařízení) podle situace.',
  'Pokud pečuje rodina, přemýšlel/a jsem i o podpoře pro pečující (odlehčení, psycholog, skupina).',
  'Vím, že duševní podpora je běžná a je v pořádku si o ni říct.',
  'Mám připravené základní informace (kontakty, léky, diagnózy, alergie).',
  'Vím, kde hledat sociální a právní poradenství v době ztráty (úřady, poradny, hospice, sociální pracovník).',
  'Zvážil/a jsem, zda potřebuji informace o dávkách nebo příspěvcích.',
  'Vím, že cílem podpůrné péče je co nejlepší život v dané situaci – s úlevou a jistotou.',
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
          { name: 'Podpůrná a úlevová péče při vážném onemocnění', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Podpůrná a úlevová péče při vážném onemocnění<br />
          <span class="text-lg"
            >Hospicová péče, péče, která pomáhá zvládat bolest, obtíže a nejistotu, aby se dalo žít
            co nejlépe</span
          >
        </h1>
        <h2>
          <font-awesome-icon class="text-health-500" :icon="faVideoCamera"></font-awesome-icon>
          VIDEO
        </h2>
        <VideoWithTelemetry video-id="domaci-hospic-kratka" :src="hospicVideo" />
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
            <div class="font-bold">SITUACE 1 – „Je čas mluvit o podpůrné (paliativní) péči?“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Paní Alena (69 let) se léčila s pokročilým onemocněním. Poslední týdny ji trápila
                bolest, únava a obavy z budoucnosti. Nechtěla „překážet“ rodině, ale potřebovala,
                aby někdo pomohl řešit symptomy a plán další péče.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgSit1" />
            </div>
            <DecisionActivity :activity="decision1" hide-correctness />
          </li>
          <li>
            <div class="font-bold">SITUACE 2 – „Kde čerpat hospicovou péči?“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Pan Karel (74 let) chtěl být co nejdéle doma, ale jeho stav se zhoršoval. Rodina
                měla strach, že péči nezvládne. Přáli si, aby byl v bezpečí, bez bolesti a s
                podporou i pro blízké.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgSit2" />
            </div>
            <DecisionActivity :activity="decision2" hide-correctness />
          </li>
          <li>
            <div class="font-bold">SITUACE 3 – „Duševní zdraví a podpora pečujících“</div>
            <div class="grid grid-cols-3 space-x-3">
              <p class="my-auto col-span-2">
                Paní Jana (58 let) pečovala o maminku s vážným onemocněním. Měla pocit viny, byla
                vyčerpaná, špatně spala a často plakala. Zároveň se bála, že „to nezvládá“.
              </p>
              <img-lightbox class="grow object-contain col-span-1" :src="imgSit3" />
            </div>
            <DecisionActivity :activity="decision3" hide-correctness />
          </li>
        </ol>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2>Podpůrná a hospicová péče</h2>
            <p class="py-0 m-0">
              Doplňte slova, která souvisejí s hospicovou a podpůrnou péčí. Podpůrná a hospicová
              péče se zaměřuje na úlevu a co nejlepší život v dané situaci.
            </p>
            <!-- NOTE: The crossword words/tajenka were adapted from AI-generated source material and may not fully make sense -->
            <Crossword activity-id="health-podpurna-pece-krizovka-1" :words="crossword1Words" />
          </div>
          <div>
            <h2>Podpora v době ztráty</h2>
            <p class="py-0 m-0">
              Vyplňte jednoduchá slova spojená s podporou po úmrtí a v období truchlení.
            </p>
            <!-- NOTE: The crossword words/tajenka were adapted from AI-generated source material and may not fully make sense -->
            <Crossword activity-id="health-podpurna-pece-krizovka-2" :words="crossword2Words" />
          </div>
        </div>

        <h2>Co je paliativní a hospicová péče</h2>
        <p>
          Tyto služby se zaměřují na úlevu od obtíží, podporu rodiny a plánování péče podle přání
          člověka. Doplňte chybějící slova do vět.
        </p>
        <TextDragActivity
          activity-id="health-podpurna-pece-doplnovani-1"
          :text-spans="spans1"
          :missing-words="missingWords1"
          category-slug-override="health"
        />

        <h2>Právní poradenství v době ztráty</h2>
        <p>
          Po úmrtí blízkého je někdy potřeba řešit i formality. Odborné poradenství může ulevit a
          pomoci vyznat se v postupu. Doplňte vhodné slovo.
        </p>
        <TextDragActivity
          activity-id="health-podpurna-pece-doplnovani-2"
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
          quiz-name="health-podpurna-pece-myty-a-fakta"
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
          quiz-name="health-podpurna-pece-orientace-v-podpore"
        />
        <div v-if="testDone" class="flex flex-col gap-4">
          <Highlight class="mx-auto text-xl">
            <div v-if="getTestResult() >= 2">
              Odpověděli jste ANO alespoň na dvě otázky – může pro vás být užitečné zjistit více
              informací o podpůrné (paliativní) péči.
            </div>
            <div v-if="getTestResult() < 2">
              Zatím zřejmě nepotřebujete výraznější podporu. Pamatujte, že i malá pomoc může někdy
              ulevit – neváhejte se informovat předem.
            </div>
            <div v-if="testPoints[2] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 3 zvažte také hospicovou péči (např. mobilní hospic).
            </div>
            <div v-if="testPoints[3] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 4 může být vhodná psychologická nebo krizová podpora pro
              pečující.
            </div>
            <div v-if="testPoints[4] === 1" class="mt-2">
              Vzhledem k odpovědi na otázku 5 může pomoci právní nebo sociální poradenství v době
              ztráty.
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
