<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBook,
  faDownload,
  faExclamationTriangle,
  faGlobe,
  faLightbulb,
  faMoneyBill,
  faPen,
  faPersonCircleQuestion,
  faPersonMilitaryPointing,
  faPuzzlePiece,
  faToolbox,
  faTree,
  faUmbrellaBeach,
  faVideo,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_2.mp4'

const missingWords = ['VÝDAJ', '2 500 Kč', '3 700 Kč', 'REZERVA', '1 200 Kč', 'PŮJČKU']
const spans = [
  new TextDragSpan('Oprava pračky je nečekaný', TextDragSpanType.FLOW),
  new TextDragSpan('.\nCena opravy je', TextDragSpanType.FLOW),
  new TextDragSpan('.\nPaní Marie má na spořicím účtu', TextDragSpanType.FLOW),
  new TextDragSpan(
    'které na opravu použije.\nTěmto penězům stranou na horší časy říkáme',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.\nPo zaplacení opravy jí zůstane', TextDragSpanType.FLOW),
  new TextDragSpan('.\nKdyby rezervu neměla, musela by řešit ', TextDragSpanType.FLOW),
  new TextDragSpan('nebo si někde přivydělat.', TextDragSpanType.FLOW),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Finanční plánování a rozpočet domácnosti', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Finanční plánování a rozpočet domácnosti</h1>
        <p>
          Tato kapitola je zaměřena na tvorbu a správu domácího rozpočtu. Naučí vás, jak sledovat
          své příjmy a výdaje, plánovat finanční rezervy a připravit se na neočekávané situace.
        </p>
        <div>Hlavní body:</div>
        <ul class="list-disc ml-4">
          <li>Jak vytvořit a udržovat přehledný domácí rozpočet.</li>
          <li>Vytváření finanční rezervy na neočekávané situace (opravy, zdravotní výdaje).</li>
          <li>
            Praktické tipy na plánování výdajů a úsporu financí v běžném životě – např. na Vánoce či
            dovolenou.
          </li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideo"></font-awesome-icon> VIDEO:
          Finanční plánování
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-planovani" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid md:grid-cols-2 finance">
          <div>
            <div>Finanční plán</div>
            <div>
              Dlouhodobý plán financí, který zahrnuje analýzu současné finanční situace, stanovení
              budoucích cílů a plán cesty k jejich dosažení – přes odhad příjmů, výdajů, toků peněz
              (Cash Flow), soupis majetku a plánování investic, vč. řízení rizik.
            </div>
          </div>
          <div>
            <div>Rozpočet</div>
            <div>
              Seznam příjmů a výdajů (tj. kolik přijde a kolik odejde) a jejich porovnání –
              výsledkem je přebytkový, schodkový nebo vyrovnaný rozpočet. V souvislosti s osobními
              financemi mluvíme o osobním či rodinném rozpočtu nebo rozpočtu domácnosti.
            </div>
          </div>
          <div>
            <div>Rezerva</div>
            <div>
              Peníze stranou pro případ nečekaných výdajů (krátkodobá rezerva), na plnění snů a cílů
              (dlouhodobá rezerva). Ideální výše: krátkodobá = 3x měsíční výdaje; dlouhodobá = 12x
              měsíční výdaje.
            </div>
          </div>
          <div>
            <div>Příjem</div>
            <div>
              Peníze, které nám přicházejí. Rozlišujeme aktivní příjem (např. ze zaměstnání, brigády
              nebo z aktivního podnikání), sociální příjem (např. důchod, sociální dávky apod.) a
              pasivní příjem (např. pronájem, podíl na zisku z akcií (dividendy) nebo z podnikání
              apod.).
            </div>
          </div>
          <div>
            <div>Výdaj</div>
            <div>
              Peníze, které utrácíme. Rozlišujeme povinné výdaje (to, co plyne ze smluv – např.
              splátky, nájem), nutné/nezbytné výdaje (např. jídlo, léky, oblečení, drogerie) a
              zbytné výdaje (např. vstupenka do divadla, dárky).
            </div>
          </div>
        </div>
        <h2>TABULKA – Sestavte si svůj rozpočet domácnosti</h2>
        <p>
          Zkuste si sestavit rozpočet domácnosti.
          Pomůže vám tabulka, kterou připravilo Ministerstvo financí.
          Odkaz vás přenese na web ministerstva; po klepnutí na Stáhnout tabulku se
          soubor uloží do vašeho počítače a otevřete jej v Excelu nebo v jiném tabulkovém programu.</p>
        <div class="flex gap-2">
          <a
            href="https://financnigramotnost.gov.cz/cs/rodinne-finance/rozpocet"
            class="button finance"
            ><font-awesome-icon :icon="faGlobe"></font-awesome-icon> Navštívit web Ministerstva financí</a
          >
          <a
            href="https://financnigramotnost.gov.cz/assets/cs/media/PSFV_Tabulka_2014_Rodinne-finance-cleneni-vydaju-a-prijmu-pro-potreby-sestaveni-rozpoctu_verze-03.xlsx"
            class="button finance"
            ><font-awesome-icon :icon="faDownload"></font-awesome-icon> Stáhnout tabulku (soubor XLSX)</a
          >
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          Doplňovačka - Rozpočet na opravu pračky
        </h2>
        <div>Paní Marie potřebuje opravit pračku. Pomozte jí doplnit rozpočet.</div>
        <TextDragActivity
          activity-id="finance-planovani-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <div>Jak plánovat Vánoce, dovolené a větší výdaje:</div>
        <ul id="tip-list" class="ml-4">
          <li>
            <div>
              <font-awesome-icon class="text-finance-500" :icon="faTree"></font-awesome-icon> Tipy
              na Vánoce
            </div>
            <ol class="list-decimal ml-8">
              <li>
                <div class="font-semibold mt-2">Napište si seznam</div>
                <ul class="list-disc ml-4">
                  <li>komu chci dát dárek a kolik na každého mohu dát</li>
                  <li>další vánoční výdaje – cukroví, dekorace atd.</li>
                </ul>
                <div class="-ml-4">Příklad:</div>
                <table class="w-full -ml-4">
                  <thead>
                    <tr>
                      <th>Výdaj</th>
                      <th>Částka</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Manžel</td>
                      <td>1 200 Kč</td>
                    </tr>
                    <tr>
                      <td>Vnučka</td>
                      <td>800 Kč</td>
                    </tr>
                    <tr>
                      <td>Syn</td>
                      <td>1 000 Kč</td>
                    </tr>
                    <tr>
                      <td>Cukroví</td>
                      <td>500 Kč</td>
                    </tr>
                    <tr>
                      <td>Dekorace</td>
                      <td>700 Kč</td>
                    </tr>
                    <tr class="border-t-4 border-double">
                      <td>Celkem</td>
                      <td>4 200 Kč</td>
                    </tr>
                  </tbody>
                </table>
              </li>
              <li>
                <div class="font-semibold mt-2">Rozložte si výdaje v čase</div>
                <ul class="list-disc ml-4">
                  <li>každý měsíc si odložím 350 Kč</li>
                  <li>za rok mám 4 200 Kč</li>
                </ul>
              </li>
            </ol>
          </li>
          <li>
            <div>
              <font-awesome-icon
                class="text-finance-500"
                :icon="faUmbrellaBeach"
              ></font-awesome-icon>
              ️ Tipy na dovolenou
            </div>
            <ol class="list-decimal ml-8">
              <li>
                <div class="font-semibold mt-2">Počítejte i „skryté“ výdaje</div>
                <ul class="list-disc ml-4">
                  <li>doprava</li>
                  <li>jídlo</li>
                  <li>vstupy</li>
                  <li>suvenýry</li>
                </ul>
              </li>
              <li>
                <div class="font-semibold mt-2">Vždy přidejte rezervu</div>
                <ul class="list-disc ml-4">
                  <li>alespoň 10–20 % navíc</li>
                </ul>
                <div class="-ml-4">Příklad:</div>
                <table class="w-full -ml-4">
                  <thead>
                    <tr>
                      <th>Výdaj</th>
                      <th>Částka</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Dovolená – pobyt, cesta, základní strava</td>
                      <td>12 00 Kč</td>
                    </tr>
                    <tr>
                      <td>Doprava - výlety</td>
                      <td>1000 Kč</td>
                    </tr>
                    <tr>
                      <td>Další jídlo, nápoje, káva, zmrzlina atd.</td>
                      <td>2 500 Kč</td>
                    </tr>
                    <tr>
                      <td>Vstupy a suvenýry</td>
                      <td>1 500 Kč</td>
                    </tr>
                    <tr>
                      <td>Rezerva</td>
                      <td>3 000 Kč</td>
                    </tr>
                    <tr class="border-t-4 border-double">
                      <td>Celkem</td>
                      <td>20 000 Kč</td>
                    </tr>
                  </tbody>
                </table>
              </li>
            </ol>
          </li>
          <li>
            <div>
              <font-awesome-icon class="text-finance-500" :icon="faToolbox"></font-awesome-icon>
              Tipy na větší výdaje (pračka, lednice, oprava)
            </div>
            <ol class="list-decimal ml-8">
              <li>Nespoléhejte jen na důchod<br />Mějte rezervu alespoň na 1–3 měsíce výdajů</li>
              <li>Porovnejte nabídky<br />Např. různí opraváři nebo různé obchody = různé ceny</li>
              <li>Nechte si dát rozpočet dopředu<br />Předejdete nepříjemnému překvapení</li>
            </ol>
          </li>
          <li>
            <div>
              <font-awesome-icon
                class="text-finance-500"
                :icon="faPersonCircleQuestion"
              ></font-awesome-icon>
              Co když se mi to nedaří?
            </div>
            <div class="h-full flex flex-col justify-around ml-4 pb-4">
              <div>
                <font-awesome-icon class="text-finance-500" :icon="faPen"></font-awesome-icon>
                Napíšu si výdaje za jeden měsíc
              </div>
              <div>
                <font-awesome-icon
                  class="text-finance-500"
                  :icon="faPersonMilitaryPointing"
                ></font-awesome-icon>
                Vyberu 1–2 věci, kde ušetřím
              </div>
              <div>
                <font-awesome-icon class="text-finance-500" :icon="faMoneyBill"></font-awesome-icon>
                Odložím malou částku stranou
              </div>
            </div>
          </li>
        </ul>
        <h2 class="font-bold text-2xl text-finance-600">Nemusí to být dokonalé. Stačí začít.</h2>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Nevím, kam mi peníze mizí.“</b></div>
          <p class="mt-2">
            Minipříběh:<br />Pan Milan měl pocit, že má vše pod kontrolou. Když si ale tři týdny
            psal výdaje, zjistil, že hodně utrácí za hotová jídla a drobné nákupy cestou z lékárny.
          </p>
        </Highlight>
        <Highlight class="mx-auto text-xl">
          <p>Ověřte si, jestli dobře rozumíte plánování a rozpočtům v krátkém kvízu.</p>
          <div class="flex gap-2 justify-around w-full">
            <RouterLink to="/financni/planovani/test" class="button finance"
              >Spustit závěrečný test</RouterLink
            >
            <RouterLink to="/financni/uverove-produkty" class="button finance"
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
  @apply grid md:grid-cols-2 gap-3;

  & > li {
    @apply border rounded-lg border-finance-300 p-6 bg-white shadow-sm list-inside;

    & > div {
      @apply text-xl font-bold;
    }
  }
  & > :nth-child(1) {
    @apply max-md:rounded-t-3xl md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-child(3) {
    @apply md:rounded-bl-3xl;
  }
  & > :nth-child(4) {
    @apply md:rounded-br-3xl;
  }

  & > :first-child {
    @apply max-md:rounded-t-3xl;
  }

  & > :last-child {
    @apply max-md:rounded-b-3xl;
  }
}

ol > li::marker {
  @apply font-semibold border-2 text-lg text-finance-600;
}

table th,
td {
  @apply border py-2 px-4;
}

tbody > tr > *:nth-child(2) {
  text-align: right;
}

th {
  @apply font-semibold;
}
</style>
