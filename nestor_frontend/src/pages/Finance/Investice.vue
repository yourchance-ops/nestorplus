<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faVideo,
  faBook,
  faCalculator,
  faPuzzlePiece,
  faLightbulb,
  faExclamationTriangle,
  faLifeRing,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_6.mp4'
import ImgLightbox from '@/components/ImgLightbox.vue'
import imgPoradce from '@/assets/finance/l6/L6_infogr1_poradce.png'
import imgInfo from '@/assets/finance/l6/L6_infogr2_kde-hledat-info.png'

const calculators = [
  {
    title: 'Kalkulačka investic (Finboss.io)',
    url: 'https://finboss.io/trhy/kalkulacky/slozene-uroceni',
  },
  {
    title: 'Kalkulačka spoření a investic (Peníze.cz)',
    url: 'https://www.penize.cz/kalkulacky',
  },
  {
    title: 'Kalkulačka složeného úročení (Finance.cz)',
    url: 'https://www.finance.cz/kalkulacky',
  },
]

const missingWords = [
  'INVESTICE',
  'VÝNOS',
  'RIZIKO',
  'FOND',
  'PENÍZE',
  'DIVERZIFIKACE',
  'PORADCE',
  'PODVOD',
]
const spans = [
  new TextDragSpan('', TextDragSpanType.FLOW),
  new TextDragSpan('je zhodnocení úspor.\n', TextDragSpanType.FLOW),
  new TextDragSpan('znamená, kolik vydělám.\nKolísání hodnoty je', TextDragSpanType.FLOW),
  new TextDragSpan('.\nSpolečné investování realizuje', TextDragSpanType.FLOW),
  new TextDragSpan('.\nDo fondů a jednotlivých investic vkládám své', TextDragSpanType.FLOW),
  new TextDragSpan('.\n', TextDragSpanType.FLOW),
  new TextDragSpan('znamená rozložení peněz na více míst.\nFinanční', TextDragSpanType.FLOW),
  new TextDragSpan(
    'je odborníkem na finance.\nZaručený výdělek bez rizika je často',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('', TextDragSpanType.FLOW),
]

const investmentDecision: DecisionQuestion = {
  id: 'finance-investice-nabidky',
  question:
    'Paní Marie chce investovat 100 000 Kč na 5 let. Která nabídka je vhodnější pro seniorku?',
  explanation: 'Nižší riziko a možnost výběru jsou pro seniory důležitější než vysoký výnos.',
  options: [
    {
      id: 'moznost-1',
      text: 'Nabídka A\nOčekávaný výnos: 3 % ročně\nKolísání: malé\nMožnost výběru: kdykoliv',
      isCorrect: true,
    },
    {
      id: 'moznost-2',
      text: 'Nabídka B\nOčekávaný výnos: 8 % ročně\nKolísání: velké\nMožnost výběru: po 10 letech',
      isCorrect: false,
    },
  ],
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Investice a zhodnocení úspor', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Investice a zhodnocení úspor</h1>
        <p>
          Tato kapitola vám přiblíží základní možnosti, jak zhodnocovat úspory. Dozvíte se, jaký je
          rozdíl mezi spořením a investováním a jak investovat rozumně a konzervativně s ohledem na
          svůj věk a životní situaci.
        </p>
        <div>Obsah zahrnuje:</div>
        <ul class="list-disc ml-4">
          <li>Základní investiční pojmy (výnos, riziko, diverzifikace).</li>
          <li>Přehled konzervativních investičních možností.</li>
          <li>
            Praktické tipy: Jak investovat s rozvahou, vyhnout se podvodům a myslet i na budoucí
            generace.
          </li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideo"></font-awesome-icon> VIDEO:
          Investice a zhodnocení úspor
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-investice" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid md:grid-cols-2 finance">
          <div>
            <div>Investice vs. spoření</div>
            <div>
              Dám peníze tam, kde je mohu zhodnotit a mohou růst. Spoření slouží k bezpečnému
              uložení peněz na krátkodobé cíle s nízkým rizikem a výnosem, který často nepokryje
              inflaci. Investování naproti tomu nese vyšší riziko, ale nabízí potenciál zhodnocení
              nad úrovní inflace v dlouhém horizontu (5+ let). Spoření je o jistotě, investování o
              růstu.
            </div>
          </div>
          <div>
            <div>Výnos</div>
            <div>
              Kolik na investici vydělám. Např. když investuji 10 000 Kč a za rok mám 10 500 Kč,
              výnos je 500 Kč.
            </div>
          </div>
          <div>
            <div>Riziko</div>
            <div>
              Můžu i ztratit. Jak moc může hodnota investice kolísat. Někdy peníze rostou, někdy
              klesají.
            </div>
          </div>
          <div>
            <div>Likvidita</div>
            <div>
              Jak rychle dostanu peníze zpět, resp. jak rychle dokážu investici převést zpátky na
              peníze (např. prodat).
            </div>
          </div>
          <div>
            <div>Diverzifikace</div>
            <div>
              Nedávám všechny peníze na jedno místo, ale rozdělím je. Když se jedné investici
              nedaří, jiná to může vyrovnat.
            </div>
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faCalculator"></font-awesome-icon>
          KALKULAČKA
        </h2>
        <div>
          <div class="mb-3">Najdete na internetu:</div>
          <ul class="grid gap-4 md:grid-cols-3 md:gap-6">
            <li
              v-for="calculator in calculators"
              :key="calculator.url"
              class="box calculator-card flex flex-col gap-4"
            >
              <div>
                <div>{{ calculator.title }}</div>
                <div class="mt-1 text-sm font-normal text-gray-600 [overflow-wrap:anywhere]">
                  {{ calculator.url }}
                </div>
              </div>
              <a
                class="button finance mt-auto"
                target="_blank"
                rel="noopener noreferrer"
                :href="calculator.url"
                >Navštívit</a
              >
            </li>
          </ul>
          <div class="mt-3 text-center font-semibold">
            Zadáte částku, dobu a úrok. Kalkulačka ukáže, kolik můžete mít.
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          DOPLŇOVAČKA – Pojmy spojené s kyberbezpečností
        </h2>
        <TextDragActivity
          activity-id="finance-investice-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <h3>Do čeho lze investovat</h3>
        <ul class="list-disc ml-4">
          <li>Cenné papíry (akcie, dluhopisy, podílové listy – fondy)</li>
          <li>Finanční produkty (stavební spoření, doplňkové penzijní spoření...), měny</li>
          <li>
            Komodity (ropa a zemní plyn, drahé kovy a kameny, umění a starožitnosti, kryptoměny...)
          </li>
          <li>Nemovitosti (dům, byt, pozemek, pole, les...)</li>
          <li>Podnikání – vlastní nebo cizí (např. jako tichý společník)</li>
          <li>Vzdělávání – cílem je zvýšit svou hodnotu na trhu práce</li>
        </ul>
        <p class="font-bold text-2xl text-finance-600">
          Zjednodušeně: „Investovat lze do různých směrů. Je dobré nechat si poradit a zvažovat
          kromě výnosu i možná rizika.“
        </p>
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faLifeRing"></font-awesome-icon> Co
          když mi někdo nabízí super investici?
        </h3>
        <ol class="list-decimal list-inside md:ml-4 grid md:grid-cols-3 gap-6">
          <li class="box h-full">Nikdy se nerozhoduji hned</li>
          <li class="box h-full">Poradím se s rodinou</li>
          <li class="box h-full">Zavolám do banky</li>
        </ol>
        <p class="font-bold text-2xl text-finance-600">Zázraky v investování neexistují.</p>
        <h3>Jak poznat důvěryhodného finančního poradce a kde hledat informace</h3>
        <div class="grid grid-cols-2 gap-2">
          <img-lightbox class="h-full" :src="imgPoradce" />
          <img-lightbox class="h-full my-auto" :src="imgInfo" />
        </div>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Neinvestuji a/nebo věřím zázrakům.“</b></div>
          <p class="mt-2">
            Minipříběh:<br />Pan Josef dostal nabídku na „jistých 15 % ročně“. Naštěstí se poradil s
            bankou – byl to podvod.
          </p>
        </Highlight>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          ROZHODOVÁNÍ – Porovnání dvou investičních nabídek
        </h2>
        <DecisionActivity :activity="investmentDecision" />
        <Highlight class="mx-auto text-xl">
          <p>Ověřte si, jestli dobře rozumíte investicím a zhodnocení úspor v krátkém kvízu.</p>
          <div class="flex gap-2 justify-around w-full">
            <RouterLink to="/financni/investice/test" class="button finance"
              >Spustit závěrečný test</RouterLink
            >
            <RouterLink to="/financni/krizove-situace" class="button finance"
              >Přejít na další lekci</RouterLink
            >
          </div>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box {
  @apply font-semibold border rounded-3xl border-finance-300 shadow-sm my-auto p-4 bg-white;
}

.calculator-card {
  @apply m-0 h-auto;
}

lightbox {
  @apply border-finance-300 border rounded-3xl p-2 bg-white mx-auto mt-2;
  max-height: 50vh;
}


.correct {
  @apply cursor-not-allowed;
}

.incorrect {
  @apply cursor-not-allowed;
}
</style>
