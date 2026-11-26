<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import Highlight from '@/components/Highlight.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import ImageOrderActivity, { type ImageOrderItem } from '@/components/ImageOrderActivity.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faSkullCrossbones,
  faPhone,
  faTriangleExclamation,
  faSprayCan,
  faPills,
  faShirt,
  faSoap,
  faSprayCanSparkles,
  faFire,
} from '@fortawesome/free-solid-svg-icons'
import { TextDragSpan, TextDragSpanType, type QuizQuestion, type QuizResult } from '@/models/models'
import img1 from '@/assets/health/prvni-pomoc/otravy-1.jpg'
import img2 from '@/assets/health/prvni-pomoc/otravy-2.jpg'
import img3 from '@/assets/health/prvni-pomoc/otravy-3.jpg'
import split00 from '@/assets/health/prvni-pomoc/split-00.png'
import split01 from '@/assets/health/prvni-pomoc/split-01.png'
import split02 from '@/assets/health/prvni-pomoc/split-02.png'
import split03 from '@/assets/health/prvni-pomoc/split-03.png'
import split04 from '@/assets/health/prvni-pomoc/split-04.png'
import split05 from '@/assets/health/prvni-pomoc/split-05.png'
import split06 from '@/assets/health/prvni-pomoc/split-06.png'
import split07 from '@/assets/health/prvni-pomoc/split-07.png'
import split08 from '@/assets/health/prvni-pomoc/split-08.png'
import split09 from '@/assets/health/prvni-pomoc/split-09.png'
import split10 from '@/assets/health/prvni-pomoc/split-10.png'
import split11 from '@/assets/health/prvni-pomoc/split-11.png'

const imageOrderItems: ImageOrderItem[] = [
  { src: split00, alt: 'Krok 1', description: 'Bezpečí: Zachránce nesmí být ohrožen.' },
  {
    src: split01,
    alt: 'Krok 2',
    description: 'Přerušení kontaktu: Zabrání dalšímu působení jedu.',
  },
  { src: split04, alt: 'Krok 5', description: 'Kontrola stavu: Zjistíme závažnost situace.' },
  { src: split05, alt: 'Krok 6', description: 'Čerstvý vzduch: Důležité u otrav plyny.' },
  { src: split06, alt: 'Krok 7', description: 'Uklidnění: Snižuje stres postiženého.' },
  { src: split02, alt: 'Krok 3', description: 'Zjištění látky: Pomáhá lékařům při léčbě.' },
  { src: split03, alt: 'Krok 4', description: 'Zjištění množství: Pomáhá určit závažnost otravy.' },
  {
    src: split07,
    alt: 'Krok 8',
    description: 'Nevyvolávat zvracení: Mohlo by poškodit jícen nebo plíce.',
  },
  { src: split08, alt: 'Krok 9', description: 'Uchování obalu: Usnadní identifikaci látky.' },
  { src: split09, alt: 'Krok 10', description: 'Přivolání pomoci: Odborná pomoc je klíčová.' },
  {
    src: split10,
    alt: 'Krok 11',
    description: 'Spolupráce s operátorem: Operátor může dát důležité pokyny.',
  },
  { src: split11, alt: 'Krok 12', description: 'Sledování stavu: Stav se může rychle změnit.' },
]

const textSpans: TextDragSpan[] = [
  new TextDragSpan('Otrava je stav, kdy se do těla dostane', TextDragSpanType.FLOW),
  new TextDragSpan('nebo', TextDragSpanType.FLOW),
  new TextDragSpan('látka. Látka se může dostat do těla', TextDragSpanType.FLOW),
  new TextDragSpan('(např. spolknutí léků, chemikálií apod.),', TextDragSpanType.FLOW),
  new TextDragSpan('(např. výpary chemikálií nebo i oxid uhelnatý), přes', TextDragSpanType.FLOW),
  new TextDragSpan('nebo', TextDragSpanType.FLOW),
  new TextDragSpan(
    '(např. vstřebávání chemikálií či pesticidů). Otrava může postihnout kohokoliv, ale',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    'jsou nejvíc ohrožené. Časté příčiny: léky, čisticí prostředky, chemikálie, alkohol, jedovaté rostliny, zkažené potraviny. Závažnost závisí na druhu látky, množství a zdravotním stavu člověka.',
    TextDragSpanType.FLOW,
  ),
]

const missingWords = [
  'škodlivá',
  'jedovatá',
  'požitím',
  'vdechnutím',
  'kůži',
  'sliznice',
  'malé děti',
]

const householdSources = [
  {
    title: 'Čisticí prostředky',
    description:
      'Obsahují chemické látky, které mohou při požití, vdechnutí nebo kontaktu s očima způsobit otravu nebo poleptání. Nebezpečné je také jejich vzájemné míchání.',
    icon: faSprayCan,
  },
  {
    title: 'Léky',
    description:
      'Léky mohou být nebezpečné při užití nesprávné dávky, záměně nebo kombinaci s jinými léky či alkoholem. Otravu mohou způsobit i běžně užívané přípravky.',
    icon: faPills,
  },
  {
    title: 'Prací prostředky',
    description:
      'Prací prášky, gely i kapsle obsahují chemické látky, které mohou při požití nebo kontaktu s očima způsobit zdravotní potíže. Zvláště nebezpečné jsou prací kapsle, které mohou připomínat bonbony.',
    icon: faShirt,
  },
  {
    title: 'Mycí prostředky',
    description:
      'Prostředky na mytí nádobí nebo koupelny mohou při požití nebo nesprávném použití podráždit trávicí trakt, oči i dýchací cesty.',
    icon: faSoap,
  },
  {
    title: 'Vůně nad toaletou (aroma difuzér)',
    description:
      'Náplně do aroma difuzérů obsahují koncentrované chemické látky nebo éterické oleje. Při požití nebo dlouhodobém vdechování ve špatně větrané místnosti mohou způsobit zdravotní potíže, zejména u citlivých osob a malých dětí.',
    icon: faSprayCanSparkles,
  },
  {
    title: 'Karma (plynový ohřívač vody)',
    description:
      'Při špatné údržbě nebo nedostatečném větrání může vznikat oxid uhelnatý. Tento plyn není vidět ani cítit a může způsobit těžkou otravu nebo ohrozit život.',
    icon: faFire,
  },
]

const firstAidRules = [
  'Jednáme rychle, ale klidně.',
  'Zajistíme bezpečí – zabráníme dalšímu kontaktu s látkou.',
  'Nenutíme ke zvracení, může to být nebezpečné.',
  'Zjistíme, co bylo požito, v jakém množství, uchováme obal.',
  'Při vdechnutí škodlivin přesuneme člověka na čerstvý vzduch.',
  'Sledujeme vědomí a dýchání.',
  'Pokud je člověk v bezvědomí, kontrolujeme dýchání a případně zahájíme resuscitaci.',
  'Ve vážných případech na nic nečekáme a voláme záchrannou službu na čísle 155.',
]

const childRules = [
  'Děti často dávají věci do úst → vysoké riziko otravy.',
  'Nebezpečné jsou barevné tablety, voňavé čisticí prostředky, chemikálie v lahvích od nápojů.',
  'Při podezření na otravu okamžitě voláme ZZS nebo TIS.',
  'Dítě uklidňujeme a hlídáme, aby dál nic nepožilo.',
]

const preventionRules = [
  'Nebezpečné látky ukládat mimo dosah dětí, ideálně zamčené.',
  'Léky a chemikálie nechávat v původních obalech.',
  'Nikdy nepřelévat chemikálie do lahví od nápojů.',
  'Při práci s chemikáliemi dodržovat bezpečnostní pokyny.',
]

const tfQuiz: QuizQuestion[] = [
  {
    question: 'Může dojít k otravě pouze požitím jedovaté látky?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      'Otrava může vzniknout také vdechnutím škodlivých plynů nebo vstřebáním látky přes kůži.',
  },
  {
    question: 'Je správné vyvolat zvracení při každé otravě požitím látky?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      'Vyvolání zvracení může být nebezpečné a může poškodit jícen nebo způsobit vdechnutí zvratků.',
  },
  {
    question: 'Může otravu způsobit i běžný čisticí prostředek z domácnosti?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation:
      'Mnoho čisticích prostředků obsahuje chemické látky, které mohou být při požití nebo vdechnutí nebezpečné.',
  },
  {
    question: 'Může být otrava způsobena i vdechováním škodlivých plynů?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Typickým příkladem je otrava oxidem uhelnatým nebo výpary chemikálií.',
  },
  {
    question:
      'Patří Toxikologické informační středisko mezi instituce, které mohou poradit při otravě?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation:
      'Toxikologické informační středisko poskytuje nepřetržité odborné rady při otravách.',
  },
  {
    question: 'Je vhodné uchovat obal od látky, která mohla otravu způsobit?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Obal pomůže lékařům nebo operátorovi zjistit, o jakou látku se jedná.',
  },
  {
    question: 'Může být jedním z příznaků otravy zmatenost nebo ospalost?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Tyto příznaky patří mezi časté projevy některých otrav.',
  },
  {
    question: 'Jsou malé děti méně ohrožené otravami než dospělí?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation:
      'Malé děti patří mezi nejrizikovější skupiny, protože často zkoumají okolí a dávají si věci do úst.',
  },
  {
    question: 'Je bezpečné přelévat chemické látky do lahví od nápojů?',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Hrozí jejich záměna za pití a následná otrava.',
  },
  {
    question:
      'Při otravě vdechnutím škodlivého plynu je vhodné přemístit postiženého na čerstvý vzduch.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Odstranění z nebezpečného prostředí je jeden z prvních kroků první pomoci.',
  },
  {
    question: 'Může být náhlá změna chování u dítěte příznakem otravy?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'U dětí se otrava často projeví změnou chování nebo apatií.',
  },
  {
    question: 'Je vždy nutné při vážné otravě přivolat zdravotnickou záchrannou službu?',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Závažné otravy mohou být život ohrožující a vyžadují odbornou pomoc.',
  },
]

const tfResults: QuizResult[] = [
  {
    text: 'Znalosti o otravách máte na dobré úrovni. Nezapomeňte, že rychlé a klidné jednání může zachránit život.',
    threshold: 0,
  },
]

const testQuiz: QuizQuestion[] = [
  {
    question: 'Co je otrava?',
    answers: [
      { text: 'Stav, kdy tělo dostane více vitamínů', isCorrect: false },
      { text: 'Stav, kdy se do organismu dostane škodlivá nebo jedovatá látka', isCorrect: true },
      { text: 'Stav, kdy je člověk unavený', isCorrect: false },
    ],
    explanation: 'Otrava vzniká působením škodlivé látky na organismus.',
  },
  {
    question: 'Kam je možné zavolat při podezření na otravu a získat odbornou radu?',
    answers: [
      { text: 'Toxikologické informační středisko', isCorrect: true },
      { text: 'Dopravní podnik', isCorrect: false },
      { text: 'Horská služba', isCorrect: false },
    ],
    explanation: 'TIS poskytuje nepřetržité rady při otravách.',
  },
  {
    question: 'Která z těchto látek může způsobit otravu v domácnosti?',
    answers: [
      { text: 'Čisticí prostředky', isCorrect: true },
      { text: 'Voda', isCorrect: false },
      { text: 'Chléb', isCorrect: false },
    ],
    explanation: 'Mnoho domácích chemikálií je při požití nebo vdechnutí nebezpečných.',
  },
  {
    question: 'Co je důležité zjistit při podezření na otravu požitím látky?',
    answers: [
      { text: 'Jaká látka byla požita', isCorrect: true },
      { text: 'Kolik je hodin', isCorrect: false },
      { text: 'Jaké je počasí', isCorrect: false },
    ],
    explanation: 'Druh látky pomůže lékařům zvolit správný postup.',
  },
  {
    question: 'Co je vhodné udělat při otravě vdechnutím škodlivého plynu?',
    answers: [
      { text: 'Nechat postiženého ležet na místě', isCorrect: false },
      { text: 'Přemístit postiženého na čerstvý vzduch', isCorrect: true },
      { text: 'Zavřít okna', isCorrect: false },
    ],
    explanation: 'Postiženého je nutné co nejrychleji dostat mimo zdroj plynu.',
  },
  {
    question: 'Který z těchto příznaků může být projevem otravy?',
    answers: [
      { text: 'Zvracení', isCorrect: true },
      { text: 'Zlepšení zraku', isCorrect: false },
      { text: 'Zvýšená chuť k jídlu', isCorrect: false },
    ],
    explanation: 'Nevolnost a zvracení patří mezi časté příznaky otrav.',
  },
  {
    question: 'Proč jsou malé děti ohroženější otravami?',
    answers: [
      { text: 'Protože často zkoumají věci a dávají si je do úst', isCorrect: true },
      { text: 'Protože pijí více vody', isCorrect: false },
      { text: 'Protože více spí', isCorrect: false },
    ],
    explanation: 'Děti často ochutnávají neznámé látky.',
  },
  {
    question: 'Jak je nejbezpečnější skladovat chemické látky doma?',
    answers: [
      { text: 'V lahvích od nápojů', isCorrect: false },
      { text: 'V původních obalech a mimo dosah dětí', isCorrect: true },
      { text: 'Na kuchyňském stole', isCorrect: false },
    ],
    explanation: 'Původní obal obsahuje důležité informace a snižuje riziko záměny.',
  },
  {
    question: 'Který plyn je známý tím, že může způsobit nebezpečnou otravu při vdechnutí?',
    answers: [
      { text: 'Oxid uhelnatý', isCorrect: true },
      { text: 'Kyslík', isCorrect: false },
      { text: 'Dusík', isCorrect: false },
    ],
    explanation: 'Oxid uhelnatý je bezbarvý a velmi nebezpečný plyn.',
  },
  {
    question: 'Co by měl člověk udělat při vážném podezření na otravu?',
    answers: [
      { text: 'Zavolat zdravotnickou záchrannou službu', isCorrect: true },
      { text: 'Počkat, jestli se stav zlepší', isCorrect: false },
      { text: 'Jít spát', isCorrect: false },
    ],
    explanation: 'Otrava může být život ohrožující a vyžaduje rychlou pomoc.',
  },
  {
    question: 'Co je důležité sledovat u postiženého při podezření na otravu?',
    answers: [
      { text: 'Barvu oblečení', isCorrect: false },
      { text: 'Dýchání a vědomí', isCorrect: true },
      { text: 'Typ telefonu', isCorrect: false },
    ],
    explanation: 'Stav vědomí a dýchání jsou klíčové pro posouzení závažnosti.',
  },
  {
    question: 'Co je častou příčinou otrav u dětí?',
    answers: [
      { text: 'Hračky', isCorrect: false },
      { text: 'Léky a čisticí prostředky', isCorrect: true },
      { text: 'Školní sešity', isCorrect: false },
    ],
    explanation: 'Barevné tablety nebo voňavé prostředky mohou děti lákat k ochutnání.',
  },
]

const testResults: QuizResult[] = [
  {
    text: 'Výborně! Máte přehled o otravách a první pomoci při nich. Nezapomeňte na důležitá telefonní čísla.',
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
          { name: 'Otravy', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Otravy<br />
          <span class="text-lg"
            >Jak rozpoznat otravu a jaké kroky podniknout při podezření na otravu</span
          >
        </h1>

        <h2>Víte, jak lze charakterizovat otravu?</h2>
        <text-drag-activity
          activity-id="health-otravy-doplnovani"
          :text-spans="textSpans"
          :missing-words="missingWords"
        />

        <img-lightbox :src="img1" alt="Charakteristika otravy" />

        <h2>Jaké jsou příznaky otravy?</h2>
        <img-lightbox :src="img2" alt="Příznaky otravy" />
        <Highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon
              :icon="faTriangleExclamation"
              class="text-3xl text-health-500 shrink-0"
            />
            <div>
              Pozor, tyto příznaky se nemusí objevit všechny najednou, záleží vždy na konkrétním
              druhu otravy. Někdy se projeví pouze jeden nebo dva.
            </div>
          </div>
        </Highlight>

        <h2>Kam se obrátit v případě podezření na otravu?</h2>
        <div class="term-grid health">
          <div class="max-w-md mx-auto">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white"
                :icon="faTriangleExclamation"
                aria-hidden="true"
              />
              <span>Toxikologické informační středisko (TIS)</span>
            </div>
            <ul class="list-disc list-inside mt-2">
              <li>Poskytuje rady při otravách léky, chemikáliemi, rostlinami, houbami.</li>
              <li>Funguje 24 hodin denně.</li>
              <li>TIS je dobré mít uložené v telefonu.</li>
            </ul>
            <div class="text-2xl font-bold text-health-600 mt-2 flex items-center gap-2">
              <font-awesome-icon :icon="faPhone" class="text-health-400" />
              224 91 92 93
            </div>
            <div class="text-2xl font-bold text-health-600 flex items-center gap-2">
              <font-awesome-icon :icon="faPhone" class="text-health-400" />
              224 91 54 02
            </div>
          </div>
        </div>

        <h2>Základní pravidla první pomoci při otravách</h2>
        <div class="term-grid health">
          <div v-for="(rule, i) in firstAidRules" :key="i">
            <div>{{ rule }}</div>
          </div>
        </div>

        <h2>Jak je to s otravami u malých dětí?</h2>
        <div class="term-grid health">
          <div v-for="(rule, i) in childRules" :key="i">
            <div>{{ rule }}</div>
          </div>
        </div>

        <h2>Jak je to s prevencí?</h2>
        <div class="term-grid health">
          <div v-for="(rule, i) in preventionRules" :key="i">
            <div>{{ rule }}</div>
          </div>
        </div>

        <h2>Zdroje otrav v domácnosti</h2>
        <p>
          Zkuste se zamyslet nad tím, co všechno může v domácím prostředí způsobit otravu. Podívejte
          se na obrázek a pokuste se označit místa, která mohou být zdrojem otrav.
        </p>
        <img-lightbox :src="img3" alt="Zdroje otrav v domácnosti" />
        <div class="term-grid health">
          <div v-for="item in householdSources" :key="item.title">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white"
                :icon="item.icon"
                aria-hidden="true"
              />
              <span>{{ item.title }}</span>
            </div>
            <div>{{ item.description }}</div>
          </div>
        </div>

        <h2>Poznáte, co je správné?</h2>
        <sequential-quiz
          shuffle-answers
          :questions="tfQuiz"
          :results="tfResults"
          quiz-name="health-otravy-pravda-nepravda"
        />

        <h2>Vyzkoušejte si své znalosti v testu</h2>
        <sequential-quiz
          shuffle-answers
          :questions="testQuiz"
          :results="testResults"
          quiz-name="health-otravy-znalostni-test"
        />

        <h2>Seřaďte správný postup první pomoci při otravě</h2>
        <ImageOrderActivity activity-id="health-otravy-razeni-obrazku" :items="imageOrderItems" />

        <highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon
              :icon="faSkullCrossbones"
              class="text-3xl text-health-500 shrink-0"
            />
            <div>
              Nezapomeňte: při podezření na otravu jednejte rychle, ale klidně. Zjistěte, co bylo
              požito, uchováte obal a v případě vážného stavu volejte záchrannou službu 155 nebo
              TIS.
            </div>
          </div>
        </highlight>
      </div>
    </div>
  </div>
</template>
