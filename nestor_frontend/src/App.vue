<script setup lang="ts">
import { RouterView } from 'vue-router'
import { telemetryService } from './services/telemetryService'

function telemetryNavigateCheck(event: PointerEvent) {
  if (!(event.target instanceof Element)) return

  const link = event.target.closest('a[href]')
  const href = link?.getAttribute('href') ?? ''
  if (/^https?:\/\//i.test(href)) {
    telemetryService.sendEvent('pageNavigationExternal', { url: href })
  }
}

document.removeEventListener('click', telemetryNavigateCheck)
document.addEventListener('click', telemetryNavigateCheck)
</script>

<template>
  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
