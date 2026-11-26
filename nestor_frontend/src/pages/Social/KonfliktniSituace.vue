<script setup lang="ts">
import DecisionActivity from '@/components/DecisionActivity.vue'
import type { DecisionQuestion } from '@/models/decisionActivity'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Crossword from '@/components/Crossword.vue'
import Highlight from '@/components/Highlight.vue'
import PexesoActivity from '@/components/Pexeso/PexesoActivity.vue'
import WordSearch from '@/components/WordSearch.vue'
import { WordMatchPair } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import { faHandPointRight, faVideoCamera } from '@fortawesome/free-solid-svg-icons'
import konfliktniSituace from '@/assets/social/konfliktni-situace/konfliktni-situace.mp4'

const osmismerkaWords = [
  'KLID',
  'NASLOUCHAT',
  'FAKTA',
  'JASNĚ',
  'KRÁTCE',
  'POVZBUDIT',
  'PODĚKOVAT',
  'ŘEŠENÍ',
  'DŮVĚRA',
  'KONTROLA',
]

const crosswordWords = [
  {
    word: 'KLIDNÝ',
    description: 'Jaký máme zůstat v konfliktu?',
    offset: 0,
  },
  {
    word: 'NASLOUCHÁME',
    description: 'Co děláme, když druhého necháme domluvit?',
    offset: 0,
  },
  {
    word: 'FAKTA',
    description: 'Co bychom si měli ověřit, než něco rozhodneme?',
    offset: 0,
  },
  {
    word: 'JASNÁ',
    description: 'Jaká mají být naše slova?',
    offset: 0,
  },
  {
    word: 'POVZBUZENÍ',
    description: 'Co dáváme místo výčitek?',
    offset: 0,
  },
  {
    word: 'PODĚKUJEME',
    description: 'Co uděláme, když má druhý pravdu?',
    offset: 0,
  },
]

const conflictDecision: DecisionQuestion = {
  id: 'social-konfliktni-situace-reakce',
  question: 'Situace: Někdo nesplnil, na čem jste se domluvili.',
  options: [
    {
      id: 'moznost-1',
      text: '„To je typické, vždycky to pokazíš.“',
      isCorrect: false,
      explanation:
        'Výčitky a obviňování mohou vyvolat odpor. Zkuste klidně a jasně zjistit, co se stalo.',
    },
    {
      id: 'moznost-2',
      text: '„Prosím, pojďme se domluvit, co se stalo.“',
      isCorrect: true,
      explanation:
        'Výborně! Klidný a jasný přístup dává druhému prostor vysvětlit, co se stalo, a pomáhá najít společné řešení.',
    },
    {
      id: 'moznost-3',
      text: '„Tohle nemá cenu řešit.“',
      isCorrect: false,
      explanation:
        'Odmítnutí rozhovoru problém nevyřeší. Zkuste dát druhému prostor a společně hledat řešení.',
    },
  ],
}

const pexesoPairs = [
  new WordMatchPair('KLID', 'mluvím tiše a bez křiku'),
  new WordMatchPair('NASLOUCHÁNÍ', 'nepřerušuji'),
  new WordMatchPair('POVZBUZENÍ', 'dávám naději'),
  new WordMatchPair('JASNÁ SLOVA', 'krátká a srozumitelná'),
  new WordMatchPair('VÝČITKY', 'vyvolávají odpor'),
  new WordMatchPair('IRONIE', 'zraňuje'),
  new WordMatchPair('SROVNÁVÁNÍ', 'vztek'),
  new WordMatchPair('CITOVÉ VYDÍRÁNÍ', 'přenáší vinu'),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 flex flex-col gap-2">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <h1>Komunikujeme v konfliktní situaci</h1>

      <h2>Jak reagovat v konfliktu</h2>
      <ul class="term-grid social md:grid-cols-2">
        <li>Zůstaňte klidní, nedávejte vinu hned druhému.</li>
        <li>Nechte druhého mluvit, nepřerušujte ho.</li>
        <li>Ptejte se, jak by si řešení představoval.</li>
        <li>Pište si poznámky - ukážete tím, že věc berete vážně.</li>
        <li>Nechte si čas na ověření faktů, rozhodněte až po zvážení.</li>
        <li>Pokud druhý neměl pravdu, řekněte to klidně a bez výčitek.</li>
        <li>Pokud měl pravdu, poděkujte a hledejte řešení.</li>
        <li>Ověřte, že problém byl opravdu vyřešen.</li>
      </ul>

      <h2>
        <font-awesome-icon class="text-social-500" :icon="faVideoCamera"></font-awesome-icon>
        VIDEO: Komunikujeme v konfliktní situaci
      </h2>
      <VideoWithTelemetry video-id="konfliktni-situace" :src="konfliktniSituace" />

      <h2>Co v komunikaci nefunguje</h2>
      <ul class="example-list list-none term-grid social">
        <li>
          <div>
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Výčitky a obviňování
          </div>
          <Highlight :reverse="true"
            ><b
              >„Vy vždycky všechno zapomenete!“; „Zase jste ztratil ty doklady, to je s vámi pořád
              stejné!“</b
            ></Highlight
          >
          <p>
            Taková komunikace vede spíš k odporu než k řešení, spíše ublíží než aby pomohla. Lepší
            je říct přímo, co potřebujeme:
          </p>
          <ul class="list-[circle] italic ml-8">
            <li>„Mohl byste si, prosím, uložit doklady vždy do té kapsy?“</li>
            <li>„Bylo by fajn, kdybychom si to zapsali, ať se na to nezapomene.“</li>
          </ul>
        </li>
        <li>
          <div class="text-social-500 font-bold">
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Moralizování a dlouhé poučování
          </div>
          <Highlight
            ><b
              >„No jo, kdybyste si celý život víc šetřil, teď byste neměl starosti!“; „Říkám vám to
              pořád - takhle se zdraví nepěstuje!“</b
            ></Highlight
          >
          <p>
            Člověk má pocit, že se s ním <b>nemluví</b>, ale že mu někdo „káže“. Lepší je
            <b>krátký dialog</b> a dohoda: dát druhému prostor říct vlastní názor.
          </p>
          <ul class="list-[circle] italic ml-8">
            <li>„Co vám teď pomáhá nejvíc, když je toho hodně?“</li>
            <li>„Jak byste to rád udělal tentokrát?“</li>
          </ul>
        </li>
        <li>
          <div class="text-social-500 font-bold">
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Citové vydírání
          </div>
          <Highlight :reverse="true"
            ><b
              >„Kdybyste mě měl rád, tak byste mi s tím pomohl hned.“; „Kvůli tobě si zkazím celý
              den.“</b
            ></Highlight
          >
          <p>
            Není fér přenášet vlastní problémy na druhé. Taková komunikace oslabuje důvěru. Férové
            je např.:
          </p>
          <ul class="list-[circle] italic ml-8">
            <li>„Opravdu bych potřebovala, abys mi teď pomohl.“</li>
            <li>„Bylo by pro mě velkou úlevou, kdybys šel se mnou.“</li>
          </ul>
        </li>
        <li>
          <div class="text-social-500 font-bold">
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Negativní předpovědi (Golem efekt)
          </div>
          <Highlight
            ><b
              >„Na počítač už jste moc starý, to se nenaučíte.“; „Na ten kopec už stejně nikdy
              nevyjdete.“
            </b></Highlight
          >
          <p>Když slyšíme, že „to nepůjde“, ztrácíme odvahu. Povzbuzení:</p>
          <ul class="list-[circle] italic ml-8">
            <li>„Zkuste to, můžeme začít pomalu.“</li>
            <li>„Půjdeme spolu kousek, uvidíte, jak to půjde.“</li>
          </ul>
        </li>
        <li>
          <div class="text-social-500 font-bold">
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Příkazy a rozkazy
          </div>
          <Highlight :reverse="true"
            ><b>„Sedněte si a buďte zticha!“; „Podepište to hned!“</b></Highlight
          >
          <p>Příkazy bývají nejasné a nepříjemné. Lépe funguje vysvětlení:</p>
          <ul class="list-[circle] italic ml-8">
            <li>„Sedněte si, prosím, bude se vám líp čekat.“</li>
            <li>„Podpis teď potřebujeme, aby se to stihlo vyřídit.“</li>
          </ul>
        </li>
        <li>
          <div class="text-social-500 font-bold">
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Srovnávání s druhými
          </div>
          <Highlight
            ><b
              >„Vaše sestra je v tomhle mnohem šikovnější.“; „Podívej se na pana Nováka, ten to
              zvládá lépe než Vy.“</b
            ></Highlight
          >
          <p>
            Srovnávání často vede k odporu. Lepší je porovnat výkon člověka
            <b>s jeho vlastním pokrokem:</b>
          </p>
          <ul class="list-[circle] italic ml-8">
            <li>„Vidím, že vám to dnes jde rychleji než minule.“</li>
            <li>„Pamatujete, že dřív vám to trvalo déle? Udělali jste pokrok.“</li>
          </ul>
        </li>
        <li>
          <div class="text-social-500 font-bold">
            <FontAwesomeIcon :icon="faHandPointRight" aria-hidden="true" />
            Ironie a shazování
          </div>
          <Highlight :reverse="true"
            ><b
              >„Tak, senior se nám chce také vyjádřit…“; „To jsou nápady! Takové rady může dát jen
              někdo, kdo už nemá co dělat.“</b
            ></Highlight
          >
          <p>
            Ironie zraňuje a snižuje důvěru. Humor je v pořádku, pokud <b>nikomu neubližuje:</b>
          </p>
          <ul class="list-[circle] italic ml-8">
            <li>„Máte dobrý postřeh, to se hodí.“</li>
            <li>„To je zajímavý nápad, pojďme ho zvážit.“</li>
          </ul>
        </li>
      </ul>
      <h2>Osmisměrka: Komunikujeme v konfliktní situaci</h2>
      <p>Najděte 10 slov, která souvisejí s řešením konfliktů.</p>
      <p class="text-sm text-gray-500 md:hidden">
        Osmisměrka je určena pro počítač s myší — na mobilu ji lze těžko ovládat.
      </p>
      <div class="hidden md:block">
        <WordSearch
          :words="osmismerkaWords"
          quiz-name="social-konfliktni-situace-osmismerka"
        />
      </div>

      <h2>Křížovka: Komunikujeme v konfliktní situaci</h2>
      <p>Odpovědi pište s diakritikou, bez mezer.</p>
      <div class="overflow-x-auto">
        <Crossword activity-id="social-konfliktni-situace-krizovka" :words="crosswordWords" />
      </div>

      <h2>Rozhodovací minihra: Co byste řekli vy?</h2>
      <p>Vyberte větu, která je nejvhodnější.</p>
      <DecisionActivity :activity="conflictDecision" />
      <h2>Pexeso: Co pomáhá a co škodí</h2>
      <PexesoActivity activity-id="social-konfliktni-situace-pexeso" :pairs="pexesoPairs" />
    </div>
  </div>
</template>

<style scoped>
.bold-color b {
  @apply text-social-500;
}

ol.colored-list {
  & > li {
    @apply list-inside mb-2;
    &::marker {
      @apply text-sm font-bold text-social-500;
    }
  }
}
</style>
