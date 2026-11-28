<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImageOrderActivity from '@/components/ImageOrderActivity.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleQuestion, faPuzzlePiece } from '@fortawesome/free-solid-svg-icons'
import electricShock from '@/assets/health/urazy-popaleniny/elektricky-proud.png'
import prevention from '@/assets/health/urazy-popaleniny/prevence-urazu.jpeg'
import { electricOrder } from './urazyPopaleninyOrder'
import { electricYesNo, electricChoice, quizResults } from './urazyPopaleninyQuizzes'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'První pomoc', to: '/zdravotni/prvni-pomoc' },
          { name: 'Úraz elektrickým proudem', to: '#' },
        ]"
        class="mb-4"
      />
      <h1>Úraz elektrickým proudem</h1>

      <div
        class="rounded-3xl border border-health-300 bg-health-50 p-4 shadow-sm md:p-6 grid items-center gap-5 md:grid-cols-2"
      >
        <ul class="list-disc space-y-2 pl-5 marker:text-health-700">
          <li>Úraz elektrickým proudem vzniká, když proud projde tělem.</li>
          <li>Proud může poškodit kůži, svaly, nervy i vnitřní orgány.</li>
          <li>
            Nejvážnější je poškození srdce a dýchání – může dojít k poruše rytmu nebo zástavě dechu.
          </li>
          <li>
            Úraz vzniká při kontaktu s poškozeným spotřebičem, odkrytými vodiči, vlhkým prostředím
            nebo vysokým napětím.
          </li>
          <li>Závažnost závisí na napětí, síle proudu, době působení a cestě proudu tělem.</li>
        </ul>
        <ImgLightbox
          class="!mt-0"
          :src="electricShock"
          alt="Úraz elektrickým proudem při manipulaci se zástrčkou"
        />
      </div>

      <div class="term-grid health mt-5">
        <div class="min-w-0">
          <h2 class="mt-0">Typické příznaky úrazu elektrickým proudem</h2>
          <ul class="list-disc space-y-2 pl-5 marker:text-health-700">
            <li>Popáleniny v místě vstupu a výstupu proudu.</li>
            <li>Svalové křeče, bolest.</li>
            <li>Poruchy vědomí.</li>
            <li>Potíže s dýcháním.</li>
            <li>Nepravidelný srdeční rytmus nebo zástava srdce.</li>
            <li>Vnější známky mohou být malé, ale uvnitř může být vážné poškození.</li>
          </ul>
        </div>

        <div class="min-w-0 !bg-health-50">
          <h2 class="mt-0">První pomoc</h2>
          <ul class="list-disc space-y-2 pl-5 marker:text-health-700">
            <li>
              Nejdřív vlastní bezpečnost – postiženého se nedotýkáme, dokud je v kontaktu se
              zdrojem.
            </li>
            <li>Přerušíme přívod elektřiny (jistič, zástrčka).</li>
            <li>Pokud to nejde, odsuneme postiženého nevodivým předmětem (suché dřevo, plast).</li>
            <li>Po přerušení proudu kontrolujeme vědomí a dýchání.</li>
            <li>
              Pokud postižený nereaguje, voláme ZZS. Pokud zároveň nedýchá normálně, zahájíme
              resuscitaci.
            </li>
            <li>Pokud je při vědomí, uložíme do klidu a sledujeme stav.</li>
            <li>Popáleniny sterilně překryjeme.</li>
            <li>I lehké úrazy je vhodné vyšetřit lékařem – komplikace mohou přijít později.</li>
          </ul>
        </div>
      </div>

      <div class="box health mt-5 !p-5 !font-normal md:!p-6">
        <h2 class="mt-0 text-health-700">Úraz elektrickým proudem u dětí</h2>
        <ul class="list-disc space-y-2 pl-5 marker:text-health-700">
          <li>Děti často strkají předměty do zásuvek nebo koušou kabely.</li>
          <li>
            Postup je stejný jako u dospělého:
            <ul class="list-disc pl-6 space-y-1">
              <li>bezpečně přerušit proud</li>
              <li>zkontrolovat stav</li>
              <li>volat lékaře</li>
            </ul>
          </li>
          <li>Dětský organismus reaguje citlivěji, proto je vždy vhodné lékařské vyšetření.</li>
        </ul>
      </div>

      <h2>Prevence úrazů elektrickým proudem</h2>
      <div
        class="rounded-3xl border border-health-300 bg-health-50 p-4 shadow-sm md:p-6 grid items-center gap-5 md:grid-cols-2"
      >
        <ul class="list-disc space-y-2 pl-5 marker:text-health-700">
          <li>Spotřebiče musí být v dobrém technickém stavu.</li>
          <li>Poškozené kabely nebo zásuvky ihned opravujeme nebo měníme.</li>
          <li>V domácnostech s dětmi používat krytky do zásuvek.</li>
          <li>Elektrická zařízení nepoužívat u vody nebo ve vlhku.</li>
          <li>Dodržovat bezpečnostní pokyny výrobce.</li>
        </ul>
        <ImgLightbox
          class="!mt-0"
          :src="prevention"
          alt="Prevence úrazů elektrickým proudem v domácnosti"
        />
      </div>

      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faCircleQuestion"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>Co platí o úrazech elektrickým proudem?</span>
      </h2>
      <SequentialQuiz
        :questions="electricYesNo"
        :results="quizResults"
        quiz-name="health-urazy-popaleniny-proud-ano-ne"
      />
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faCircleQuestion"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>Jak pomoci při úrazu elektrickým proudem?</span>
      </h2>
      <SequentialQuiz
        :questions="electricChoice"
        :results="quizResults"
        quiz-name="health-urazy-popaleniny-proud-abc"
      />
      <h2 class="flex items-baseline gap-3">
        <FontAwesomeIcon
          :icon="faPuzzlePiece"
          class="shrink-0 text-health-600"
          aria-hidden="true"
        />
        <span>První pomoc při úrazu elektrickým proudem krok za krokem</span>
      </h2>
      <ImageOrderActivity
        activity-id="health-urazy-popaleniny-proud-razeni"
        :items="electricOrder"
      />
      <details class="box health !bg-health-50 mx-4 md:mx-6">
        <summary class="cursor-pointer font-semibold">Správné pořadí</summary>
        <p class="mt-3">7 → 12 → 3 → 8 → 2 → 5 → 1 → 6 → 9 → 10 → 11 → 4</p>
        <h3 class="text-lg font-semibold">Stručné odůvodnění</h3>
        <ul class="list-disc pl-6 space-y-1 font-normal">
          <li>7 – Bezpečnost zachránce: Nejdříve chráníme sebe.</li>
          <li>12 – Kontrola okolí: Zajistíme, aby nehrozilo další nebezpečí.</li>
          <li>3 – Vypnutí proudu: Přerušíme zdroj elektrické energie.</li>
          <li>8 – Oddálení postiženého: Pokud proud nelze vypnout.</li>
          <li>2 – Kontrola vědomí: Zjistíme stav postiženého.</li>
          <li>5 – Kontrola dýchání: Zhodnotíme životní funkce.</li>
          <li>1 – Přivolání pomoci: Informujeme záchrannou službu.</li>
          <li>6 – Resuscitace: Pokud postižený nedýchá.</li>
          <li>9 – Klidová poloha: Pokud je postižený při vědomí.</li>
          <li>10 – Ošetření popálenin: Překrytí sterilním krytím.</li>
          <li>11 – Sledování stavu: Stav se může měnit.</li>
          <li>4 – Kontrola do příjezdu pomoci: Nepřestáváme sledovat postiženého.</li>
        </ul>
      </details>
    </div>
  </div>
</template>
