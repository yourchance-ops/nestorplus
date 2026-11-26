<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import {
  faBookOpen,
  faCircleQuestion,
  faLayerGroup,
  faLightbulb,
  faScaleBalanced,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import Highlight from '@/components/Highlight.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Asertivita', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="flex flex-col gap-6">
        <div>
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Asertivita</h1>
          <p class="text-gray-600 text-lg">Povaha nalezení přiměřeného způsobu komunikace</p>
        </div>

        <!-- Co je to asertivita? -->
        <section>
          <h2
            class="text-xl mt-0 md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2"
          >
            <font-awesome-icon
              class="text-social-500"
              :icon="faScaleBalanced"
              aria-hidden="true"
            ></font-awesome-icon>
            Co je to asertivita?
          </h2>
          <div class="grid md:grid-cols-3 gap-4">
            <div
              class="border border-social-300 bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 class="text-social-700 font-semibold text-base mb-2">Soubor práv a technik</h3>
                <p class="text-gray-700 leading-relaxed">
                  Schopnost <b>říci svůj názor a stát si za ním</b>, aniž bychom ubližovali druhým
                  či narušovali jejich práva.
                </p>
              </div>
            </div>

            <div
              class="border border-social-300 bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 class="text-social-700 font-semibold text-base mb-2">Zdravé sebevědomí</h3>
                <p class="text-gray-700 leading-relaxed">
                  Přiměřená sebedůvěra – umění se <b>prosadit a vyjádřit</b>, ale zároveň plně
                  <b>respektovat druhé</b>.
                </p>
              </div>
            </div>

            <div
              class="border border-social-300 bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 class="text-social-700 font-semibold text-base mb-2">
                  Vyvážené jednání (výhra – výhra)
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Snaha dosáhnout <b>oboustranně uspokojivého řešení</b> bez sklouznutí k extrémům
                  agrese či pasivity.
                </p>
              </div>
            </div>
          </div>

          <Highlight class="w-full">
            <div>
              Asertivita není ani pasivita, ani agresivita – je to vyvážený a vědomý způsob
              komunikace.
            </div>
          </Highlight>
        </section>

        <!-- Tři základní úrovně jednání -->
        <section>
          <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <font-awesome-icon
              class="text-social-500"
              :icon="faLayerGroup"
              aria-hidden="true"
            ></font-awesome-icon>
            Tři základní úrovně jednání
          </h2>
          <div class="grid md:grid-cols-3 gap-4">
            <div
              class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-2"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-7 h-7 rounded-full bg-gray-200 text-gray-700 font-bold text-xs flex items-center justify-center shrink-0"
                  >1</span
                >
                <h3 class="font-semibold text-gray-800 text-base m-0">Pasivní jednání</h3>
              </div>
              <p class="text-gray-700 leading-relaxed mt-1">
                Ustupuji, bojím se říct svůj názor, potlačuji své potřeby a nechávám druhé
                rozhodovat za sebe.
              </p>
            </div>

            <div
              class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-2"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-7 h-7 rounded-full bg-gray-200 text-gray-700 font-bold text-xs flex items-center justify-center shrink-0"
                  >2</span
                >
                <h3 class="font-semibold text-gray-800 text-base m-0">Agresivní jednání</h3>
              </div>
              <p class="text-gray-700 leading-relaxed mt-1">
                Vnucuji svůj názor, nerespektuji a ponižuji druhé, obviňuji ostatní a prosazuji se
                na jejich úkor.
              </p>
            </div>

            <div
              class="bg-white p-5 rounded-2xl border-2 border-social-400 bg-social-50/30 shadow-sm flex flex-col gap-2"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-xs flex items-center justify-center shrink-0"
                  >3</span
                >
                <h3 class="font-semibold text-social-800 text-base m-0">Asertivní jednání</h3>
              </div>
              <p class="text-gray-700 leading-relaxed mt-1">
                Vyjádřím svůj názor i pocity, respektuji druhého a nesu plnou odpovědnost za své
                jednání.
              </p>
            </div>
          </div>
        </section>

        <!-- Základní asertivní práva & Jednoduché asertivní dovednosti -->
        <div class="grid md:grid-cols-2 gap-4">
          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h2
                class="mt-0 text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2"
              >
                <font-awesome-icon
                  class="text-social-500"
                  :icon="faShieldHalved"
                  aria-hidden="true"
                ></font-awesome-icon>
                Základní asertivní práva
              </h2>
              <ol class="space-y-2">
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >1</span
                  >
                  <span>Posuzovat své jednání a nést důsledky.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >2</span
                  >
                  <span>Nedávat výmluvy a ospravedlnění.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >3</span
                  >
                  <span>Říct „NE“ a nenechat sebou manipulovat.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >4</span
                  >
                  <span>Změnit svůj názor.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >5</span
                  >
                  <span>Dělat chyby.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >6</span
                  >
                  <span>Říct „Já nevím.“</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >7</span
                  >
                  <span>Být nezávislý na dobré vůli druhých.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >8</span
                  >
                  <span>Dělat i nelogická rozhodnutí.</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >9</span
                  >
                  <span>Říct „Nerozumím.“</span>
                </li>
                <li class="flex items-start gap-2.5 text-gray-700">
                  <span
                    class="w-5 h-5 rounded-full bg-social-100 text-social-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
                    >10</span
                  >
                  <span>Říct „Je mi to jedno.“</span>
                </li>
              </ol>
            </div>
          </div>

          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h2
                class="mt-0 text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2"
              >
                <font-awesome-icon
                  class="text-social-500"
                  :icon="faLightbulb"
                  aria-hidden="true"
                ></font-awesome-icon>
                Jednoduché asertivní dovednosti
              </h2>
              <ul class="space-y-2.5 text-gray-700">
                <li class="leading-relaxed">
                  <b>Zpětná vazba –</b> říct, jak se cítím (<i>„Mrzí mě to…“</i>).
                </li>
                <li class="leading-relaxed">
                  <b>Přijetí pochvaly, komplimentu –</b> umět říct <i>„Děkuji“</i>.
                </li>
                <li class="leading-relaxed">
                  <b>Asertivní NE –</b> odmítnout, když něco nechci a nenechat sebou manipulovat.
                </li>
                <li class="leading-relaxed">
                  <b>Přeskakující gramofonová deska –</b> opakovaně a klidně trvat na svém.
                </li>
                <li class="leading-relaxed">
                  <b>Umění požádat o laskavost –</b> bez pocitu viny a zbytečných omluv.
                </li>
                <li class="leading-relaxed">
                  <b>Technika otevřených dveří –</b> uznat část kritiky, ale nenechat se
                  vyprovokovat.
                </li>
                <li class="leading-relaxed">
                  <b>Negativní dotazování –</b> klidně se doptat na podrobnosti kritiky.
                </li>
                <li class="leading-relaxed">
                  <b>Negativní aserce –</b> umět přijmout oprávněnou kritiku bez výmluv.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- End List Section: Asertivní reakce -->
        <section class="mt-2 border border-social-300 rounded-3xl p-6 md:p-8 bg-social-50/30">
          <div class="flex items-start gap-3 mb-2">
            <font-awesome-icon
              :icon="faBookOpen"
              class="text-social-600 text-2xl mt-0.5 shrink-0"
            />
            <div>
              <h2 class="mt-0 text-xl md:text-2xl font-semibold text-social-900 mb-1">
                Chceme si skutečně porozumět? Jak mohou vypadat asertivní reakce?
              </h2>
              <p class="text-gray-600 mt-1 leading-relaxed">
                Abychom při komunikaci dosáhli vzájemného pochopení a porozumění, doporučuje se
                dodržovat následující zásady (Vališová, A. (1996).
                <i>Hry s odkrytými kartami aneb otevřená komunikace</i>):
              </p>
            </div>
          </div>

          <div class="space-y-3">
            <div
              class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
            >
              <span
                class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                >1</span
              >
              <div>
                <h3 class="font-semibold text-social-700 text-base mb-1">Mluvíme vždy za sebe</h3>
                <p class="text-gray-700 leading-relaxed">
                  Formulujeme své vlastní myšlenky a postoje přímo (např.
                  <i>„Já si myslím, že...“</i>, <i>„Domnívám se, že...“</i>).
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
                <h3 class="font-semibold text-social-700 text-base mb-1">
                  Odvoláváme se na konkrétní situace v souvislosti s pocity
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Pojmenováváme konkrétní chování a jeho dopad na nás (např.
                  <i>„Mrzí mne, žes nedodržel naši úmluvu...“</i>,
                  <i>„Překvapilo mne, že si to o mně myslíš...“</i>).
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
                  Žádáme vysvětlení dříve, než zaujmeme stanovisko
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Ověřujeme si fakta a dáváme prostor pohledu druhé strany (např.
                  <i>„Můžeš mi říci svůj názor na věc...?“</i>,
                  <i>„Vysvětli mi, prosím, svůj postoj k té situaci...“</i>).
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
                  Uznáme, že se můžeme mýlit kdekoliv a kdykoliv
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Přijímáme vlastní omylnost otevřeně a bez výmluv (např.
                  <i>„Nezlob se, zmýlila jsem se...“</i>, <i>„Vidím tu věc nyní jinak...“</i>).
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
                <h3 class="font-semibold text-social-700 text-base mb-1">
                  Pochválíme příjemné a vstřícné chování
                </h3>
                <p class="text-gray-700 leading-relaxed">
                  Pozitivní projevy oceníme a dáme najevo radost (např.
                  <i>„Když sis uklidil pokoj, udělalo mi to radost...“</i>).
                </p>
              </div>
            </div>

            <div
              class="bg-social-100/60 p-4 rounded-2xl border border-social-200 flex gap-3 items-center text-social-900 font-medium"
            >
              <font-awesome-icon
                :icon="faCircleQuestion"
                class="text-social-600 text-lg shrink-0"
              />
              <span
                >Mohli byste doporučit ještě nějaké další zásady, které vám v komunikaci
                pomáhají?</span
              >
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
b {
  @apply text-social-500;
}
</style>
