<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import ImgLightbox from '@/components/ImgLightbox.vue'
import SupplementaryLinkCard from '@/components/SupplementaryLinkCard.vue'
import imgE1 from '@/assets/social/well-being/e1.png'
import imgE2 from '@/assets/social/well-being/e2.png'
import imgE3 from '@/assets/social/well-being/e3.png'
import imgE4 from '@/assets/social/well-being/e4.png'
import imgE5 from '@/assets/social/well-being/e5.png'
import imgBrain from '@/assets/social/well-being/brain.jpg'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 flex flex-col gap-2">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { to: '/socialni' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <h1 class="">Well-being</h1>
      <div>Jak se zbavit nervozity a udržet v sobě klid?</div>

      <h2 class="">Odkud přichází naše tréma a nervozita?</h2>
      <div class="grid grid-cols-5">
        <div class="flex flex-col items-center">
          <img :src="imgE1" />
          <div>emoce</div>
        </div>
        <div class="flex flex-col items-center">
          <img :src="imgE2" />
          <div>lidé</div>
        </div>
        <div class="flex flex-col items-center">
          <img :src="imgE3" />
          <div>tělo</div>
        </div>
        <div class="flex flex-col items-center">
          <img :src="imgE4" />
          <div>rozum</div>
        </div>
        <div class="flex flex-col items-center">
          <img :src="imgE5" />
          <div>duše</div>
        </div>
      </div>

      <ol class="term-grid social list-inside">
        <li>
          <b> Naše emoce (emoční oblast) </b>
          <ul class="list-[circle] ml-6">
            <li>Nevěřím si, bojím se, že „zase zpanikařím“.</li>
            <li>Pomáhá: vnímat své pocity, dýchat zhluboka, věřit si.</li>
          </ul>
        </li>
        <li>
          <b> „Naši“ lidé (sociální oblast) </b>
          <ul class="list-[circle] ml-6">
            <li>Nedůvěra k druhým („budou se tvářit nepříjemně, budou mít námitky“).</li>
            <li>Pomáhá: empatie, dobré vztahy, schopnost naslouchat.</li>
          </ul>
        </li>
        <li>
          <b> Naše tělo (fyzická oblast) </b>
          <ul class="list-[circle] ml-6">
            <li>Únava, hlad, žízeň, špatný spánek.</li>
            <li>Pomáhá: zdravý životní styl, pohyb, odpočinek, pitný režim.</li>
          </ul>
        </li>
        <li>
          <b> Náš rozum (kognitivní oblast) </b>
          <ul class="list-[circle] ml-6">
            <li>Zmatek, obavy, že nebudeme vědět, co říct.</li>
            <li>Pomáhá: příprava, jasná struktura myšlenek, kritické myšlení.</li>
          </ul>
        </li>
        <li>
          <b> Naše duše </b>
          <ul class="list-[circle] ml-6">
            <li>Pocit, že to nemá smysl, že na to nemáme.</li>
            <li>Pomáhá: hledat význam toho, co děláme, opřít se o své hodnoty.</li>
          </ul>
        </li>
      </ol>

      <h2 class="">Sebereflexe</h2>
      <div>Své pocity můžeme zkoumat jednoduchými otázkami:</div>
      <ul class="list-inside term-grid social">
        <li>
          <div>Emocionální oblast</div>
          <ul class="list-[circle] ml-6">
            <li>Umím se povzbudit?</li>
            <li>Co mi zaručeně zlepší náladu?</li>
            <li>
              Co mi pomůže, když se mě něco osobně dotkne?<span
                class="align-super text-xs text-gray-700"
                >1</span
              >
            </li>
          </ul>
        </li>
        <li>
          <div>Sociální oblast</div>
          <ul class="list-[circle] ml-6">
            <li>Mám dobré vztahy s rodinou, přáteli, sousedy, kolegy?</li>
          </ul>
        </li>
        <li>
          <div>Fyzická oblast</div>
          <ul class="list-[circle] ml-6">
            <li>Spím dobře?</li>
            <li>Mám dost pohybu a čerstvého vzduchu?</li>
            <li>Co dělám proto, aby mě nebolela záda, hlava, abych se dobře soustředil(a)?</li>
          </ul>
        </li>
        <li>
          <div>Profesní oblast</div>
          <ul class="list-[circle] ml-6">
            <li>Co mi pomáhá zvládat čas a stres v práci?</li>
            <li>Co mi přináší chuť se dále vzdělávat a zkoušet pořád nové věci a přístupy?</li>
            <li>Co mi pomáhá překonat překážky v dosahování cílů, které jsem si stanovil(a)?</li>
          </ul>
        </li>
        <li>
          <div>Duchovní oblast</div>
          <ul class="list-[circle] ml-6">
            <li>Vidím smysl v tom, co dělám?</li>
            <li>Jaké jsou mé hodnoty?</li>
            <li>Rozvíjím své zájmy a talenty?</li>
            <li>Co konkrétně pro to dělám?</li>
          </ul>
        </li>
      </ul>

      <h2 class="">Regulace a seberegulace</h2>
      <h3>Cesta nervozity a napětí regulace vede přes náš mozek</h3>
      <img-lightbox class="mx-auto w-1/2" :src="imgBrain" />
      <ul class="text-center text-2xl">
        <li class="font-bold">Regulace senzomotorická (dinosaurus)</li>
        <li class="font-bold">Regulace vztahem (savec)</li>
        <li class="font-bold">Regulace rozumem (člověk)</li>
      </ul>

      <h3>Jak regulovat nervozitu</h3>
      <ol class="list-decimal ml-6">
        <li>
          <b> Tělem (plazí mozek) </b>
          <ul class="list-[circle] ml-6">
            <li>Pomáhá pohyb, dechová cvičení, hudba, vůně, dotek, sauna.</li>
            <li>Typicky: podupávání nohou, hraní si s propiskou, procházka.</li>
          </ul>
        </li>
        <li>
          <b> Vztahem (savčí mozek) </b>
          <ul class="list-[circle] ml-6">
            <li>Pomáhá blízkost druhých, sdílení, úsměv, pocit bezpečí.</li>
            <li>„Sdílená radost je dvojnásobná, sdílená bolest poloviční.“</li>
          </ul>
        </li>
        <li>
          <b> Rozumem (lidský mozek) </b>
          <ul class="list-[circle] ml-6">
            <li>Pomáhá vnitřní dialog, pojmenování emocí, plánování.</li>
            <li>Např. říct si: „Jsem nervózní, ale zvládnu to.“</li>
          </ul>
        </li>
      </ol>

      <Highlight
        >Rychlou a jednoduchou strategií, jak si pomoci v situaci, kdy nás zahltí nějaká emoce nebo
        nepříjemný stav, je tuto emoci nebo stav pojmenovat. Tím, že je pojmenujeme, angažujeme
        funkce kortexu a je pro nás snazší je dostat pod kontrolu. Tuto techniku je dobré použít i v
        situaci, kdy vstupujeme s nějakou nepohodou do učebny. Je dobré si předtím, než vezmeme za
        kliku, říct, jak se cítíme – frustrovaně, vyčerpaně, naštvaně, cítíme strach,
        nechuť…</Highlight
      >
      <h3>Co nefunguje…</h3>
      <ul class="list-disc">
        <li>Vyhýbat se problémům.</li>
        <li>Tlumení stresu alkoholem, sladkostmi či bezhlavým sledováním TV.</li>
        <li>Hledat u druhých jen potvrzení, místo reálné pomoci.</li>
      </ul>

      <section aria-labelledby="well-being-source" class="my-8">
        <h2 id="well-being-source" class="mt-0">Zdroj</h2>
        <ul class="grid gap-4 md:grid-cols-2">
          <li>
            <SupplementaryLinkCard
              href="https://www.wellbeingveskole.cz"
              title="Wellbeing ve škole"
              description="Články a videa o tom, jak podpořit duševní pohodu dětí a mladých lidí ve škole."
              source="Partnerství pro vzdělávání 2030+"
            />
          </li>
        </ul>
        <p class="mt-3 text-sm text-gray-700">
          1 - Felcmanová, L. (2023). Wellbeing ve škole. Jak na pozitivní přístup k učení a k životu.
          Partnerství pro vzdělávání 2030+ Praha.
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
h3 {
  @apply text-social-600 font-semibold text-2xl;
}
</style>
