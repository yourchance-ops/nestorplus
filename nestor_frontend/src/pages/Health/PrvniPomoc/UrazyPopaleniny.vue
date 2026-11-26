<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import ImageOrderActivity from '@/components/ImageOrderActivity.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBolt,
  faBone,
  faCircleQuestion,
  faFireFlameSimple,
  faKitMedical,
  faPuzzlePiece,
} from '@fortawesome/free-solid-svg-icons'
import electricShock from '@/assets/health/urazy-popaleniny/elektricky-proud.png'
import prevention from '@/assets/health/urazy-popaleniny/prevence-urazu.jpeg'
import burns from '@/assets/health/urazy-popaleniny/tepelna-poraneni.jpeg'
import fractures from '@/assets/health/urazy-popaleniny/zlomeniny.jpeg'
import { electricOrder, burnsOrder, fracturesOrder } from './urazyPopaleninyOrder'
import {
  electricYesNo,
  electricChoice,
  burnsYesNo,
  burnsChoice,
  fracturesYesNo,
  fracturesChoice,
  quizResults,
} from './urazyPopaleninyQuizzes'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'První pomoc', to: '/zdravotni/prvni-pomoc' },
          { name: 'Úrazy a popáleniny', to: '#' },
        ]"
        class="mb-4"
      />
      <h1 class="flex items-center gap-3">
        <FontAwesomeIcon
          :icon="faKitMedical"
          class="box-content size-5 shrink-0 rounded-2xl bg-health-50 p-3 text-health-700"
          aria-hidden="true"
        />
        Úrazy a popáleniny
      </h1>

      <section>
        <h2 class="lesson-heading">
          <FontAwesomeIcon :icon="faBolt" aria-hidden="true" />
          <span>Úraz elektrickým proudem</span>
        </h2>
        <div class="illustrated-panel grid items-center gap-5 md:grid-cols-2">
          <ul class="lesson-list">
            <li>Úraz elektrickým proudem vzniká, když proud projde tělem.</li>
            <li>Proud může poškodit kůži, svaly, nervy i vnitřní orgány.</li>
            <li>
              Nejvážnější je poškození srdce a dýchání – může dojít k poruše rytmu nebo zástavě
              dechu.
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
            <h3 class="mt-0">Typické příznaky úrazu elektrickým proudem</h3>
            <ul class="lesson-list">
              <li>Popáleniny v místě vstupu a výstupu proudu.</li>
              <li>Svalové křeče, bolest.</li>
              <li>Poruchy vědomí.</li>
              <li>Potíže s dýcháním.</li>
              <li>Nepravidelný srdeční rytmus nebo zástava srdce.</li>
              <li>Vnější známky mohou být malé, ale uvnitř může být vážné poškození.</li>
            </ul>
          </div>

          <div class="min-w-0 !bg-health-50">
            <h3 class="mt-0">První pomoc</h3>
            <ul class="lesson-list">
              <li>
                Nejdřív vlastní bezpečnost – postiženého se nedotýkáme, dokud je v kontaktu se
                zdrojem.
              </li>
              <li>Přerušíme přívod elektřiny (jistič, zástrčka).</li>
              <li>
                Pokud to nejde, odsuneme postiženého nevodivým předmětem (suché dřevo, plast).
              </li>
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
          <h3 class="mt-0 text-health-700">Úraz elektrickým proudem u dětí</h3>
          <ul class="lesson-list">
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

        <h3>Prevence úrazů elektrickým proudem</h3>
        <div class="illustrated-panel grid items-center gap-5 md:grid-cols-2">
          <ul class="lesson-list">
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

        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faCircleQuestion" aria-hidden="true" />
          <span>krátký kvíz: ANO / NE (12 otázek)</span>
        </h3>
        <SequentialQuiz
          :questions="electricYesNo"
          :results="quizResults"
          quiz-name="health-urazy-popaleniny-proud-ano-ne"
        />
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faCircleQuestion" aria-hidden="true" />
          <span>Opakování získaných vědomostí: ABC (12 otázek)</span>
        </h3>
        <SequentialQuiz
          :questions="electricChoice"
          :results="quizResults"
          quiz-name="health-urazy-popaleniny-proud-abc"
        />
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faPuzzlePiece" aria-hidden="true" />
          <span>Pokuste se seřadit správné kroky první pomoci při úrazu elektrickým proudem.</span>
        </h3>
        <ImageOrderActivity
          activity-id="health-urazy-popaleniny-proud-razeni"
          :items="electricOrder"
        />
        <details class="box health !bg-health-50 mx-4 md:mx-6">
          <summary class="cursor-pointer font-semibold">Správné pořadí</summary>
          <p class="mt-3">7 → 12 → 3 → 8 → 2 → 5 → 1 → 6 → 9 → 10 → 11 → 4</p>
          <h4>Stručné odůvodnění</h4>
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
      </section>

      <section class="mt-10 border-t border-health-200">
        <h2 class="lesson-heading">
          <FontAwesomeIcon :icon="faFireFlameSimple" aria-hidden="true" />
          <span>Popáleniny a omrzliny</span>
        </h2>
        <div class="illustrated-panel">
          <ImgLightbox
            class="!mt-0"
            :src="burns"
            alt="Tepelná poranění, popáleniny, úpal, úžeh a omrzliny"
          />
        </div>
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faCircleQuestion" aria-hidden="true" />
          <span>Pojďte si ověřit, co vše víte o popáleninách a omrzlinách.</span>
        </h3>
        <SequentialQuiz
          :questions="burnsYesNo"
          :results="quizResults"
          quiz-name="health-urazy-popaleniny-popaleniny-ano-ne"
        />
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faCircleQuestion" aria-hidden="true" />
          <span>Krátký kvíz: ABC (12 otázek)</span>
        </h3>
        <SequentialQuiz
          :questions="burnsChoice"
          :results="quizResults"
          quiz-name="health-urazy-popaleniny-popaleniny-abc"
        />
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faPuzzlePiece" aria-hidden="true" />
          <span>Zkuste seřadit správné kroky první pomoci při popálenině.</span>
        </h3>
        <ImageOrderActivity
          activity-id="health-urazy-popaleniny-popaleniny-razeni"
          :items="burnsOrder"
        />
        <details class="box health !bg-health-50 mx-4 md:mx-6">
          <summary class="cursor-pointer font-semibold">Správné pořadí</summary>
          <p class="mt-3">4 → 9 → 7 → 11 → 3 → 5 → 12 → 2 → 8 → 10 → 6 → 1</p>
          <h4>Stručné odůvodnění</h4>
          <ul class="list-disc pl-6 space-y-1 font-normal">
            <li>4 – Bezpečí: Nejprve odstraníme zdroj tepla.</li>
            <li>9 – Přerušení kontaktu: Zabrání dalšímu poškození tkáně.</li>
            <li>7 – Chlazení: Okamžitě začneme chladit postižené místo.</li>
            <li>11 – Dostatečné chlazení: Chladíme minimálně 10–20 minut.</li>
            <li>3 – Odstranění šperků: Kvůli možnému otoku.</li>
            <li>5 – Nepropichovat puchýře: Chrání ránu před infekcí.</li>
            <li>12 – Ošetření rány: Jemné osušení okolí.</li>
            <li>2 – Krytí rány: Chrání před infekcí.</li>
            <li>8 – Uklidnění: Postižený může být ve stresu.</li>
            <li>10 – Prevence podchlazení: Při delším chlazení je nutná.</li>
            <li>6 – Přivolání pomoci: U závažných popálenin.</li>
            <li>1 – Sledování stavu: Do příjezdu odborné pomoci.</li>
          </ul>
        </details>
      </section>

      <section class="mt-10 border-t border-health-200">
        <h2 class="lesson-heading">
          <FontAwesomeIcon :icon="faBone" aria-hidden="true" />
          <span>Zlomeniny</span>
        </h2>
        <div class="illustrated-panel">
          <ImgLightbox
            class="!mt-0"
            :src="fractures"
            alt="Typy a příznaky zlomenin, první pomoc a vykloubení"
          />
        </div>
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faCircleQuestion" aria-hidden="true" />
          <span>Pojďte si prověrit, co vše o zlomeninách víte</span>
        </h3>
        <SequentialQuiz
          :questions="fracturesYesNo"
          :results="quizResults"
          quiz-name="health-urazy-popaleniny-zlomeniny-ano-ne"
        />
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faCircleQuestion" aria-hidden="true" />
          <span>Krátký kvíz: ABC (12 otázek)</span>
        </h3>
        <SequentialQuiz
          :questions="fracturesChoice"
          :results="quizResults"
          quiz-name="health-urazy-popaleniny-zlomeniny-abc"
        />
        <h3 class="lesson-heading">
          <FontAwesomeIcon :icon="faPuzzlePiece" aria-hidden="true" />
          <span>Seřaďte správné kroky první pomoci při podezření na zlomeninu.</span>
        </h3>
        <ImageOrderActivity
          activity-id="health-urazy-popaleniny-zlomeniny-razeni"
          :items="fracturesOrder"
        />
        <details class="box health !bg-health-50 mx-4 md:mx-6">
          <summary class="cursor-pointer font-semibold">Správné pořadí</summary>
          <p class="mt-3">8 → 4 → 11 → 6 → 3 → 10 → 9 → 5 → 1 → 12 → 2 → 7</p>
          <h4>Stručné odůvodnění</h4>
          <ul class="list-disc pl-6 space-y-1 font-normal">
            <li>8 – Bezpečí: Nejprve zajistíme bezpečné prostředí.</li>
            <li>4 – Kontrola stavu: Zjistíme základní stav postiženého.</li>
            <li>11 – Zjištění poranění: Zjistíme, kde je bolest.</li>
            <li>6 – Uklidnění: Postižený může být ve stresu.</li>
            <li>3 – Znehybnění: Zabrání dalšímu poškození.</li>
            <li>10 – Omezení pohybu: Pohyb může zhoršit poranění.</li>
            <li>9 – Fixace: Pomocí závěsu nebo dlahy.</li>
            <li>5 – Zastavení krvácení: Pokud jde o otevřenou zlomeninu.</li>
            <li>1 – Překrytí rány: Chrání před infekcí.</li>
            <li>12 – Pohodlná poloha: Snižuje bolest.</li>
            <li>2 – Přivolání pomoci: Při vážném poranění.</li>
            <li>7 – Sledování stavu: Do příjezdu odborné pomoci.</li>
          </ul>
        </details>
      </section>
    </div>
  </div>
</template>

<style scoped>
.illustrated-panel {
  @apply rounded-3xl border border-health-300 bg-health-50 p-4 shadow-sm md:p-6;
}

.lesson-heading {
  @apply flex items-baseline gap-3;
}

.lesson-heading > svg {
  @apply shrink-0 text-health-600;
}

.lesson-list {
  @apply list-disc space-y-2 pl-5 marker:text-health-700;
}
</style>
