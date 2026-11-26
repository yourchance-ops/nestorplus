<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import PasswordRecoveryLayout from '@/components/PasswordRecoveryLayout.vue'
import { authService } from '@/services/auth'
import { normalizeUsername } from '@/utils/username'

const identifier = ref('')
const submitting = ref(false)
const submitted = ref(false)
const errorMessage = ref('')

async function submit() {
  if (submitting.value) return
  errorMessage.value = ''
  const value = identifier.value.trim()
  if (!value) {
    errorMessage.value = 'Zadejte e-mailovou adresu nebo uživatelské jméno.'
    return
  }
  submitting.value = true
  try {
    await authService.forgotPassword(value.includes('@') ? value : normalizeUsername(value) || value)
    submitted.value = true
    identifier.value = ''
  } catch (error) {
    errorMessage.value = axios.isAxiosError(error) && error.response?.status === 429
      ? 'Odeslali jste příliš mnoho žádostí. Zkuste to prosím za 15 minut.'
      : 'Žádost se nepodařilo odeslat. Zkontrolujte připojení k internetu a zkuste to znovu.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <PasswordRecoveryLayout>
    <h1 class="!mt-0">Zapomenuté heslo</h1>
    <div v-if="submitted" role="status" aria-live="polite">
      <p class="bg-primary-100 border border-primary-300 rounded-lg p-4">
        Pokud k zadaným údajům existuje účet s e-mailovou adresou, poslali jsme na ni odkaz pro
        obnovení hesla.
      </p>
      <p>Doručení může trvat několik minut. Zkontrolujte také složku s nevyžádanou poštou (spam).</p>
      <p>Platnost odkazu najdete v e-mailu.</p>
      <p>Pokud e-mail nedorazí, počkejte 5 minut a zkuste žádost znovu.</p>
      <RouterLink to="/login" class="button primary min-h-12">Zpět na přihlášení</RouterLink>
    </div>
    <form v-else class="flex flex-col gap-4" :aria-busy="submitting" @submit.prevent="submit">
      <p class="!mb-0">
        Zadejte e-mailovou adresu nebo uživatelské jméno svého účtu. Na e-mail uložený u účtu vám
        pošleme odkaz, pomocí kterého si nastavíte nové heslo.
      </p>
      <div class="flex flex-col gap-2">
        <label for="recovery-identifier" class="font-semibold">E-mail nebo uživatelské jméno</label>
        <input
          id="recovery-identifier"
          v-model="identifier"
          name="identifier"
          type="text"
          autocomplete="username"
          autocapitalize="none"
          :spellcheck="false"
          required
          maxlength="256"
          :disabled="submitting"
          aria-describedby="recovery-help"
          class="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <p id="recovery-help" class="text-base !mb-0">
          Pokud jste u účtu neuvedli e-mail, heslo tímto způsobem obnovit nelze.
        </p>
      </div>
      <p v-if="errorMessage" role="alert" class="text-red-700 bg-red-50 rounded-lg p-3 !mb-0">
        {{ errorMessage }}
      </p>
      <button type="submit" class="button primary min-h-12" :disabled="submitting">
        {{ submitting ? 'Odesíláme žádost…' : 'Poslat odkaz pro obnovení hesla' }}
      </button>
      <RouterLink to="/login" class="text-primary-500 underline text-center py-2">
        Zpět na přihlášení
      </RouterLink>
    </form>
  </PasswordRecoveryLayout>
</template>
