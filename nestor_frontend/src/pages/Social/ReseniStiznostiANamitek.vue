<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import { faComments, faHandshake, faLightbulb } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 flex flex-col gap-6">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Řešení stížností a námitek', to: '#' },
        ]"
        class="mb-2"
      ></breadcrumbs>

      <div>
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
          Komunikace při řešení stížností a námitek
        </h1>
        <p class="text-gray-600 text-lg">
          Povaha stížností a námitek v mezilidském kontaktu a jak na ně efektivně reagovat.
        </p>
      </div>

      <!-- Pozitivní přístup k stížnostem a námitkám -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faHandshake"
            aria-hidden="true"
          ></font-awesome-icon>
          Pozitivní přístup k stížnostem a námitkám
        </h2>

        <div class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm">
          <ul class="space-y-4 text-gray-700">
            <li class="flex items-start gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <div class="flex-1">
                <p class="m-0 leading-relaxed">
                  <b>Empatie (vcítění) –</b> snažím se porozumět pocitům a potřebám druhého, i když
                  je neumí vyjádřit přímo.
                </p>
                <div class="mt-2">
                  <Highlight>
                    <p class="m-0">
                      <i>„To je dost, že jsi zavolal…“</i> = ve skutečnosti:
                      <i>„Jsem moc rád, že voláš, ozývej se mi prosím častěji.“</i>
                    </p>
                  </Highlight>
                </div>
              </div>
            </li>

            <li class="flex items-start gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="m-0 leading-relaxed">
                <b>Pozitivnost –</b> hledám konstruktivní stránky a řešení, i když musím vyslechnout
                kritiku.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="m-0 leading-relaxed">
                <b>Bezprostřednost –</b> mluvím přirozeně, srozumitelně a s opravdovým lidským
                zájmem.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="m-0 leading-relaxed">
                <b>Otevřenost (expresivita) –</b> jasně a klidně vyjadřuji své skutečné myšlenky a
                stanoviska.
              </p>
            </li>

            <li class="flex items-start gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="m-0 leading-relaxed">
                <b>Orientace na druhé –</b> komunikace není boj o vítězství, ale hledání společné
                dohody a porozumění.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- Umění pochopit povahu a zaměření stížnosti -->
      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faLightbulb"
            aria-hidden="true"
          ></font-awesome-icon>
          Povaha a zaměření stížností a námitek
        </h2>

        <div class="border-l-4 border-social-500 bg-social-50/60 p-5 rounded-r-2xl mb-6">
          <p class="text-gray-800 font-medium text-lg mb-1">
            Stížnost není útok, ale <b>cenná zpětná vazba</b>.
          </p>
          <p class="text-gray-700 leading-relaxed m-0">
            Je vždy lepší, když nám někdo výhradu sdělí přímo do očí, než aby si stěžoval u druhých
            za našimi zády.
          </p>
        </div>

        <h3 class="text-lg md:text-xl font-semibold text-gray-800 mb-3">
          Námitky mívají tři hlavní příčiny:
        </h3>

        <div class="grid md:grid-cols-3 gap-4">
          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h4 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Rozumové důvody
              </h4>
              <p class="text-gray-700 leading-relaxed m-0">
                Nedorozumění, nedostatek informací, nepřesné či neúplné vysvětlení situace.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h4 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Emoční důvody
              </h4>
              <p class="text-gray-700 leading-relaxed m-0">
                Obavy, strach, pocit ohrožení nebo osobní antipatie a předsudky.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h4 class="font-bold text-social-800 text-lg mb-2 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-social-500 shrink-0"></span>
                Taktické důvody
              </h4>
              <p class="text-gray-700 leading-relaxed m-0">
                Snaha získat jednostrannou výhodu nebo manévrovací prostor pro další jednání.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Umění reagovat na stížnosti a námitky -->
      <section class="space-y-6">
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-0 flex items-center gap-2">
          <font-awesome-icon
            class="text-social-500"
            :icon="faComments"
            aria-hidden="true"
          ></font-awesome-icon>
          Jak správně reagovat na stížnosti a námitky
        </h2>

        <!-- 1. Rozumové námitky -->
        <div class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 class="text-xl font-bold text-social-800 mb-3 flex items-center gap-2">
            <span
              class="w-8 h-8 rounded-full bg-social-100 text-social-700 flex items-center justify-center font-bold shrink-0"
              >1</span
            >
            U rozumových námitek
          </h3>
          <p class="text-gray-700 mb-6">
            U věcných námitek je zásadní ověřit si vzájemné porozumění, upřesnit pojmy a udržovat
            vstřícný tón.
          </p>

          <div class="grid md:grid-cols-2 gap-4">
            <!-- Buďte konkrétní -->
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 class="font-bold text-social-800 text-lg mb-1">Buďte konkrétní</h4>
                <p class="text-gray-700 leading-relaxed mb-3">
                  Vyhněte se neurčitým výrazům a nebojte se požádat o fakta, pokud je sdělení
                  nejasné:
                </p>
                <Highlight :reverse="true">
                  <ul class="space-y-1">
                    <li><i>„Zavolám za chvíli“</i> – pro každého znamená jiný čas.</li>
                    <li><i>„Přijdu hned“</i> – za minutu, nebo do hodiny?</li>
                    <li><i>„Bude to trvat trochu déle“</i> – a půlden je pryč.</li>
                  </ul>
                </Highlight>
              </div>
            </div>

            <!-- Používejte pozitivní formulace -->
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 class="font-bold text-social-800 text-lg mb-1">
                  Používejte pozitivní formulace
                </h4>
                <p class="text-gray-700 leading-relaxed mb-3">
                  Příliš často formulujeme své potřeby záporně. Místo předpovídání problémů uveďme
                  věcná fakta:
                </p>
                <Highlight>
                  <p class="mb-2">
                    Místo <i>„A neposadíte se?“</i> řekněte <b>„Posaďte se, prosím.“</b>
                  </p>
                  <p class="m-0">
                    Místo <i>„Tam se se svým přístupem nedostaneš“</i> řekněte
                    <b>„Jsou tam těžké zkoušky, začni se včas připravovat.“</b>
                  </p>
                </Highlight>
              </div>
            </div>

            <!-- Oslovujte jménem -->
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 class="font-bold text-social-800 text-lg mb-1">Oslovujte jménem</h4>
                <p class="text-gray-700 leading-relaxed mb-3">
                  Jméno navozuje blízkost a důvěru. Snažte se zapamatovat jméno člověka, se kterým
                  jednáte (např. úředníka či lékaře). Pokud jste jméno přeslechli, nestyďte se
                  zeptat znovu.
                </p>
              </div>
            </div>

            <!-- Vyhněte se cizím slovům -->
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 class="font-bold text-social-800 text-lg mb-1">Volte srozumitelná slova</h4>
                <p class="text-gray-700 leading-relaxed mb-3">
                  Vyhýbejte se zbytečným cizím slovům a profesnímu žargonu, kterému druhá strana
                  nemusí rozumět a který zbytečně vytváří komunikační bariéru.
                </p>
              </div>
            </div>

            <!-- Ptejte se otevřeně -->
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 class="font-bold text-social-800 text-lg mb-1">Ptejte se otevřeně</h4>
                <p class="text-gray-700 leading-relaxed mb-3">
                  Otevřené otázky aktivizují rozhovor a dávají prostor k vyjádření:
                </p>
                <Highlight :reverse="true">
                  <p class="m-0">
                    Místo uzavřeného <i>„Máte dnes čas?“</i> se zeptejte
                    <b>„Co máte dnes odpoledne v plánu?“</b> – získáte více informací a prostor k
                    dohodě.
                  </p>
                </Highlight>
              </div>
            </div>

            <!-- Pracujte s hlasem -->
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h4 class="font-bold text-social-800 text-lg mb-1">Pracujte s hlasem</h4>
                <p class="text-gray-700 leading-relaxed mb-3">
                  Práce s hlasem (paralingvistika) – změna tempa, intonace i krátké pauzy pomáhají
                  udržet pozornost. Záleží nejen na tom, <b>co</b> říkáme, ale i <b>jak</b> to
                  říkáme.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. Emoční námitky -->
        <div class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 class="text-xl font-bold text-social-800 mb-3 flex items-center gap-2">
            <span
              class="w-8 h-8 rounded-full bg-social-100 text-social-700 flex items-center justify-center font-bold shrink-0"
              >2</span
            >
            U emočních námitek
          </h3>
          <p class="text-gray-700 mb-4">
            Když jednání provází silné emoce a rozrušení, osvědčuje se tento postup:
          </p>

          <div class="space-y-3">
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-4 flex items-start gap-3"
            >
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="text-gray-700 leading-relaxed m-0">
                <b>Zůstaňte klidní a nepřerušujte –</b> neskákejte do řeči, neuchylujte se k
                protiútokům ani přehnané obraně. Dejte druhému prostor vyjádřit své rozpoložení.
              </p>
            </div>

            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-4 flex items-start gap-3"
            >
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="text-gray-700 leading-relaxed m-0">
                <b>Vezměte sdělení vážně –</b> i když s obsahem nesouhlasíte, uznejte právo druhého
                na jeho pocity. Vyjádření emocí ještě neznamená okamžitý souhlas se všemi požadavky.
              </p>
            </div>

            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-4 flex items-start gap-3"
            >
              <span class="w-2.5 h-2.5 rounded-full bg-social-500 mt-2 shrink-0"></span>
              <p class="text-gray-700 leading-relaxed m-0">
                <b>Hledejte cestu k věcnému řešení –</b> jakmile počáteční emoce opadnou, přesuňte
                pozornost k praktickým krokům a společnému východisku.
              </p>
            </div>
          </div>
        </div>

        <!-- 3. Taktické námitky -->
        <div class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 class="text-xl font-bold text-social-800 mb-3 flex items-center gap-2">
            <span
              class="w-8 h-8 rounded-full bg-social-100 text-social-700 flex items-center justify-center font-bold shrink-0"
              >3</span
            >
            U taktických námitek
          </h3>
          <p class="text-gray-700 leading-relaxed mb-4">
            Taktické námitky mají často podobu vyhýbavých výroků (např.
            <i>„To je sice hezké, ale já si to ještě rozmyslím“</i> nebo
            <i>„Jinde od toho už upouštějí…“</i>).
          </p>

          <h4 class="font-semibold text-gray-800 text-lg mb-3">
            Doporučený postup – čtyři kroky k vyjasnění:
          </h4>

          <div class="grid md:grid-cols-2 gap-4">
            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex gap-4 items-start"
            >
              <span
                class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                >1</span
              >
              <div>
                <h5 class="font-bold text-social-800 text-base mb-1">Naslouchání</h5>
                <p class="text-gray-700 leading-relaxed m-0">
                  Slyšet přesně, co druhý říká, a neskákat k unáhleným závěrům.
                </p>
              </div>
            </div>

            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex gap-4 items-start"
            >
              <span
                class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                >2</span
              >
              <div>
                <h5 class="font-bold text-social-800 text-base mb-1">Potvrzení</h5>
                <p class="text-gray-700 leading-relaxed m-0">
                  Ukázat, že jeho slova berete vážně (např.
                  <i>„Ano, je dobře, že o věci přemýšlíte a chcete mít jistotu.“</i>).
                </p>
              </div>
            </div>

            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex gap-4 items-start"
            >
              <span
                class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                >3</span
              >
              <div>
                <h5 class="font-bold text-social-800 text-base mb-1">Průzkum</h5>
                <p class="text-gray-700 leading-relaxed m-0">
                  Ptejte se na detaily a upřesnění (např.
                  <i
                    >„V jakém ohledu si věc potřebujete promyslet a jaké informace by vám
                    pomohly?“</i
                  >).
                </p>
              </div>
            </div>

            <div
              class="bg-social-50/40 border border-social-200 rounded-2xl p-5 flex gap-4 items-start"
            >
              <span
                class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                >4</span
              >
              <div>
                <h5 class="font-bold text-social-800 text-base mb-1">Reagování</h5>
                <p class="text-gray-700 leading-relaxed m-0">
                  Teprve po vyjasnění skutečných motivů a potřeb nabídněte konkrétní řešení.
                </p>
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
