<script setup lang="ts">
defineProps<{ username: string | null }>()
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
    <div class="block min-w-0 flex-1 p-8 pt-0 lg:p-0">
      <h1 class="mt-0 break-words">Vítejte v Nestor+{{ username ? `, ${username}` : '' }}</h1>
      <p>
        Projekt <b>NESTOR+</b> pomáhá lidem ve věku <b>65 let a více</b> lépe se orientovat v
        dnešním světě plném technologií, financí a informací o zdraví. Chceme, aby se senioři cítili
        jistěji při používání digitálních zařízení, rozuměli svým financím, dokázali lépe pečovat o
        své zdraví a posilovali i své sociální vazby.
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
