<script setup lang="ts">
import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import { computed, ref } from 'vue'
import axios from 'axios'
import OnboardingQuiz from './OnboardingQuiz.vue'
import NestorFooter from '@/views/NestorFooter.vue'
import SponsorLogos from '@/pages/SponsorLogos.vue'
import {
  faEye,
  faEyeSlash,
  faHeart,
  faLaptop,
  faMoneyBill,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { authService } from '@/services/auth'
import { StorageUnavailableError } from '@/services/storage'
import { normalizeUsername } from '@/utils/username'

const isInput = ref(false)
const isDone = ref(false)
// Registration succeeded, but the automatic login afterwards failed
const accountCreated = ref(false)
const loginBlockedByStorage = ref(false)

const validationError = ref<string | null>(null)
const duplicateEmail = ref(false)
const email = ref('')
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const withAssistance = ref(false)
const privacyConsent = ref(false)

// Live preview of the username that will be registered
const normalizedUsername = computed(() => normalizeUsername(username.value).trim())

interface IdentityErrorResponse {
  errors?: { code?: string }[]
}

function getIdentityErrorCode(error: unknown): string | null {
  if (!axios.isAxiosError(error)) return null
  const data = error.response?.data as IdentityErrorResponse | undefined
  return data?.errors?.[0]?.code ?? null
}

function registrationErrorMessage(error: unknown): string {
  switch (getIdentityErrorCode(error)) {
    case 'DuplicateUserName':
      return 'Účet s tímto uživatelským jménem již existuje. Zkuste jiné jméno, nebo se přihlaste.'
    case 'DuplicateEmail':
      return 'Účet s touto e-mailovou adresou již existuje. Přihlaste se, nebo si obnovte heslo.'
    case 'InvalidUserName':
      return 'Uživatelské jméno smí obsahovat jen písmena bez diakritiky, číslice a znaky . - _ + @'
    case 'InvalidEmail':
      return 'Zadaný e-mail není platný.'
    case 'PasswordTooShort':
      return 'Heslo musí mít alespoň 6 znaků.'
  }

  if (axios.isAxiosError(error) && !error.response) {
    return 'Registrace se nezdařila — server je nedostupný. Zkontrolujte připojení k internetu a zkuste to znovu.'
  }

  return 'Registrace se nezdařila. Zkuste to prosím znovu.'
}

async function submit() {
  duplicateEmail.value = false
  if (username.value.trim() === '' || password.value.trim() === '') {
    validationError.value = 'Uživatelské jméno a heslo jsou povinné.'
    return
  }

  if (password.value.trim().length < 6) {
    validationError.value = 'Heslo musí mít alespoň 6 znaků.'
    return
  }

  if (!privacyConsent.value) {
    validationError.value = 'Pro registraci je nutné souhlasit se zásadami ochrany údajů.'
    return
  }

  const usernameToRegister = normalizedUsername.value
  if (usernameToRegister === '') {
    validationError.value =
      'Uživatelské jméno smí obsahovat jen písmena bez diakritiky, číslice a znaky . - _ + @'
    return
  }

  // Step 1: create the account
  try {
    validationError.value = null
    await authService.register(usernameToRegister, password.value.trim(), email.value.trim())
  } catch (error) {
    duplicateEmail.value = getIdentityErrorCode(error) === 'DuplicateEmail'
    validationError.value = registrationErrorMessage(error)
    console.error('Registration failed:', error)
    return
  }

  // Step 2: auto-login; a failure here is not a registration failure
  try {
    await authService.login(usernameToRegister, password.value.trim())
    isInput.value = true
  } catch (error) {
    console.error('Automatic login after registration failed:', error)
    loginBlockedByStorage.value = error instanceof StorageUnavailableError
    accountCreated.value = true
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
            v-if="!isInput && !accountCreated"
            id="register-form"
            method="post"
            v-on:submit.prevent="submit"
            class="w-full bg-white border border-gray-200 rounded-3xl shadow-md p-6 md:p-8 flex flex-col gap-2"
          >
            <div class="flex flex-col gap-1">
              <label class="text-gray-700" for="register-username">Uživatelské jméno</label>
              <input
                id="register-username"
                v-model="username"
                required="true"
                autocomplete="username"
                autocapitalize="none"
                spellcheck="false"
                class="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-500"
                type="text"
                name="register-username"
              />
              <p
                v-if="normalizedUsername && normalizedUsername !== username.trim()"
                class="text-sm text-gray-500"
              >
                Vaše přihlašovací jméno bude:
                <strong>{{ normalizedUsername }}</strong>
              </p>
            </div>

            <div class="flex flex-col gap-1">
              <label class="text-gray-700" for="new-password">Heslo</label>
              <div class="relative">
                <input
                  id="new-password"
                  v-model="password"
                  required="true"
                  autocomplete="new-password"
                  class="border border-gray-300 rounded-lg p-3 pr-12 w-full focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-500"
                  :type="showPassword ? 'text' : 'password'"
                  name="new-password"
                />
                <button
                  type="button"
                  tabindex="-1"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  @click="showPassword = !showPassword"
                >
                  <FontAwesomeIcon :icon="showPassword ? faEyeSlash : faEye" size="lg" />
                </button>
              </div>
            </div>

            <div class="flex flex-col gap-1">
              <label class="text-gray-700" for="register-email">Email</label>
              <input
                id="register-email"
                v-model="email"
                placeholder="(nepovinné)"
                autocomplete="email"
                class="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-500"
                type="email"
                name="email"
              />
            </div>

            <div class="flex flex-col gap-2 rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <span class="text-gray-700 font-semibold">Způsob registrace</span>
              <div class="flex items-center gap-3">
                <input
                  v-model="withAssistance"
                  type="checkbox"
                  id="assistance"
                  class="w-6 h-6 accent-primary-500 shrink-0 cursor-pointer"
                />
                <label for="assistance" class="text-gray-700 cursor-pointer"
                  >Registroval/a jsem se s asistencí</label
                >
              </div>
            </div>

            <div class="flex flex-col gap-2 rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <span class="text-gray-700 font-semibold">Ochrana osobních údajů</span>
              <div class="flex items-start gap-3">
                <input
                  v-model="privacyConsent"
                  type="checkbox"
                  id="privacy-consent"
                  class="w-6 h-6 accent-primary-500 shrink-0 cursor-pointer mt-1"
                />
                <div class="text-gray-700">
                  <label for="privacy-consent" class="cursor-pointer">
                    Rozumím tomu, jak se s mými údaji zachází, a souhlasím, aby moje výsledky byly
                    použity ve výzkumu v souhrnné podobě.
                  </label>
                  <router-link
                    to="/ochrana-osobnich-udaju"
                    target="_blank"
                    class="block text-primary-500 underline"
                  >
                    Zásady ochrany osobních údajů
                  </router-link>
                  <details class="text-sm text-gray-600 mt-2">
                    <summary class="cursor-pointer font-semibold">
                      Klikněte pro zobrazení, jak se s vašimi údaji zachází
                    </summary>
                    <div class="flex flex-col gap-2 mt-2">
                      <p>
                        Vaše výsledky si ukládáme, abyste při příští návštěvě viděli, jak jste se
                        posunuli. Zároveň je používáme k výzkumu — proto tato stránka vznikla. Ve
                        výzkumu pracujeme jen se souhrny, ve kterých nelze nikoho poznat.
                      </p>
                      <p>
                        <strong>Co o vás budeme vědět.</strong> E-mailovou adresu, heslo a vaše
                        výsledky v testech a cvičeních. Heslo se ukládá zašifrovaně — nevidí ho
                        nikdo, ani my. Víc od vás nepotřebujeme a na nic dalšího se neptáme.
                      </p>
                      <p>
                        <strong>Komu to dáváme.</strong> Nikomu mimo výzkumný tým a firmu, která nám
                        stránku technicky spravuje. Vaše údaje nikdy neprodáváme a neposíláme na
                        reklamu.
                      </p>
                      <p>
                        <strong>Co zveřejňujeme.</strong> Jen souhrnné tabulky, například „ve věkové
                        skupině 70 až 74 let úlohu zvládlo 61 procent lidí“. Nikdy ne vaše
                        jednotlivé odpovědi a nikdy nic, podle čeho by šlo někoho poznat.
                      </p>
                      <p>
                        <strong>Můžete kdykoli přestat.</strong> Stačí napsat na
                        <a href="mailto:nestor@jcu.cz" class="underline">nestor@jcu.cz</a>
                        nebo zavolat na 775 211 220 a váš účet i všechny vaše výsledky smažeme.
                      </p>
                      <p>
                        <strong>Nechcete se registrovat?</strong> Pokračujte jako host. Vyzkoušíte
                        si všechno stejně, jen se výsledky neuloží a příště je neuvidíte.
                      </p>
                      <p>
                        Celé znění najdete na stránce
                        <router-link
                          to="/ochrana-osobnich-udaju"
                          target="_blank"
                          class="text-primary-500 underline"
                          >Ochrana osobních údajů</router-link
                        >.
                      </p>
                    </div>
                  </details>
                </div>
              </div>
            </div>

            <div
              v-if="validationError"
              role="alert"
              class="text-red-600 bg-red-50 border border-red-200 rounded-lg p-3"
            >
              <p class="!mb-0">{{ validationError }}</p>
              <RouterLink
                v-if="duplicateEmail"
                to="/zapomenute-heslo"
                class="inline-block text-primary-500 underline mt-2"
              >
                Obnovit zapomenuté heslo
              </RouterLink>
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
                value="Registrovat"
              />
            </div>

            <p class="text-center text-gray-700">
              Už máte účet?
              <router-link to="/login" class="text-primary-500 underline"
                >Přihlaste se zde.</router-link
              >
            </p>
          </form>
          <div
            v-if="accountCreated"
            class="flex flex-col justify-around w-full gap-4 bg-white border border-gray-200 rounded-3xl shadow-md p-6 md:p-8"
          >
            <p>
              Váš účet byl úspěšně vytvořen, ale automatické přihlášení se nezdařilo. Přihlaste se
              prosím svým uživatelským jménem a heslem.
            </p>
            <p v-if="loginBlockedByStorage" class="text-red-600">
              Prohlížeč nemohl uložit přihlašovací údaje — paměť prohlížeče je pravděpodobně plná,
              nebo používáte anonymní režim. Zkuste paměť uvolnit, nebo anonymní režim vypnout.
            </p>
            <RouterLink to="/login" class="button primary self-start">Přihlásit se</RouterLink>
          </div>
          <div
            v-if="!isDone && isInput"
            class="flex flex-col justify-around w-full gap-4 bg-white border border-gray-200 rounded-3xl shadow-md p-6 md:p-8"
          >
            <p>
              Výborně, váš účet je vytvořený. Abychom věděli, pro koho portál vytváříme, vyplňte
              prosím ještě velice krátký dotazník — zabere jen malou chvíli.
            </p>
            <OnboardingQuiz
              class="w-full"
              :registration-method="withAssistance ? 1 : 0"
              @complete="() => (isDone = true)"
            />
          </div>
          <div
            v-if="isDone"
            class="flex flex-col justify-around items-center w-full gap-4 bg-white border border-gray-200 rounded-3xl shadow-md p-6 md:p-8"
          >
            <p>Děkujeme za vyplnění dotazníku, nyní se můžete pustit do obsahu portálu Nestor+</p>
            <RouterLink to="/intro-kviz" class="button primary"
              >Vstoupit na portál Nestor+</RouterLink
            >
          </div>
        </div>
      </div>
    </div>
    <SponsorLogos />
    <NestorFooter />
  </div>
</template>
