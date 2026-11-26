<script setup lang="ts">
import NestorFooter from '@/views/NestorFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <main class="w-full max-w-xl mx-auto px-4 py-8 flex-1">
      <img
        src="@/assets/NestorBirdPlus.svg"
        class="block h-32 mx-auto mb-6"
        alt="NESTOR+"
      />
      <section class="bg-white border border-gray-200 rounded-3xl shadow-md p-6 md:p-8">
        <slot />
      </section>
    </main>
    <NestorFooter />
  </div>
</template>
