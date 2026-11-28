<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import PointQuiz from '@/components/PointQuiz.vue'
import TextDragActivity from '@/components/TextDragActivity.vue'
import {
  getColor,
  QuizPointAnswer,
  QuizPointQuestion,
  TextDragSpan,
  TextDragSpanType,
} from '@/models/models'
import { ref } from 'vue'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import zakladni from '@/assets/health/pohyb/cviceni-zidle-zakladni.mp4'
import pokrocila from '@/assets/health/pohyb/cviceni-zidle-pokrocila.mp4'
import {
  faClipboardList,
  faLightbulb,
  faPersonWalking,
  faUpRightFromSquare,
  faVideoCamera,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const missingWords = [
  'aerobních sportů',
  'anaerobních sportů',
  'kyslíkový dluh',
  'tukové zásoby',
  'hubnutím',
  'srdce a plic',
  '30 minut',
  'sacharidy',
  'posilování',
  'svalové hmoty',
  'dobrou stabilitu',
]

const spans: TextDragSpan[] = [
  new TextDragSpan('Není pohyb jako pohyb - zatímco při provozování', TextDragSpanType.FLOW),
  new TextDragSpan(
    'se do svalů dostává dostatečné množství okysličené krve, u',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('je tomu naopak a říkáme, že svaly pracují na tzv.', TextDragSpanType.FLOW),
  new TextDragSpan(
    '. A aerobního typu aktivity jsou jako zdroj energie využívány',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    ', tzn. že sporty spadající do této skupiny (např. jogging, nordic walking, pomalá jízda na kole po rovině, plavání nebo lehké taneční cvičení) nám pomáhají s',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('. K pozitivním účinkům spadá i lepší výkon', TextDragSpanType.FLOW),
  new TextDragSpan(
    'a zlepšení vytrvalosti. Avšak aby se projevil účinek, musí fyzická aktivita trvat nejméně',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('. U anaerobních sportů se jako zdroj energie využívají', TextDragSpanType.FLOW),
  new TextDragSpan('. K tomuto typu zátěže patří např.', TextDragSpanType.FLOW),
  new TextDragSpan(
    ', cvičení s lehkými činkami nebo gumami nebo sprint. Anaerobní aktivita je intenzivnější, trvá však kratší dobu. Slouží k vybudování',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan(
    '. Je však třeba jí vykonávat opatrně, technicky správně a myslet na',
    TextDragSpanType.FLOW,
  ),
  new TextDragSpan('a prevenci pádů.', TextDragSpanType.FLOW),
]

const answers: QuizPointAnswer[] = [
  {
    points: 1,
    text: 'Ano',
  },
  {
    points: 0,
    text: 'Ne',
  },
]

const questionText = [
  'Hýbu se alespoň 30 minut denně (chůze, domácí práce, zahrada apod.).',
  'Mám alespoň 2–3× týdně aktivitu (trvající min. 30 minut denně), u které se lehce zadýchám (rychlejší chůze, plavání, kolo…).',
  'Pravidelně posiluji svaly – třeba s vlastní vahou, gumou nebo lehkými činkami (alespoň 2× týdně).',
  'Dokážu bez většího zadýchání vyjít do prvního až druhého patra.',
  'Cítím se po běžných denních činnostech (nákup, úklid, procházka) spíše energičtěji než vyčerpaně.',
  'Většinu dne nesedím – pravidelně se zvedám, protahuji, chodím.',
  'Nemám větší potíže s rovnováhou při běžné chůzi nebo při vstávání ze židle.',
  'Za poslední měsíc jsem měl/a alespoň několik dní, kdy jsem se cíleně věnoval/a nějaké pohybové aktivitě.',
]

const questions = questionText.map((s) => new QuizPointQuestion(s, answers))

const quizPoints = ref(-1)

const recommendedLinks = [
  {
    title: 'Cvičení a pohybové aktivity',
    description: 'Nabídka cvičení po celé ČR a videonávody pro domácí pohyb.',
    source: 'Senior fitnes',
    href: 'https://www.seniorfitnes.cz',
    icon: faPersonWalking,
  },
  {
    title: 'Doporučení pro pohyb seniorů',
    description: 'Jak často a jak intenzivně se hýbat, s tipy pro každý den.',
    source: 'Národní zdravotnický informační portál',
    href: 'https://www.nzip.cz/clanek/1575-doporuceni-pro-pohybovou-aktivitu-senioru',
    icon: faClipboardList,
  },
]

function quizComplete(points: number[]) {
  quizPoints.value = points.reduce((s, p) => s + p)
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Pohyb', to: '/zdravotni/pohyb' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Pohyb</h1>
        <p>
          Pravidelný pohyb je pro seniory jedním z nejjednodušších způsobů, jak si udržet vitalitu,
          rovnováhu a dobrou náladu. Nemusí přitom jít o náročné cvičení – stačí i krátká procházka,
          jednoduché protažení, lehké posilování s vlastní vahou nebo cvičení na židli.
        </p>
        <Highlight class="italic">
          <span class="font-semibold"
            >I pár minut denně pomáhá zlepšit pohyblivost, posílit svaly a podpořit sebevědomí.
            Důležité je hýbat se s radostí, svým tempem a tak, aby se tělo cítilo dobře.</span
          >
        </Highlight>
        <p>
          Pokud si nejste ve cvičení jistí, využijte inspiraci v podobě cvičení na židli. Pro ty
          méně pokročilé a začátečníky je určena základní sestava. Pro ty, kteří jsou již pokročilý,
          je určena sestava o něco málo náročnější.
          <span class="italic"
            >Pamatujte, že volba cvičení vždy závisí na vašem aktuálním zdravotním stavu a pokud si
            nejste jistí, poraďte se se svým lékařem nebo fyzioterapeutem.</span
          >
        </p>
        <h2><font-awesome-icon :icon="faVideoCamera"></font-awesome-icon> Základní sestava</h2>
        <VideoWithTelemetry :src="zakladni" video-id="cviceni-zidle-zakladni" />
        <h2><font-awesome-icon :icon="faVideoCamera"></font-awesome-icon> Pokročilá sestava</h2>
        <VideoWithTelemetry :src="pokrocila" video-id="cviceni-zidle-pokrocila" />
        <h3>
          <font-awesome-icon class="text-yellow-400 me-1" :icon="faLightbulb"></font-awesome-icon>
          Věděli jste, že
        </h3>
        <p>
          Existuje rozdíl mezi <span class="font-bold">aerobní a anaerobní aktivitou</span>. Tento
          rozdíl je dán především intenzitou a způsobem, jakým tělo využívá energii. Oba typy pohybu
          mohou být v každém věku prospěšné, pokud jsou voleny s ohledem na zdravotní stav a
          aktuální kondici.
        </p>
        <TextDragActivity
          activity-id="health-pohyb-doplnovani"
          :missing-words="missingWords"
          :textSpans="spans"
          category-slug-override="health"
        />
        <h3>Zkuste se podívat na to, jak jste na tom s fyzickou aktivitou</h3>
        <p class="tip">
          <font-awesome-icon class="text-yellow-400 me-1" :icon="faLightbulb"></font-awesome-icon>
          Myslete na to, že chvilka, kterou věnujete vyplnění testu, může být prvním krokem k tomu,
          abyste se cítili silnější, zdravější a spokojenější.
        </p>
        <PointQuiz
          hide-answer-feedback
          v-if="quizPoints == -1"
          @complete="quizComplete"
          :questions="questions"
        />
        <div
          v-if="quizPoints != -1"
          class="grid items-center mx-8 justify-items-center grid-cols-[1fr_1fr_2fr_1fr]"
        >
          <div></div>
          <div id="traffic-light">
            <div :class="{ active: quizPoints <= 3 }"></div>
            <div :class="{ active: quizPoints <= 6 && quizPoints > 3 }"></div>
            <div :class="{ active: quizPoints >= 7 }"></div>
          </div>
          <Highlight class="font-semibold text-xl">
            <div v-if="quizPoints <= 3">
              Pohybu je zatím málo. Začněte po malých krocích – krátká chůze, jednoduché protažení
              nebo lehké cvičení na židli jsou výborný začátek.
            </div>
            <div v-if="quizPoints <= 6 && quizPoints > 3">
              Jste na dobré cestě, ale pár drobných změn může výrazně pomoci. Zkuste zařadit více
              krátkých procházek nebo lehké posilování.
            </div>
            <div v-if="quizPoints >= 7">
              Skvělá práce! Vaše úroveň denního pohybu je velmi dobrá a prospívá vašemu zdraví.
            </div>
          </Highlight>
        </div>
        <section aria-labelledby="pohyb-recommended-links" class="my-8">
          <h2 id="pohyb-recommended-links" class="mt-0">Doporučené odkazy</h2>
          <ul class="grid gap-4 md:grid-cols-2">
            <li v-for="link in recommendedLinks" :key="link.href">
              <a
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex h-full items-start gap-2.5 rounded-xl border bg-white p-3 transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 sm:gap-3 sm:p-4"
                :class="[getColor('border', '200', 'health'), getColor('ring', '650', 'health')]"
              >
                <span
                  class="grid h-8 w-8 shrink-0 place-items-center rounded-lg sm:h-10 sm:w-10 sm:text-lg"
                  :class="[getColor('bg', '100', 'health'), getColor('text', '750', 'health')]"
                >
                  <FontAwesomeIcon :icon="link.icon" aria-hidden="true" />
                </span>
                <span class="flex min-w-0 flex-1 flex-col self-stretch break-words">
                  <span class="block text-lg font-semibold leading-snug group-hover:underline">
                    {{ link.title }}
                  </span>
                  <span class="mt-1 block text-gray-700">{{ link.description }}</span>
                  <span class="mt-auto pt-2 text-sm font-medium text-gray-700">{{
                    link.source
                  }}</span>
                </span>
                <FontAwesomeIcon
                  :icon="faUpRightFromSquare"
                  class="mt-1 shrink-0 text-sm"
                  :class="getColor('text', '750', 'health')"
                  aria-hidden="true"
                />
                <span class="sr-only">(otevře se na nové kartě)</span>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
#traffic-light {
  @apply rounded-lg border-2 grid grid-rows-3 gap-4 justify-items-center p-4;
  background: linear-gradient(
    90deg,
    rgba(143, 143, 143, 1) 0%,
    rgba(99, 99, 99, 1) 10%,
    rgba(99, 99, 99, 1) 90%,
    rgba(143, 143, 143, 1) 100%
  );
  border-color: oklch(38.849% 0.00841 285.932);
  width: 120px;
  height: 310px;

  & > div {
    @apply aspect-square h-full rounded-full border-2 border-gray-800;

    &:nth-child(1) {
      background-color: oklch(0.35 0.1159 24.35);
    }

    &:nth-child(1).active {
      background-color: oklch(62.439% 0.25594 29.198);
      border: none;
      box-shadow: 0px 0px 16px 5px oklch(62.439% 0.25594 29.198);
    }

    &:nth-child(2) {
      background-color: oklch(33.819% 0.05153 78.276);
    }

    &:nth-child(2).active {
      background-color: oklch(85.403% 0.16879 89.256);
      border: none;
      box-shadow: 0px 0px 16px 5px oklch(85.403% 0.16879 89.256);
    }

    &:nth-child(3) {
      background-color: oklch(28.786% 0.08711 143.486);
    }

    &:nth-child(3).active {
      background-color: oklch(75.255% 0.24667 143.419);
      border: none;
      box-shadow: 0px 0px 16px 5px oklch(75.255% 0.24667 143.419);
    }
  }
}

.tip {
  @apply mt-4 border rounded-lg bg-health-50 border-health-400 p-3;
}
</style>
