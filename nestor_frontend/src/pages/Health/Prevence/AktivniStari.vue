<script setup lang="ts">
import Highlight from '@/components/Highlight.vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { faVideoCamera } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import videoSrc from '@/assets/health/aktivni-stari/aktivni-stari.mp4'
import subtitlesSrc from '@/assets/health/aktivni-stari/aktivni-stari.cs.vtt?url'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/zdravotni' },
          { name: 'Prevence', to: '/zdravotni/prevence' },
          { name: 'Aktivní stáří a stárnutí ', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <div class="w-full">
        <h1 class="font-semibold">Aktivní stáří a stárnutí</h1>
        <p>
          Stáří je označením pro soubor geneticky podmíněných involučních změn. Zjednodušeně to
          znamená, že je to proces geneticky podmíněných změn spojených s určitým „opotřebováním“
          lidského organismu v průběhu věku.
        </p>
        <div class="font-semibold text-lg text-health-700">
          Víte, že Světová zdravotnická organizace dělí na několik hlavních úseků:
        </div>
        <div class="term-grid md:grid-cols-2 health">
          <div>
            <div>45-59 let</div>
            <div>střední, zralý věk</div>
          </div>
          <div>
            <div>60-74 let</div>
            <div>vyšší věk - rané stáří</div>
          </div>
          <div>
            <div>75-89 let</div>
            <div>vlastní stáří</div>
          </div>
          <div>
            <div>90 let a více</div>
            <div>dlouhověkost</div>
          </div>
        </div>
        <h2>
          <font-awesome-icon :icon="faVideoCamera" aria-hidden="true"></font-awesome-icon> Video
          prezentace
        </h2>
        <VideoWithTelemetry
          :src="videoSrc"
          :subtitles="{ src: subtitlesSrc, language: 'cs', label: 'Čeština' }"
          video-id="health-aktivni-stari"
        />
        <h2>Jak budovat zdravé stáří a stárnutí?</h2>
        <div>To je jistě otázka, kterou si mnoho lidí klade. Odpověď není příliš složitá.</div>
        <ol class="tip-list list-decimal">
          <li>
            Je důležité budovat pozitivní přesvědčení o svých schopnostech (přestože se naše
            schopnosti s postupujícím věkem mění).
          </li>
          <li>
            Je vhodné najít smysl života i v jiných oblastech než jen materiálních, a pečovat o své
            zájmy, potřeby a koníčky.
          </li>
          <li>
            Není na škodu se občas odměnit nebo něčím potěšit.
            <div class="mt-2">
              Zkuste si vyplnit „pracovní list sebepoznání“. Možná zjistíte, že na radosti i
              starosti nejste sami.
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="/health/sebepoznani.pdf"
                class="button health mt-2"
                >Otevřít pracovní list</a
              >
            </div>
          </li>
          <li>
            <div>
              Je vhodné najít smysl života i v jiných oblastech než jen materiálních, a pečovat o
              své zájmy, potřeby a koníčky.
            </div>
          </li>
          <li>
            <div>
              Není na škodu se občas odměnit nebo něčím potěšit.
              <div class="mt-2">
                Zkuste si vyplnit „pracovní list sebepoznání“. Možná zjistíte, že na radosti i
                starosti nejste sami.
                <a target="_blank" href="/health/sebepoznani.pdf" class="button health mt-2"
                  >Otevřít pracovní list</a
                >
              </div>
            </div>
          </li>
          <li>
            <div>
              V souvislosti s udržením sociálních kontaktů je důležité udržovat a pěstovat
              mezilidské vztahy.
            </div>
          </li>
          <li>
            <div>
              Pro udržení určité pružnosti je důležité občas změnit zaběhnuté a téměř ritualizované
              postupy. I těmito malými změnami trénujeme mozek, ve kterém se narodí více neuronů.
            </div>
          </li>
          <li>
            <div>
              Pro udržení pozitivního ladění je důležité naučit se optimismu a umět se podívat na
              věci z té lepší stránky. Přeci jen i optimismus posiluje imunitu.
            </div>
          </li>
        </ol>
        <div class="italic">
          Volně dle: Honzák, R. Jak žít a vyhnout se syndromu vyhoření. Praha: Vyšehrad, 2018. s.
          171
        </div>
        <Highlight>
          <div class="font-semibold">Zkuste si vyplnit pracovní list na trénování paměti.</div>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="/health/pamet.pdf"
            class="button health mt-2"
            >Otevřít pracovní list</a
          >
        </Highlight>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tip-list {
  @apply grid md:grid-cols-3 gap-2 p-4;

  & > li {
    @apply border rounded-lg border-health-300 p-6 bg-white shadow-sm list-inside;

    &::marker {
      @apply text-3xl font-bold text-health-600;
    }
  }

  & > :nth-child(1) {
    @apply max-md:rounded-t-3xl md:rounded-tl-3xl;
  }
  & > :nth-child(2) {
  }
  & > :nth-child(3) {
    @apply md:rounded-tr-3xl;
  }
  & > :nth-child(4) {
    @apply md:rounded-bl-3xl;
  }
  & > :nth-child(6) {
    @apply max-md:rounded-b-3xl md:rounded-br-3xl;
  }
}
</style>
