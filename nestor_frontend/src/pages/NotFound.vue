<script setup lang="ts">
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed } from 'vue'
import router from '@/router'
import NotFoundImage from '@/assets/Page404.svg'

const isInSubcategoryOrPage = computed(() => {
  const path = router.currentRoute.value.path
  const segments = path.split('/').filter((s) => s.length > 0)

  if (segments.includes('nas-tym')) return false
  if (segments.includes('vystupy')) return false
  if (segments.includes('pexeso')) return false
  return segments.length >= 2
})
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Neznámá stránka', to: '/' },
        ]"
        class="mb-4"
      />
      <div class="flex flex-col w-full gap-2 text-center">
        <img :src="NotFoundImage" alt="404 Not Found" class="mx-auto h-80" />
        <h1 class="mt-0">404 - Stránka Nenalezena</h1>
        <p>
          Papoušek se někde ztratil.
          <span v-if="isInSubcategoryOrPage">Přejete si vrátit se zpět?</span
          ><span v-else>Přejete si vrátit se na domovskou stránku?</span>
        </p>
        <div
          v-if="!isInSubcategoryOrPage"
          class="w-full flex justify-center lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 mt-6"
        >
          <router-link
            :to="'/'"
            class="flex bg-primary-400 border-primary-200 hover:bg-primary-600 items-center gap-2 px-4 border py-2 rounded-lg transition-colors"
          >
            <FontAwesomeIcon class="text-white" :icon="faHome" />
            <span class="font-semibold text-white my-auto">Domů</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
