<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import img01 from '@/assets/health/prohlidka-praktik/01-sharp.png'
import img02 from '@/assets/health/prohlidka-praktik/02.png'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import type { QuizQuestion, QuizResult } from '@/models/models'
import { faCircleQuestion } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const quiz: QuizQuestion[] = [
  {
    question: 'Cítíš se dobře, ale už 2 roky jsi nebyl u praktického lékaře.',
    answers: [
      { text: 'Zůstanu doma, vždyť mi nic není.', isCorrect: false },
      { text: 'Objednám se - preventivní prohlídka se má dělat každé 2 roky.', isCorrect: true },
    ],
    explanation:
      'Preventivní prohlídky pomáhají odhalit zdravotní problémy ještě dříve, než se objeví první příznaky. Lékař může zkontrolovat krevní tlak, hmotnost nebo doporučit další preventivní vyšetření. Pravidelná prevence pomáhá udržet zdraví a předcházet závažným onemocněním.',
  },
  {
    question: 'Máš nově vysoký tlak a bereš léky, ale kontrolu jsi přeskočil.',
    answers: [
      { text: 'Jdu k lékaři - tlak je potřeba sledovat.', isCorrect: true },
      { text: 'Počkám, až mě zase začne bolet hlava.', isCorrect: false },
    ],
    explanation:
      'Vysoký krevní tlak často nebolí, přesto může poškodit srdce, mozek i ledviny. Pravidelné kontroly pomáhají ověřit, zda léčba funguje správně. Díky tomu lze předejít závažným komplikacím, například infarktu nebo cévní mozkové příhodě.',
  },
  {
    question: 'Při močení tě lehce pálí, ale přejde to.',
    answers: [
      { text: 'Zajdu na kontrolu - i drobné potíže mohou ukazovat zánět.', isCorrect: true },
      { text: 'To nic, ono to zmizí samo.', isCorrect: false },
    ],
    explanation:
      'Pálení při močení může být příznakem infekce močových cest nebo jiného onemocnění. Včasná návštěva lékaře umožní zahájit léčbu dříve, než se obtíže zhorší. Drobné příznaky není vhodné dlouhodobě přehlížet.',
  },
  {
    question: 'Cítíš se unaveně, ale jinak jsi v pořádku.',
    answers: [
      { text: 'Zeptám se lékaře, může to být nedostatek železa nebo vitamínů.', isCorrect: true },
      { text: 'Dám si kafe navíc a neřeším to.', isCorrect: false },
    ],
    explanation:
      'Dlouhodobá únava může mít mnoho příčin, například chudokrevnost, nedostatek vitamínů, poruchu štítné žlázy nebo jiné onemocnění. Lékař může doporučit potřebná vyšetření a navrhnout vhodnou léčbu. Ne vždy je únava jen důsledkem vyššího věku.',
  },
  {
    question: 'Dostaneš pozvánku na mamografii / PSA test / vyšetření tlustého střeva.',
    answers: [
      { text: 'Jdu! Je to prevence, která může zachránit život.', isCorrect: true },
      { text: 'Ne, stejně je to zbytečné.', isCorrect: false },
    ],
    explanation:
      'Screeningová vyšetření pomáhají odhalit nádorová onemocnění v jejich časném stadiu, kdy je léčba nejúspěšnější. Vyšetření jsou hrazena z veřejného zdravotního pojištění a doporučují se podle věku a rizikových faktorů. Účast v preventivních programech významně zvyšuje šanci na včasné odhalení onemocnění a úspěšnou léčbu.',
  },
]

const results: QuizResult[] = [
  {
    text: 'Pozor! Prevence je jednodušší než léčba - lékař vás chce vidět zdravého, ne nemocného.',
    threshold: 0,
  },
  {
    text: 'Dobré, ale příště se objednejte včas.',
    threshold: 3,
  },
  {
    text: 'Výborně! Jste zodpovědní ke svému zdraví.',
    threshold: 5,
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
          { name: 'Prevence', to: '/zdravotni/prevence' },
          { name: 'Preventivní prohlídky u praktického lékaře', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Preventivní prohlídky u praktického lékaře</h1>
        <p>
          Obecná prohlídka, kterou máte nárok absolvovat jednou za dva roky, zahrnuje měření
          krevního tlaku, kontroly BMI, orientační vyšetření moči, fyzikální
          vyšetření (poslech srdce, plic), a také orientační testy zraku a sluchu. U seniorů nad 65
          let se navíc klade důraz na hodnocení křehkosti (fragility), riziko pádu, ztrátu
          soběstačnosti, paměťové poruchy, podvýživu a interakce léků.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2">
          <img-lightbox
            class="grow object-contain"
            :src="img01"
            alt="Průběh preventivní prohlídky od rozhovoru s lékařem po vyšetření a kontrolu očkování"
          />
          <div class="term-grid health">
            <div>
              <div>Jak často mám chodit na preventivní prohlídku?</div>
              <div>
                Provádí se <b>1× za 2 roky</b> u všech registrovaných pacientů od 18 let věku.
              </div>
            </div>
            <div>
              <div>Proč chodit na preventivní prohlídku?</div>
              <div>
                Cílem je <b>včasné odhalení nemocí</b>, sledování rizikových faktorů (např. vysoký
                tlak, cukrovka, cholesterol), prevence závažných onemocnění a doporučení zdravého
                životního stylu.
              </div>
            </div>
            <div>
              <div>Součástí je vždy doplnění pacientovy anamnézy.</div>
            </div>
            <div>
              <div>Kdo za to platí?</div>
              <div>
                Vyšetření je <b>hrazeno zdravotní pojišťovnou</b> – pacient za něj nic neplatí.
              </div>
            </div>
          </div>
        </div>
        <div class="mt-3 grid grid-cols-1 md:grid-cols-2">
          <div class="term-grid health">
            <div>
              <div>Musím něco doplácet?</div>
              <div>
                Všechny preventivní prohlídky jsou
                <b>hrazené z veřejného zdravotního pojištění</b> (pacient neplatí nic).
              </div>
            </div>
            <div>
              <div>Mám nárok na výhody za absolvování preventivní prohlídky?</div>
              <div>
                Pojišťovny často nabízejí i <b>bonusové programy</b> (příspěvky na očkování,
                pohybové aktivity, preventivní programy).
              </div>
            </div>
            <div>
              <div>Mám vždy nárok na vyšetření?</div>
              <div>
                Praktický lékař má povinnost nabídnout vyšetření podle věkových skupin a evidence
                pojišťovny.
              </div>
            </div>
            <div>
              <div>Co když na prohlídky nechodím?</div>
              <div>
                Pokud pacient preventivní prohlídky neabsolvuje, pojišťovna může hradit méně některé
                navazující úkony (např. lázeňskou péči - vyžaduje doloženou prevenci).
              </div>
            </div>
          </div>
          <img-lightbox
            class="grow object-contain"
            :src="img02"
            alt="Jak se připravit na preventivní prohlídku a co si vzít s sebou"
          />
        </div>
        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon
            :icon="faCircleQuestion"
            class="shrink-0 text-health-600"
            aria-hidden="true"
          />
          <span>Jdu, nejdu? - Preventivní prohlídka u lékaře</span>
        </h2>
        <sequential-quiz shuffle-answers :questions="quiz" :results="results" />
      </div>
    </div>
  </div>
</template>
