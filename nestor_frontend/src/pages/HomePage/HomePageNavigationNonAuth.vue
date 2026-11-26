<script setup lang="ts">
import { authService } from '@/services/auth'
import { useRouter } from 'vue-router'

const router = useRouter()

function loginAnonymous() {
  authService.loginAnonymous()
  router.go(0)
}
</script>

<template>
  <div class="flex flex-col justify-center">
    <div class="mt-2 flex flex-col gap-2 col-span-4 md:items-center xl:items-stretch">
      <RouterLink class="button primary grow" to="/register">Registrovat se</RouterLink>
      <RouterLink class="button primary" to="/login">Už mám účet</RouterLink>
      <button
        class="button primary mt-2 !border-primary-400 !via-primary-300 !to-primary-350"
        @click="loginAnonymous"
      >
        Chci si jen web prohlédnout
      </button>
    </div>
  </div>
</template>
