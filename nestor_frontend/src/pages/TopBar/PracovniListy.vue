<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import WorksheetCard from '@/components/WorksheetCard.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Ke stažení', to: '/pracovni-listy' },
        ]"
        class="mb-4"
      />
      <div class="flex flex-col w-full gap-2">
        <h1 class="text-3xl font-semibold mb-4">Ke stažení</h1>
        <h2 class="text-2xl font-semibold text-primary-650 mb-1 mt-4">
          {{ getCategoryDisplayName(NestorCategories.HEALTH) }}
        </h2>
        <WorksheetCard
          name="Jak docílit spokojených nohou"
          path="pracovni-listy-soubory/Jak docílit spokojených nohou.pdf"
          color="health"
        />
        <WorksheetCard
          name="Jak poznat mrtvici"
          path="pracovni-listy-soubory/Jak poznat mrtvici.jpg"
          color="health"
        />
        <WorksheetCard
          name="Prevence nádorových onemocnění"
          path="pracovni-listy-soubory/Prevence_nádorových onemocnění.pdf"
          color="health"
        />
        <h3 class="text-xl font-semibold text-primary-650 mb-1 mt-4">Pohyb</h3>
        <WorksheetCard
          name="Prevence pádů v nemocnici"
          path="pracovni-listy-soubory/pohyb/Prevence pádů v nemocnici.pdf"
          color="health"
        />
        <WorksheetCard
          name="Užívám léky, které mohou způsobit pád"
          path="pracovni-listy-soubory/pohyb/Užívám léky které mohou zpusobit pád.pdf"
          color="health"
        />
        <h3 class="text-xl font-semibold text-primary-650 mb-1 mt-4">Výživa</h3>
        <WorksheetCard
          name="Zdravá třináctka pro lidi starší 70 let"
          path="pracovni-listy-soubory/vyziva/Zdrava 13.pdf"
          color="health"
        />
        <h2 class="text-2xl font-semibold text-primary-650 mb-1 mt-4">
          {{ getCategoryDisplayName(NestorCategories.DIGITAL) }}
        </h2>
        <WorksheetCard
          name="Ověřte, než uvěříte"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_01_Overte.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Ať technika slouží vám"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_02_Technika.pdf"
          color="digital"
        />
        <WorksheetCard
          name="I na dálku jednejte slušně"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_03_Slusne.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Co není vaše, není vaše"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_04_Cizi.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Nebuďte jen divák"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_05_Divak.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Mějte zálohu a plán B"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_06_Zaloha.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Předávejte, co umíte"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_07_Predavejte.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Spor nechte vychladnout"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_08_Spor.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Nesrovnávejte se s výkladní skříní"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_09_Vykladni_skrin.pdf"
          color="digital"
        />
        <WorksheetCard
          name="Buďte sami sebou"
          path="pracovni-listy-soubory/digitalni/NESTOR_List_10_Sami_sebou.pdf"
          color="digital"
        />
      </div>
    </div>
  </div>
</template>
