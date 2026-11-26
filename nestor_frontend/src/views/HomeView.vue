<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import NestorFooter from '@/views/NestorFooter.vue'
import SponsorLogos from '@/pages/SponsorLogos.vue'
import Navbar from '@/components/Navbar.vue'

const router = useRouter()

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
    class="bg-white z-30 h-28 w-full top-0 flex justify-center bg-white-500 px-3 py-4 2xl:px-16 print:hidden border-b"
  >
    <img
      alt="Nestor+ logo"
      class="flex-shrink-0 xl:block mr-2 2xl:mr-8 h-20"
      src="@/assets/NestorNarrow.svg"
      @click="goToPageOrAnchor('Home', '#')"
    />
  </header>
  <Navbar />
  <main>
    <RouterView />
    <SponsorLogos />
    <NestorFooter />
  </main>
</template>
