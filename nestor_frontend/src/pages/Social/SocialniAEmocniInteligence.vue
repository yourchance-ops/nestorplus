<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import {
  faBrain,
  faCompass,
  faHandshake,
  faHeart,
  faLightbulb,
  faUser,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import Highlight from '@/components/Highlight.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 flex flex-col gap-6">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Sociální a emoční inteligence', to: '#' },
        ]"
        class="mb-2"
      ></breadcrumbs>

      <div>
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
          Sociální a emoční inteligence
        </h1>
        <p class="text-gray-600 text-lg">
          Povaha vnitřního potenciálu pro komunikaci s druhými a porozumění emocím.
        </p>
      </div>

      <!-- Já a druzí - sociální inteligence -->
      <section>
        <h2
          class="text-xl mt-0 md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2"
        >
          <font-awesome-icon
            class="text-social-500"
            :icon="faBrain"
            aria-hidden="true"
          ></font-awesome-icon>
          Já a druzí – sociální inteligence
        </h2>

        <div class="grid md:grid-cols-11 mb-6 items-center gap-4 md:gap-0">
          <div
            class="md:col-span-5 border bg-white border-social-300 shadow-sm rounded-3xl md:rounded-r-xl p-6 flex flex-col justify-between h-full"
          >
            <div>
              <h3 class="font-bold text-xl text-social-700 mb-3">Sociální inteligence</h3>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>
                    Není to jen o&nbsp;pravidlech a&nbsp;technikách, ale o&nbsp;tom,
                    <b>jak rozumíme sobě i&nbsp;druhým</b>.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span
                    >Ovlivňuje, jestli si nás lidé váží, respektují nás a&nbsp;chtějí s&nbsp;námi
                    trávit čas.</span
                  >
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span
                    >Pomáhá nám nejen získat místo mezi lidmi, ale i&nbsp;<b
                      >udržet si dobré vztahy</b
                    >.</span
                  >
                </li>
              </ul>
            </div>
          </div>

          <div
            class="md:col-span-1 my-2 mx-auto md:my-auto md:mx-4 text-social-500 font-bold text-2xl md:text-3xl text-center"
          >
            VS.
          </div>

          <div
            class="md:col-span-5 border bg-white border-social-300 shadow-sm rounded-3xl md:rounded-l-xl p-6 flex flex-col justify-between h-full"
          >
            <div>
              <h3 class="font-bold text-xl text-social-700 mb-3">Obecná inteligence</h3>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span
                    >Schopnost přizpůsobit&nbsp;se novým situacím a&nbsp;efektivně řešit
                    problémy.</span
                  >
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span>
                    Skládá&nbsp;se z&nbsp;více složek: slovní porozumění, uvažování, prostorová
                    představivost, paměť a&nbsp;rychlost vnímání.
                  </span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
                  <span
                    >Testy obecné inteligence (IQ) zkoumají různé oblasti (slova, čísla,
                    tvary).</span
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Druhy inteligence (H. Gardner) -->
        <div>
          <h3 class="text-lg md:text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <font-awesome-icon
              class="text-social-500"
              :icon="faLightbulb"
              aria-hidden="true"
            ></font-awesome-icon>
            Druhy inteligence podle H. Gardnera
          </h3>

          <div class="grid md:grid-cols-2 gap-4">
            <div
              class="bg-white p-6 rounded-2xl border border-social-200 shadow-sm flex flex-col gap-2"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-8 h-8 rounded-full bg-social-100 text-social-700 font-bold text-base flex items-center justify-center shrink-0"
                >
                  <font-awesome-icon :icon="faUser" />
                </span>
                <h4 class="font-semibold text-social-800 text-lg m-0">
                  Intrapersonální inteligence
                </h4>
              </div>
              <p class="text-gray-700 leading-relaxed mt-1">
                <b>Vnitřní porozumění –</b> rozumím sám sobě, svým pocitům a&nbsp;potřebám, mám
                vlastní názor a&nbsp;dokážu se rozhodovat samostatně a&nbsp;nezávisle.
              </p>
            </div>

            <div
              class="bg-white p-6 rounded-2xl border border-social-200 shadow-sm flex flex-col gap-2"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-8 h-8 rounded-full bg-social-100 text-social-700 font-bold text-base flex items-center justify-center shrink-0"
                >
                  <font-awesome-icon :icon="faUsers" />
                </span>
                <h4 class="font-semibold text-social-800 text-lg m-0">
                  Interpersonální inteligence
                </h4>
              </div>
              <p class="text-gray-700 leading-relaxed mt-1">
                <b>Mezilidské porozumění –</b> rozumím druhým lidem, jejich emocím a&nbsp;cílům,
                umím lidi spojovat a&nbsp;bývám přirozeným „stmelovatelem“.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Já a druzí – emoční inteligence -->
      <section class="mt-2">
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faHeart"
            aria-hidden="true"
          ></font-awesome-icon>
          Já a druzí – emoční inteligence
        </h2>

        <!-- Emoční inteligence intro card -->
        <Highlight class="w-full">
          <h4 class="text-lg mt-0 md:text-xl font-semibold text-social-800 mb-2">
            Emoční inteligence (EQ) podle D. Golemana
          </h4>
          <ul class="space-y-2 text-gray-700">
            <li class="flex items-start gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <span>Schopnost udržet zdravou rovnováhu mezi <b>rozumem a&nbsp;emocemi</b>.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <span>
                Jde o&nbsp;umění rozpoznat své vlastní pocity i&nbsp;pocity druhých a&nbsp;využít je
                k&nbsp;budování dobrých a&nbsp;harmonických vztahů.
              </span>
            </li>
          </ul>
        </Highlight>

        <!-- Schopnosti k sobě samému & ve vztahu k druhým -->
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Schopnosti vztahující se k sobě samému -->
          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="mt-0 text-xl font-semibold text-social-800 mb-4 flex items-center gap-2">
                <font-awesome-icon
                  class="text-social-500"
                  :icon="faCompass"
                  aria-hidden="true"
                ></font-awesome-icon>
                Schopnosti vztahující se k sobě samému
              </h3>

              <div class="space-y-3">
                <div class="bg-social-50/40 border border-social-200 rounded-2xl p-4">
                  <h4 class="font-bold text-social-700 text-lg mb-1">Sebevědomí</h4>
                  <p class="text-gray-700 leading-relaxed">
                    Uvědomuji si a&nbsp;správně pojmenovávám své vlastní emoce a&nbsp;prožívání.
                  </p>
                </div>

                <div class="bg-social-50/40 border border-social-200 rounded-2xl p-4">
                  <h4 class="font-bold text-social-700 text-lg mb-1">Sebeovládání</h4>
                  <p class="text-gray-700 leading-relaxed">
                    Umím své emoce zvládat a&nbsp;nenechám se jimi nekontrolovaně ovládnout.
                  </p>
                </div>

                <div class="bg-social-50/40 border border-social-200 rounded-2xl p-4">
                  <h4 class="font-bold text-social-700 text-lg mb-1">Sebemotivace</h4>
                  <p class="text-gray-700 leading-relaxed">
                    Umím se sám povzbudit, najít smysl v&nbsp;činnostech a&nbsp;vytrvat i&nbsp;při
                    nesnázích.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Schopnosti ve vztahu k druhým -->
          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="mt-0 text-xl font-semibold text-social-800 mb-4 flex items-center gap-2">
                <font-awesome-icon
                  class="text-social-500"
                  :icon="faHandshake"
                  aria-hidden="true"
                ></font-awesome-icon>
                Schopnosti ve vztahu k druhým
              </h3>

              <div class="space-y-3">
                <div class="bg-social-50/40 border border-social-200 rounded-2xl p-4">
                  <h4 class="font-bold text-social-700 text-lg mb-1">Vnímání emocí druhých</h4>
                  <p class="text-gray-700 leading-relaxed">
                    Pozorně vnímám neverbální signály, tón hlasu a&nbsp;rozpoložení lidí v&nbsp;mém
                    okolí.
                  </p>
                </div>

                <div class="bg-social-50/40 border border-social-200 rounded-2xl p-4">
                  <h4 class="font-bold text-social-700 text-lg mb-1">Empatie (vcítění)</h4>
                  <p class="text-gray-700 leading-relaxed">
                    Dokážu se vžít do situace a&nbsp;prožívání druhého člověka s&nbsp;pochopením
                    a&nbsp;respektem.
                  </p>
                </div>

                <div class="bg-social-50/40 border border-social-200 rounded-2xl p-4">
                  <h4 class="font-bold text-social-700 text-lg mb-1">Spolupráce a vztahy</h4>
                  <p class="text-gray-700 leading-relaxed">
                    Umění jednat v&nbsp;souladu s&nbsp;lidmi kolem, předcházet nedorozuměním
                    a&nbsp;vytvářet vstřícné prostředí.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
b {
  @apply text-social-500;
}
</style>
