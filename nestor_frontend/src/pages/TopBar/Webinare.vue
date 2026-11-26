<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Webináře', to: '/webinare' },
        ]"
        class="mb-4"
      />
      <div class="markdown flex flex-col w-full gap-2">
        <h1>Webináře</h1>
        <p>Zde se musíme dohodnout jak se budou zobrazovat webináře.</p>
      </div>
    </div>
  </div>
</template>
