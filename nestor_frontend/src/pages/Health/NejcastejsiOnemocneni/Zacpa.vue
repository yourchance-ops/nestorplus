<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import Highlight from '@/components/Highlight.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faDroplet,
  faPersonWalking,
  faToilet,
  faHands,
  faBrain,
  faTriangleExclamation,
  faLeaf,
  faWheatAwn,
  faClock,
  faPills,
  faFaceFrown,
} from '@fortawesome/free-solid-svg-icons'
import { type QuizQuestion, type QuizResult } from '@/models/models'
import img1 from '@/assets/health/zacpa/image1.png'
import img2 from '@/assets/health/zacpa/image2.png'
import img3 from '@/assets/health/zacpa/image3.png'
import img4 from '@/assets/health/zacpa/image4.png'
import si00 from '@/assets/health/zacpa/000.png'
import si01 from '@/assets/health/zacpa/001.png'
import si02 from '@/assets/health/zacpa/002.png'
import si03 from '@/assets/health/zacpa/003.png'
import si04 from '@/assets/health/zacpa/004.png'
import si05 from '@/assets/health/zacpa/005.png'
import si06 from '@/assets/health/zacpa/006.png'
import si07 from '@/assets/health/zacpa/007.png'
import si08 from '@/assets/health/zacpa/008.png'

const rezimovaOpatreni = [
  {
    title: 'Pitný režim',
    icon: faDroplet,
    items: [
      'dostatek tekutin (obvykle 1,5–2 litry denně, pokud není omezení od lékaře)',
      'vhodná je voda, neslazené čaje',
      'ráno může pomoci sklenice vlažné vody',
    ],
  },
  {
    title: 'Strava – zvýšení vlákniny',
    icon: faWheatAwn,
    items: [
      'celozrnné pečivo, ovesné vločky',
      'zelenina',
      'ovoce (švestky, hrušky, kiwi)',
      'luštěniny',
      'semínka (lněné, chia)',
    ],
    note: 'Vlákninu zvyšujeme postupně a zároveň je nutné více pít.',
  },
  {
    title: 'Potraviny podporující vyprazdňování',
    icon: faLeaf,
    items: ['sušené švestky', 'kefír a jogurty', 'kysané mléčné výrobky', 'fermentované potraviny'],
  },
  {
    title: 'Pohybová aktivita',
    icon: faPersonWalking,
    items: [
      'pravidelná chůze',
      'lehké cvičení',
      'posilování břišních svalů',
      'u seniorů i krátká aktivita několikrát denně',
    ],
    note: 'Pohyb podporuje činnost střev.',
  },
  {
    title: 'Nácvik pravidelného vyprazdňování',
    icon: faClock,
    items: [
      'chodit na toaletu pravidelně',
      'neodkládat nucení na stolici',
      'vhodná je ranní doba po snídani',
      'dostatek času a soukromí',
    ],
  },
  {
    title: 'Správná poloha při vyprazdňování',
    icon: faToilet,
    items: [
      'nohy lehce výše než kyčle',
      'pomůže malá stolička pod nohy',
      'poloha napodobuje dřep a usnadňuje vyprázdnění',
    ],
  },
  {
    title: 'Masáže a fyzikální metody',
    icon: faHands,
    items: [
      'jemná masáž břicha po směru hodinových ručiček',
      'teplo na břicho',
      'dechová cvičení a relaxace',
    ],
  },
  {
    title: 'Psychická pohoda',
    icon: faBrain,
    items: ['pravidelný režim', 'odpočinek', 'relaxační techniky'],
    note: 'Stres a úzkost mohou zácpu zhoršovat.',
  },
]

const senioryPozor = [
  { text: 'dostatečný příjem tekutin', icon: faDroplet },
  { text: 'pohyb', icon: faPersonWalking },
  { text: 'vedlejší účinky léků', icon: faPills },
  { text: 'možnost bolesti nebo strachu z vyprazdňování', icon: faFaceFrown },
]

const quiz: QuizQuestion[] = [
  {
    question: 'Pití vody pomáhá předcházet zácpě.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Dostatek tekutin pomáhá změkčit stolici a podporuje správnou činnost střev.',
  },
  {
    question: 'Pohyb nemá na střeva vliv.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Pravidelný pohyb podporuje činnost střev a pomáhá pravidelnému vyprazdňování.',
  },
  {
    question: 'Správná poloha na toaletě může usnadnit vyprazdňování.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Poloha s nohama lehce výše než kyčle pomáhá lepšímu vyprázdnění střev.',
  },
  {
    question: 'Nutkání na stolici je dobré dlouho zadržovat.',
    answers: [
      { text: 'Pravda', isCorrect: false },
      { text: 'Nepravda', isCorrect: true },
    ],
    explanation: 'Dlouhé zadržování stolice může vést k tvrdé stolici a zácpě.',
  },
  {
    question: 'Vláknina podporuje činnost střev.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation:
      'Ovoce, zelenina a celozrnné potraviny obsahují vlákninu, která podporuje trávení.',
  },
  {
    question: 'Stres může zácpu zhoršovat.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Psychická nepohoda může ovlivnit činnost střev a zhoršit vyprazdňování.',
  },
  {
    question: 'Na toaletu bychom měli chodit pravidelně.',
    answers: [
      { text: 'Pravda', isCorrect: true },
      { text: 'Nepravda', isCorrect: false },
    ],
    explanation: 'Pravidelný režim pomáhá vytvořit správný rytmus vyprazdňování.',
  },
]

const quizResults: QuizResult[] = [
  {
    text: 'Máte přehled o prevenci zácpy. Nezapomeňte na dostatek tekutin, pohyb a vlákninu.',
    threshold: 0,
  },
]

const sortQuiz: QuizQuestion[] = [
  {
    question: 'Voda – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: true },
      { text: 'Zhoršuje', isCorrect: false },
    ],
    explanation: 'Dostatek vody pomáhá změkčit stolici a podporuje správnou činnost střev.',
    image: si00,
  },
  {
    question: 'Stres – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: false },
      { text: 'Zhoršuje', isCorrect: true },
    ],
    explanation: 'Stres a psychická nepohoda mohou ovlivnit činnost střev a zhoršit vyprazdňování.',
    image: si05,
  },
  {
    question: 'Chůze – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: true },
      { text: 'Zhoršuje', isCorrect: false },
    ],
    explanation: 'Pravidelná chůze podporuje činnost střev a pomáhá pravidelnému vyprazdňování.',
    image: si01,
  },
  {
    question: 'Dlouhé sezení – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: false },
      { text: 'Zhoršuje', isCorrect: true },
    ],
    explanation: 'Dlouhé sezení snižuje činnost střev a přispívá ke vzniku zácpy.',
    image: si06,
  },
  {
    question: 'Ovoce – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: true },
      { text: 'Zhoršuje', isCorrect: false },
    ],
    explanation: 'Ovoce obsahuje vlákninu, která podporuje trávení.',
    image: si02,
  },
  {
    question: 'Málo pití – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: false },
      { text: 'Zhoršuje', isCorrect: true },
    ],
    explanation: 'Málo pití vede k tvrdé stolici a ztěžuje vyprazdňování.',
    image: si07,
  },
  {
    question: 'Zelenina – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: true },
      { text: 'Zhoršuje', isCorrect: false },
    ],
    explanation: 'Zelenina je dalším zdrojem vlákniny podporující trávení.',
    image: si03,
  },
  {
    question: 'Zadržování stolice – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: false },
      { text: 'Zhoršuje', isCorrect: true },
    ],
    explanation: 'Zadržování stolice může vést k tvrdé stolici a zácpě.',
    image: si08,
  },
  {
    question: 'Pravidelný režim – pomáhá nebo zhoršuje zácpu?',
    answers: [
      { text: 'Pomáhá', isCorrect: true },
      { text: 'Zhoršuje', isCorrect: false },
    ],
    explanation: 'Pravidelný režim pomáhá vytvořit správný rytmus vyprazdňování.',
    image: si04,
  },
]

const sortQuizResults: QuizResult[] = [
  {
    text: 'Jednoduché a velmi vhodné pro seniory – teď už víte, co pomáhá a co zhoršuje zácpu.',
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
          { name: 'Nejčastější onemocnění', to: '/zdravotni/nejcastejsi-onemocneni' },
          { name: 'Zácpa', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold leading-[2rem]">
          Zácpa<br />
          <span class="text-lg">Jak předcházet zácpě a jak ji léčit</span>
        </h1>

        <p>
          Zácpa je častý problém trávicího systému, při kterém člověk chodí na stolici méně často,
          stolice je tvrdá a vyprazdňování je obtížné nebo bolestivé. Každý člověk má jiný rytmus
          vyprazdňování, ale za zácpu se obvykle považuje stolice méně než třikrát týdně nebo
          dlouhodobé obtížné vyprazdňování.
        </p>
        <p>
          Zácpa postihuje lidi všech věkových kategorií, ale častější je u žen a seniorů. U žen se
          na jejím vzniku mohou podílet hormonální změny, těhotenství nebo menší pohybová aktivita.
          Ve vyšším věku se zpomaluje činnost střev, lidé méně pijí, méně se pohybují a často
          užívají více léků, které mohou zácpu způsobovat.
        </p>

        <img-lightbox :src="img1" alt="Zácpa" />

        <img-lightbox :src="img2" alt="Příčiny a příznaky zácpy" />

        <p>
          Dlouhodobá zácpa může výrazně zhoršovat kvalitu života. Může vést ke vzniku hemoroidů,
          bolestivých trhlin v oblasti konečníku nebo k úniku stolice. Někteří lidé kvůli obtížím
          omezují běžné denní aktivity a mohou pociťovat stud nebo psychickou nepohodu.
        </p>
        <p>
          Důležitá je prevence – dostatek tekutin, pohyb, pravidelné stravování a dostatek vlákniny.
          Pokud zácpa trvá delší dobu nebo se objeví krev ve stolici, silné bolesti či hubnutí, je
          nutné vyhledat lékaře.
        </p>

        <h2>Režimová opatření</h2>
        <div class="term-grid health">
          <div v-for="(opatreni, i) in rezimovaOpatreni" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white shrink-0"
                :icon="opatreni.icon"
                aria-hidden="true"
              />
              <span>{{ opatreni.title }}</span>
            </div>
            <ul class="list-disc list-inside mt-2">
              <li v-for="(item, j) in opatreni.items" :key="j">{{ item }}</li>
            </ul>
            <div v-if="opatreni.note" class="text-sm text-health-600 mt-2">
              {{ opatreni.note }}
            </div>
          </div>
        </div>

        <h3>U seniorů je důležité sledovat</h3>
        <div class="term-grid health">
          <div v-for="(item, i) in senioryPozor" :key="i">
            <div class="flex items-center gap-3">
              <font-awesome-icon
                class="p-3 h-8 w-8 rounded-full bg-health-500 text-white shrink-0"
                :icon="item.icon"
                aria-hidden="true"
              />
              <span>{{ item.text }}</span>
            </div>
          </div>
        </div>
        <Highlight class="font-semibold text-xl mx-auto">
          <div class="flex items-center gap-4">
            <font-awesome-icon
              :icon="faTriangleExclamation"
              class="text-3xl text-health-500 shrink-0"
            />
            <div>
              Pokud zácpa trvá dlouho, objevuje se krev ve stolici, hubnutí nebo bolesti břicha, je
              nutné vyšetření lékařem.
            </div>
          </div>
        </Highlight>

        <img-lightbox :src="img3" alt="Režimová opatření při zácpě" />
        <img-lightbox :src="img4" alt="Režimová opatření při zácpě" />

        <h2>Kvíz – Pravda × Nepravda</h2>
        <p>Jak dobře znáte prevenci zácpy?</p>
        <sequential-quiz
          shuffle-answers
          :questions="quiz"
          :results="quizResults"
          quiz-name="health-zacpa-pravda-nepravda"
        />

        <h2>Co pomáhá a co škodí?</h2>
        <sequential-quiz
          shuffle-answers
          :questions="sortQuiz"
          :results="sortQuizResults"
          quiz-name="health-zacpa-pomaha-skodi"
        />
      </div>
    </div>
  </div>
</template>
