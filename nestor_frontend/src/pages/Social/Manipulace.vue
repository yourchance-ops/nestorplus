<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBookOpen,
  faShieldHalved,
  faTriangleExclamation,
  faUserNinja,
} from '@fortawesome/free-solid-svg-icons'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 gap-2">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <h1>Manipulativní komunikace</h1>

      <h2>Co je manipulace?</h2>
      <p>
        <b>Manipulace =</b> chování, kdy někdo využívá druhé pro svůj prospěch. Může být skrytá,
        tváří se mile, ale cílem je osobní výhoda. Projevuje se sobecky, vypočítavě a neeticky.
        Manipulátor si při tom ani nemusí uvědomovat, že vámi manipuluje.
      </p>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <font-awesome-icon :icon="faTriangleExclamation" class="text-social-500" />
          Typické rysy manipulace
        </h2>
        <ul class="grid sm:grid-cols-3 gap-3">
          <li class="p-4 rounded-xl border border-social-200 bg-white shadow-sm text-gray-700">
            Manipulátor mluví o vašich výhodách, ale myslí na sebe.
          </li>
          <li class="p-4 rounded-xl border border-social-200 bg-white shadow-sm text-gray-700">
            Často maskuje svůj skutečný cíl a záměr.
          </li>
          <li class="p-4 rounded-xl border border-social-200 bg-white shadow-sm text-gray-700">
            Působí zdánlivě mile, ale sleduje možnost vás využít.
          </li>
        </ul>
      </section>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <font-awesome-icon :icon="faUserNinja" class="text-social-500" />
          Typy manipulátorů
        </h2>
        <ul class="term-grid social">
          <li>
            <div>Sympatický</div>
            <div>Lichotí, usmívá se, získá si vás a pak vás využívá.</div>
          </li>
          <li>
            <div>Okouzlující</div>
            <div>Hezky oblečený, působí jako „dobrá partie“, po dosažení cíle se změní.</div>
          </li>
          <li>
            <div>Altruistický</div>
            <div>Dává dárky a nabízí výhody, ale nic není zadarmo – vše si vezme zpět.</div>
          </li>
          <li>
            <div>Vzdělaný</div>
            <div>Využívá své autority, znalostí nebo titulu k nadvládě nad ostatními.</div>
          </li>
          <li>
            <div>Nesmělý</div>
            <div>Předstírá bezradnost a zranitelnost, aby vás vmanipuloval do pomoci.</div>
          </li>
          <li>
            <div>Diktátor</div>
            <div>Křičí, kritizuje a vyvolává strach, aby mu ostatní raději ustoupili.</div>
          </li>
        </ul>
      </section>

      <section>
        <h2 class="text-xl md:text-2xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <font-awesome-icon :icon="faShieldHalved" class="text-social-500" />
          Jak se bránit manipulaci
        </h2>
        <div class="grid sm:grid-cols-2 gap-3">
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >1</span
            >
            <span class="text-gray-700 text-base"
              ><b>Zachovejte klid</b> – nenechte se vyvést z rovnováhy.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >2</span
            >
            <span class="text-gray-700 text-base"
              ><b>Držte se cíle</b> – nepodepisujte nic bez rozmyslu.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >3</span
            >
            <span class="text-gray-700 text-base"
              ><b>Nevěřte nejasným slibům</b> – žádejte konkrétní fakta.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >4</span
            >
            <span class="text-gray-700 text-base"
              ><b>Chraňte soukromí</b> – nesdělujte citlivé osobní údaje.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >5</span
            >
            <span class="text-gray-700 text-base"
              ><b>Pište si poznámky</b> – vytvořte si záznam dohody a faktů.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >6</span
            >
            <span class="text-gray-700 text-base"
              ><b>Nepřebírejte cizí problémy</b> – nejste za ně odpovědní.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >7</span
            >
            <span class="text-gray-700 text-base"
              ><b>Poraďte se s blízkými</b> – získejte odstup a nezaujatý pohled.</span
            >
          </div>
          <div class="p-3 bg-white border border-gray-200 rounded-xl flex items-start gap-3">
            <span
              class="w-6 h-6 rounded-full bg-social-100 text-social-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5"
              >8</span
            >
            <span class="text-gray-700 text-base"
              ><b>Opatrně s lichotkami</b> – berte přehnanou chválu s rezervou.</span
            >
          </div>
        </div>
      </section>

      <section class="mt-10 border border-social-300 rounded-3xl p-6 md:p-8 bg-social-50/30">
        <div class="flex items-start gap-3 mb-5">
          <font-awesome-icon :icon="faBookOpen" class="text-social-600 text-xl mt-1 shrink-0" />
          <p class="text-social-900 font-semibold text-base md:text-lg">
            Doporučení francouzské poradkyně Isabele Nazare-Aga (1999) – pravidla obrany:
          </p>
        </div>

        <div class="space-y-3">
          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >1</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Pohlídejte si pocit závislosti</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Zrušte návyk čekat na manipulátora. Vyřiďte si věci samostatně a ukažte svou
                nezávislost.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >2</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Nesvěřujte se s podrobnostmi</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Nevyprávějte o rodině, financích a potížích – poskytujete tím materiál ke zneužití.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >3</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Nereagujte na vágní sliby</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Odmítněte formulace typu „to vyřešíme potom“ – trvejte na jasných pravidlech ihned.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >4</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Vše si poznamenávejte</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Zapisujte si přesná slova a dohody, abyste měli v rukou jasné důkazy při zapírání.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >5</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Nebuďte prostředníkem</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Nevyřizujte nic za manipulátora. Nejste odpovědní za to, co nechce řešit sám.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >6</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Vyhledejte radu druhých</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Poraďte se s rodinou nebo přáteli pro nezúčastněný pohled. Žádná nabídka tak
                nespěchá.
              </p>
            </div>
          </div>

          <div
            class="bg-white p-4 rounded-2xl border border-social-200 shadow-sm flex gap-4 items-start"
          >
            <span
              class="w-7 h-7 rounded-full bg-social-500 text-white font-bold text-sm flex items-center justify-center shrink-0"
              >7</span
            >
            <div>
              <p class="font-semibold text-social-700 mb-1">Pozor na lichotky</p>
              <p class="text-sm text-gray-700 leading-relaxed">
                Opravdové ocenění přichází od lidí, kteří vás dlouho a dobře znají.
              </p>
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

i {
  @apply text-social-500;
}
</style>
