<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import VideoWithTelemetry from '@/components/VideoWithTelemetry.vue'
import domaciHospicovaPece from '@/assets/ledax/Domácí hospicová péče.mp4'
import terenniSocialniSluzby from '@/assets/ledax/Terénní sociální služby - krátká verze - v3 - bez úvodního loga i bez úvodního textu - Full HD.mp4'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Náš tým - Aplikační garant', to: '/nas-tym/ledax' },
        ]"
        class="mb-4"
      />
      <div class="markdown flex flex-col w-full gap-2">
        <h1>Aplikačním garantem projektu je společnost Ledax o.p.s. v Českých Budějovicích</h1>
        <div class="flex flex-col">
          <p>
            Ledax je česká nezisková organizace, která už od roku 2007 poskytuje sociální a
            zdravotní služby lidem, kteří potřebují podporu v každodenním životě – zejména seniorům,
            dlouhodobě nemocným a osobám se zdravotním postižením.
          </p>
          <p>
            Cílem organizace je pomáhat lidem zůstat co nejdéle ve svém přirozeném prostředí,
            zachovat si důstojnost, samostatnost a kvalitu života.
          </p>
          <p>
            Ledax působí na mnoha místech České republiky, kde nabízí široké spektrum služeb – od
            terénní a ambulantní péče až po pobytové sociální služby v našich domovech pro seniory.
          </p>
          <p>
            Zvláštní důraz klade na individuální přístup, profesionalitu pracovníků a respekt k
            jedinečnosti každého člověka.
          </p>
          <p>
            Součástí Ledaxu je také Domácí hospic Ledax, který poskytuje komplexní péči
            nevyléčitelně nemocným lidem v jejich domovech a podporuje jejich rodiny v náročném
            životním období.
          </p>
          <p>
            Vedle přímé péče se věnuje také vzdělávacím, výzkumným a inovačním aktivitám v oblasti
            sociálních služeb. Prostřednictvím projektů, jako je například NESTOR+, přináší nové
            přístupy a moderní technologie, které pomáhají seniorům lépe se orientovat ve
            společnosti a žít aktivní, naplněný život.
          </p>
        </div>
        <h2>Terénní sociální služby</h2>
        <VideoWithTelemetry
          :src="terenniSocialniSluzby"
          video-id="ledax-terenni-socialni-sluzby"
        />
        <h2>Domácí hospicová péče</h2>
        <VideoWithTelemetry :src="domaciHospicovaPece" video-id="ledax-domaci-hospicova-pece" />
      </div>
    </div>
  </div>
</template>
