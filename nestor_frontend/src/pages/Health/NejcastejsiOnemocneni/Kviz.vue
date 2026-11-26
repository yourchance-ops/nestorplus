<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { type QuizQuestion, QuizResult, NestorCategories } from '@/models/models'

const quiz: QuizQuestion[] = [
  {
    question:
      'Které onemocnění je jednou z nejčastějších příčin úmrtí u seniorů a souvisí s ukládáním tukových látek do stěny cév a kornatěním tepen?',
    explanation:
      'Ateroskleróza je proces, při kterém se v cévách tvoří usazeniny (plaky), které postupně zužují průsvit cév. To může vést k infarktu nebo mrtvici, které patří mezi nejčastější příčiny úmrtí v pozdějším věku.',
    answers: [
      { text: 'Astma', isCorrect: false },
      { text: 'Ateroskleróza', isCorrect: true },
      { text: 'Osteoporóza', isCorrect: false },
      { text: 'Parkinsonova choroba', isCorrect: false },
    ],
  },
  {
    question: 'Který z příznaků patří k nejčastějším v případě srdečního selhání u starších osob?',
    explanation:
      'Při srdečním selhání dochází k tomu, že srdce nepumpuje krev dostatečně účinně. Výsledkem tohoto stavu je zhoršené zásobení těla kyslíkem a živinami a hromadění (městnání) krve v oběhu před vstupem do srdce. Mezi projevy tohoto městnání v případě pravostranného srdečního selhání patří otoky nohou nebo hromadění tekutin v břiše; v případě levostranného srdečního selhání pak hromadění vody v plicích. ',
    answers: [
      { text: 'Náhlé zlepšení zraku', isCorrect: false },
      { text: 'Otoky dolních končetin', isCorrect: true },
      { text: 'Zvýšená chuť k jídlu', isCorrect: false },
      { text: 'Mravenčení v prstech', isCorrect: false },
    ],
  },
  {
    question:
      'Který z následujících faktorů nezvyšuje riziko vzniku hypertenze (tj. vysokého krevního tlaku)?',
    explanation:
      'Dostatek kvalitního spánku krevní tlak nesnižuje ani nezvyšuje riziko hypertenze. Naopak kouření, stres a málo pohybu krevní tlak prokazatelně zvyšují.',
    answers: [
      { text: 'Nedostatek pohybu', isCorrect: false },
      { text: 'Kouření', isCorrect: false },
      { text: 'Dlouhodobý stres', isCorrect: false },
      { text: 'Pravidelný spánek 7 až 8 hodin', isCorrect: true },
    ],
  },
  {
    question: 'Které onemocnění je nejčastější příčinou vzniku demence u seniorů?',
    explanation:
      'Alzheimerova choroba je nejčastějším typem demence (tvoří přibližně 60-80 % diagnostikovaných případů). Riziko jejího vzniku se významně zvyšuje s věkem a celkově je postiženo více žen než mužů. Alzheimerova choroba se projevuje poruchami paměti, chování a postupným zhoršováním schopnosti samostatně fungovat. ',
    answers: [
      { text: 'Alzheimerova choroba', isCorrect: true },
      { text: 'Roztroušená skleróza', isCorrect: false },
      { text: 'Crohnova choroba', isCorrect: false },
      { text: 'Epilepsie', isCorrect: false },
    ],
  },
  {
    question: 'Mezi typické příznaky Parkinsonovy choroby patří:',
    explanation:
      'Parkinsonova choroba typicky způsobuje třes, který se objevuje při klidu, ztuhlost svalů a zpomalené pohyby. Typický je pro tuto chorobu i typ chůze, která je spojená s lehkým předklonem, pokrčenými koleny a kratšími, šouravými kroky, přičemž často chybí souhyby paží.',
    answers: [
      { text: 'Bolest kloubů', isCorrect: false },
      { text: 'Třes v klidu', isCorrect: true },
      { text: 'Náhlé záchvaty kašle', isCorrect: false },
      { text: 'Zhoršené vidění', isCorrect: false },
    ],
  },
  {
    question: 'Který z následujících příznaků může být projevem deprese u seniorů?',
    explanation:
      'Deprese u seniorů se může projevovat únavou, nezájmem o okolí a aktivity, poruchami spánku (nespavostí nebo nadměrnou spavostí), sociální izolací a uzavřeností nebo ztrátou radosti, často i bez výrazného smutku. ',
    answers: [
      { text: 'Zvýšená aktivita', isCorrect: false },
      { text: 'Dlouhodobý smutek a únava', isCorrect: true },
      { text: 'Náhlé alergické reakce', isCorrect: false },
      { text: 'Zlepšená paměť', isCorrect: false },
    ],
  },
  {
    question: 'Co je typickým příznakem artrózy?',
    explanation:
      'Artróza (neboli osteoartróza) je onemocněním, při němž dochází k opotřebení kloubní chrupavky. To způsobuje bolest a ztuhlost, obvykle nejvíce po ránu nebo po zátěži. ',
    answers: [
      { text: 'Postupná ztráta chrupavky v kloubech', isCorrect: true },
      { text: 'Nadměrná tvorba kostní dřeně', isCorrect: false },
      { text: 'Zánět nervových buněk', isCorrect: false },
      { text: 'Porucha metabolismu cukrů', isCorrect: false },
    ],
  },
  {
    question: 'U kterého onemocnění dochází ke snížení hustoty kostí a zvýšenému riziku zlomenin?',
    explanation:
      'Osteoporóza (lidově „řídnutí kostí“) je onemocněním, které vede k oslabení kostí, a tím k vyšší náchylnosti ke zlomeninám, zejména krčku stehenní kosti, obratlů a zápěstí. Statistiky dokonce uvádějí, že se objevuje u každé čtvrté ženy a každý 20. muž ve věku nad 65 let jí rovněž neunikne. ',
    answers: [
      { text: 'Osteoporóza', isCorrect: true },
      { text: 'Astigmatismus', isCorrect: false },
      { text: 'Apendicitida', isCorrect: false },
      { text: 'Psoriáza', isCorrect: false },
    ],
  },
  {
    question: 'Jak se nazývá onemocnění charakterizované zvýšenou hladinou cukru v krvi?',
    explanation:
      'Diabetes mellitus (též „úplavice cukrová“ nebo „cukrovka“) vzniká, když tělo nedokáže správně regulovat hladinu cukru v krvi. Potíže s regulací mohou být dány neschopností produkovat nebo efektivně využívat inzulín, který je, zjednodušeně řečeno, zodpovědný za přeměnu stravy v energii. Výskyt diabetu (zejména 2. typu) v české populaci neustále stoupá. Jen pro zajímavost, diabetem kompenzovaným léky v roce 2024 v Česku trpělo 884,5 tisíc osob.',
    answers: [
      { text: 'Hypotyreóza', isCorrect: false },
      { text: 'Diabetes mellitus', isCorrect: true },
      { text: 'Glaukom', isCorrect: false },
      { text: 'Žloutenka', isCorrect: false },
    ],
  },
  {
    question: 'Který z následujících příznaků může být signálem dehydratace u seniorů?',
    explanation:
      'Dehydratace se u starších lidí projevuje slabostí, suchem v ústech, závratěmi nebo tmavou močí. U seniorů může nastat rychleji než u mladších osob. Proto se nezapomínejte pravidelně napít (např. vody nebo neslazených nápojů).',
    answers: [
      { text: 'Zvýšená tvorba slin', isCorrect: false },
      { text: 'Suchá ústa a únava ', isCorrect: true },
      { text: 'Přibývání na váze', isCorrect: false },
      { text: 'Rychlé hojení ran', isCorrect: false },
    ],
  },
]

const results: QuizResult[] = [
  {
    text: '🚑 Pozor! Zdraví máte jen jedno. Včasné rozpoznání příznaků zdravotních obtíží může významně pomoci ve zpomalení rozvoje nemoci nebo dokonce může pomoci nemoci zcela předejít. Zkuste se podívat do následujících témat a oživit a prohloubit Vaše znalosti.',
    threshold: 0,
  },
  {
    text: '️⚠ Ještě je co zlepšovat – zkuste si projít informace, které jsou s nejčastějšími chorobami ve stáří spojené.',
    threshold: 3,
  },
  {
    text: '🥈 Dobře! Znáte většinu informací spojených s nejčastějšími chorobami ve stáří. Sem tam je třeba ještě něco doplnit.',
    threshold: 6,
  },
  {
    text: '🥇 Výborně! O nejčastějších onemocněních, se kterými se lze potkat ve stáří, toho víte hodně.',
    threshold: 9,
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
          { name: 'Kvíz', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <div class="text-health-700 text-2xl">Kvíz - Jak jsi na tom s prevencí?</div>
        <p>
          S přibývajícím věkem se kromě vrásek ve tváři objevují i změny v našem zdraví, které jsou
          dány určitým „opotřebováním“ našeho organismu. Stárnutí organismu úplně předejít nemůžeme,
          ale mnoho zdravotních potíží lze včas rozpoznat, zpomalit jejich rozvoj nebo jim úplně
          předejít. Pojďte si zkusit, jak se v této problematice orientujete a jak dobře nejčastější
          onemocnění spojené se stářím znáte.
        </p>
        <p>
          U každé z následujících otázek označte jednu z nabízených odpovědí, o které si myslíte, že
          je ta správná.
        </p>
        <SequentialQuiz
          shuffle-answers
          :categorySlugOverride="NestorCategories.HEALTH"
          :questions="quiz"
          :results="results"
        />
      </div>
    </div>
  </div>
</template>
