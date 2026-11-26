<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/stores/main'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import AlphabetCategory from '@/components/AlphabetCategory.vue'
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'
const mainStore = useMainStore()
const { alphabetCategories } = storeToRefs(mainStore)

const activeLetter = ref<string | null>(null)
let observer: IntersectionObserver | null = null

// Mobile scrub state
const railEl = ref<HTMLElement | null>(null)
const isScrubbing = ref(false)
const scrubLetter = ref<string | null>(null)
const scrubClientY = ref(0)
let rafId: number | null = null
let lastAppliedLetter: string | null = null
const _window = ref(window)
function lettersList(): string[] {
  return alphabetCategories.value?.map((c) => c.letter) ?? []
}

function scrollToLetter(letter: string) {
  const el = document.getElementById(letter)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // update hash without causing jump
    history.replaceState(null, '', `#${letter}`)
  }
}

function setupObserver() {
  // cleanup previous
  if (observer) {
    observer.disconnect()
    observer = null
  }
  const letters = lettersList()
  if (!letters.length) return

  observer = new IntersectionObserver(
    (entries) => {
      // find the entry closest to top that is intersecting or just above
      let best: { letter: string; top: number } | null = null
      for (const entry of entries) {
        const id = entry.target.getAttribute('id') || ''
        const top = entry.boundingClientRect.top
        // Prefer elements near the top of viewport (>= 0). If none, take the highest (closest to 0) negative top.
        if (best === null) {
          best = { letter: id, top }
        } else {
          const bestIsAbove = best.top < 0
          const currIsAbove = top < 0
          if (!currIsAbove && bestIsAbove) {
            // current is in or below top area while best is above
            best = { letter: id, top }
          } else if (currIsAbove === bestIsAbove && Math.abs(top) < Math.abs(best.top)) {
            best = { letter: id, top }
          }
        }
      }
      if (best && best.letter !== activeLetter.value) {
        activeLetter.value = best.letter
      }
    },
    {
      root: null,
      threshold: [0, 0.01, 0.1],
      rootMargin: '-20% 0px -70% 0px',
    },
  )

  // Observe each category section
  nextTick(() => {
    letters.forEach((letter) => {
      const el = document.getElementById(letter)
      if (el) observer!.observe(el)
    })
  })
}

function onScrollFallback() {
  // Fallback in case IO misses updates; check the closest section to the top
  const letters = lettersList()
  let best: { letter: string; top: number } | undefined
  letters.forEach((letter) => {
    const el = document.getElementById(letter)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const top = rect.top
    if (best === undefined) best = { letter, top }
    else {
      const bestIsAbove = best.top < 0
      const currIsAbove = top < 0
      if (!currIsAbove && bestIsAbove) best = { letter, top }
      else if (currIsAbove === bestIsAbove && Math.abs(top) < Math.abs(best.top))
        best = { letter, top }
    }
  })
  if (best && best.letter !== activeLetter.value) activeLetter.value = best.letter
}

// Map a clientY to nearest letter based on rail bounding box
function letterFromClientY(clientY: number): string | null {
  const el = railEl.value
  const letters = lettersList()
  if (!el || !letters.length) return null
  const rect = el.getBoundingClientRect()
  const y = Math.min(Math.max(clientY - rect.top, 0), rect.height)
  const slice = rect.height / letters.length
  const idx = Math.min(letters.length - 1, Math.max(0, Math.floor(y / (slice || 1))))
  return letters[idx] || null
}

function applyScrubLetter(letter: string | null) {
  if (!letter) return
  // avoid excessive scrolls
  if (letter === lastAppliedLetter) return
  lastAppliedLetter = letter
  activeLetter.value = letter
  scrollToLetter(letter)
}

function startScrub(e: TouchEvent) {
  if (!lettersList().length) return
  isScrubbing.value = true
  lastAppliedLetter = null
  const touch = e.touches[0]
  scrubClientY.value = touch?.clientY ?? 0
  scrubLetter.value = letterFromClientY(touch?.clientY ?? 0)
  applyScrubLetter(scrubLetter.value)
}

function moveScrub(e: TouchEvent) {
  if (!isScrubbing.value) return
  const touch = e.touches[0]
  scrubClientY.value = touch?.clientY ?? 0
  const next = letterFromClientY(touch?.clientY ?? 0)
  scrubLetter.value = next
  if (rafId) cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => applyScrubLetter(next))
}

function endScrub() {
  isScrubbing.value = false
  scrubLetter.value = null
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

let scrollHandler: (() => void) | null = null
onMounted(() => {
  _window.value = window
  setupObserver()
  scrollHandler = () => onScrollFallback()
  window.addEventListener('scroll', scrollHandler, { passive: true })

  // If there is a hash in URL, smooth scroll to it after mount
  const hash = decodeURIComponent(location.hash.replace('#', ''))
  if (hash) {
    setTimeout(() => scrollToLetter(hash), 50)
  }
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
})

watch(alphabetCategories, () => {
  nextTick(() => setupObserver())
})
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-8xl mx-auto px-4">
      <breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Abeceda', to: '#' },
        ]"
        class="mb-4"
      ></breadcrumbs>
      <h1>Pexeso kvíz</h1>
      <p>
        Procvičte si své znalosti! S každou dvojící v pexesu se vám zobrazí kvízová otázka týkající
        se daných pojmů, zvládnete odpovědět na všechny otázky?
      </p>
      <div class="flex gap-2">
        <RouterLink
          to="/abeceda/pexeso"
          class="inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium transition-colors bg-digital-500 text-white hover:brightness-95"
          >Spustit pexeso</RouterLink
        >
      </div>
      <hr class="my-4" />
      <h1>Abeceda</h1>
      <p>
        Procvičte si své znalosti! Abecedně seřazené kartičky popisují důležité znalosti a
        dovednosti. Kliknutím na kartičku odhalíte užitečné tipy ke každému tématu.
      </p>
      <div class="flex flex-col w-full gap-2">
        <AlphabetCategory
          v-for="category in alphabetCategories"
          :key="category.letter"
          :id="category.letter"
          :model="category"
        ></AlphabetCategory>
      </div>
    </div>

    <nav
      aria-label="Alphabet navigation"
      class="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-30"
    >
      <ul
        class="flex flex-col items-center gap-1 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-0 max-h-[80vh] overflow-y-auto"
      >
        <li v-for="category in alphabetCategories" :key="category.letter">
          <button
            type="button"
            :aria-current="activeLetter === category.letter ? 'true' : 'false'"
            @click="scrollToLetter(category.letter)"
            class="w-8 h-8 flex items-center justify-center text-sm font-semibold rounded-md transition-colors"
            :class="
              activeLetter === category.letter
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-gray-700 hover:bg-gray-100'
            "
            :aria-label="`Přejít na ${category.letter}`"
          >
            {{ category.letter }}
          </button>
        </li>
      </ul>
    </nav>

    <!-- Mobile: touch-and-slide alphabet rail -->
    <nav
      aria-label="Alphabet navigation mobile"
      class="flex lg:hidden fixed right-1 top-1/2 -translate-y-1/2 z-30 select-none"
    >
      <div ref="railEl" class="relative h-[70vh] min-h-[240px] max-h-[80vh] w-8 flex items-center">
        <!-- Rail background -->
        <div
          class="absolute inset-y-0 right-0 w-8 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-md"
        ></div>

        <!-- Letters (visual only; we track touches on the container) -->
        <ul
          class="relative z-10 h-full w-full flex flex-col items-center justify-around py-2"
          @touchstart.prevent="startScrub"
          @touchmove.prevent="moveScrub"
          @touchend.prevent="endScrub"
          @touchcancel.prevent="endScrub"
        >
          <li
            v-for="category in alphabetCategories"
            :key="category.letter"
            class="h-6 flex items-center"
          >
            <button
              type="button"
              class="text-[11px] leading-none font-semibold px-1 py-0.5 rounded"
              :class="
                activeLetter === category.letter ? 'bg-primary-600 text-white' : 'text-gray-700'
              "
              @click="scrollToLetter(category.letter)"
            >
              {{ category.letter }}
            </button>
          </li>
        </ul>

        <!-- Floating preview bubble while scrubbing -->
        <div
          v-show="isScrubbing && scrubLetter"
          class="absolute -left-16 z-20"
          :style="{
            top: `calc(${Math.min(Math.max(scrubClientY, 80), _window.innerHeight - 80)}px - 8rem)`,
          }"
        >
          <div
            class="w-12 h-12 rounded-xl bg-primary-600 text-white shadow-lg flex items-center justify-center text-xl font-bold"
          >
            {{ scrubLetter }}
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<style scoped>
/* Enable smooth in-page anchor scrolling as a progressive enhancement */
html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
</style>
