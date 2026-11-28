<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faLightbulb, faVideo } from '@fortawesome/free-solid-svg-icons'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import WordSearch from '@/components/WordSearch.vue'
import imgNoha from '@/assets/health/pece-o-dolni-koncetiny/01.png'
import videoSrc from '@/assets/health/pece-o-dolni-koncetiny/pece-o-dolni-koncetiny.mp4'
import subtitlesSrc from '@/assets/health/pece-o-dolni-koncetiny/pece-o-dolni-koncetiny.cs.vtt?url'

const osmismerkaWords = [
  'koleno',
  'kost',
  'pánev',
  'čéška',
  'nárt',
  'stehno',
  'prst',
  'holeň',
  'lýtko',
  'kyčel',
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
          { name: 'Péče o dolní končetiny', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Péče o dolní končetiny</h1>
        <p>
          <i>
            „Naše nohy jsou jako stromy, aby nás mohly celý život nosit a ve zdraví nám sloužit,
            musí být stabilní, silné a zdravé.“
          </i>
        </p>
        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon
            :icon="faLightbulb"
            class="shrink-0 text-health-600"
            aria-hidden="true"
          />
          <span>Víte, že:</span>
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2">
          <ol class="tip-list health large-markers p-4">
            <li>
              <div class="font-bold text-lg">Chodidlo je naše „podešev světa“</div>
              <div>
                a má více než <b>20 kostí, 33 kloubů</b> a stovky drobných svalů a vazů. Je to
                dokonalým tlumičem nárazů a zároveň stabilní základnou.
              </div>
            </li>
            <li>
              <div class="font-bold text-lg">Kotník je malý kloub s velkou zodpovědností,</div>
              <div>
                který funguje jako <b>závěsné zařízení</b>, které umožní zvednout špičku, propnout
                chodidlo nebo zatočit. Drží ho silné vazy – něco jako <b>provazové mosty</b>, které
                udržují stabilitu.
              </div>
            </li>
            <li>
              <div class="font-bold text-lg">Lýtko je tichým motorem chůze</div>
              <div>
                a kromě jiného je tvořené hlavně dvěma svaly, a to
                <b>dvojhlavým lýtkový svalem a hluboký lýtkovým svalem</b>. Tyto svaly dohromady
                vytvářejí výkonný „čerpadlový systém“, který pomáhá krvi v návratu zpět k srdci.
                Proto se někdy říká, že jsou lýtka druhé srdce nohou.
              </div>
            </li>
            <li>
              <div class="font-bold text-lg">Koleno je největším kloubem v těle,</div>
              <div>který musí zároveň tlumit nárazy a nést naši hmotnost.</div>
            </li>
            <li>
              <div class="font-bold text-lg">
                Dolní končetina funguje jako dobře sehraný orchestr
              </div>
              <div>
                <ol class="mt-2 list-decimal space-y-2 pl-5">
                  <li>Chodidlo se dotkne země a tlumí náraz.</li>
                  <li>Kotník se přizpůsobí povrchu.</li>
                  <li>Koleno pruží a chrání kostru.</li>
                  <li>Lýtko pumpuje krev nahoru.</li>
                  <li>Stehno nás posouvá vpřed.</li>
                  <li>Kyčel řídí směr a stabilitu.</li>
                </ol>
              </div>
            </li>
          </ol>
          <!-- How do I make this bigger? -->
          <div class="flex justify-center items-center">
            <img-lightbox
              class="grow object-contain mx-0"
              :src="imgNoha"
              alt="Boční pohled na kosti, klouby a svaly dolní končetiny od kyčle po chodidlo"
            />
          </div>
        </div>
        <h2 class="flex items-baseline gap-3">
          <FontAwesomeIcon :icon="faVideo" class="shrink-0 text-health-600" aria-hidden="true" />
          <span>VIDEO: Péče o dolní končetiny</span>
        </h2>
        <VideoWithTelemetry
          :src="videoSrc"
          :subtitles="{ src: subtitlesSrc, language: 'cs', label: 'Čeština' }"
          video-id="health-pece-o-dolni-koncetiny"
        />
        <h2>Desatero péče o nohy - jak o nohy správně pečovat?</h2>
        <ul class="term-grid health" role="list">
          <li>
            <div>Nezapomínejte na správnou pedikúru</div>
          </li>
          <li>
            <div>Noste vhodnou obuv správné velikosti</div>
          </li>
          <li>
            <div>Vnímejte pohybový aparát jako celek – všechno souvisí se vším</div>
          </li>
          <li>
            <div>Nepodceňujte bolest</div>
          </li>
          <li>
            <div>Vložky do bot řešte individuálně – každý máme trochu jinou nohu</div>
          </li>
          <li>
            <div>Pečujte o své nohy na konci dne</div>
          </li>
          <li>
            <div>Volte vhodnou pohybovou aktivitu s ohledem na své možnosti</div>
          </li>
          <li>
            <div>Dávejte pozor na nadměrnou váhu</div>
          </li>
          <li>
            <div>Myslete na to, že péče o nohy nekončí u chodidel</div>
          </li>
          <li>
            <div>Nikdy není pozdě a v každém věku jde nohám ulevit</div>
          </li>
        </ul>
        <h2>Anatomická osmisměrka</h2>
        <p class="text-sm text-gray-500 md:hidden">
          Osmisměrka je určena pro počítač s myší — na mobilu ji lze těžko ovládat.
        </p>
        <div class="hidden md:block">
          <WordSearch
            :words="osmismerkaWords"
            quiz-name="health-pece-o-dolni-koncetiny-osmismerka"
          />
        </div>
      </div>
    </div>
  </div>
</template>
