<script setup lang="ts">
import subtitlesSrc from '@/assets/health/obezita/obezita.cs.vtt?url'
import videoSrc from '@/assets/health/obezita/obezita.mp4'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBasketShopping,
  faBolt,
  faBookOpen,
  faCalendarDays,
  faDna,
  faLightbulb,
  faListUl,
  faPersonWalking,
  faPuzzlePiece,
  faScaleBalanced,
  faUtensils,
} from '@fortawesome/free-solid-svg-icons'

const bmiText = [
  'BMI (Body Mass Index) je jednoduchý ',
  ', který pomáhá orientačně posoudit ',
  ' ve vztahu k ',
  ' a odhadnout, zda se člověk nachází v pásmu podváhy, normální hmotnosti, nadváhy nebo obezity. Využívá se především ve ',
  ' a ',
  ' jako rychlý nástroj ke sledování ',
  ' spojených s nadměrnou či nedostatečnou hmotností, například ',
  ' nebo ',
  '. Nezohledňuje však ',
  ' (podíl svalů a tuku), proto by měl být vždy hodnocen v souvislosti s dalšími ukazateli zdraví.',
].map((text) => new TextDragSpan(text, TextDragSpanType.FLOW))

const bmiWords = [
  'ukazatel',
  'tělesnou hmotnost',
  'výšce',
  'zdravotnictví',
  'prevenci',
  'rizik',
  'kardiovaskulárních onemocnění',
  'diabetu',
  'složení těla',
]

const factors = [
  { icon: faUtensils, text: 'výživové zvyklosti a potravní chování' },
  { icon: faBasketShopping, text: 'socioekonomické faktory, dostupnost potravin a jejich kvalita' },
  { icon: faPersonWalking, text: 'nedostatek pohybu' },
  { icon: faCalendarDays, text: 'pracovního vytížení, rozvržení pracovní doby' },
  { icon: faBolt, text: 'působení stresu' },
  { icon: faScaleBalanced, text: 'energetický příjem, který převažuje nad energetickým výdejem' },
  { icon: faBookOpen, text: 'naše znalosti, orientace v péči o naše vlastní zdraví' },
  { icon: faDna, text: 'naše vlastní geny' },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Nejčastější onemocnění', to: '/zdravotni/nejcastejsi-onemocneni' },
          { name: 'Nadváha a obezita', to: '#' },
        ]"
        class="mb-4"
      />
      <h1 class="flex items-center gap-3">
        <FontAwesomeIcon
          :icon="faScaleBalanced"
          class="box-content size-5 shrink-0 rounded-2xl bg-health-50 p-3 text-health-700"
          aria-hidden="true"
        />
        Nadváha a obezita
      </h1>
      <div class="box health !bg-health-50 !p-5 !font-normal md:!p-7">
        <p>
          Věděli jste, že obezita patří k nejzávažnějším civilizačním onemocněním? Její vznik je do
          jisté míry ovlivněn genetickými predispozicemi (to znamená našimi vrozenými vlastnostmi,
          genetikou) a environmentálními faktory (tedy faktory, které pocházejí s prostředí a jsou
          úzce spojené s naším vlastním životem). Obezita jako taková je označením pro stav, který
          je spojen s hromaděním tuku v organismu, přičemž je hodnota BMI (Body Mass Indexu) vyšší
          nebo rovna 30 kg/m2.
        </p>
        <p class="mb-0">
          V České republice trpí nadváhou (tj. BMI vyšší nebo rovno 25-29,99 kg/m2) nebo obezitou
          téměř dvě třetiny dospělých. Tento počet však neustále stoupá (zejména v podílu těch,
          kteří trpí obezitou). K takto vysokému nárůstu jednoznačně napomáhají výživové zvyklosti a
          potravní chování, které v populaci přetrvává. Dále socioekonomické faktory, dostupnost a
          kvalita potravin, dostatek (resp. nedostatek) pohybu, rozvržení pracovní doby a pracovní
          vytížení, stres, vysoký energetický příjem, který však není doplněn odpovídajícím
          energetickým výdejem a zdravotní gramotnost populace (tj. naše vlastní znalosti v péči o
          své zdraví a míra přijetí odpovědnosti za své zdraví). Oproti minulým letům jsme svědky
          výrazného nárůstu této choroby i mezi velmi malými dětmi.
        </p>
      </div>

      <h2>Videoprezentace</h2>
      <VideoWithTelemetry
        :src="videoSrc"
        :subtitles="{ src: subtitlesSrc, language: 'cs', label: 'Čeština' }"
        video-id="health-obezita"
      />

      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon :icon="faPuzzlePiece" class="text-health-600" aria-hidden="true" />
        <span>Co označuje zkratka BMI?</span>
      </h2>
      <TextDragActivity
        class="bmi-activity"
        activity-id="health-nadvaha-obezita-bmi"
        :text-spans="bmiText"
        :missing-words="bmiWords"
      />

      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon :icon="faListUl" class="text-health-600" aria-hidden="true" />
        <span>Zkuste si položit otázku, co za vznikem nadváhy a obezity stojí?</span>
      </h2>
      <ul class="term-grid health" role="list">
        <li v-for="factor in factors" :key="factor.text" class="flex items-center gap-4 !p-4">
          <FontAwesomeIcon
            :icon="factor.icon"
            class="box-content size-4 shrink-0 rounded-full bg-health-50 p-2.5 !mb-0"
            aria-hidden="true"
          />
          <span class="font-medium">{{ factor.text }}</span>
        </li>
      </ul>

      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon :icon="faLightbulb" class="text-health-600" aria-hidden="true" />
        <span>Co lze pro udržení správné hmotnosti udělat?</span>
      </h2>
      <p>Začít se dá v každém věku:</p>
      <h3>Co se svou hmotností mohu udělat?</h3>
      <ol class="weight-tips grid list-decimal gap-3 md:grid-cols-2">
        <li class="box health md:col-span-2">
          Krokem je snažit se udržet vhodnou hmotnost – to je takovou, která bude přiměřená k věku,
          pohlaví, výšce, k vašemu konstitučnímu typu (ne každému sluší určitá tabulková hmotnost).
          Nezapomínejte také na sledování vyváženého energetického příjmu a výdeje. A pokud přeci
          jen někdy chcete sledovat svůj jídelníček, postačí alespoň pár dní. A možná sami budete
          překvapení, kolik toho sníte, nebo naopak nesníte a vypijete.
        </li>
        <li class="box health">
          Krokem je zaměřit se na aktivní trávení volného času – i procházky v přírodě pomáhají. Ale
          pozor, stejně jako v jiných oblastech i ve sportu a při procházkách platí, že jsme každý
          jiný a každému vyhovuje jiné tempo, jiný druh aktivity.
        </li>
        <li class="box health">
          Krokem je myslet na zdravý spánek – zdravý, kvalitní a dostatečně dlouhý spánek přispívá k
          udržení správné hmotnosti.
        </li>
        <li class="box health">
          Krokem je myslet na správnou motivaci a na to, abychom to, co děláme, dělali také pro sebe
          a cítili se u toho dobře.
        </li>
        <li class="box health">
          Vždy myslete na to, že každý jsme jedinečný (máme trochu jiný metabolismus, zdravotní stav
          apod.), a proto by i doporučení ve vztahu ke snižování hmotnosti a udržení vhodné
          hmotnosti měla být individuální. Co pomáhá jednomu, nemusí vždy pomoci druhému.
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.bmi-activity :deep([aria-label^='Slovo: ']) {
  @apply max-w-full whitespace-normal;
}

.weight-tips > li {
  @apply h-full py-5 pl-10 pr-5 font-normal marker:font-bold marker:text-health-700;
}
</style>
