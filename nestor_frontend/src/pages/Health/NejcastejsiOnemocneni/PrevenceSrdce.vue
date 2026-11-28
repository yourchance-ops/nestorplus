<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import Highlight from '@/components/Highlight.vue'
import SupplementaryLinkCard from '@/components/SupplementaryLinkCard.vue'
import BMICalculator from '@/components/BMICalculator.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import {
  TextDragSpan,
  TextDragSpanType,
  type QuizPointQuestion,
  type QuizQuestion,
  type QuizResult,
} from '@/models/models'
import { ref } from 'vue'
import Crossword from '@/components/Crossword.vue'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/health/prevence-srdce/prevence-srdce.mp4'
import subtitlesSrc from '@/assets/health/prevence-srdce/prevence-srdce.cs.vtt?url'

const recommendedLinks = [
  {
    title: 'Prevence srdečních a cévních onemocnění (PDF)',
    description: 'Příručka pro pacienty o rizikových faktorech a možnostech prevence.',
    source: 'Evropská kardiologická společnost (ESC)',
    href: 'https://ca-ko.cz/wp-content/uploads/2023/02/doporucene_postupy_ESC_v06.pdf',
  },
  {
    title: 'Vysoký krevní tlak',
    description: 'Informace pro pacienty o vysokém krevním tlaku a jeho léčbě.',
    source: 'Česká společnost pro hypertenzi',
    href: 'https://www.hypertension.cz/pro-pacienty/',
  },
]

const quiz1: QuizQuestion[] = [
  {
    question: 'Kde se v těle nachází srdce?',
    answers: [
      { text: 'Na pravé straně břicha', isCorrect: false },
      { text: 'Uprostřed hrudníku s mírným posunem doleva', isCorrect: true },
      { text: 'Vpravo v hrudníku s mírným posunem doprostřed', isCorrect: false },
    ],
  },
  {
    question: 'Kolik má srdce chlopní?',
    answers: [
      { text: '2', isCorrect: false },
      { text: '3', isCorrect: false },
      { text: '4', isCorrect: true },
    ],
  },
  {
    question: 'Jaká je hlavní úloha tepen?',
    answers: [
      { text: 'Vést krev od srdce k orgánům', isCorrect: true },
      { text: 'Ukládat cholesterol', isCorrect: false },
      { text: 'Ukládat kyslík', isCorrect: false },
    ],
  },
  {
    question: 'Jak se jmenuje největší tepna v těle?',
    answers: [
      { text: 'Aorta', isCorrect: true },
      { text: 'Krční tepna', isCorrect: false },
      { text: 'Plicní tepna', isCorrect: false },
    ],
  },
  {
    question: 'Kolik přibližně váží srdce dospělého člověka?',
    answers: [
      { text: '50 g', isCorrect: false },
      { text: '300 g', isCorrect: true },
      { text: '1 kg', isCorrect: false },
    ],
  },
  {
    question:
      'Jak se nazývá fáze srdeční činnosti, kdy se srdce stahuje a pumpuje krev dál do těla? ',
    answers: [
      { text: 'Diastola', isCorrect: false },
      { text: 'Systola', isCorrect: true },
      { text: 'Relaxace', isCorrect: false },
    ],
  },
  {
    question: 'Které cévy vedou okysličenou krev z plic do srdce?',
    answers: [
      { text: 'Plicní žíly', isCorrect: true },
      { text: 'Plicní tepny', isCorrect: false },
      { text: 'Dolní dutá žíla', isCorrect: false },
    ],
  },
  {
    question: 'Co pomáhá udržet cévy pružné a zdravé?',
    answers: [
      { text: 'Pravidelný pohyb', isCorrect: true },
      { text: 'Kouření', isCorrect: false },
      { text: 'Častá konzumace velmi slaných jídel', isCorrect: false },
    ],
  },
  {
    question: 'Jak se nazývá krevní tlak v tepnách při stahu srdce?',
    answers: [
      { text: 'Horní (systolický) tlak', isCorrect: true },
      { text: 'Dolní (diastolický) tlak', isCorrect: false },
      { text: 'Pulzní tlak', isCorrect: false },
    ],
  },
  {
    question: 'Co zajišťují žíly?',
    answers: [
      { text: 'Přivádějí krev k srdci', isCorrect: true },
      { text: 'Pumpují krev do těla', isCorrect: false },
      { text: 'Filtrují krev', isCorrect: false },
    ],
  },
]

const quiz2: QuizPointQuestion[] = [
  {
    question: 'Udělám si během dne aspoň pár minut na protažení nebo chůzi?',
    answers: [
      { text: 'Ano, skoro každý den', points: 2 },
      { text: 'Občas', points: 1 },
      { text: 'Moc ne', points: 0 },
    ],
  },
  {
    question: 'Snažím se omezovat stres a dopřát si chvíli klidu?',
    answers: [
      { text: 'Ano, vím, že mi to prospívá', points: 2 },
      { text: 'Někdy', points: 1 },
      { text: 'Většinou na to zapomínám', points: 0 },
    ],
  },
  {
    question: 'Piju během dne dostatek vhodných tekutin (např. voda, čaj, neslazené tekutiny)?',
    answers: [
      { text: 'Ano', points: 2 },
      { text: 'Spíš ano', points: 1 },
      { text: 'Spíš ne, většinou na to zapomínám', points: 0 },
    ],
  },
  {
    question: 'Zajímám se o své zdraví a rád/a se dozvím něco nového?',
    answers: [
      { text: 'Určitě', points: 2 },
      { text: 'Pokud je to jednoduché', points: 1 },
      { text: 'Spíše ne, ale mohl/a bych začít', points: 0 },
    ],
  },
  {
    question: 'Udělám aspoň jeden malý krok pro své zdraví, když vím, že to má smysl?',
    answers: [
      { text: 'Ano, rád/a', points: 2 },
      { text: 'Někdy', points: 1 },
      { text: 'Nevím, možná', points: 0 },
    ],
  },
]

const results1: QuizResult[] = [
  {
    text: 'V dalším kvízu si zkuste jak dobře se o své srdce a cévy staráte.',
    threshold: 0,
  },
]

const spans: TextDragSpan[] = [
  { text: 'Tabák je rostlina, ze které se využívají především', lineType: TextDragSpanType.FLOW },
  { text: '. Ty se suší, fermentují a vyrábí se z nich', lineType: TextDragSpanType.FLOW },
  {
    text: '. Pěstuje se ve více než 125 zemích světa. Tabák obsahuje',
    lineType: TextDragSpanType.FLOW,
  },
  { text: ', tedy', lineType: TextDragSpanType.FLOW },
  {
    text: ', na které vzniká závislost. Samotný tabák lze kouřit,',
    lineType: TextDragSpanType.FLOW,
  },
  {
    text: ', ale i šňupat. Pokud chcete svému zdraví výrazně uškodit, pak je kouření tabáku tím správným způsobem. Tabákový kouř totiž obsahuje více než',
    lineType: TextDragSpanType.FLOW,
  },
  {
    text: 'chemických látek, z nichž je přibližně 70 prokazatelnými',
    lineType: TextDragSpanType.FLOW,
  },
  {
    text: '. Při spalování tabáku vzniká oxid uhelnatý, ale také kadmium',
    lineType: TextDragSpanType.FLOW,
  },
  { text: ',', lineType: TextDragSpanType.FLOW },
  {
    text: ', nitrosaminy i kyanovodík.\nZajímavé je, že tělo začíná regenerovat už',
    lineType: TextDragSpanType.FLOW,
  },
  {
    text: 'po poslední cigaretě – klesá krevní tlak i tepová frekvence. Po 24 hodinách bez cigarety se výrazně snižuje riziko',
    lineType: TextDragSpanType.FLOW,
  },
  { text: '.\n', lineType: TextDragSpanType.FLOW },
  {
    text: 'je také velmi nebezpečné — lidé v okolí kuřáka vdechují prakticky stejné toxické látky.',
    lineType: TextDragSpanType.FLOW,
  },
]

const missingWords = [
  'listy',
  'tabákové výrobky',
  'nikotin',
  'vysoce návykovou látku',
  'žvýkat',
  '7 000',
  'karcinogeny',
  'dehet',
  'arsen',
  '20 minut',
  'srdečního infarktu',
  'Pasivní kouření',
]

const words = [
  {
    word: 'aqua aerobic',
    offset: 0,
    description: 'Jemné cvičení, často ve vodě, šetrné na klouby.',
  },
  {
    word: 'nordic walking',
    offset: 0,
    description: 'Rychlá chůze se speciálními hůlkami.',
  },
  {
    word: 'tai-chi',
    offset: 0,
    description: 'Pomalé cvičení z Číny, podporuje rovnováhu.',
  },
  {
    word: 'badminton',
    offset: 0,
    description: 'Sport, u kterého se využívají rakety a lehký košíček.',
  },
  {
    word: 'cyklistika',
    offset: 0,
    description: 'Jízda na dvou kolech.',
  },
  {
    word: 'jóga',
    offset: 0,
    description: 'Pomalé cvičení z Indie, které učí vnitřnímu klidu a vyrovnanosti.',
  },
]

const hypertensionQuestions: QuizQuestion[] = [
  {
    question: 'Hypertenze je onemocněním, které může řadu let probíhat zcela bezpříznakově.',
    answers: [
      { text: 'Ano', isCorrect: false },
      { text: 'Ne', isCorrect: true },
    ],
  },
]

const hypertensionResults: QuizResult[] = [
  {
    text: 'Vysoký krevní tlak (hypertenze) je stav, kdy je krevní tlak trvale zvýšen nad normální hodnoty. Může být způsoben různými faktory, včetně genetické predispozice, nezdravého životního stylu, obezity, nedostatku pohybu a stresu. Hypertenze zvyšuje riziko srdečních onemocnění, mrtvice a dalších zdravotních komplikací. Je důležité pravidelně měřit krevní tlak a přijímat opatření k jeho kontrole, jako je zdravá strava, pravidelná fyzická aktivita a případně i léky předepsané lékařem.',
    threshold: 0,
  },
]

const mostCommon = ref(-1)

function onQuizComplete(points: number[]) {
  const frequencyMap: number[] = [0, 0, 0]
  for (const point of points) {
    frequencyMap[point] = frequencyMap[point]! + 1
  }

  mostCommon.value = frequencyMap.indexOf(Math.max(...frequencyMap))
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Nejčastější onemocnění', to: '/zdravotni/nejcastejsi-onemocneni' },
          { name: 'Onemocnění postihující srdce a cévy', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Onemocnění postihující srdce a cévy</h1>
        <p>
          Onemocnění srdce a cév patří mezi nejčastější onemocnění české populace, zejména ve vyšším
          věku. Srdce a cévy společně tvoří oběhový systém, který zajišťuje přísun kyslíku a živin
          ke všem tkáním v těle. Zajišťuje také odvádění odpadních látek z tkání a podílí se na
          udržení tělesné teploty. Když jejich funkce není optimální, ovlivňuje to celé zdraví
          člověka. Mezi nejběžnější problémy patří vysoký krevní tlak (neboli hypertenze),
          ischemická choroba srdeční (znáte jí i pod zkratkou ICHS), poruchy rytmu a onemocnění
          tepen způsobené ukládáním tukových látek v jejich stěnách.
        </p>
        <p>
          Dobrou zprávou je, že do značné míry lze těmto chorobám předcházet – například zdravou
          stravou, pravidelným pohybem, omezením stresu a vyhýbáním se rizikovým způsobům chování.
          Znalost rizik a včasná prevence tak mohou významně přispět k ochraně našeho zdraví.
        </p>
        <h2>Co všechno víte o oběhovém systému?</h2>
        <p>
          Pojďme se pro začátek podívat, co všechno o oběhovém systému víte. Je to taková malá
          mentální rozcvička – můžete si zkusit i zlepšit skóre a možná vás překvapí, kolik toho
          znáte.
        </p>
        <sequential-quiz
          shuffle-answers
          :questions="quiz1"
          :results="results1"
          quiz-name="health-prevence-srdce-znalostni-kviz"
        />
        <h2>Jak se o své srdce a cévy staráte?</h2>
        <p>Zkuste u každé otázky označit odpověď podle toho, co na vás nejvíc sedí.</p>
        <point-quiz
          shuffle-answers
          v-if="mostCommon == -1"
          @complete="onQuizComplete"
          :questions="quiz2"
          quiz-name="health-prevence-srdce-pece-o-srdce"
        />
        <highlight v-if="mostCommon == 2">
          Skvělé! Děláte toho pro své srdce opravdu hodně. Jen tak dál — i malé kroky mají velký
          význam.
        </highlight>
        <highlight v-else-if="mostCommon == 1">
          Jste na dobré cestě. Stačí několik drobných změn, které mohou vašemu srdci výrazně
          prospět. I tento test může být tím prvním krokem.
        </highlight>
        <highlight v-else-if="mostCommon == 0">
          Nic se neděje — každý začíná někde. Tenhle test ukazuje, že stojí za to věnovat srdci
          trochu více pozornosti. I jedna malá změna může být velkým začátkem. Není třeba se toho
          bát.
        </highlight>
        <p class="text-bold text-xl text-health-500">
          Když už víte, jak jste na tom se znalostmi i motivací, pojďte se také dozvědět něco málo o
          samotných srdečně cévních chorobách.
        </p>
        <h2>Která onemocnění do skupiny srdečné cévních chorob (též kardiovaskulárních) patří?</h2>
        <div class="term-grid health">
          <div>
            <div>Infarkt myokardu</div>
            <div>Mnohdy pod zkratkou IM</div>
          </div>
          <div>
            <div>Ischemické cévní mozkové příhody</div>
            <div>Lidově mrtvice</div>
          </div>
          <div>
            <div>Ischemickou chorobu dolních končetin</div>
            <div>Mnohdy pod zkratkou ICHDK</div>
          </div>
          <div>
            <div>Vysoký krevní tlak</div>
            <div>Znám také jako hypertenze</div>
          </div>
        </div>
        <h2>Víte, že…?</h2>
        <!-- Add images - (pokud by to šlo, bylo by dobré doplnit obrázky u každého bodu, např. mumií, Giovanniho Battisty Morgagniho, Jamese Herrickena a cholesterolu) -->
        <ol class="tip-list health two-cols large-markers p-4">
          <li>
            Nezdravý životní styl má své kořeny již v dávné historii. Známky kornatění tepen lze
            pozorovat i na mumiích staroegyptských faraonů.
          </li>
          <li>
            Již v roce 1761 italský lékař Giovanni Battista Morgagni popsal zvápenatění věnčitých
            tepen na srdci.
          </li>
          <li>
            Až v roce 1912 byly americkým lékařem Jamesem Herrickem popsány následky uzávěru tepen,
            které vyživují srdce. Kromě náhlé smrti a anginy pectoris také poprvé zmínil i příznaky
            infarktu myokardu.
          </li>
          <li>LDL (tedy „zlý cholesterol“) byl objeven až v roce 1950.</li>
        </ol>
        <h2>Video prezentace</h2>
        <VideoWithTelemetry
          :src="videoSrc"
          :subtitles="{ src: subtitlesSrc, language: 'cs', label: 'Čeština' }"
          video-id="health-prevence-srdce"
        />
        <h2>Co pro sebe mohu udělat sám/a ve vztahu k prevenci srdečně-cévních onemocnění?</h2>
        <!-- Original request was to put the activities into the boxes, but I feel like that would be too cramped -->
        <div class="term-grid health">
          <div>
            <div>Udržet si správnou hmotnost, sledovat svůj Body Mass Index (BMI) a obvod pasu</div>
            <div>
              <BMICalculator />
            </div>
          </div>
          <div>
            <div>Nekouřit (a pokud kouřím, pak přestat)</div>
            <div>
              Nikotin je opravdu zdraví škodlivý a k poškození stačí i malá dávka. Pozor si musí dát
              i pasivní kuřáci.
            </div>
          </div>
          <div>
            <div>Mít vhodnou fyzickou aktivitu</div>
            <ul class="list-disc list-inside">
              <li>má pozitivní vliv na metabolismus</li>
              <li>má velmi dobrý vliv na náladu – psychickou kondici</li>
              <li>
                pomůže nám s redukcí nadváhy a udržením vhodné hmotnosti (a taky protáhne tělo)
              </li>
              <li>ale nesmíte zapomínat na svůj zdravotní stav, možnosti a schopnosti.</li>
            </ul>
          </div>
          <div>
            <div>Udržovat si správnou hodnotu krevního tlaku</div>
            <div>
              Nezapomínejte, že Váš krevní tlak je jako ukazatel toho, jak se tvé tělo cítí uvnitř.
              Když mu budete věnovat pár minut denně, dokážete odhalit problémy dřív, než se stanou
              vážnými. Hodnoty krevního tlaku nejsou jen číslo – je to cesta k tomu, jak být
              zdravější a silnější každý den.
            </div>
          </div>
        </div>
        <h2>Co jste možná o tabáku a nikotinu nevěděli</h2>
        <text-drag-activity
          activity-id="health-prevence-srdce-doplnovani"
          :text-spans="spans"
          :missing-words="missingWords"
        />
        <h2>Které sporty mohou být ty vhodné?</h2>
        <p>
          Zkuste je najít při řešení křížovky – kris kros. Vyplňte do políček názvy sportů podle
          nápovědy. Všechna slova jsou psána v jednotném čísle
        </p>
        <crossword activity-id="health-prevence-srdce-krizovka" :words="words" />
        <h2>Krevní tlak - Pravda, nebo lež?</h2>
        <p>Pokuste se rozhodnout, zda se jedná o pravdivé či nepravdivé tvrzení.</p>
        <sequential-quiz
          shuffle-answers
          :questions="hypertensionQuestions"
          :results="hypertensionResults"
          quiz-name="health-prevence-srdce-krevni-tlak"
        />
        <section aria-labelledby="heart-prevention-links" class="my-8">
          <h2 id="heart-prevention-links" class="mt-0">Doporučené odkazy</h2>
          <ul class="grid gap-4 md:grid-cols-2">
            <li v-for="link in recommendedLinks" :key="link.href">
              <SupplementaryLinkCard v-bind="link" class="h-full" />
            </li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>
