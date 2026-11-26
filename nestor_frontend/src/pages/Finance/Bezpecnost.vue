<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBook,
  faExclamationTriangle,
  faLightbulb,
  faLock,
  faPersonCircleExclamation,
  faPuzzlePiece,
  faVideoCamera,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_5.mp4'
import ImgLightbox from '@/components/ImgLightbox.vue'
import img1 from '@/assets/finance/l5/L5_infogr1_jak-vytvorit-silne-heslo.png'
import img2 from '@/assets/finance/l5/L5_infogr2_kam-ulozit-PIN.png'
import imgZprava1 from '@/assets/finance/l5/L5_infogr3_zprava1.png'
import imgZprava2 from '@/assets/finance/l5/L5_infogr4_zprava2.png'
import imgZprava3 from '@/assets/finance/l5/L5_infogr5_zprava3.png'

const missingWords = ['PHISHING', 'PODVOD', 'CVV', 'PIN', 'ODKAZ', 'BANKA', 'SMS', 'EMAIL']
const spans = [
  new TextDragSpan('Podvodná zpráva se nazývá', TextDragSpanType.FLOW),
  new TextDragSpan('.\n', TextDragSpanType.FLOW),
  new TextDragSpan('je např. falešná nabídka.\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    'je 3místný bezpečnostní kód na zadní straně platební karty, který slouží k ověření při online nákupech.\n',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    'je číslo k platební kartě, které používáme např. pro výběr z bankomatu.\nPodtržené slovo, na které mohu kliknout, je',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    'je instituce, která mi spravuje účet.\nKrátká textová zpráva má zkratku',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    '. V některých případech je pro přihlášení nutné jednorázové heslo z této zprávy.\nElektronické poště říkáme',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.', TextDragSpanType.FLOW),
]

const messageDecision1: DecisionQuestion = {
  id: 'finance-bezpecnost-zprava-1',
  question: 'Je bezpečné kliknout?',
  explanation: 'Banka nikdy neposílá odkazy na potvrzení údajů.',
  options: [
    {
      id: 'moznost-1',
      text: 'ANO',
      isCorrect: false,
    },
    {
      id: 'moznost-2',
      text: 'NE',
      isCorrect: true,
    },
  ],
}

const messageDecision2: DecisionQuestion = {
  id: 'finance-bezpecnost-zprava-2',
  question: 'Je bezpečné kliknout?',
  explanation: 'Je to typický podvod. Vždy si ověřte voláním',
  options: [
    {
      id: 'moznost-1',
      text: 'ANO',
      isCorrect: false,
    },
    {
      id: 'moznost-2',
      text: 'NE',
      isCorrect: true,
    },
  ],
}

const messageDecision3: DecisionQuestion = {
  id: 'finance-bezpecnost-zprava-3',
  question: 'Je bezpečné kliknout?',
  explanation: 'Podvodníci lákají na falešné objednávky.',
  options: [
    {
      id: 'moznost-1',
      text: 'ANO',
      isCorrect: false,
    },
    {
      id: 'moznost-2',
      text: 'NE',
      isCorrect: true,
    },
  ],
}

const fraudDecision: DecisionQuestion = {
  id: 'finance-bezpecnost-podvodna-nabidka',
  question: 'Vyberte, která nabídka je podvodná.',
  explanation: 'Zaručený výdělek bez rizika neexistuje.',
  options: [
    {
      id: 'moznost-1',
      text: 'Nabídka A\nSpoření s úrokem 2 % ročně od známé banky.',
      isCorrect: false,
    },
    {
      id: 'moznost-2',
      text: 'Nabídka B\nZaručený výdělek 20 % měsíčně bez rizika. Pošlete peníze hned.',
      isCorrect: true,
    },
    {
      id: 'moznost-3',
      text: 'Nabídka C\nSleva 15 % v e-shopu při registraci.',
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
          { name: 'Bezpečnost v oblasti financí', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Bezpečnost v oblasti financí</h1>
        <p>
          Tato kapitola se věnuje ochraně před podvody a nekalými praktikami. Naučíte se, jak
          rozpoznat phishing, zabezpečit svá data a postupovat při podezřelých situacích.
        </p>
        <div>Obsah zahrnuje:</div>
        <ul class="list-disc ml-4">
          <li>Jak si ověřit informace o finančních produktech a službách.</li>
          <li>Jak chránit osobní údaje (PIN, CVV, hesla).</li>
          <li>Rozpoznávání podvodných e-mailů, telefonátů a nabídek.</li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideoCamera"></font-awesome-icon>
          VIDEO: Bezpečnost v oblasti financí
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-bezpecnost" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid finance">
          <div>
            <div>Digitální identita</div>
            <div>
              Slouží v on-line světě k ověření, že se jedná skutečně o nás (identifikuje nás), a
              umožňuje nám přístup např. k bankovnictví nebo k eGovernmentu.
            </div>
          </div>
          <div>
            <div>Kyberbezpečnost (kybernetická bezpečnost)</div>
            <div>
              Digitální data, sítě, zařízení a také digitální identitu je zapotřebí si chrání před
              útoky, poškozením a neoprávněným přístupem, aby je někdo nezneužil v náš neprospěch.
              Klíčovými prvky jsou silná hesla a pravidelné zálohování dat.
            </div>
          </div>
          <div>
            <div>Phishing</div>
            <div>
              Podvodná zpráva (e-mail nebo SMS), která se tváří jako banka, úřad nebo známá
              firma.<br />
              Typické znaky:
              <ul class="list-disc ml-4">
                <li>chce po vás heslo nebo údaje ke kartě</li>
                <li>straší: „Váš účet bude zablokován“</li>
                <li>nutí jednat rychle</li>
                <li>obsahuje odkaz</li>
              </ul>
            </div>
          </div>
          <div>
            <div>Podvodné telefonáty</div>
            <div>
              Volá „pracovník banky“ nebo „policista“.<br />
              Typické znaky:
              <ul class="list-disc ml-4">
                <li>tvrdí, že je váš účet v ohrožení</li>
                <li>chce po vás kódy nebo převod peněz</li>
                <li>naléhá, ať to nikomu neříkáte</li>
              </ul>
            </div>
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          DOPLŇOVAČKA – Pojmy spojené s kyberbezpečností
        </h2>
        <TextDragActivity
          activity-id="finance-bezpecnost-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <h3>Jak si ověřit informace o finančních produktech a službách</h3>
        <ol id="tip-list" class="list-decimal md:ml-4">
          <li>
            <div class="font-bold inline">Nekupuji hned</div>
            <ul class="list-disc ml-4 mt-2">
              <li>
                Když někdo nabízí „výhodnou“ půjčku nebo investici, nedělám rozhodnutí na místě.
              </li>
              <li>Zlaté pravidlo: „Na důležité věci si beru čas.“</li>
            </ul>
          </li>
          <li>
            <div class="font-bold inline">Porovnám více zdrojů</div>
            <ul class="list-disc ml-4 mt-2">
              <li>Podívám se na web banky.</li>
              <li>Zkontroluji jiné nabídky.</li>
              <li>Zeptám se rodiny a/nebo známých.</li>
            </ul>
          </li>
          <li>
            <div class="font-bold inline">Ověřím firmu, která mi produkt/službu nabízí</div>
            <ul class="list-disc ml-4 mt-2">
              <li>Má uvedené IČO a kontakt?</li>
              <li>Je dohledatelná na internetu?</li>
              <li>Nemá špatné recenze?</li>
            </ul>
          </li>
          <li>
            <div class="font-bold inline">Dívám se na celkovou cenu</div>
            <ul class="list-disc ml-4 mt-2">
              <li>Kolik zaplatím celkem?</li>
              <li>Jaké jsou poplatky?</li>
              <li>Co se stane, když chci skončit dřív?</li>
            </ul>
          </li>
          <li>
            <div class="font-bold inline">Když něčemu nerozumím, nepodepisuji</div>
            <ul class="list-disc ml-4 mt-2">
              <li>Neberu první nabídku.</li>
              <li>Beru té, které rozumím.</li>
            </ul>
          </li>
        </ol>
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faLock"></font-awesome-icon> Jak si
          vytvořit silné heslo a kam uložit PIN
        </h3>
        <div class="grid grid-cols-2 gap-2">
          <ImgLightbox :src="img1" />
          <ImgLightbox :src="img2" />
        </div>
        <h3>
          <font-awesome-icon
            class="text-finance-500"
            :icon="faExclamationTriangle"
          ></font-awesome-icon>
          Co když se mi to stane?
        </h3>
        <div>Pokud jsem už někomu něco řekl:</div>
        <ol class="list-decimal md:ml-4 grid md:grid-cols-3 gap-6 list-inside">
          <li class="box finance h-full bg-white shadow-sm">Ihned volám banku</li>
          <li class="box finance h-full bg-white shadow-sm">Zablokuji kartu</li>
          <li class="box finance h-full bg-white shadow-sm">Požádám o pomoc rodinu nebo policii</li>
        </ol>
        <p class="font-bold text-2xl text-finance-600">Bez studu. Bez obav. Rychlost pomáhá.</p>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faPersonCircleExclamation"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Myslím si, že když někdo mluví slušně, je poctivý.“</b></div>
          <p class="mt-2">
            Minipříběh:<br />Paní Alena dostala nabídku na „výhodné spoření“. Prodejce byl velice
            milý a krásně si ním popovídala. Tak smlouvu podepsala hned na schůzce. Až doma
            zjistila, že peníze nemůže pět let vybrat bez vysoké pokuty.
          </p>
        </Highlight>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          SIMULACE PODVODU
        </h2>
        <ol class="phishing-list list-decimal ml-4">
          <li>
            <div class="font-bold">📱 ZPRÁVA 1</div>
            <img-lightbox class="grow object-contain" :src="imgZprava1" />
            <DecisionActivity :activity="messageDecision1" />
          </li>
          <li>
            <div class="font-bold">📱 ZPRÁVA 2</div>
            <img-lightbox class="grow object-contain" :src="imgZprava2" />
            <DecisionActivity :activity="messageDecision2" />
          </li>
          <li>
            <div class="font-bold">📱 ZPRÁVA 3</div>
            <img-lightbox class="grow object-contain" :src="imgZprava3" />
            <DecisionActivity :activity="messageDecision3" />
          </li>
        </ol>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          ROZHODOVÁNÍ - Rozpoznání podvodné nabídky
        </h2>
        <DecisionActivity :activity="fraudDecision" />
        <Highlight class="mx-auto text-xl">
          <p>Ověřte si, jestli dobře rozumíte bezpečnosti v oblasti financí v krátkém kvízu.</p>
          <div class="flex gap-2 justify-around w-full">
            <RouterLink to="/financni/bezpecnost/test" class="button finance"
              >Spustit závěrečný test</RouterLink
            >
            <RouterLink to="/financni/investice" class="button finance"
              >Přejít na další lekci</RouterLink
            >
          </div>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
lightbox {
  @apply border border-finance-300 rounded-3xl p-2 bg-white mx-auto mt-2;
  max-height: 50vh;
}

.phishing-list,
#tip-list {
  @apply grid md:grid-cols-2 gap-3;

  & > li {
    @apply border rounded-lg border-finance-300 p-6 bg-white shadow-sm list-inside;

    &::marker {
      @apply text-3xl font-bold text-finance-600;
    }
  }

  & > :first-child {
    @apply max-md:rounded-t-3xl;
  }

  & > :last-child {
    @apply max-md:rounded-b-3xl;
  }
}

#tip-list {
  & > :nth-child(1) {
    @apply max-md:rounded-t-3xl md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-child(4) {
    @apply md:rounded-br-3xl;
  }
  & > :nth-child(5) {
    @apply md:rounded-b-3xl;
  }
}

.phishing-list {
  @apply md:grid-cols-3;

  & > li {
    @apply h-full flex flex-col m-0;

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
}

.correct {
  @apply cursor-not-allowed;
}

.incorrect {
  @apply cursor-not-allowed;
}
</style>
