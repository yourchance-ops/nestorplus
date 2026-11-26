<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import CategorySortActivity from '@/components/CategorySortActivity.vue'
import Highlight from '@/components/Highlight.vue'
import WordMatchActivity from '@/components/WordMatchActivity.vue'
import { WordMatchPair, type CategorySortCategories } from '@/models/models'
import { ref } from 'vue'
import {
  faBrain,
  faHeartPulse,
  faShieldHalved,
  faTriangleExclamation,
  faUser,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const stressCategories: CategorySortCategories = [
  {
    label: 'UŽITEČNÝ STRES',
    items: ['Pomáhá mi být ve střehu.', 'Motivuje mě k akci.'],
  },
  {
    label: 'ŠKODLIVÝ STRES',
    items: ['Nemohu kvůli němu spát.', 'Mám zrychlený tep a úzkost.'],
  },
]

const copingStrategies = [
  'povídání s blízkým člověkem',
  'klid a samota',
  'pohyb nebo protažení',
  'humor',
  'hudba',
  'odpočinek',
]
const selectedCopingStrategies = ref<string[]>([])
const showCopingResponse = ref(false)

const resiliencePairs = [
  new WordMatchPair('věří, že', 'uspěje'),
  new WordMatchPair('učí se z', 'chyb'),
  new WordMatchPair('má oporu v', 'blízkých'),
  new WordMatchPair('dívá se do budoucnosti s', 'nadějí'),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 flex flex-col gap-6">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Napětí a stres v komunikaci', to: '#' },
        ]"
        class="mb-2"
      ></breadcrumbs>

      <div>
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
          Napětí a stres v komunikaci
        </h1>
        <p class="text-gray-600 text-lg">
          Jak porozumět projevům stresu a jak posilovat vlastní psychickou odolnost.
        </p>
      </div>

      <!-- Kdy vzniká stres -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faTriangleExclamation"
            aria-hidden="true"
          ></font-awesome-icon>
          Kdy vzniká stres?
        </h2>

        <div class="grid sm:grid-cols-2 gap-4">
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              V komunikaci se objevují <b>rozpory a neshody</b> – něco nás nečekaně vyvede z
              rovnováhy.
            </p>
          </div>
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              Stresorem může být jak <b>skutečné</b>, tak i pouze <b>domnělé</b> ohrožení nebo
              obava.
            </p>
          </div>
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              Naše tělo na zátěž reaguje přirozenou evoluční reakcí: <b>útokem, nebo útěkem</b>.
            </p>
          </div>
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              <b>Přiměřená míra stresu</b> je však užitečná – aktivuje nás a drží ve střehu.
            </p>
          </div>
        </div>
      </section>

      <!-- Jak poznáme škodlivý stres -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faHeartPulse"
            aria-hidden="true"
          ></font-awesome-icon>
          Jak poznáme škodlivý stres?
        </h2>

        <div class="grid md:grid-cols-2 gap-6">
          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span
                  class="w-10 h-10 rounded-full bg-social-100 text-social-700 flex items-center justify-center shrink-0"
                >
                  <font-awesome-icon :icon="faUser" class="text-lg" />
                </span>
                <h3 class="text-xl font-bold text-social-800 m-0">Tělesné příznaky</h3>
              </div>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Závratě, zvýšené pocení, sucho v ústech.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Napětí v ramenou a šíji, svíravý pocit v krku.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Zrychlený dech a tep, žaludeční nevolnost, slabost v nohou.</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span
                  class="w-10 h-10 rounded-full bg-social-100 text-social-700 flex items-center justify-center shrink-0"
                >
                  <font-awesome-icon :icon="faBrain" class="text-lg" />
                </span>
                <h3 class="text-xl font-bold text-social-800 m-0">Psychické příznaky</h3>
              </div>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Zapomínání, vnitřní nejistota, úzkost.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Podrážděnost, zhoršená koncentrace a soustředění.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Nervózní smích, neklidný spánek či noční můry.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>Nutkání k pláči a přemrštěné emoční reakce na maličkosti.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          Stres – pomocník, nebo nepřítel?
        </h2>
        <blockquote class="border-l-4 border-social-300 pl-4 text-gray-700">
          <p class="mb-0">
            „Trocha stresu je přirozená.<br />
            Příliš mnoho znamená, že je čas zpomalit.“
          </p>
        </blockquote>
        <CategorySortActivity
          activity-id="social-napeti-a-stres-trideni"
          :categories="stressCategories"
        />
      </section>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          Co mi pomáhá, když je toho moc
        </h2>
        <fieldset>
          <legend class="mb-4">Vyberte, co vám osobně pomáhá, když jste ve stresu:</legend>
          <ul class="grid sm:grid-cols-2 gap-3">
            <li v-for="strategy in copingStrategies" :key="strategy">
              <label
                class="flex items-start gap-3 h-full cursor-pointer rounded-lg border border-social-200 bg-white p-4"
              >
                <input
                  v-model="selectedCopingStrategies"
                  type="checkbox"
                  :value="strategy"
                  class="w-5 h-5 mt-1 shrink-0 accent-social-500"
                  @change="showCopingResponse = true"
                />
                <span>{{ strategy }}</span>
              </label>
            </li>
          </ul>
        </fieldset>
        <p
          v-if="showCopingResponse"
          class="mt-4 border-l-4 border-social-300 pl-4 text-gray-700"
          role="status"
        >
          „Každý máme jiné zdroje síly.<br />
          Je dobré o nich vědět.“
        </p>
      </section>

      <!-- Jak zvládat stres – znaky odolného člověka -->
      <section class="border border-social-300 rounded-3xl p-6 md:p-8 bg-social-50/30">
        <div class="flex items-start gap-3 mb-6">
          <font-awesome-icon :icon="faShieldHalved" class="text-social-600 text-xl mt-1 shrink-0" />
          <div>
            <h2 class="text-xl md:text-2xl font-semibold text-gray-900 m-0">
              Jak zvládat stres – znaky odolného člověka
            </h2>
            <p class="text-gray-600 text-base mt-1 mb-0">
              Klíčové návyky a postoje, které pomáhají udržet psychickou rovnováhu a zvládat zátěž:
            </p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >1</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">
                Důvěra ve vlastní schopnosti
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Věřit, že když se nám něco podařilo úspěšně zvládnout dříve, poradíme si i příště.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >2</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">Poučení z neúspěchu</h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Nevnímat chybu jako selhání, ale jako cennou zkušenost a lekci pro další
                rozhodování.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >3</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">
                Plánování a náhradní řešení
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Mít připravený plán a pro případ nečekaných komplikací promyšlenou i záložní
                variantu.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >4</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">
                Pěstování blízkých vztahů
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Udržovat kontakt s přáteli a rodinou – umět vzájemnou oporu přijímat i nabízet.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >5</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">Pozitivní myšlení</h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Zaměřit se na to, co můžeme sami ovlivnit – náš pohled na svět je v našich rukou.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >6</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">Radost pro sebe i druhé</h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Dopřávat si drobné radosti, relaxaci a dělat příjemné věci i pro své okolí.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >7</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">Přijetí minulosti</h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Nezapírat dřívější omyly, ale ani se jimi zbytečně netrápit a neulpívat na nich.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
              >8</span
            >
            <div>
              <h3 class="font-semibold text-social-700 text-base mb-1">
                Naděje a otevřenost budoucnosti
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Hledět dopředu s nadějí a vnímat nové dny jako příležitost k hezkým zážitkům.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          Portrét odolného člověka
        </h2>
        <p>Složte vlastnosti odolného člověka.</p>
        <p class="font-semibold">Odolný člověk:</p>
        <WordMatchActivity
          activity-id="social-napeti-a-stres-prirazovani"
          :pairs="resiliencePairs"
          allow-retry
        />
      </section>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4">Vzkaz pro sebe</h2>
        <Highlight class="w-full">
          <p>Dokončete větu:</p>
          <p class="font-semibold mb-0">„Když cítím napětí, mohu si dovolit…“</p>
        </Highlight>
      </section>
    </div>
  </div>
</template>

<style scoped>
b {
  @apply text-social-500;
}
</style>
