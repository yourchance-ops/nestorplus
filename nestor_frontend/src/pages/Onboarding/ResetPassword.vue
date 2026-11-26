<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { useRoute, useRouter } from 'vue-router'
import PasswordRecoveryLayout from '@/components/PasswordRecoveryLayout.vue'
import { authService } from '@/services/auth'

const route = useRoute()
const router = useRouter()
const parameters = new URLSearchParams(route.hash.slice(1))
const userId = ref(parameters.get('userId') ?? '')
const token = ref(parameters.get('token') ?? '')
const invalidLink = ref(
  !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId.value) ||
  !/^[A-Za-z0-9_-]+$/.test(token.value) || token.value.length > 4096,
)
// Keep credentials only in this page's memory, not in history, storage, or telemetry.
if (route.hash || Object.keys(route.query).length) {
  window.history.replaceState(window.history.state, '', route.path)
  void router.replace({ path: route.path, query: {}, hash: '' })
}

const password = ref('')
const showPassword = ref(false)
const submitting = ref(false)
const completed = ref(false)
const errorMessage = ref('')

async function submit() {
  if (submitting.value || invalidLink.value) return
  errorMessage.value = ''
  if (password.value.length < 6 || password.value.length > 128 || !password.value.trim()) {
    errorMessage.value = 'Heslo musí mít 6 až 128 znaků a nesmí obsahovat pouze mezery.'
    return
  }
  submitting.value = true
  try {
    await authService.resetPassword(userId.value, token.value, password.value)
    completed.value = true
    userId.value = ''
    token.value = ''
    password.value = ''
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 400) {
      invalidLink.value = true
      password.value = ''
    } else {
      errorMessage.value = axios.isAxiosError(error) && error.response?.status === 429
        ? 'Odeslali jste příliš mnoho pokusů. Zkuste to prosím za 15 minut.'
        : 'Heslo se nepodařilo změnit. Zkontrolujte připojení k internetu a zkuste to znovu.'
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <PasswordRecoveryLayout>
    <h1 class="!mt-0">Nastavení nového hesla</h1>
    <div v-if="completed" role="status" aria-live="polite">
      <p class="bg-primary-100 border border-primary-300 rounded-lg p-4">
        Vaše heslo bylo změněno. Nyní se můžete přihlásit novým heslem.
      </p>
      <RouterLink to="/login" class="button primary min-h-12">Přejít na přihlášení</RouterLink>
    </div>
    <div v-else-if="invalidLink" role="alert">
      <p>Odkaz pro obnovení hesla není platný nebo vypršel. Požádejte prosím o nový odkaz.</p>
      <RouterLink to="/zapomenute-heslo" class="button primary min-h-12">
        Požádat o nový odkaz
      </RouterLink>
    </div>
    <form v-else class="flex flex-col gap-4" :aria-busy="submitting" @submit.prevent="submit">
      <p class="!mb-0">Zvolte si nové heslo. Pomocí tlačítka s okem si můžete zkontrolovat, co píšete.</p>
      <div class="flex flex-col gap-2">
        <label for="new-password" class="font-semibold">Nové heslo</label>
        <div class="relative">
          <input
            id="new-password"
            v-model="password"
            name="new-password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="new-password"
            autocapitalize="none"
            :spellcheck="false"
            required
            minlength="6"
            maxlength="128"
            :disabled="submitting"
            aria-describedby="password-help"
            class="border border-gray-300 rounded-lg p-3 pr-14 w-full focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="button"
            class="absolute right-1 top-1/2 -translate-y-1/2 min-w-11 min-h-11 text-gray-600 hover:text-gray-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            :aria-label="showPassword ? 'Skrýt heslo' : 'Zobrazit heslo'"
            :title="showPassword ? 'Skrýt heslo' : 'Zobrazit heslo'"
            aria-controls="new-password"
            :disabled="submitting"
            @click="showPassword = !showPassword"
          >
            <FontAwesomeIcon :icon="showPassword ? faEyeSlash : faEye" size="lg" />
          </button>
        </div>
        <p id="password-help" class="text-base !mb-0">Použijte alespoň 6 znaků. Delší heslo je bezpečnější.</p>
      </div>
      <p v-if="errorMessage" role="alert" class="text-red-700 bg-red-50 rounded-lg p-3 !mb-0">
        {{ errorMessage }}
      </p>
      <button type="submit" class="button primary min-h-12" :disabled="submitting">
        {{ submitting ? 'Ukládáme nové heslo…' : 'Uložit nové heslo' }}
      </button>
    </form>
  </PasswordRecoveryLayout>
</template>
