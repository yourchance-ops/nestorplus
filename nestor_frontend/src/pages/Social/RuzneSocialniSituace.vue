<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import {
  faChalkboardTeacher,
  faEarListen,
  faLightbulb,
  faPeopleGroup,
  faQuestionCircle,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import ImgLightbox from '@/components/ImgLightbox.vue'
import imgMechanismus from '@/assets/social/ruzne-socialni-situace/mechanismus.png'
import imgSef from '@/assets/social/ruzne-socialni-situace/sef.png'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:4/5 max-w-7xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
          { name: 'Různé sociální situace', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="flex flex-col gap-4">
        <div>
          <h1>Komunikace v různých sociálních situacích</h1>
        </div>

        <div class="grid md:grid-cols-2 gap-4 mb-2">
          <div
            class="border border-social-300 bg-white rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h2
                class="mt-0 text-xl md:text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2"
              >
                <font-awesome-icon
                  class="text-social-500"
                  :icon="faPeopleGroup"
                  aria-hidden="true"
                ></font-awesome-icon>
                Prosociální jednání a komunikace
              </h2>
              <div class="space-y-4">
                <div>
                  <h3 class="text-social-700 font-semibold text-lg mb-1">Co to znamená?</h3>
                  <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li><b>Jednání ve prospěch druhých</b> bez nároku na odměnu.</li>
                    <li>Ne proto, že to musím, ale proto, <b>že chci</b>.</li>
                    <li>Důležité je <b>naslouchat a vcítit se</b> do druhého člověka.</li>
                  </ul>
                </div>

                <div>
                  <h3 class="text-social-700 font-semibold text-lg mb-1">
                    Komunikace v oblasti mezilidských vztahů
                  </h3>
                  <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>Schopnost empatie (vhledu, vcítění).</li>
                    <li>
                      Komplex dovedností spojený s uměním podporovat v komunikaci mezilidské vztahy.
                    </li>
                  </ul>
                </div>
              </div>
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
                  :icon="faEarListen"
                  aria-hidden="true"
                ></font-awesome-icon>
                Empatie a naslouchání
              </h2>
              <div class="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <h3 class="text-social-700 font-semibold text-lg mb-1">Empatie</h3>
                  <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>Schopnost vžít se do pocitů druhých.</li>
                    <li>Neznamená vždy souhlas, ale <b>pochopení</b>.</li>
                  </ul>
                </div>
                <div>
                  <h3 class="text-social-700 font-semibold text-lg mb-1">Pozorné naslouchání</h3>
                  <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>Dívám se na druhého, udržuji oční kontakt.</li>
                    <li>Přikyvuji, aby viděl, že mu rozumím.</li>
                    <li>Jsem uvolněný, otevřený, neodsuzuji.</li>
                  </ul>
                </div>
              </div>

              <div
                class="border-l-4 border-social-500 bg-social-50/60 p-3 rounded-r-xl my-4 text-gray-800"
              >
                Je rozdíl <b>poslouchat někoho</b> (jen slyšet slova) a
                <b>naslouchat někomu</b> (chápat i jeho pocity).
              </div>

              <div>
                <h3 class="text-social-700 font-semibold text-lg mb-1">
                  Proč je naslouchání důležité?
                </h3>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                  <li>
                    Umožňuje porozumět nejen slovům, ale i tomu, co je „za nimi“ – pocitům, náladám,
                    hodnotám.
                  </li>
                  <li>Pomáhá budovat důvěru.</li>
                  <li>Ulehčuje řešení sporů a nedorozumění.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <section class="mt-4">
          <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <font-awesome-icon
              class="text-social-500"
              :icon="faLightbulb"
              aria-hidden="true"
            ></font-awesome-icon>
            Dovednosti pro dobré vztahy
          </h2>
          <div class="term-grid social text-center">
            <div>
              <div>Umět druhé nadchnout pro společný cíl.</div>
            </div>
            <div>
              <div>Umět vyjednávat a uklidňovat spory.</div>
            </div>
            <div>
              <div>Umět vysílat jasné a přátelské signály.</div>
            </div>
            <div>
              <div>Být taktní, respektovat rozdíly mezi lidmi.</div>
            </div>
          </div>
        </section>

        <Highlight class="mx-auto my-4 w-full">
          <div class="font-semibold text-xl text-social-800 mb-2">Jak komunikovat prosociálně?</div>
          <p class="leading-relaxed">
            Záleží nejen na tom, <b>co říkáme</b>, ale i <b>jak to říkáme.</b><br />
            Hrubost a arogance vyvolají stejnou reakci.<br />
            Slušná, klidná reakce často otevře cestu k dohodě.
          </p>
        </Highlight>

        <section>
          <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <font-awesome-icon
              class="text-social-500"
              :icon="faChalkboardTeacher"
              aria-hidden="true"
            ></font-awesome-icon>
            Příklad: Mechanismus sociální interakce
          </h2>
          <p class="text-gray-700 mb-4 leading-relaxed">
            Prohlédněte si následující obrázek a pokuste se na základě poznatků o emoční
            inteligenci, které jsme v předchozí části vysvětlili, objasnit či znázornit
            <b>mechanismus sociální interakce</b>.
          </p>

          <div class="bg-white border border-social-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
            <div class="flex flex-col items-center justify-center">
              <img-lightbox :src="imgMechanismus" class="max-w-2xl w-full" />
              <p class="text-xs text-gray-500 mt-2 text-center">
                Zdroj: Vališová, A. (2007). Asertivita a komunikace jako součást učitelské profese.
                Pedagogická fakulta Jihočeské univerzity
              </p>
            </div>
            <p class="text-gray-700 leading-relaxed">
              Ve výše uvedeném schématu Vališová (2007) ukazuje na to, že Vás v komunikaci s druhými
              ovlivňuje nejen to, <b>CO</b> si říkáte, ale také to, <b>JAKÝM</b> způsobem a
              <b>JAKOU</b> formou spolu jednáte. Často jste jistě pocítili, že když s Vámi někdo
              jedná neslušně, arogantně či drze, chcete mu oplatit stejnou mincí. V soukromém životě
              však platí, že pokud dokážete zareagovat uvážlivě a slušně, mnohem více věcí vyřešíte.
              Schopnost orientovat svou komunikaci na potřeby žáka, rodiče, a dokázat s ním
              profesionálně komunikovat i tehdy, když Vám jednání s ním není z nějakého důvodu
              příjemné, je důležitou součástí koncepce tzv. prosociálního chování.
            </p>
          </div>
        </section>

        <section class="mt-2">
          <div class="bg-white border border-social-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
            <p class="text-gray-700 leading-relaxed">
              Prosociální chování je svým způsobem závislé také na naší schopnosti vnímat sociální
              kontext, který lze například vyčíst z různých projevů řeči těla, ale i ze znaků
              sociálního postavení a vztahů mezi aktéry komunikace. Vyzkoušejte si malý test –
              podívejte se na níže uvedený obrázek, kde jeden ze tří mužů je šéfem.
            </p>
            <div class="flex flex-col items-center justify-center">
              <img-lightbox :src="imgSef" class="max-w-xl w-full" />
            </div>
          </div>
        </section>

        <!-- Result / List Section Restructured -->
        <section class="mt-6 border border-social-300 rounded-3xl p-6 md:p-8 bg-social-50/30">
          <div class="flex items-start gap-3 mb-2">
            <font-awesome-icon
              :icon="faQuestionCircle"
              class="text-social-600 text-2xl mt-0.5 shrink-0"
            />
            <div>
              <h3 class="text-social-900 font-semibold text-xl m-0">Jaký je možný výsledek?</h3>
              <p class="text-gray-600 mt-1">
                Vodítka a indicie k odhalení, kdo je na obrázku nadřízeným:
              </p>
            </div>
          </div>

          <div class="grid md:grid-cols-3 gap-4">
            <div
              class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col gap-3"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                  >1</span
                >
                <h4 class="font-semibold text-social-700 text-base">Může být muž č. 1 šéfem?</h4>
              </div>
              <p class="text-gray-700 leading-relaxed">
                Stojí v pečlivě a formálně upraveném obleku. Nevypadá spíše jako host či obchodní
                partner, který před chvílí do kanceláře vstoupil?
              </p>
            </div>

            <div
              class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col gap-3"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                  >2</span
                >
                <h4 class="font-semibold text-social-700 text-base">Může být muž č. 2 šéfem?</h4>
              </div>
              <p class="text-gray-700 leading-relaxed">
                Sedí neformálně na židli, jakoby zde byl doma. Kde je však „jeho“ židle a jaká jsou
                stálá místa u jednacího stolu?
              </p>
            </div>

            <div
              class="bg-white p-5 rounded-2xl border border-social-200 shadow-sm flex flex-col gap-3"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-8 h-8 rounded-full bg-social-500 text-white font-bold flex items-center justify-center shrink-0"
                  >3</span
                >
                <h4 class="font-semibold text-social-700 text-base">Může být muž č. 3 šéfem?</h4>
              </div>
              <p class="text-gray-700 leading-relaxed">
                Židle na pozici šéfa je prázdná, ale je na ní část obleku, kterou si muž sundal po
                příchodu do své kanceláře...
              </p>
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
