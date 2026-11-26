<script setup lang="ts">
import { faDownload } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps<{
  name: string
  authors: string
  additionalInfo: string
  path: string
}>()
</script>

<template>
  <a
    target="_blank"
    :href="`/vystupy/${encodeURIComponent(path)}`"
    class="my-1 bg-primary-50 w-full py-4 px-6 rounded-3xl flex border border-primary-100"
  >
    <div class="flex flex-col grow">
      <div class="text-xl text-primary-700 font-semibold mb-1">{{ name }}</div>
      <div class="text-primary-850">{{ additionalInfo }}</div>
      <div class="text-gray-800 text-sm mt-2">{{ authors }}</div>
    </div>
    <div class="self-center">
      <FontAwesomeIcon :icon="faDownload" size="xl" />
    </div>
  </a>
</template>
