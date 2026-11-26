<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import { ref, computed } from 'vue'
import { faArrowCircleLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { getCategoryFromPath, getColor } from '@/models/models.ts'
import SponsorLogos from '@/pages/SponsorLogos.vue'
import NestorFooter from '@/views/NestorFooter.vue'
import Navbar from '@/components/Navbar.vue'

const router = useRouter()
const mobileMenu = ref(false)

const isInSubcategoryOrPage = computed(() => {
  const path = router.currentRoute.value.path
  const segments = path.split('/').filter((s) => s.length > 0)

  if (segments.includes('nas-tym')) return false
  if (segments.includes('vystupy')) return false
  if (segments.includes('pexeso')) return false
  return segments.length >= 2
})

const goBack = () => {
  const path = router.currentRoute.value.path
  const segments = path.split('/').filter((s) => s.length > 0)
  if (segments.length >= 2) {
    router.push(`/${segments.slice(0, -1).join('/')}`)
  }
}

const parentTarget = computed(() => {
  const path = router.currentRoute.value.path
  const segments = path.split('/').filter((s) => s.length > 0)
  if (segments.length < 2) return null
  return `/${segments.slice(0, -1).join('/')}`
})

const parentLabel = computed(() => {
  const target = parentTarget.value
  if (!target) return 'Back'
  const resolved = router.resolve(target)
  return (resolved.meta?.title as string | undefined) ?? resolved.name?.toString() ?? target
})

const categorySlug = computed(() => getCategoryFromPath(router.currentRoute.value.path))

const colorText = computed(() => getColor('text', '50', categorySlug.value))
const colorBg = computed(() => getColor('bg', '500', categorySlug.value))
const colorHoverBg = computed(() => getColor('hover:bg', '600', categorySlug.value))
const colorBorder = computed(() => getColor('border', '600', categorySlug.value))

const scrollToElement = (elementId: string) => {
  if (!elementId || elementId === '#') {
    return
  }
  const element = document.querySelector(elementId)
  const headerOffset = (document.querySelector('header')?.offsetHeight || 60) + 20
  const elementPosition = element?.getBoundingClientRect().top ?? 0
  const offsetPosition = elementPosition + window.scrollY - headerOffset

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  })
}

const goToPageOrAnchor = (routeName: string, anchor: string) => {
  mobileMenu.value = false
  if (router.currentRoute.value.name === routeName) {
    if (['#', '', ' '].includes(anchor.trim())) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    } else {
      scrollToElement(anchor)
      router.push({ name: routeName, hash: anchor, force: true })
    }
  } else {
    router.push({ name: routeName, hash: anchor, force: true }).then(() => {
      setTimeout(() => scrollToElement(anchor), 100)
    })
  }
}
</script>

<template>
  <header
    class="z-30 h-20 w-full top-0 flex items-center justify-between gap-2 bg-white border-b px-3 py-3 2xl:px-16 print:hidden"
  >
    <img
      alt="Nestor+ logo"
      title="Domovská stránka"
      class="hidden cursor-pointer flex-shrink-0 xl:block mr-2 2xl:mr-8 h-16"
      src="@/assets/NestorNarrow.svg"
      @click="goToPageOrAnchor('Home', '#')"
    />
    <img
      alt="Nestor+ logo"
      title="Domovská stránka"
      class="block cursor-pointer xl:hidden text-white h-full flex-shrink-0 -scale-x-100"
      src="@/assets/NestorOnlyBird.svg"
      @click="goToPageOrAnchor('Home', '#')"
    />
    <img
      src="@/assets/logo_TACR_zakl_inv.png"
      class="block h-full flex-shrink-0"
      alt="Logo TAČR"
    />
  </header>
  <Navbar class="shadow-sm" />
  <main class="py-4">
    <RouterView />
    <div
      v-if="isInSubcategoryOrPage"
      class="w-full flex justify-center lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4 mt-6"
    >
      <button
        @click="goBack"
        :class="[colorBg, colorText, colorBorder, colorHoverBg]"
        class="flex shadow-md items-center gap-2 px-4 border py-2 rounded-lg transition-colors"
      >
        <FontAwesomeIcon :icon="faArrowCircleLeft" />
        <span class="font-semibold my-auto">Zpět na {{ parentLabel }}</span>
      </button>
    </div>
    <SponsorLogos class="mt-4" />
    <NestorFooter />
  </main>
</template>

<style scoped>
body {
  font-family: 'Poppins', sans-serif;
  /*overscroll-behavior-y: contain !important;*/
}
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
