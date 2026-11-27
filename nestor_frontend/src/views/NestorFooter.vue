<template>
  <footer class="bg-gray-50 w-full p-4 pb-8 border-t">
    <nav
      aria-label="Navigace v patičce"
      class="footer-navigation mx-auto mb-6 grid max-w-6xl grid-cols-1 gap-x-6 gap-y-5 border-b pb-6 text-sm text-gray-700 sm:grid-cols-2 lg:grid-cols-3"
    >
      <div>
        <h2>O projektu</h2>
        <ul class="space-y-1">
          <li><RouterLink to="/poslani-projektu">Poslání projektu</RouterLink></li>
          <li><RouterLink to="/nas-tym">Náš tým</RouterLink></li>
          <li><RouterLink to="/nas-tym/ledax">Aplikační garant</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2>Výsledky projektu</h2>
        <ul class="space-y-1">
          <li><RouterLink to="/vystupy/konference">Konferenční výstupy</RouterLink></li>
          <li><RouterLink to="/vystupy/publikace">Publikační výstupy</RouterLink></li>
          <li><RouterLink :to="{ name: 'ResearchData' }">Věda a výzkum</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2>Další odkazy</h2>
        <ul class="space-y-1">
          <li><RouterLink to="/pracovni-listy">Ke stažení</RouterLink></li>
          <li><RouterLink :to="{ name: 'ExpertQuestion' }">Zeptejte se odborníka</RouterLink></li>
          <li><a :href="forumUrl">Diskuzní fórum</a></li>
        </ul>
      </div>
    </nav>
    <div class="flex flex-col sm:flex-row flex-wrap xl:flex-nowrap gap-4 w-full justify-center">
      <img
        alt="Nestor+ logo"
        title="Domovská stránka"
        class="block size-20 self-center flex-shrink-0 object-contain -scale-x-100"
        src="@/assets/NestorOnlyBird.svg"
      />
      <div class="flex justify-around gap-4">
        <div class="text-right font-semibold">
          Číslo zdravotnické<br />
          záchranné služby ČR<br />
          <span class="font-bold text-red-600 text-2xl">155</span>
        </div>
        <div class="text-right font-semibold">
          Jednotné evropské<br />
          číslo tísňového volání<br />
          <span class="font-bold text-red-600 text-2xl">112</span>
        </div>
      </div>
      <div class="flex flex-col w-full xl:w-1/3 text-right">
        <small
          >Tento webový software NESTOR+ byl vytvořen se státní podporou Technologické agentury ČR v
          rámci projektu reg. č. TQ01000591 Programu SIGMA</small
        >
        <small
          >Obsah je pod licencí
          <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.cs"
            >Creative Commons BY-NC-ND 4.0</a
          ></small
        >

      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { forumUrl } from '@/settings'
</script>

<style scoped>
.footer-navigation h2 {
  @apply mb-2 text-base font-semibold text-gray-900;
}

.footer-navigation a {
  @apply inline-block py-1 hover:underline focus-visible:underline;
}

header {
  line-height: 1.5;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }
}
</style>
