<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import SupplementaryLinkCard from '@/components/SupplementaryLinkCard.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faDroplet,
  faLungs,
  faMars,
  faPerson,
  faPersonDotsFromLine,
  faPersonDress,
  faUserDoctor,
  faVenus,
  faVideo,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/health/prohlidky-vyznam/prohlidky-vyznam.mp4'
import subtitlesSrc from '@/assets/health/prohlidky-vyznam/prohlidky-vyznam.cs.vtt?url'

const textSpans = [
  new TextDragSpan('Problematika', TextDragSpanType.FLOW),
  new TextDragSpan(
    'je spojená s řadou výzkumů, které neustále prohlubují míru',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    '. Ačkoli stále nejsme v této oblasti u konce, můžeme s jistotou říci, že snahy o odstranění',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    'které podporují vznik nádorového bujení, jsou pro prevenci klíčové. Základním pilířem onkologické prevence je vyvarovat se rizikovým způsobům chování. Konkrétně tedy',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(', neboť', TextDragSpanType.FLOW),
  new TextDragSpan('se na vzniku nádorových onemocnění podílí až z 30 %.', TextDragSpanType.FLOW),
  new TextDragSpan(
    'protože ve vyspělých zemích má alkohol na svědomí 3-12 % úmrtí na zhoubné nádory. Dalším významným pilířem je',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    'a to zejména pro svůj nepřetržitý, celoživotní vliv a dopad na kondici zažívacího ústrojí. Nezastupitelnou úlohu v nádorové prevenci má i',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    ', přičemž je dokázáno, že ti, kdož sportují, mají o 30-40 % nižší riziko vzniku kolorektálního karcinomu. A to není rozhodně málo!',
    TextDragSpanType.FLOW,
  ),
]

const missingWords = [
  'nádorové prevence',
  'poznání',
  'vlivů',
  'kuřáctví',
  'tabák',
  'Nadužívání alkoholu',
  'výživa',
  'pohyb',
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Prevence', to: '/zdravotni/prevence' },
          { name: 'Význam preventivních prohlídek a prevence nádorových onemocnění', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          Význam preventivních prohlídek a prevence nádorových onemocnění
        </h1>
        <p>
          Pro péči o zdraví a jeho udržení má prevence zcela zásadní význam. I když se cítíme
          zdraví, neměli bychom na prevenci zapomínat. V dospělosti k prevenci neodmyslitelně patří
          i účast na pravidelných preventivních prohlídkách. Obsah a rozsah preventivních prohlídek
          je upraven vyhláškou č. 70/2012 Sb., o preventivních prohlídkách.
        </p>
        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon :icon="faVideo" class="shrink-0 text-health-600" aria-hidden="true" />
          <span>Proč chodit na preventivní prohlídky?</span>
        </h2>
        <VideoWithTelemetry
          :src="videoSrc"
          :subtitles="{ src: subtitlesSrc, language: 'cs', label: 'Čeština' }"
          video-id="health-prohlidky-vyznam"
        />
        <h2 class="font-semibold mb-4">Na které prohlídky máme v dospělosti nárok?</h2>
        <div class="term-grid">
          <div class="flex flex-col h-full border-rose-300 !bg-rose-50">
            <div class="flex items-center">
              <font-awesome-icon
                class="mr-2 p-3 h-8 w-8 rounded-full bg-rose-500 text-white"
                :icon="faUserDoctor"
                aria-hidden="true"
              />
              <div class="text-rose-500 font-semibold text-shadow">
                Všeobecná preventivní prohlídka u praktického lékaře
              </div>
            </div>
            <div class="flex flex-col gap-2 grow">
              <div>
                <b>1× za 2 roky</b> (nejdříve po uplynutí 23 měsíců). Nárok mají všechny osoby od 18
                let.
              </div>
              <SupplementaryLinkCard
                href="https://www.vzp.cz/pojistenci/prevence/preventivni-prohlidky/vseobecna-preventivni-prohlidka"
                title="Preventivní prohlídka u praktického lékaře"
                description="Přehled vyšetření, která jsou součástí pravidelné preventivní prohlídky."
                source="Všeobecná zdravotní pojišťovna"
                class="mt-auto"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-orange-300 !bg-orange-50">
            <div class="flex items-center">
              <font-awesome-icon
                size="xl"
                class="mr-2 p-3 h-8 w-8 rounded-full bg-orange-500 text-white"
                :icon="faPersonDotsFromLine"
                aria-hidden="true"
              />
              <div class="text-orange-500 font-semibold text-shadow">
                Prevence rakoviny slinivky
              </div>
            </div>
            <div class="flex flex-col gap-2 grow">
              <div>
                Pilotní program určený pro osoby s vysokým rizikem onemocnění (např. rodinný výskyt
                nebo genetická zátěž). Více informací je dostupných na stránkách
                <b>České gastroenterologické společnosti</b>.
              </div>
              <SupplementaryLinkCard
                href="https://www.cgs-cls.cz/screening/program-vyhledavani-rakoviny-slinivky-brisni/"
                title="Vyhledávání rakoviny slinivky břišní"
                description="Informace o programu pro osoby s vysokým rizikem a o zapojených pracovištích."
                source="Česká gastroenterologická společnost ČLS JEP"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-fuchsia-300 !bg-fuchsia-50">
            <div class="flex items-center">
              <font-awesome-icon
                class="mr-2 p-3 h-8 w-8 rounded-full bg-fuchsia-500 text-white"
                :icon="faPersonDress"
                aria-hidden="true"
              />
              <div class="text-fuchsia-500 font-semibold text-shadow">Prevence rakoviny prsu</div>
            </div>
            <div class="flex flex-col gap-2 grow justify-between">
              <div>
                <b>Ženy od 45 let</b> mají nárok na <b>mamografické vyšetření 1× za 2 roky</b>,
                které je hrazeno z veřejného zdravotního pojištění.
              </div>
              <SupplementaryLinkCard
                href="https://www.mamo.cz"
                title="Screening rakoviny prsu"
                description="Informace o mamografickém vyšetření, účasti v programu a pracovištích."
                source="Mamo.cz"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-amber-300 !bg-amber-50">
            <div class="flex items-center">
              <font-awesome-icon
                size="xl"
                class="mr-2 p-3 h-8 w-8 rounded-full bg-amber-500 text-white"
                :icon="faVenus"
                aria-hidden="true"
              />
              <div class="text-amber-500 font-semibold text-shadow">
                Prevence rakoviny děložního čípku
              </div>
            </div>
            <div class="flex flex-col gap-2 grow justify-between">
              <div>
                <b>Gynekologická preventivní prohlídka 1× ročně</b> včetně cytologického vyšetření
                děložního hrdla dle věku a aktuálních doporučení.
              </div>
              <SupplementaryLinkCard
                href="https://www.cervix.cz"
                title="Screening rakoviny děložního hrdla"
                description="Informace o preventivních vyšetřeních a o tom, pro koho je program určen."
                source="Cervix.cz"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-indigo-300 !bg-indigo-50">
            <div class="flex items-center">
              <font-awesome-icon
                size="xl"
                class="mr-2 p-3 h-8 w-8 rounded-full bg-indigo-500 text-white"
                :icon="faPerson"
                aria-hidden="true"
              />
              <div class="text-indigo-500 font-semibold text-shadow">
                Prevence rakoviny prostaty
              </div>
            </div>
            <div class="flex flex-col gap-2 grow">
              <div>
                <b>Muži ve věku 50–69 let</b> mohou po doporučení praktického lékaře absolvovat
                vyšetření <b>PSA</b> (prostatického specifického antigenu) <b>z krve</b> v rámci
                programu časného záchytu rakoviny prostaty.
              </div>
              <SupplementaryLinkCard
                href="https://www.prostascreening.cz"
                title="Časný záchyt rakoviny prostaty"
                description="Informace o účasti v programu a o tom, jak vyšetření probíhá."
                source="Prostascreening.cz"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-lime-400 !bg-lime-50">
            <div class="flex items-center">
              <font-awesome-icon
                size="xl"
                class="mr-2 p-3 h-8 w-8 rounded-full bg-lime-600 text-white"
                :icon="faMars"
                aria-hidden="true"
              />
              <div class="text-lime-600 font-semibold text-shadow">Prevence rakoviny varlat</div>
            </div>
            <div class="flex flex-col gap-2 grow">
              <div>
                <b>Pravidelné samovyšetření varlat je vhodné pro všechny muže</b>, zejména od
                dospívání do přibližně 40 let, kdy se toto onemocnění vyskytuje nejčastěji. Je
                vhodné provádět jej <b>jednou měsíčně</b>.
              </div>
              <SupplementaryLinkCard
                href="https://www.loono.cz/rakovina-varlat"
                title="Samovyšetření varlat"
                description="Návod k samovyšetření a přehled změn, které je vhodné probrat s lékařem."
                source="Loono"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-sky-300 !bg-sky-50">
            <div class="flex items-center">
              <font-awesome-icon
                size="xl"
                class="mr-2 p-3 h-8 w-8 rounded-full bg-sky-500 text-white"
                :icon="faLungs"
                aria-hidden="true"
              />
              <div class="text-sky-500 font-semibold text-shadow">Prevence rakoviny plic</div>
            </div>
            <div class="flex flex-col gap-2 grow">
              <div>
                <b>Muži a ženy ve věku 55–74 let</b>, kteří kouří nebo kouřili a splňují kritéria
                dlouhodobého kouření (alespoň <b>20 balíčkoroků</b>), mohou po doporučení
                praktického lékaře absolvovat screeningové vyšetření pomocí nízkodávkového CT plic.
              </div>
              <SupplementaryLinkCard
                href="https://www.prevenceproplice.cz"
                title="Časný záchyt rakoviny plic"
                description="Informace o tom, komu je program určen a jak probíhá vyšetření plic."
                source="Prevence pro plíce"
                new-tab
              />
            </div>
          </div>
          <div class="flex flex-col h-full border-emerald-400 !bg-emerald-50">
            <div class="flex items-center">
              <font-awesome-icon
                size="xl"
                class="mr-2 p-3 h-8 w-8 rounded-full bg-emerald-600 text-white"
                :icon="faDroplet"
                aria-hidden="true"
              />
              <div class="text-emerald-600 font-semibold text-shadow">
                Prevence rakoviny tlustého střeva a konečníku
              </div>
            </div>
            <div class="flex flex-col gap-2 grow">
              <div>
                <b>Test na okultní (skryté) krvácení</b> do stolice se provádí od
                45-74 let v intervalu 1krát za dva roky (lze realizovat u praktického lékaře nebo gynekologa).
                Vyšetření možné nahradit doporučením k provedení screeningové kolonoskopie jednou za 10 let.
              </div>
              <SupplementaryLinkCard
                href="https://www.kolorektum.cz"
                title="Screening rakoviny tlustého střeva a konečníku"
                description="Informace o testu na skryté krvácení, kolonoskopii a účasti v programu."
                source="Kolorektum.cz"
                new-tab
              />
            </div>
          </div>
        </div>
        <h2>
          Nikdy není pozdě udělat něco pro své zdraví. Jaké jsou tedy základní kroky prevence
          nádorových onemocnění?
        </h2>
        <TextDragActivity
          activity-id="health-vyznam-prohlidek-doplnovani"
          :text-spans="textSpans"
          :missing-words="missingWords"
          category-slug-override="health"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.available-grid {
  @apply grid bg-gray-500 p-1 mt-2 rounded-md;

  grid-template-columns: 1fr 1fr;
  gap: 2px;

  & * {
    @apply bg-white p-2;
  }

  & p {
    @apply font-semibold text-center flex justify-center items-center m-0;
  }
}
</style>
