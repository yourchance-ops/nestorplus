<script setup lang="ts">
import { faDownload } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ref } from 'vue'

const props = defineProps<{
  name: string
  color: string
  path: string
}>()

const colors = ref(`bg-${props.color}-100 text-${props.color}-600`)
const border = ref(`border border-${props.color}-200`)
</script>

<template>
  <a
    target="_blank"
    :href="path"
    :class="['my-2 w-full py-4 px-6 flex rounded-xl', border, colors]"
  >
    <div class="flex flex-col grow">
      <div :class="['text-xl font-semibold mb-2', colors]">{{ name }}</div>
    </div>
    <div class="self-center">
      <FontAwesomeIcon :class="colors" :icon="faDownload" size="xl" />
    </div>
  </a>
</template>
