<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import NestorFooter from '@/views/NestorFooter.vue'
import SponsorLogos from '@/pages/SponsorLogos.vue'
import { faHeart, faLaptop, faMoneyBill, faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { computed, ref } from 'vue'
import { authService } from '@/services/auth'
import { StorageUnavailableError } from '@/services/storage'
import { normalizeUsername } from '@/utils/username'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
const fromResearch = computed(() => route.query.from === 'research')

const validationError = ref<string | null>(null)
const username = ref('')
const password = ref('')

async function submit() {
  if (username.value.trim() === '' || password.value.trim() === '') {
    validationError.value = 'Uživatelské jméno a heslo jsou povinné.'
    return
  }

  try {
    validationError.value = null
    await authService.login(normalizeUsername(username.value).trim(), password.value)
    if (fromResearch.value) {
      await router.replace({ name: 'ResearchData' })
      return
    }
    const completed = await authService.fetchEntryTestStatus()
    if (!authService.isLoggedIn()) {
      validationError.value = 'Přihlášení vypršelo. Zkuste se přihlásit znovu.'
      return
    }
    if (completed === false) {
      await router.push({ name: 'IntroKviz', query: { required: '1' } })
    } else {
      await router.push('/')
    }
  } catch (error) {
    if (error instanceof StorageUnavailableError) {
      validationError.value =
        'Přihlášení se nezdařilo — prohlížeč nemohl uložit přihlašovací údaje. Paměť prohlížeče je pravděpodobně plná, nebo používáte anonymní režim.'
    } else {
      validationError.value = 'Přihlášení se nezdařilo. Zkontrolujte uživatelské jméno a heslo.'
    }
    console.error('Login failed:', error)
  }
}
</script>

<template>
  <div class="bg-transparent">
    <div class="px-4 relative">
      <div class="w-full absolute h-full z-[-1] pointer-events-none] left-0 top-0"></div>
      <div class="w-full xl:max-w-2xl mx-auto pt-8 pb-8">
        <div class="flex flex-col mx-auto justify-center items-center">
          <img
            src="@/assets/NestorBirdPlus.svg"
            class="block max-h-60 mx-auto"
            alt="Ilustrace ptáka Nestor"
          />
          <p class="text-center font-semibold mt-2">Dobrý den. Jsme rádi, že jste tu.</p>
          <p class="text-center">
            NESTOR+ je místo, kde se v klidu a svým tempem můžete rozvíjet ve čtyřech světech:
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6 w-full max-w-lg">
            <div
              class="flex items-center justify-center gap-2 rounded-2xl border border-health-300 bg-health-50 text-health-700 px-4 py-3 font-semibold"
            >
              <font-awesome-icon :icon="faHeart" class="text-health-500"></font-awesome-icon>
              <span>{{ getCategoryDisplayName(NestorCategories.HEALTH) }}</span>
            </div>
            <div
              class="flex items-center justify-center gap-2 rounded-2xl border border-social-300 bg-social-50 text-social-700 px-4 py-3 font-semibold"
            >
              <font-awesome-icon :icon="faUsers" class="text-social-500"></font-awesome-icon>
              <span>{{ getCategoryDisplayName(NestorCategories.SOCIAL) }}</span>
            </div>
            <div
              class="flex items-center justify-center gap-2 rounded-2xl border border-finance-300 bg-finance-50 text-finance-700 px-4 py-3 font-semibold"
            >
              <font-awesome-icon :icon="faMoneyBill" class="text-finance-500"></font-awesome-icon>
              <span>{{ getCategoryDisplayName(NestorCategories.FINANCE) }}</span>
            </div>
            <div
              class="flex items-center justify-center gap-2 rounded-2xl border border-digital-300 bg-digital-50 text-digital-700 px-4 py-3 font-semibold"
            >
              <font-awesome-icon :icon="faLaptop" class="text-digital-500"></font-awesome-icon>
              <span>{{ getCategoryDisplayName(NestorCategories.DIGITAL) }}</span>
            </div>
          </div>

          <form
            id="login-form"
            method="post"
            class="w-full bg-white border border-gray-200 rounded-3xl shadow-md p-6 md:p-8 flex flex-col gap-2"
            v-on:submit.prevent="submit"
          >
            <p v-if="fromResearch" class="mb-2 font-semibold">
              Pro přístup k souborům v sekci Věda a výzkum se přihlaste.
            </p>
            <div class="flex flex-col gap-1">
              <label class="text-gray-700" for="username">Uživatelské jméno nebo e-mail</label>
              <input
                id="username"
                v-model="username"
                required="true"
                autocomplete="username"
                autocapitalize="none"
                spellcheck="false"
                class="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-500"
                type="text"
                name="username"
              />
            </div>

            <div class="flex flex-col gap-1">
              <label class="text-gray-700" for="current-password">Heslo</label>
              <input
                id="current-password"
                v-model="password"
                required="true"
                autocomplete="current-password"
                class="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-500"
                type="password"
                name="password"
              />
            </div>

            <router-link to="/zapomenute-heslo" class="text-primary-500 underline py-2 self-start">
              Zapomněli jste heslo?
            </router-link>

            <div
              v-if="validationError"
              class="text-red-600 bg-red-50 border border-red-200 rounded-lg p-3"
            >
              {{ validationError }}
            </div>

            <div class="flex gap-2">
              <router-link
                to="/"
                class="button bg-white !text-gray-700 border-gray-300 hover:bg-gray-100 w-1/4"
                >Zpět</router-link
              >
              <input
                class="button primary cursor-pointer w-3/4"
                type="submit"
                value="Přihlásit se"
              />
            </div>

            <p class="text-center text-gray-700">
              Ještě nemáte účet?
              <router-link to="/register" class="text-primary-500 underline"
                >Můžete se zaregistrovat zde.</router-link
              >
            </p>
          </form>
        </div>
      </div>
    </div>
    <SponsorLogos />
    <NestorFooter />
  </div>
</template>
