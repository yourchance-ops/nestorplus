<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SupplementaryLinkCard from '@/components/SupplementaryLinkCard.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faVideo,
  faBook,
  faPuzzlePiece,
  faCompass,
  faHandPointRight,
  faLightbulb,
  faExclamationTriangle,
  faLifeRing,
  faCheckCircle,
  faPhone,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_7.mp4'
import ImgLightbox from '@/components/ImgLightbox.vue'
import imgProblem from '@/assets/finance/l7/L7_infogr1_Kdyz-prijde-fin-problem_v2.png'
import imgBanka from '@/assets/finance/l7/L7_infogr2_kontakt-banka.png'
import imgPolicie from '@/assets/finance/l7/L7_infogr3_kontakt-policie.png'

const supplementaryLinks = [
  {
    title: 'Varování před finančními podvody',
    description: 'Upozornění na podezřelé nabídky a na podvodníky, kteří se vydávají za bankéře.',
    source: 'Česká národní banka',
    href: 'https://www.cnb.cz',
  },
  {
    title: 'Oznámení trestného činu',
    description: 'Kontakty na policejní útvary a informace o tom, jak podat trestní oznámení.',
    source: 'Policie České republiky',
    href: 'https://www.policie.cz',
  },
  {
    title: 'Řešení sporů s finančními institucemi',
    description: 'Informace o mimosoudním řešení sporů a formuláře pro podání návrhu.',
    source: 'Kancelář finančního arbitra',
    href: 'https://www.finarbitr.cz',
  },
  {
    title: 'Spotřebitelská poradna',
    description: 'Rady k reklamacím, nákupům a dalším spotřebitelským problémům.',
    source: 'dTest',
    href: 'https://www.dtest.cz',
  },
  {
    title: 'Pomoc pro děti a studenty',
    description: 'Krizová pomoc a poradenství pro děti a studenty v obtížných situacích.',
    source: 'Linka bezpečí',
    href: 'https://linkabezpeci.cz',
  },
]

const missingWords = ['BANKA', 'POLICIE', 'PODVOD', 'DŮKAZY', 'BLOKACE', 'POMOC']
const spans = [
  new TextDragSpan('Při problému s účtem nebo kartou volám', TextDragSpanType.FLOW),
  new TextDragSpan('.\nKdyž mám podezření na trestný čin, volám', TextDragSpanType.FLOW),
  new TextDragSpan('.\nFalešná nebo klamavá nabídka je', TextDragSpanType.FLOW),
  new TextDragSpan('.\nSbírám si a uchovávám', TextDragSpanType.FLOW),
  new TextDragSpan(', zejména SMS, e-maily a výpisy.\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    'je zastavení karty, aby nemohla být dále používána.\n V krizi hledám',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.', TextDragSpanType.FLOW),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Krizové finanční situace a jejich řešení', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Krizové finanční situace a jejich řešení</h1>
        <p>
          Tato kapitola vám pomůže připravit se na finanční krize a naučí vás správně reagovat na
          nečekané situace, jako jsou podvody nebo nedodání zboží z e-shopu. Naučíte se, jak
          postupovat, na koho se obrátit o pomoc a jak si ověřovat informace.
        </p>
        <div>Obsah zahrnuje:</div>
        <ul class="list-disc ml-4">
          <li>Jak postupovat při ztrátě příjmu nebo zvýšení výdajů.</li>
          <li>Co dělat při ztrátě platební karty nebo podvodné transakci.</li>
          <li>Co dělat při nedodání zboží z e-shopu nebo při podvodu.</li>
          <li>Jak komunikovat s bankou, úřady nebo policí při řešení finančních problémů.</li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideo"></font-awesome-icon> VIDEO:
          Krizové finanční situace a jejich řešení
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-krizove-situace" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid md:grid-cols-2 finance">
          <div>
            <div>Záruční doba a reklamace</div>
            <div>
              Na každý výrobek, který koupíme, platí podle zákona záruční doba 24 měsíců. Pokud se
              daná věc rozbije nebo nefunguje správně, můžeme ji reklamovat – tam, kde jsme ji
              koupili. Prodávající musí reklamaci vyřídit do 30 dnů – pokud vadu uzná, vrátí nám
              peníze nebo vymění výrobek za nový.
            </div>
          </div>
          <div>
            <div>Podezřelá platba</div>
            <div>
              Může se stát, že nás někdo podvede a z účtu nám odejdou peníze, které jsme ve
              skutečnosti neutratili. Podezřelou platbu je zapotřebí vždy hlásit bance, která nám
              může pomoci situaci řešit.
            </div>
          </div>
          <div>
            <div>Blokace karty</div>
            <div>
              Pokud přijdeme o kartu – ztratíme ji, někdo nám ji ukradne nebo k ní získá údaje, je
              zapotřebí co nejrychleji kartu zablokovat, abychom zastavili další placení kartou nebo
              jiné zneužití. To můžeme udělat v mobilním/internetovém bankovnictví nebo telefonátem
              do banky.
            </div>
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          DOPLŇOVAČKA – Pojmy spojené s krizovými situacemi
        </h2>
        <TextDragActivity
          activity-id="finance-krizove-situace-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faCompass"></font-awesome-icon>
          MINIPŘÍBĚHY ZE ŽIVOTA
        </h2>
        <div class="box">
          <h3 class="mt-0">Zvýšení poměru výdajů vůči příjmům</h3>
          <p>
            Paní Marie (72 let) si všimla, že po zaplacení nájmu a energií jí zůstává méně peněz než
            dříve. Snížil se jí totiž přivýdělek z brigády, kterou si dlouhodobě přivydělávala k
            důchodu a navíc se jí zvýšily náklady na bydlení. Najednou měla každý měsíc o několik
            tisíc korun méně.
          </p>
          <div class="font-semibold text-lg">Řešení:</div>
          <ol class="list-decimal ml-4">
            <li>sepsala si příjmy a výdaje</li>
            <li>rozlišila nutné a odložitelné výdaje</li>
            <li>obrátila se na úřad kvůli sociálnímu příspěvku na bydlení</li>
          </ol>
          <div class="font-semibold text-lg mt-2">
            Výsledek:<br /><font-awesome-icon
              class="text-finance-500"
              :icon="faHandPointRight"
            ></font-awesome-icon>
            Získala přehled, klid a jistotu, že situaci zvládne.
          </div>
        </div>
        <div class="box">
          <h3 class="mt-0">Dlouhodobé zdražování (inflace)</h3>
          <p>
            Paní Alena (73 let) si všimla, že potraviny i energie postupně zdražují. Nešlo o jeden
            problém, ale o dlouhodobý tlak na rozpočet.
          </p>
          <div class="font-semibold text-lg">Řešení:</div>
          <ol class="list-decimal ml-4">
            <li>začala více plánovat nákupy</li>
            <li>porovnávala ceny</li>
            <li>přizpůsobila rozpočet nové situaci</li>
          </ol>
          <div class="font-semibold text-lg mt-2">
            Výsledek:<br /><font-awesome-icon
              class="text-finance-500"
              :icon="faHandPointRight"
            ></font-awesome-icon>
            Díky drobným změnám měla výdaje opět pod kontrolou.
          </div>
        </div>
        <div class="box">
          <h3 class="mt-0">Neočekávaný velký výdaj</h3>
          <p>Panu Josefovi (68 let) se porouchala pračka a musel si koupit novou.</p>
          <div class="font-semibold text-lg">Řešení:</div>
          <ol class="list-decimal ml-4">
            <li>použil část finanční rezervy</li>
            <li>zbytek zaplatil formou splátek bez navýšení</li>
            <li>nákup si v klidu porovnal a nespěchal</li>
          </ol>
          <div class="font-semibold text-lg mt-2">
            Výsledek:<br /><font-awesome-icon
              class="text-finance-500"
              :icon="faHandPointRight"
            ></font-awesome-icon>
            Výdaj zvládl bez stresu a bez zbytečného zadlužení.
          </div>
        </div>
        <div class="box">
          <h3 class="mt-0">Podvod nebo neodeslané zboží</h3>
          <p>
            Paní Eva (75 let) zaplatila zboží v e-shopu, ale balíček nepřišel. Nevěděla, zda udělala
            chybu, ale cítila, že se jí situace nezdá.
          </p>
          <div class="font-semibold text-lg">Řešení:</div>
          <ol class="list-decimal ml-4">
            <li>uložila si e-maily a potvrzení platby</li>
            <li>kontaktovala banku a předala jí důkazy</li>
            <li>banka ji zaplacené peníze vrátila</li>
          </ol>
          <div class="font-semibold text-lg mt-2">
            Výsledek:<br /><font-awesome-icon
              class="text-finance-500"
              :icon="faHandPointRight"
            ></font-awesome-icon>
            Situaci řešila včas a nenechala ji zajít dál.
          </div>
        </div>
        <div class="box">
          <h3 class="mt-0">Ztráta nebo krádež platební karty</h3>
          <p>
            Pan Karel (70 let) platil v obchodě kartou. Doma zjistil, že kartu nemá, a obával se, co
            se stane.
          </p>
          <div class="font-semibold text-lg">Řešení:</div>
          <ol class="list-decimal ml-4">
            <li>ihned zavolal do banky</li>
            <li>kartu zablokoval</li>
            <li>objednal si novou</li>
          </ol>
          <div class="font-semibold text-lg mt-2">
            Výsledek:<br /><font-awesome-icon
              class="text-finance-500"
              :icon="faHandPointRight"
            ></font-awesome-icon>
            Peníze zůstaly v bezpečí a situace byla rychle vyřešena.
          </div>
        </div>
        <div class="box">
          <h3 class="mt-0">Finanční tlak ze strany okolí</h3>
          <p>
            Panu Milanovi (69 let) někdo z rodiny navrhl, aby ručil za půjčku. Necítil se jistě, ale
            nechtěl se rozhodnout unáhleně.
          </p>
          <div class="font-semibold text-lg">Řešení:</div>
          <ol class="list-decimal ml-4">
            <li>poradil se s bankou</li>
            <li>mluvil s rodinou otevřeně</li>
            <li>rozhodl se neriskovat své úspory</li>
          </ol>
          <div class="font-semibold text-lg mt-2">
            Výsledek:<br /><font-awesome-icon
              class="text-finance-500"
              :icon="faHandPointRight"
            ></font-awesome-icon>
            Udělal rozhodnutí, se kterým se cítil bezpečně.
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <h3>Jak řešit finanční krizi</h3>
        <div class="grid md:grid-cols-2 gap-2">
          <img-lightbox class="h-full" :src="imgProblem" />
          <ol id="tip-list" class="list-decimal ml-4">
            <li>
              <div class="font-bold">Zastavím další škody</div>
              <ul class="list-disc ml-4">
                <li>Zablokuji kartu</li>
                <li>Změním hesla</li>
              </ul>
            </li>
            <li>
              <div class="font-bold">Kontaktuji banku</div>
              <ul class="list-disc ml-4">
                <li>Vysvětlím situaci</li>
                <li>Nechám si poradit další postup</li>
              </ul>
            </li>
            <li>
              <div class="font-bold">Neplatím nic navíc</div>
              <ul class="list-disc ml-4">
                <li>Neposílám další peníze</li>
                <li>Neklikám na odkazy</li>
              </ul>
            </li>
            <li>
              <div class="font-bold">Uložím důkazy</div>
              <ul class="list-disc ml-4">
                <li>SMS</li>
                <li>E-maily</li>
                <li>Výpisy</li>
              </ul>
            </li>
            <li>
              <div class="font-bold">
                <font-awesome-icon class="text-finance-500" :icon="faLifeRing"></font-awesome-icon>
                Požádám o pomoc
              </div>
              <ul class="list-disc ml-4">
                <li>Rodinu</li>
                <li>Banku</li>
                <li>Policii</li>
                <li>Poradnu</li>
              </ul>
            </li>
          </ol>
        </div>
        <p class="font-bold text-2xl text-finance-600">Nejste na to sami. Pomoc existuje.</p>
        <h3>Jak kontaktovat banku nebo policii</h3>
        <div class="grid md:grid-cols-2 gap-2">
          <img-lightbox class="h-full" :src="imgBanka" />
          <img-lightbox class="h-full my-auto" :src="imgPolicie" />
        </div>
        <div>
          <div class="font-semibold text-xl">Co si připravit:</div>
          <ul class="grid md:grid-cols-3 gap-2 justify-around md:ml-8 mt-2">
            <li class="font-semibold text-xl">
              <font-awesome-icon class="text-finance-500" :icon="faCheckCircle"></font-awesome-icon>
              datum a čas události
            </li>
            <li class="font-semibold text-xl">
              <font-awesome-icon class="text-finance-500" :icon="faCheckCircle"></font-awesome-icon>
              částku
            </li>
            <li class="font-semibold text-xl">
              <font-awesome-icon class="text-finance-500" :icon="faCheckCircle"></font-awesome-icon>
              číslo účtu / karty
            </li>
            <li class="font-semibold text-xl">
              <font-awesome-icon class="text-finance-500" :icon="faCheckCircle"></font-awesome-icon>
              kopie SMS / e-mailů
            </li>
            <li class="font-semibold text-xl">
              <font-awesome-icon class="text-finance-500" :icon="faCheckCircle"></font-awesome-icon>
              výpis z účtu
            </li>
            <li class="font-semibold text-xl">
              <font-awesome-icon class="text-finance-500" :icon="faCheckCircle"></font-awesome-icon>
              jména osob, které vás kontaktovaly
            </li>
          </ul>
        </div>
        <section aria-labelledby="financial-crisis-links" class="my-8">
          <h3 id="financial-crisis-links" class="mt-0">Zdroje a odkazy</h3>
          <ul class="grid gap-4 md:grid-cols-2">
            <li v-for="link in supplementaryLinks" :key="link.href">
              <SupplementaryLinkCard v-bind="link" class="h-full" />
            </li>
          </ul>
          <div class="mt-4">
            <font-awesome-icon class="text-finance-500" :icon="faPhone"></font-awesome-icon>
            Telefony:
          </div>
          <ul class="list-[circle] ml-4">
            <li>
              <font-awesome-icon class="text-finance-500" :icon="faPhone"></font-awesome-icon>
              Policie: 158
            </li>
            <li>
              <font-awesome-icon class="text-finance-500" :icon="faPhone"></font-awesome-icon>
              Tísňová linka: 112
            </li>
            <li>
              <font-awesome-icon class="text-finance-500" :icon="faPhone"></font-awesome-icon>
              Infolinka banky (viz zadní stranu karty)
            </li>
          </ul>
        </section>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Čekám, že se to samo vyřeší.““</b></div>
          <p class="mt-2">
            Minipříběh:<br />Pan Václav si všiml, že mu přišla divná SMS o platbě. Řekl si, že to
            asi nic není. Až za týden zjistil, že mu z účtu odešlo víc peněz.
          </p>
        </Highlight>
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
li > a {
  @apply underline;
}

.box {
  @apply font-semibold border rounded-3xl border-finance-300 shadow-sm my-auto p-4 bg-white;
}

lightbox {
  @apply border border-finance-300 rounded-3xl p-2 bg-white mx-auto mt-2;
}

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

  & > :first-child {
    @apply md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-last-child(2):nth-child(even) {
    @apply md:rounded-br-3xl;
  }
  & > :nth-last-child(2):nth-child(odd) {
    @apply md:rounded-bl-3xl;
  }
  & > :nth-last-child(1):nth-child(even) {
    @apply md:rounded-br-3xl;
  }
  & > :nth-last-child(1):nth-child(odd) {
    @apply md:rounded-b-3xl;
  }
}
</style>
