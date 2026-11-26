<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import FileCard from '@/components/FileCard.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Publikační výstupy', to: '/vystupy/publikace' },
        ]"
        class="mb-4"
      />
      <div class="markdown flex flex-col w-full gap-2">
        <h1>Publikační výstupy</h1>
        <FileCard
          name="Vztah lékař - pacient v kontextu digitalizace a elektronizace zdravotnictví"
          authors="Bejvančická, P., Brabcová, I., Bártlová, S., Hellerová, V."
          additional-info="Praktický lékař. 2024, 104(1); 97-102"
          path="Příloha_Článek_1_2024.pdf"
        />
        <FileCard
          name="Health in the context of healthy aging among people aged 65+ in the South Bohemian region"
          authors="Hellerová, V., Bártlová, S., Brabcová, I., Bejvančická, P."
          additional-info="Kontakt, 2025, DOI: 10.32725/kont.2025.012"
          path="Příloha_Článek_2_2025.pdf"
        />
        <FileCard
          name="Health literacy of the Czech population concerning cancer prevention"
          authors="Farová, N., Hellerová, V."
          additional-info="J Nurs Soc Stud Public Health Rehabil, 3–4, 2025, DOI: 10.32725/jnss.2025.011"
          path="Příloha Článek 1 Farová a Hellerová – publikovaná verze.pdf"
        />
        <FileCard
          name="Health literacy and depression in seniors aged 65 and over"
          authors="Bártlová, S., Hellerová, V., Brabcová, I., Bejvančická, P., Vítečková, M., Procházka, M., Sissak, J."
          additional-info="Pielęgniarstwo XXI wieku, 2026, DOI: 10.12923/pielxxiw-2026-0007"
          path="Příloha članek 2_Bartlova_2026_TACR.pdf"
        />
        <FileCard
          name="Use of social services among older adults aged 65 and older in the South Bohemian Region: a quantitative cross-sectional study"
          authors="Tylichová, B., Brabcová, I., Hellerová, V., Bártlová, S., Michálková, H., Zeman, M., Dočekal, A."
          additional-info="J Nurs Soc Stud Public Health Rehabil, 1–2, 2026, DOI: 10.32725/jnss.2026.007"
          path="Příloha článek 3_Tylichova et al_2026.pdf"
        />
        <FileCard
          name="Sociální kompetence u generace 65+: empirická analýza a implikace pro celoživotní vzdělávání"
          authors="Procházka, M., Vítečková, M., Brabcová, I., Hellerová, V., Bártlová, S., Michálková, H., Šubrt, T., Sissak, J."
          additional-info="Lifelong Learning – celoživotní vzdělávání, 2026, 16(1), 87–109"
          path="Příloha článek 4_Prochazka_2026_TACR.pdf"
        />
        <FileCard
          name="Social predictors of depression in older adults – a cross-sectional study"
          authors="Brabcová, I., Hellerová, V., Bártlová, S., Michálková, H., Zeman, M., Dvořáčková, O., Vítečková, M., Procházka, M., Šubrt, T."
          additional-info="J Nurs Soc Stud Public Health Rehabil, 3–4, 2026, DOI: 10.32725/jnss.2026.018"
          path="Příloha článek 5_Brabcova_Jns_000065_fin-0001.pdf"
        />
      </div>
    </div>
  </div>
</template>
