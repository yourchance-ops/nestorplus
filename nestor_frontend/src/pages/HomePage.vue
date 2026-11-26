<script setup lang="ts">
import { authService } from '@/services/auth'
import HomePageIntro from '@/pages/HomePage/HomePageIntro.vue'
import HomePageIntroNonAuth from './HomePage/HomePageIntroNonAuth.vue'
import HomePageNavigation from './HomePage/HomePageNavigation.vue'
import HomePageNavigationNonAuth from './HomePage/HomePageNavigationNonAuth.vue'

const { session, username } = authService
</script>

<template>
  <div class="bg-transparent">
    <div class="px-4 border-b relative">
      <div class="bg-black w-full absolute h-full z-[-1] pointer-events-none] left-0 top-0"></div>
      <div
        v-if="session.status !== 'signed-out'"
        class="bgimg-library w-full xl:max-w-6xl mx-auto pt-8 pb-8"
      >
        <div class="flex flex-col lg:flex-row mx-auto justify-center">
          <HomePageIntro class="flex" :username="username" />
          <HomePageNavigation />
        </div>
      </div>
      <div v-else class="bgimg-library w-full xl:max-w-6xl mx-auto pt-0 pb-8">
        <div class="flex flex-col xl:flex-row mx-auto justify-center">
          <HomePageIntroNonAuth class="flex" />
          <HomePageNavigationNonAuth />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  @apply text-2xl font-bold mb-4;
}

.bgimg-library:before {
  z-index: -1;
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/background.png');
  background-size: cover;
  background-position: bottom;
  background-attachment: fixed;
  filter: blur(7px) brightness(0.5);
}
</style>
