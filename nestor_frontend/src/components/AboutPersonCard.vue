<script setup lang="ts">
import { faChevronDown, faChevronUp, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ref } from 'vue'

const props = defineProps<{
  name: string
  email?: string
  photo: string
}>()

const open = ref(false)

function toggle() {
  open.value = !open.value
}
</script>

<template>
  <div class="my-2 bg-primary-50/80 border border-primary-100 w-full rounded-3xl overflow-hidden">
    <div @click="toggle" class="card-grid">
      <img
        :class="{
          '!rounded-br-xl !rounded-bl-none !rounded-tr-none': open,
          '!rounded-r-none': !open,
        }"
        :src="photo"
        alt="A photo of a person"
        width="192"
        height="192"
        class="size-fit"
      />
      <div class="text-xl font-semibold select-none text-primary-600">{{ props.name }}</div>
      <div class="flex">
        <div v-if="email">
          <FontAwesomeIcon :icon="faEnvelope" size="lg" class="mr-2"></FontAwesomeIcon>
          <a class="text-xl font-semibold" :href="'mailto:' + email">{{ email }}</a>
        </div>
      </div>
      <div>
        <FontAwesomeIcon
          class="mr-4"
          :icon="open ? faChevronUp : faChevronDown"
          size="lg"
        ></FontAwesomeIcon>
      </div>
    </div>
    <div v-if="open" class="markdown p-4">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.card-grid {
  display: grid;
  grid-template-columns: 1fr 2fr 2fr 60px;
  cursor: pointer;

  & div {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
