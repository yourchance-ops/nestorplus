<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import { TextDragSpan, TextDragSpanType } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faVideo,
  faBook,
  faPuzzlePiece,
  faLightbulb,
  faExclamationTriangle,
  faLifeRing,
} from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/finance/Nestor_4.mp4'
import ImgLightbox from '@/components/ImgLightbox.vue'
import imgNajdu from '@/assets/finance/l4/L4_infogr1_najdu.png'
import imgNainstaluji from '@/assets/finance/l4/L4_infogr2_nainstaluji.png'
import imgPrihlasim from '@/assets/finance/l4/L4_infogr3_prihlasim.png'
import imgCoVidim from '@/assets/finance/l4/L4_infogr4_co-vidim.png'
import imgEshop from '@/assets/finance/l4/L4_infogr6_jak-poznat-bezpecny-eshop.png'
import imgNakup from '@/assets/finance/l4/L4_infogr7_jak-provest-online-nakup.png'

const missingWords = ['APLIKACE', 'PORTÁL', 'ÚČET', 'HESLO', 'CHATBOT', 'E-SHOP']
const spans = [
  new TextDragSpan('Mobilní bankovnictví je', TextDragSpanType.FLOW),
  new TextDragSpan('banky.\nWebový', TextDragSpanType.FLOW),
  new TextDragSpan(
    'označuje webovou stránku, přes kterou se dostanu k informacím a službám.\nPro přihlášení do aplikace musím mít zřízený uživatelský',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('.\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    'je tajné slovo, číslo nebo kombinace písmen, číslic a znaků k ověření při přihlášení do aplikace nebo internetového obchodu.\n',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    'je umělá inteligence, která nám umožňuje psát si s bankou.\n',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    'je internetový obchod, který nám umožňuje nakupovat z pohodlí domova.',
    TextDragSpanType.FLOW,
  ),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/financni' },
          { name: 'Moderní finanční a komunikační prostředky', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Moderní finanční a komunikační prostředky</h1>
        <p>
          Tato kapitola vás seznámí s digitálními nástroji, které mohou zjednodušit každodenní
          život. Ukáže vám, jak využívat mobilní a internetové bankovnictví, komunikační aplikace a
          online nákupy bezpečně a s jistotou.
        </p>
        <div>Obsah zahrnuje:</div>
        <ul class="list-disc ml-4">
          <li>Základy mobilního bankovnictví.</li>
          <li>Jak komunikovat s bankou a s úřady online a jak využívat umělou inteligenci (AI).</li>
          <li>Jak nakupovat na internetu a jak poznat bezpečný e-shop.</li>
          <li>
            Praktické tipy: Jak využívat digitální služby ke zjednodušení každodenních záležitostí.
          </li>
        </ul>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faVideo"></font-awesome-icon> VIDEO:
          Moderní finanční a komunikační prostředky
        </h2>
        <VideoWithTelemetry :src="videoSrc" video-id="finance-komunikace" />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faBook"></font-awesome-icon> Zopakování
          pojmů / shrnutí
        </h2>
        <div class="term-grid md:grid-cols-2 finance">
          <div>
            <div>Mobilní a internetové bankovnictví</div>
            <div>
              Banka v telefonu nebo na webové stránce – funguje přes speciální aplikaci vaší banky,
              přes níž můžete dělat většinu úkonů jako v kamenné bance.
            </div>
          </div>
          <div>
            <div>eGovernment</div>
            <div>
              Stát dnes poskytuje většinu služeb digitálně, lze tedy dohledávat informace přes
              internet a komunikovat s úřady elektronicky. K úřadům se přihlašujeme např. přes
              Portál občana, Bankovní identitu nebo datovou schránku.
            </div>
          </div>
          <div>
            <div>Umělá inteligence (AI)</div>
            <div>
              AI už dnes používá téměř každý, i nevědomky (např. v navigaci nebo při psaní textů).
              Může být chytrým pomocníkem také při vzdělávání, správě financí a komunikaci s bankou.
            </div>
          </div>
        </div>
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          Doplňovačka - Znáte další pojmy spojené s digitálními technologiemi?
        </h2>
        <TextDragActivity
          activity-id="finance-komunikace-doplnovani"
          :textSpans="spans"
          :missingWords="missingWords"
          :category-slug-override="'finance'"
        />
        <h2>
          <font-awesome-icon class="text-finance-500" :icon="faLightbulb"></font-awesome-icon>
          PRAKTICKÉ TIPY
        </h2>
        <h3>MOBILNÍ BANKOVNICTVÍ – KROK PO KROKU</h3>
        <p class="font-bold text-2xl text-finance-600">
          Zjednodušeně: najdu – nainstaluji – otevřu – přihlásím se – používám
        </p>
        <ol id="tip-list" class="list-decimal ml-4">
          <li>
            <div class="font-bold">NAJDU aplikaci své banky</div>
            <ul class="list-disc ml-4">
              <li>Otevřu Google Play / App Store</li>
              <li>Napíšu název své banky (např. Česká spořitelna)</li>
            </ul>
            <img-lightbox :src="imgNajdu" />
          </li>
          <li>
            <div class="font-bold">NAINSTALUJI aplikaci</div>
            <ul class="list-disc ml-4">
              <li>Kliknu na Instalovat</li>
              <li>Počkám na dokončení</li>
            </ul>
            <img-lightbox :src="imgNainstaluji" />
          </li>
          <li>
            <div class="font-bold">PŘIHLÁSÍM SE</div>
            <ul class="list-disc ml-4">
              <li>Zadám přístupové údaje</li>
              <li>Potvrdím kódem nebo otiskem prstu</li>
              <li class="italic">
                Pozn. Někdy je zapotřebí mít aktivační kód od banky – získáte ho v bance nebo v
                bankomatu.
              </li>
            </ul>
            <img-lightbox :src="imgPrihlasim" />
          </li>
          <li>
            <div class="font-bold">Co v aplikaci běžně vidím</div>
            <ul class="list-disc ml-4">
              <li>informace o účtech a kartách</li>
              <li>zůstatek</li>
              <li>pohyby (příchozí a odchozí platby)</li>
              <li>možnosti platby (příkaz, QR platba...)</li>
              <li>souhrny, grafy</li>
              <li>zprávy od banky</li>
            </ul>
            <img-lightbox :src="imgCoVidim" />
          </li>
        </ol>
        <h3>🤖 KOMUNIKACE S BANKOU přes aplikaci</h3>
        <div>
          Chatbot v mobilním nebo internetovém bankovnictví je automatický AI pomocník, který
          nahrazuje zákaznický servis banky a odpovídá na běžné dotazy, např.:
        </div>
        <ul class="list-disc ml-4">
          <li>zůstatek, historie transakcí</li>
          <li>nastavení karty, limity, blokace</li>
          <li>nové bankovní produkty</li>
          <li>kontakty na banku</li>
        </ul>
        <img-lightbox :src="imgCoVidim" />
        <p class="font-bold text-2xl text-finance-600">
          Když si nevím rady, mohu přepnout na živého operátora.
        </p>
        <h3>🟦 eGovernment: úřady z domova</h3>
        <div>
          Spoustu věcí okolo financí můžeme dnes dělat digitálně bez nutnosti jít fyzicky na úřad.
          Na příklad:
        </div>
        <ul class="list-disc ml-4">
          <li>podat daňové přiznání</li>
          <li>požádat o důchod</li>
          <li>vyřídit pojistnou událost</li>
          <li>zjistit si informace – např. kolik za mě platí zdravotní pojišťovna doktorům</li>
          <li>zkontrolovat, jestli nemám dluh vůči státu</li>
        </ul>
        <div>
          Stačí použít např. bankovní identitu – přihlásit se k údajům díky potvrzení přes mobilní
          bankovnictví.
        </div>
        <h3>JAK POZNAT BEZPEČNÝ E SHOP A JAK PROVÉST ONLINE NÁKUP</h3>
        <div class="grid grid-cols-2 gap-2">
          <img-lightbox class="h-full" :src="imgEshop" />
          <img-lightbox class="h-full my-auto" :src="imgNakup" />
        </div>
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faLifeRing"></font-awesome-icon> Co
          když si s technikou nevím rady?
        </h3>
        <ol class="list-decimal md:ml-4 grid md:grid-cols-3 gap-6 list-inside">
          <li class="box h-full">Požádám rodinu nebo známé</li>
          <li class="box h-full">Zajdu do banky nebo na úřad na školení</li>
          <li class="box h-full">Začnu jen jednou funkcí</li>
        </ol>
        <p class="font-bold text-2xl text-finance-600">
          Není ostuda neumět. Ostuda je to ani nezkusit.
        </p>
        <h3>
          <font-awesome-icon class="text-finance-500" :icon="faPuzzlePiece"></font-awesome-icon>
          INTERAKTIVNÍ SIMULACE: Jak zaplatit v mobilním bankovnictví
        </h3>
        <h1>Pravděpodobně uděláme jako přetahování čísel na obrázek?</h1>
        <Highlight class="mx-auto">
          <h2>
            <font-awesome-icon
              class="text-finance-500"
              :icon="faExclamationTriangle"
            ></font-awesome-icon>
            Nejčastější chyba seniorů
          </h2>
          <div><b>„Myslím si, že technika je jen pro mladé.“</b></div>
          <p class="mt-2">
            Minipříběh:<br />Pan František odmítal mobilní bankovnictví. Pak mu zavřeli pobočku ve
            městě. Když mu syn ukázal aplikaci, zjistil, že je to jednodušší a bezpečnější, než stát
            frontu.
          </p>
        </Highlight>
        <Highlight class="mx-auto text-xl">
          <p>
            Ověřte si, jestli dobře rozumíte moderním finančním a komunikačním prostředkům v krátkém
            kvízu.
          </p>
          <div class="flex gap-2 justify-around w-full">
            <RouterLink to="/financni/online/test" class="button finance"
              >Spustit závěrečný test</RouterLink
            >
            <RouterLink to="/financni/bezpecnost" class="button finance"
              >Přejít na další lekci</RouterLink
            >
          </div>
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box {
  @apply font-semibold border rounded-3xl border-finance-300 shadow-sm my-auto p-4 bg-white;
}

lightbox {
  @apply border border-finance-300 rounded-3xl p-2 bg-white mx-auto mt-2;
}

#tip-list {
  @apply grid md:grid-cols-2 gap-3;

  & > li {
    @apply border rounded-lg border-finance-300 p-6 bg-white shadow-sm list-inside;

    &::marker {
      @apply text-3xl font-bold text-finance-600;
    }

    & > lightbox {
      @apply border-none;
    }
  }

  & > :first-child {
    @apply max-md:rounded-t-3xl;
  }

  & > :last-child {
    @apply max-md:rounded-b-3xl;
  }

  & > :nth-child(1) {
    @apply max-md:rounded-t-3xl md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-child(3) {
    @apply md:rounded-bl-3xl;
  }
  & > :nth-child(4) {
    @apply max-md:rounded-b-3xl md:rounded-br-3xl;
  }
}
</style>
