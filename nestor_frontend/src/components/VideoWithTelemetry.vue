<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { faPlay } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { telemetryService } from '@/services/telemetryService'

const props = defineProps<{
  src: string
  subtitles?: {
    src: string
    language: string
    label: string
  }
  telemetryEventStart?: string
  telemetryEventPause?: string
  telemetryEventEnd?: string
  telemetryEventSeek?: string
  videoId?: string
}>()

const emit = defineEmits(['play', 'pause', 'ended', 'seek'])

const route = useRoute()
const showProjectDisclaimer = computed(() =>
  route.matched.some(
    ({ path }) => /^\/(?:zdravotni|socialni)(?:\/|$)/.test(path) || path === '/nas-tym/ledax',
  ),
)

const videoRef = ref<HTMLVideoElement | null>(null)
const videoId = ref<string>(props.videoId || props.src) // Fallback to src if no videoId provided

const startEventName = props.telemetryEventStart || 'videoPlay'
const pauseEventName = props.telemetryEventPause || 'videoPause'
const endEventName = props.telemetryEventEnd || 'videoEnd'
const seekingEventName = props.telemetryEventSeek || 'videoSeek'

const hasStarted = ref(false)

const handleClick = () => {
  if (!videoRef.value) return
  if (videoRef.value.paused) {
    videoRef.value.play()
  } else {
    videoRef.value.pause()
  }
}

const handlePlay = () => {
  hasStarted.value = true
  if (videoRef.value) {
    telemetryService.sendEvent(startEventName, {
      videoName: videoId.value,
      videoTimestamp: videoRef.value.currentTime,
    })
  }
  emit('play')
}

const handlePause = () => {
  if (videoRef.value) {
    telemetryService.sendEvent(pauseEventName, {
      videoName: videoId.value,
      videoTimestamp: videoRef.value.currentTime,
    })
  }
  emit('pause')
}

const handleEnded = () => {
  if (videoRef.value) {
    telemetryService.sendEvent(endEventName, {
      videoName: videoId.value,
    })
  }
  emit('ended')
}

const handleSeeking = () => {
  if (videoRef.value) {
    telemetryService.sendEvent(seekingEventName, {
      videoName: videoId.value,
      videoTimestamp: videoRef.value.currentTime,
    })
  }
  emit('seek')
}

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.addEventListener('play', handlePlay)
    videoRef.value.addEventListener('pause', handlePause)
    videoRef.value.addEventListener('ended', handleEnded)
    videoRef.value.addEventListener('seeking', handleSeeking)
  }
})

onBeforeUnmount(() => {
  if (videoRef.value) {
    videoRef.value.removeEventListener('play', handlePlay)
    videoRef.value.removeEventListener('pause', handlePause)
    videoRef.value.removeEventListener('ended', handleEnded)
    videoRef.value.removeEventListener('seeking', handleSeeking)
  }
})
</script>

<template>
  <figure>
    <div class="relative cursor-pointer" @click="!hasStarted && handleClick()">
      <!-- Reveal native controls after the first play to avoid duplicate browser play overlays. -->
      <video
        ref="videoRef"
        :crossorigin="subtitles ? 'anonymous' : undefined"
        :src="src"
        type="video/mp4"
        :controls="hasStarted"
        class="w-full"
      >
        <track
          v-if="subtitles"
          :src="subtitles.src"
          kind="subtitles"
          :srclang="subtitles.language"
          :label="subtitles.label"
          default
        />
      </video>
      <button
        v-if="!hasStarted"
        type="button"
        class="absolute left-1/2 top-1/2 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-xl text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        @click.stop="handleClick"
      >
        <span
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black/80 shadow-lg sm:h-16 sm:w-16"
        >
          <FontAwesomeIcon :icon="faPlay" class="ml-1 text-xl sm:text-2xl" aria-hidden="true" />
        </span>
        <span class="rounded-xl bg-black/80 px-4 py-2 text-center text-xl font-semibold shadow-lg">
          Klikněte na video pro spuštění přehrávání
        </span>
      </button>
    </div>
    <figcaption v-if="showProjectDisclaimer" class="mt-2 text-sm text-gray-700">Výsledek
      TQ01000591-V2 projektu TA ČR SIGMA „Podpora a rozvoj finanční, digitální, sociální a zdravotní
      gramotnosti u populace 65+“. Formální náležitosti výsledku druhu A (MER-12) potvrzeny vyjádřením
      právního útvaru JU ze dne 4. 11. 2026. © Jihočeská univerzita v Českých Budějovicích.</figcaption>
  </figure>
</template>
