<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
</script>

<template>
  <div class="flex xl:p-8 flex-wrap xl:flex-col content-center xl:content-start xl:w-1/2">
    <div class="w-full px-8 py-0 mx-auto ms-0">
      <img
        src="@/assets/NestorOnlyBird.svg"
        class="block max-h-60 scale-x-[-1]"
        alt="Ilustrace ptáka Nestor"
      />
    </div>
    <div class="block flex-1 p-8 pt-0 lg:p-0">
      <h1 class="mt-0">Vítejte v Nestor+</h1>
      <p>
        Jméno NESTOR není zvoleno náhodně. Nestor byl v řecké mytologii proslulý jako jeden z
        nejstarších a nejmoudřejších řeckých hrdinů; jeho rady byly ceněny a ostatní mu naslouchali.
        Kea (Nestor notabilis), náš symbol, je mimořádně inteligentní novozélandský papoušek z rodu
        Nestor. Vyniká schopností učit se, řešit problémy a neobyčejnou zvídavostí.
      </p>
      <p>Přesně o tom NESTOR+ je.</p>
      <p>
        Tuto platformu jsme vytvořili proto, že jsme se více než čtyři sta lidí v Jihočeském kraji
        zeptali, v čem potřebují pomoc. Odpovědi nás vedly ke čtyřem oblastem:
        „{{ getCategoryDisplayName(NestorCategories.HEALTH) }}“,
        „{{ getCategoryDisplayName(NestorCategories.SOCIAL) }}“,
        „{{ getCategoryDisplayName(NestorCategories.FINANCE) }}“ a
        „{{ getCategoryDisplayName(NestorCategories.DIGITAL) }}“.
        Obsah platformy je výsledkem skutečného výzkumu — ne odhadu.
      </p>
      <p>
        Za projektem stojí Jihočeská univerzita v Českých Budějovicích a yourchance o.p.s. Projekt
        financuje Technologická agentura České republiky v programu SIGMA.
      </p>
    </div>
  </div>
</template>

<style scoped>
h1 {
  @apply text-2xl text-white font-bold mb-4;
}

p {
  @apply text-white mb-2;
}
</style>
