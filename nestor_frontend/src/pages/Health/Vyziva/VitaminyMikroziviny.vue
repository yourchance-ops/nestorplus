<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import WordMatchActivity from '@/components/WordMatchActivity.vue'
import { TextDragSpan, TextDragSpanType, WordMatchPair } from '@/models/models'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faPills, faLink } from '@fortawesome/free-solid-svg-icons'

const missingWords = [
  'zhoršovat vstřebávání',
  'vitamín D',
  'hořčík',
  'kosti a imunitu',
  'živočišných produktech',
  'krvetvorbu',
  'Hořčík',
  'pestrost',
  'pravidelnost',
  'kvalita',
]
const spans = [
  new TextDragSpan('S věkem se může', TextDragSpanType.FLOW),
  new TextDragSpan('některých živin; u seniorů bývá významný', TextDragSpanType.FLOW),
  new TextDragSpan(', B12 a', TextDragSpanType.FLOW),
  new TextDragSpan('.\nVitamín D podporuje', TextDragSpanType.FLOW),
  new TextDragSpan(
    '; v zimě může být vhodné doplňování po konzultaci s lékařem.\nVitamín B12 je pouze v',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('; je důležitý pro', TextDragSpanType.FLOW),
  new TextDragSpan('a nervy.\n', TextDragSpanType.FLOW),
  new TextDragSpan(
    'najdete v celozrnném pečivu, ořeších, semínkách a listové zelenině.\nTři pilíře:',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(',', TextDragSpanType.FLOW),
  new TextDragSpan('(3 jídla denně nebo menší porce 5-6x),', TextDragSpanType.FLOW),
  new TextDragSpan('(méně polotovarů, méně soli/cukru, zdravější tuky).', TextDragSpanType.FLOW),
]

const matchPairs = [
  new WordMatchPair('Vitamín D', 'zdraví kostí a podpora imunity'),
  new WordMatchPair('Vitamín B12', 'krvetvorba a správná funkce nervové soustavy'),
  new WordMatchPair('Hořčík', 'svalová činnost, nervy a kvalita spánku'),
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Výživa', to: '/zdravotni/vyziva' },
          { name: 'Vitamíny a mikroživiny', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">
          <font-awesome-icon class="text-health-500 mr-2" :icon="faPills" />
          Vitamíny a mikroživiny - „3 pilíře“ zdravé výživy
        </h1>
        <p>
          Ve věku 65+ se schopnost organismu vstřebávat některé vitamíny a minerální látky snižuje,
          i když je jejich příjem ve stravě dostatečný. Vitamíny a mikroživiny jsou nezbytné pro
          správnou funkci imunity, nervové soustavy, svalů a kostí. Zvláštní význam má vitamín D pro
          zdraví kostí a prevenci pádů, vitamín B12 pro krvetvorbu a nervový systém a hořčík pro
          svalovou a nervovou činnost. Jejich nedostatek může vést k únavě, svalové slabosti,
          poruchám paměti nebo zvýšenému riziku zlomenin. Základem by měl být pestrý jídelníček,
          přičemž doplňky stravy je vhodné užívat pouze po konzultaci s lékařem. Dostatečný příjem
          mikroživin tak významně přispívá k udržení soběstačnosti a kvality života ve vyšším věku.
        </p>

        <h2>Jasně a v bodech – Co bychom měli znát</h2>
        <TextDragActivity
          activity-id="health-vitaminy-mikroziviny-doplnovani"
          :text-spans="spans"
          :missing-words="missingWords"
        />

        <h2>
          <font-awesome-icon class="text-health-500 mr-2" :icon="faLink" />
          Spojování slov
        </h2>
        <p>
          Zkuste se na chvíli zamyslet. Dokážete správně propojit jednotlivé vitamíny a minerální
          látky s jejich hlavním účinkem v organismu?
        </p>
        <WordMatchActivity
          activity-id="health-vitaminy-mikroziviny-prirazovani"
          :pairs="matchPairs"
        />
      </div>
    </div>
  </div>
</template>
