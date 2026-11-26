<script setup lang="ts">
import { AlphabetCard, getColor } from '@/models/models.ts'
import { vueMarkdownOptions } from '@/settings.ts'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { faHandPointer } from '@fortawesome/free-solid-svg-icons'

const props = defineProps<{
  model: AlphabetCard
}>()

const flipped = ref(false)
const isTransitioning = ref(false)
const colors = ref(
  `bg-gradient-to-br ${getColor('from', '50', props.model.category)} ${getColor('via', '100', props.model.category)} ${getColor('to', '200', props.model.category)}`,
)
const borderColor = ref(`${getColor('border', '300', props.model.category)}`)
const borderColorLight = ref(`${getColor('border', '200', props.model.category)}`)
const helpTextColor = ref(`${getColor('text', '600', props.model.category)}`)

const TRANSITION_MS = 500

const cardViewportEl = ref<HTMLElement | null>(null)
const frontFaceEl = ref<HTMLElement | null>(null)
const backFaceEl = ref<HTMLElement | null>(null)
const viewportHeight = ref<number>(0)
let ro: ResizeObserver | null = null

const measureHeights = () => {
  const f = frontFaceEl.value as HTMLElement | null
  const b = backFaceEl.value as HTMLElement | null
  if (!f || !b) return
  // Measure front normally
  const frontH = f.offsetHeight || f.scrollHeight || 0
  // For the back (absolutely positioned), temporarily remove it from abs flow to get intrinsic height
  const prevPos = b.style.position
  const prevInset = b.style.inset
  const prevVisibility = b.style.visibility
  const prevTransform = b.style.transform
  const prevFDisplay = f.style.display
  b.style.position = 'static'
  b.style.inset = 'auto'
  b.style.visibility = 'hidden'
  b.style.transform = 'none'
  f.style.display = 'none'
  // Force reflow
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  b.offsetHeight
  const backH = b.offsetHeight || b.scrollHeight || 0
  // Restore styles
  b.style.position = prevPos
  b.style.inset = prevInset
  b.style.visibility = prevVisibility
  b.style.transform = prevTransform
  f.style.display = prevFDisplay
  const maxH = Math.max(frontH, backH)
  if (flipped.value) {
    viewportHeight.value = backH
  } else {
    viewportHeight.value = frontH
  }
  if (maxH) {
    console.log(`Max height: ${maxH}`)
    viewportHeight.value = maxH
  }
}

onMounted(async () => {
  await nextTick()
  measureHeights()
  // Observe both faces for content/width changes (markdown render, responsive wraps)
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => {
      measureHeights()
    })
    if (frontFaceEl.value) ro.observe(frontFaceEl.value)
    if (backFaceEl.value) ro.observe(backFaceEl.value)
  }
  window.addEventListener('resize', measureHeights)
})

onBeforeUnmount(() => {
  if (ro) {
    ro.disconnect()
    ro = null
  }
  //window.removeEventListener('resize', measureHeights)
})

const flipCard = async () => {
  if (isTransitioning.value) return
  if (!props.model.backDescription) return

  flipped.value = !flipped.value
  //if (flipped.value)
  {
    measureHeights()
  }
  isTransitioning.value = true
  setTimeout(async () => {
    measureHeights()
  }, TRANSITION_MS / 2)
  await nextTick()
  setTimeout(async () => {
    isTransitioning.value = false
    await nextTick()
    measureHeights()
  }, TRANSITION_MS)
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    flipCard()
  }
}
</script>

<template>
  <div
    class="alphabet-card cursor-pointer"
    :class="[
      { flipped: flipped, 'pointer-events-none': isTransitioning || !model.backDescription },
    ]"
    role="button"
    tabindex="0"
    :aria-label="'Karta: ' + model.title"
    :aria-pressed="flipped"
    @click="flipCard"
    @keydown="onKey"
  >
    <div
      class="card-viewport rounded-lg w-full"
      :style="{ minHeight: viewportHeight ? viewportHeight + 'px !important' : undefined }"
      ref="cardViewportEl"
    >
      <div class="card-inner rounded-lg">
        <!-- FRONT FACE -->
        <div
          ref="frontFaceEl"
          class="card-face bg-white card-front shadow-md border rounded-3xl p-4 pb-1 flex flex-col justify-between w-full"
          :class="[colors, borderColor]"
        >
          <h3 class="text-lg font-bold mt-0 mb-2">
            <font-awesome-icon
              v-if="model.fontAwesomeIcon"
              :icon="model.fontAwesomeIcon"
            ></font-awesome-icon>
            {{ model.title }}
          </h3>
          <p class="text-sm mb-2">{{ model.description }}</p>
          <p
            v-if="model.backDescription"
            class="text-sm mt-auto font-semibold"
            :class="helpTextColor"
          >
            <font-awesome-icon :icon="faHandPointer"></font-awesome-icon>
            Klikni pro otočení karty
          </p>
        </div>
        <!-- BACK FACE -->
        <div
          v-if="model.backDescription"
          ref="backFaceEl"
          class="card-face card-back shadow-md border-4 rounded-3xl p-4 pb-1 flex flex-col justify-between w-full"
          :class="[borderColorLight]"
        >
          <h3 class="text-lg font-bold mt-0 mb-2">
            <font-awesome-icon
              v-if="model.fontAwesomeIcon"
              :icon="model.fontAwesomeIcon"
            ></font-awesome-icon>
            {{ model.title }}
          </h3>
          <vue-markdown
            class="text-sm mb-2"
            :source="model.backDescription"
            :options="vueMarkdownOptions"
          />
          <p class="text-sm mt-auto font-semibold" :class="helpTextColor">
            <font-awesome-icon :icon="faHandPointer"></font-awesome-icon>
            Klikni pro otočení karty
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.alphabet-card {
  @apply transition-all duration-200;
  perspective: 1000px;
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

/* Optional: reduce motion support */
@media (prefers-reduced-motion: reduce) {
  .card-inner {
    transition: none;
  }
}
</style>
