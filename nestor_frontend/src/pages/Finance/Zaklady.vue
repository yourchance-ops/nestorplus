<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faVideo,
  faBook,
  faPuzzlePiece,
  faLightbulb,
  faExclamationTriangle,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_1.mp4'

const missingWords = [
  'BĚŽNÝ ÚČET',
  'SPOŘÍCÍ ÚČET',
  'INVESTICE',
  'TERMÍNOVANÝ VKLAD',
  'BANKA',
  'PENÍZE',
  'PRODUKT',
  'REZERVA',
]
const spans = [
  new TextDragSpan(
    'Účet, který používám každý den na placení nájmu, nákupů a výběry z bankomatu, se jmenuje',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan(
    'Na peníze, které nechci hned utratit a chci je mít stranou, je vhodný',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan(
    'Když dávám peníze do fondů, akcií nebo dluhopisů, mluvíme o',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan(
    'Když dám peníze stranou na určitou dobu a nemohu je vybrat bez pokuty, jde o',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan(
    'Instituce, která spravuje účty, půjčky a spoření, se nazývá',
    TextDragSpanType.AFTER,
  ),
  new TextDragSpan(
    'můžeme mít v hotovosti nebo na účtu (na kartě), slouží k placení za zboží nebo služby',
    TextDragSpanType.BEFORE,
  ),
  new TextDragSpan('Každý účet, spoření nebo půjčka je finanční', TextDragSpanType.AFTER),
  new TextDragSpan(
    'znamená, že si dávám peníze stranou na horší časy nebo nečekané výdaje',
    TextDragSpanType.BEFORE,
  ),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Základy financí', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Základy financí</h1>
        <p>
          Tato kapitola vám poskytne přehled o základních pojmech a principech správy financí.
          Získáte přehled o finančních institucích a dostupných finančních produktech a naučíte se,
          jak si vybrat ten správný.
        </p>
        <div>Obsah zahrnuje:</div>
        <ul class="list-disc ml-4">
          <li>Co je finanční gramotnost a proč je důležitá.</li>
          <li>Základní přehled o finančních produktech.</li>
          <li>
            Praktické tipy: Jak porovnávat nabídky finančních institucí a vybrat nejlepší produkt.
          </li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideo"></font-awesome-icon> VIDEO:
          Základy financí
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-zaklady" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid md:grid-cols-2 finance">
          <div>
            <div>Finanční gramotnost</div>
            <div>
              Umět se vyznat ve svých penězích a správně s nimi hospodařit. Vědět, kolik mám, co
              platím a co podepisuji.
            </div>
          </div>
          <div>
            <div>Finanční instituce</div>
            <div>
              Firmy, kterým svěřuji své peníze, nebo si od nich mohu půjčit – banka (spořitelna),
              pojišťovna, investiční fond, penzijní fond, úvěrová společnost.
            </div>
          </div>
          <div>
            <div>Finanční produkt</div>
            <div>
              Produkt finanční instituce či služba, kterou používám – např. účet, spoření,
              pojištění, půjčka/úvěr.
            </div>
          </div>
          <div>
            <div>Finanční trh</div>
            <div>
              Tržiště peněz, kde firmy (finanční instituce) něco nabízejí a lidé si vybírají a
              nakupují.
            </div>
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          Doplňovačka - Znáte základní pojmy?
        </h2>
        <TextDragActivity
          activity-id="finance-zaklady-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <div>Jak vybírat finanční produkty:</div>
        <ol id="tip-list" class="list-decimal ml-4">
          <li>
            <div class="font-bold">Vím, na co produkt chci?</div>
            <ul class="list-disc ml-4">
              <li>každodenní správa peněz – účet</li>
              <li>tvorba rezervy – spoření, investice</li>
              <li>něco mi chybí – půjčka</li>
            </ul>
          </li>
          <li>
            <div class="font-bold">Dívám se na poplatky</div>
            <ul class="list-disc ml-4">
              <li>za vedení účtu</li>
              <li>za výběry</li>
              <li>za zrušení produktu</li>
            </ul>
          </li>
          <li>
            <div class="font-bold">Porovnávám nabídky</div>
            <ul class="list-disc ml-4">
              <li>dvě banky = dvě ceny</li>
              <li>stejné služby mohou stát jinak</li>
            </ul>
          </li>
          <li>
            <div class="font-bold">Ptám se, když nerozumím</div>
            <ul class="list-disc ml-4">
              <li>v bance</li>
              <li>u rodiny</li>
              <li>na infolince</li>
            </ul>
            <div class="font-bold text-finance-600">
              Není ostuda se ptát. Ostuda je platit něco zbytečně.
            </div>
          </li>
          <li>
            <div class="font-bold">Nepodepisuji hned</div>
            <ul class="list-disc ml-4">
              <li>vezmu si smlouvu domů</li>
              <li>v klidu si ji přečtu</li>
            </ul>
          </li>
        </ol>
        <p class="font-bold text-2xl text-finance-600">
          Zjednodušeně: „Neberu první nabídku. Beru tu, které rozumím.“
        </p>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Podepíšu něco, čemu úplně nerozumím.“</b></div>
          <p class="mt-2">
            Minipříběh:<br />Paní Marie podepsala smlouvu na nový tarif. Až doma zjistila, že je
            dražší než ten starý. Styděla se to řešit – a platila víc celý rok.
          </p>
        </Highlight>
        <Highlight class="mx-auto text-xl">
          <p>Ověřte si, jestli dobře rozumíte základům financí v krátkém kvízu.</p>
          <div class="flex gap-2 justify-around w-full">
            <RouterLink to="/financni/zaklady/test" class="button finance"
              >Spustit závěrečný test</RouterLink
            >
            <RouterLink to="/financni/planovani" class="button finance"
              >Přejít na další lekci</RouterLink
            >
          </div>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
#tip-list {
  @apply grid md:grid-cols-3 gap-2 p-4;

  & > li {
    @apply border rounded-lg border-finance-300 p-6 bg-white shadow-sm list-inside;

    &::marker {
      @apply text-3xl font-bold text-finance-600;
    }
  }

  & > :nth-child(1) {
    @apply max-md:rounded-t-3xl md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
  }
  & > :nth-child(3) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-child(4) {
    @apply md:rounded-bl-3xl md:col-span-2;
  }
  & > :nth-child(5) {
    @apply max-md:rounded-b-3xl md:rounded-br-3xl;
  }
}
</style>
