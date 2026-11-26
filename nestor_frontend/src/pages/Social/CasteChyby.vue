<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import {
  faBan,
  faBrain,
  faCircleCheck,
  faCircleXmark,
  faComments,
  faHandshake,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 flex flex-col gap-6">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Chyby v komunikaci', to: '#' },
        ]"
        class="mb-2"
      ></breadcrumbs>

      <div>
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
          Chyby v komunikaci a jak se jich vyvarovat
        </h1>
        <p class="text-gray-600 text-lg">
          Základní pravidla bezchybné komunikace, častá nedorozumění a doporučení pro vstřícný
          dialog.
        </p>
      </div>

      <!-- Základní pravidla bezchybné komunikace -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faHandshake"
            aria-hidden="true"
          ></font-awesome-icon>
          Základní pravidla bezchybné komunikace
        </h2>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Empatie
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Snažím se vcítit do druhého, naslouchám mu a snažím se pochopit, co prožívá. Empatie
                neznamená, že musím vždy souhlasit.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Pozitivnost
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Hledám dobré stránky i v nepříjemné situaci. Když musím kritizovat, udělám to klidně
                a věcně.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Bezprostřednost
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Mluvím přirozeně a ukazuji opravdový zájem o druhého. Přílišná odtažitost zbytečně
                signalizuje odstup.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Otevřenost (expresivita)
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Jasně a klidně řeknu, co si myslím a co cítím, ale bez zbytečných výčitek a nátlaku.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between md:col-span-2 lg:col-span-2"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Orientace na druhé
              </h3>
              <p class="text-gray-700 leading-relaxed m-0">
                Komunikace není jen o mně. Ptám se, co potřebuje druhý člověk, a společně hledáme
                oboustranně přijatelné řešení.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Co vytváří chyby v oblasti empatie -->
      <section class="border-l-4 border-social-500 bg-social-50/60 p-6 rounded-r-2xl">
        <h3 class="text-lg md:text-xl font-bold text-social-800 mb-3 flex items-center gap-2">
          <font-awesome-icon :icon="faTriangleExclamation" class="text-social-600" />
          Co vytváří chyby v oblasti empatie v komunikaci?
        </h3>
        <ul class="space-y-2 text-gray-700">
          <li class="flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <span
              ><b>Introvertní osobnost –</b> někdy se necítíme jistě a uvolněně ve vztazích s
              druhými.</span
            >
          </li>
          <li class="flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <span
              ><b>Představa „ideálního člověka“ –</b> nereálná očekávání (od partnera, dětí či
              sousedů) nám nasazují klapky na oči.</span
            >
          </li>
          <li class="flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <span
              ><b>Neschopnost vyslechnout druhého –</b> vnitřní neklid, pocit, že máme „málo času“,
              a nedostatek trpělivosti.</span
            >
          </li>
          <li class="flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <span
              ><b>Ovlivnitelnost názory okolí –</b> přejímání cizích soudů o osobě, kterou máme
              vnímat objektivně (<i>„on si to stejně nezaslouží“</i>).</span
            >
          </li>
          <li class="flex items-start gap-3">
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <span
              ><b>Zkreslení v sociální percepci –</b> vliv prvního dojmu, stereotypů a předsudků,
              které převládnou nad skutečností.</span
            >
          </li>
        </ul>
      </section>

      <!-- Nejčastější chyby a nedorozumění v komunikaci -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faComments"
            aria-hidden="true"
          ></font-awesome-icon>
          Nejčastější chyby a nedorozumění v komunikaci
        </h2>

        <div class="grid md:grid-cols-2 gap-4">
          <!-- Odlišné chápání slov -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Odlišné chápání slov
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Neurčité výrazy si každý vykládá po svém (např. <i>„Přijdu hned“</i> může znamenat
                minutu i hodinu).
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800"><b>Lepší formulace:</b> „Přijdu do 15 minut.“</p>
            </Highlight>
          </div>

          <!-- Negativní formulace -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Negativní formulace
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Zbytečně se ptáme záporně (např. <i>„A neposadíte se?“</i>), což může působit
                nejistě nebo odrazovat.
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800"><b>Lepší formulace:</b> „Posaďte se, prosím.“</p>
            </Highlight>
          </div>

          <!-- Zapomínání jmen -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Zapomínání jmen
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Oslovení jménem navozuje blízkost a důvěru. Pokud jméno přeslechnete nebo
                zapomenete, nestyďte se zeptat.
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800">
                <b>Doporučení:</b> „Promiňte, přeslechl jsem vaše jméno, zopakujete mi ho prosím?“
              </p>
            </Highlight>
          </div>

          <!-- Cizí slova a odborný žargon -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Cizí slova a odborný žargon
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Používání odborných termínů (např. <i>„Je to ve fázi expirace“</i>) zbytečně vytváří
                komunikační bariéru.
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800"><b>Lepší formulace:</b> „Platnost už skončila.“</p>
            </Highlight>
          </div>

          <!-- Špatně položené otázky -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Špatně položené otázky
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Otázka typu <i>„Máte čas?“</i> vede jen k jednoslovné odpovědi (ano/ne) a rozhovor
                nerozvíjí.
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800">
                <b>Lepší formulace:</b> „Co děláte odpoledne?“ (otevře prostor k domluvě)
              </p>
            </Highlight>
          </div>

          <!-- Práce s hlasem -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Práce s hlasem
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Monotónní projev unavuje a posluchač snadno ztrácí pozornost.
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800">
                <b>Doporučení:</b> Pomáhá měnit tempo, intonaci hlasu a dělat krátké pauzy.
              </p>
            </Highlight>
          </div>

          <!-- Neverbální komunikace -->
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between md:col-span-2"
          >
            <div>
              <h3 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Neverbální komunikace (řeč těla)
              </h3>
              <p class="text-gray-700 leading-relaxed mb-3">
                Zkřížené ruce nebo nepřítomný pohled mohou působit odmítavě, i když říkáme vstřícná
                slova.
              </p>
            </div>
            <Highlight>
              <p class="m-0 text-gray-800">
                <b>Doporučení:</b> Otevřený postoj, přirozený úsměv a oční kontakt působí bezpečně a
                přátelsky.
              </p>
            </Highlight>
          </div>
        </div>
      </section>

      <!-- Proč děláme chyby? -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faBrain"
            aria-hidden="true"
          ></font-awesome-icon>
          Proč děláme chyby?
        </h2>

        <div class="grid sm:grid-cols-2 gap-4">
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              <b>Naučené vzorce –</b> automaticky opakujeme věty a reakce, které jsme slýchali v
              dětství.
            </p>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              <b>Vliv emocí –</b> silné rozrušení či hněv často převládnou nad chladným rozumem.
            </p>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              <b>Stres a spěch –</b> pod tlakem jednáme zbrkle a volíme zkratkovitá řešení.
            </p>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex items-start gap-3"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
            <p class="text-gray-700 leading-relaxed m-0">
              <b>Nepochopení situace –</b> když něčemu přesně nerozumíme, máme tendenci reagovat
              obranou.
            </p>
          </div>
        </div>
      </section>

      <!-- Jakému stylu se rozhodně vyhnout? -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faBan"
            aria-hidden="true"
          ></font-awesome-icon>
          Jakému stylu se rozhodně vyhnout?
        </h2>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 mb-2 text-red-600 font-bold text-lg">
                <font-awesome-icon :icon="faCircleXmark" />
                <h4>Výčitky</h4>
              </div>
              <p class="text-gray-700 leading-relaxed italic m-0">
                „Kdybyste jednou udělal, co jsem říkala…“
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 mb-2 text-red-600 font-bold text-lg">
                <font-awesome-icon :icon="faCircleXmark" />
                <h4>Citové vydírání</h4>
              </div>
              <p class="text-gray-700 leading-relaxed italic m-0">„Já se z vás jednou zblázním…“</p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 mb-2 text-red-600 font-bold text-lg">
                <font-awesome-icon :icon="faCircleXmark" />
                <h4>Rozkazy</h4>
              </div>
              <p class="text-gray-700 leading-relaxed italic m-0">„Dost! Okamžitě přestaň!“</p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 mb-2 text-red-600 font-bold text-lg">
                <font-awesome-icon :icon="faCircleXmark" />
                <h4>Poučování</h4>
              </div>
              <p class="text-gray-700 leading-relaxed italic m-0">
                „Měla byste se chovat jako dospělá!“
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 mb-2 text-red-600 font-bold text-lg">
                <font-awesome-icon :icon="faCircleXmark" />
                <h4>Srovnávání</h4>
              </div>
              <p class="text-gray-700 leading-relaxed italic m-0">
                „Podívejte se na souseda, ten to zvládá…“
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 mb-2 text-red-600 font-bold text-lg">
                <font-awesome-icon :icon="faCircleXmark" />
                <h4>Ironie a shazování</h4>
              </div>
              <p class="text-gray-700 leading-relaxed italic m-0">
                „No, tomu tedy říkám obdivuhodný výkon…“
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Shrnutí -->
      <section class="border border-social-300 rounded-3xl p-6 md:p-8 bg-social-50/30">
        <div class="flex items-center gap-3 mb-3">
          <font-awesome-icon :icon="faCircleCheck" class="text-social-600 text-2xl" />
          <h2 class="text-xl md:text-2xl font-bold text-social-900 m-0">Shrnutí</h2>
        </div>
        <p class="text-gray-800 text-lg leading-relaxed m-0">
          Dobrá komunikace je <b>otevřená, přirozená a laskavá.</b>
          <br />
          Chybám a nedorozuměním se vyhneme, když budeme <b>mluvit jasně, s respektem a úsměvem.</b>
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
b {
  @apply text-social-500;
}
</style>
