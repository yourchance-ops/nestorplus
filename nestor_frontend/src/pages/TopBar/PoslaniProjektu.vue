<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Poslání projektu', to: '/poslani-projektu' },
        ]"
        class="mb-4"
      />
      <div class="markdown flex flex-col w-full gap-2">
        <h1>Poslání projektu</h1>
        <div class="flex flex-wrap">
          <div class="w-full md:w-1/3">
            <img src="@/assets/NestorBirdPlus.svg" alt="Ilustrace ptáka Nestor" />
          </div>
          <div class="w-full md:w-2/3">
            <p>
              <span class="text-xl font-semibold"
                >Projekt „Podpora a rozvoj finanční, digitální, sociální a zdravotní gramotnosti u
                populace 65+ (reg. číslo TQ01000591)“</span
              >
              Poskytovatel podpory: Technologická agentura ČR<br />
              Délka projektu: 9/2023 - 11/2026
            </p>
            <p>
              Projekt <b>NESTOR+</b> pomáhá lidem ve věku <b>65 let a více</b> lépe se orientovat v
              dnešním světě plném technologií, financí a informací o zdraví. Chceme, aby se senioři
              cítili jistěji při používání digitálních zařízení, rozuměli svým financím, dokázali
              lépe pečovat o své zdraví a posilovali i své sociální vazby.
            </p>
            <p>
              Na začátku projektu jsme uskutečnili <b>sociologický výzkum</b> v
              <b>jihočeském regionu</b>, který nám ukázal, jak na tom starší lidé skutečně jsou –
              jaké mají znalosti, dovednosti a potřeby. Na základě těchto zjištění jsme vytvořili
              <b>vzdělávací aplikaci NESTOR+</b>, která je seniorům „šitá na míru“.
            </p>
            <p>
              Nabízíme jednoduché ovládání, zajímavé audiovizuální materiály a obsah přizpůsobený
              různým životním situacím mužům a ženám zvlášť.
            </p>
            <p>
              Cílem je, aby si každý uživatel díky projektu odnesl větší
              <b>sebejistotu, nezávislost a chuť učit se novým věcem.</b> Výsledkem je i
              <b
                >doporučení, jak dál rozvíjet finanční, digitální, zdravotní a sociální gramotnost
                seniorů</b
              >
              v České republice.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
