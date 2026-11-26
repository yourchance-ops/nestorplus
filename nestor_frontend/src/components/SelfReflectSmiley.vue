<script setup lang="ts">
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faFaceSmileBeam,
  faFaceSmile,
  faFaceMeh,
  faFaceFrown,
  faFaceSadTear,
  faFaceSadCry,
} from '@fortawesome/free-solid-svg-icons'

const smileys = [faFaceSmileBeam, faFaceSmile, faFaceMeh, faFaceFrown, faFaceSadTear, faFaceSadCry]
const selectedIcon = ref(-1)
</script>

<template>
  <div class="flex items-center justify-center gap-4 border border-social-300 p-2">
    <FontAwesomeIcon
      v-for="(smiley, i) in smileys"
      :key="smiley.iconName"
      @click="() => (selectedIcon = i)"
      class="transition duration-100 ease-in-out hover:scale-[110%]"
      :class="selectedIcon == i ? 'text-green-500' : ''"
      :icon="smiley"
      size="4x"
    />
  </div>
</template>
