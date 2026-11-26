<script setup lang="ts">
import { ref, watch } from 'vue'

const emit = defineEmits(['click'])
const props = defineProps<{
  letter: string
  text: string
  flipped: boolean
  correct: boolean
}>()

watch(props, (newProps) => {
  if (newProps.flipped) {
    const backFaceEl = ref<HTMLElement | null>(null)
    if (backFaceEl.value) {
      backFaceEl.value.style.height = '100%'
    }
  }
})
</script>

<template>
  <div
    @click="emit('click')"
    :class="{ flipped: flipped }"
    class="alphabet-card cursor-pointer aspect-square"
  >
    <div class="card-viewport">
      <div class="card-inner">
        <img
          :class="{
            'bg-gradient-to-br from-primary-50 via-primary-100 to-primary-200 border-primary-300':
              !flipped,
          }"
          class="shadow-md border rounded-lg card-face card-front p-3"
          src="@/assets/NestorBirdPlus.svg"
          alt="Logo projektu Nestor"
        />
        <div
          :class="{
            'correct cursor-default !text-green-50': correct && flipped,
            'bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 border-gray-300 cursor-default':
              !correct && flipped,
          }"
          class="shadow-md border rounded-lg card-face card-back h-full p-3"
          ref="backFaceEl"
        >
          <div class="flex flex-col justify-around m-auto min-w-0" :aria-hidden="!flipped">
            <div v-if="letter" class="text-center font-bold text-4xl">{{ letter }}</div>
            <div class="text-center font-semibold text-lg break-words">{{ text }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.alphabet-card {
  @apply transition-all duration-200;
  perspective: 5cm;
}

.card-viewport {
  position: relative;
  transition: height 200ms ease;
  height: 100%;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.5s ease;
}

.alphabet-card.flipped .card-inner {
  transform: rotateY(180deg);
}

.card-face {
  /* front will be relative (default), back will be absolute to overlap */
  display: flex;
  justify-content: start;
  flex-direction: column;
  width: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  min-height: 100%;

  & a {
    text-decoration-line: underline;
  }
}

.card-front {
  position: relative;
  transform: rotateY(0deg);
}

.card-back {
  position: absolute;
  inset: 0;
  transform: rotateY(180deg);
}
</style>
