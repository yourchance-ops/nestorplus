<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import PgnGraph, { type PgnGraphDatum } from '@/components/PgnGraph.vue'
import { authService } from '@/services/auth'
import { getPgnScores, pgnService, type PgnScore } from '@/services/pgnService'
import {
  faUser,
  faEnvelope,
  faLock,
  faTrashCan,
  faFileShield,
  faEye,
  faEyeSlash,
  faXmark,
  faTriangleExclamation,
  faPlay,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const router = useRouter()

const email = ref('')
const username = ref('')
const currentPassword = ref('')
const newPassword = ref('')
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)

const profileMessage = ref<string | null>(null)
const profileError = ref<string | null>(null)

const passwordMessage = ref<string | null>(null)
const passwordError = ref<string | null>(null)

const gdprMessage = ref<string | null>(null)
const gdprError = ref<string | null>(null)

const deleteMessage = ref<string | null>(null)
const deleteError = ref<string | null>(null)
const showDeleteModal = ref(false)

function saveProfile() {
  profileMessage.value = null
  profileError.value = null
  if (!email.value.trim()) {
    profileError.value = 'E-mail nesmí být prázdný.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    profileError.value = 'Zadejte platný e-mail.'
    return
  }
  authService
    .updateEmail(email.value)
    .then(() => {
      profileMessage.value = 'Změny byly uloženy.'
    })
    .catch(() => {
      profileError.value = 'Uložení se nezdařilo.'
    })
}

function changePassword() {
  passwordMessage.value = null
  passwordError.value = null
  if (!currentPassword.value || !newPassword.value) {
    passwordError.value = 'Vyplňte aktuální i nové heslo.'
    return
  }
  if (newPassword.value.length < 6) {
    passwordError.value = 'Nové heslo musí mít alespoň 6 znaků.'
    return
  }
  authService
    .changePassword(currentPassword.value, newPassword.value)
    .then(() => {
      passwordMessage.value = 'Heslo bylo změněno.'
    })
    .catch((error: unknown) => {
      if (
        axios.isAxiosError(error) &&
        Array.isArray(error.response?.data) &&
        error.response.data.some((e: { code?: string }) => e.code === 'PasswordMismatch')
      ) {
        passwordError.value = 'Aktuální heslo je nesprávné.'
      } else {
        passwordError.value = 'Změna hesla se nezdařila.'
      }
    })
}

function requestGdpr() {
  gdprMessage.value = null
  gdprError.value = null
  authService
    .requestGdprData()
    .then((data: unknown) => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'osobni-udaje.json'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    })
    .catch(() => {
      gdprError.value = 'Stahování osobních údajů se nezdařilo.'
    })
}

function requestDeletion() {
  showDeleteModal.value = true
}

function confirmDeletion() {
  showDeleteModal.value = false
  deleteMessage.value = null
  deleteError.value = null
  authService
    .requestAccountDeletion()
    .then(() => {
      router.push('/')
    })
    .catch(() => {
      deleteError.value = 'Odeslání žádosti se nezdařilo.'
    })
}

const graphData = ref<PgnGraphDatum[]>([])
const isGuest = authService.isAnonymous()
const entryTestStatus = ref<boolean | null>(null)
const checkingEntryTestStatus = ref(true)

async function loadEntryTestStatus() {
  checkingEntryTestStatus.value = true
  entryTestStatus.value = await authService.fetchEntryTestStatus()
  checkingEntryTestStatus.value = false
  if (entryTestStatus.value) loadGraph()
}

onMounted(() => {
  authService.fetchUserInfo().then(() => {
    const info = authService.getUserInfo()
    if (info) {
      username.value = info.username
      email.value = info.email
    }
  })

  if (!isGuest) void loadEntryTestStatus()
})

function loadGraph() {
  pgnService
    .getScores()
    .then((scores: PgnScore[]) => {
      graphData.value = scores
    })
    .catch(() => {
      graphData.value = getPgnScores()
    })
}
</script>

<template>
  <div class="flex w-full">
    <div class="w-full lg:w-4/5 xl:3/5 max-w-6xl mx-auto px-4">
      <Breadcrumbs
        :breadcrumbs="[
          { name: 'Domů', to: '/' },
          { name: 'Profil', to: '/profil' },
        ]"
        class="mb-4"
      />
      <h1>Můj pas PGN</h1>

      <div class="grid gap-8 md:grid-cols-2">
        <!-- Profile edit form -->
        <div class="flex flex-col gap-6">
          <div class="box flex flex-col gap-4">
            <h2 class="mt-0">Údaje účtu</h2>

            <!-- Email -->
            <div class="flex flex-col gap-2">
              <label class="text-gray text-md flex items-center gap-2" for="email">
                <FontAwesomeIcon :icon="faEnvelope" />
                E-mail
              </label>
              <input
                v-model="email"
                id="email"
                type="email"
                placeholder="uzivatel@example.cz"
                class="border rounded-md p-1"
              />
            </div>

            <!-- Username (read-only) -->
            <div class="flex flex-col gap-2">
              <label class="text-gray text-md flex items-center gap-2" for="username">
                <FontAwesomeIcon :icon="faUser" />
                Uživatelské jméno
              </label>
              <input
                v-model="username"
                id="username"
                type="text"
                disabled
                class="border rounded-md p-1 bg-gray-100 text-gray-500"
              />
            </div>

            <div v-if="profileError" class="text-red-500 text-sm">{{ profileError }}</div>
            <div v-if="profileMessage" class="text-green-600 text-sm">{{ profileMessage }}</div>

            <button class="button primary w-fit" @click="saveProfile">Uložit změny</button>
          </div>

          <div class="box flex flex-col gap-4">
            <h2 class="mt-0">Změna hesla</h2>
            <div class="flex flex-col gap-2">
              <label class="text-gray text-md flex items-center gap-2" for="current-password">
                <FontAwesomeIcon :icon="faLock" />
                Aktuální heslo
              </label>
              <div class="relative">
                <input
                  v-model="currentPassword"
                  id="current-password"
                  :type="showCurrentPassword ? 'text' : 'password'"
                  class="border rounded-md p-1 w-full pr-10"
                />
                <button
                  type="button"
                  tabindex="-1"
                  class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  @click="showCurrentPassword = !showCurrentPassword"
                >
                  <FontAwesomeIcon :icon="showCurrentPassword ? faEyeSlash : faEye" />
                </button>
              </div>
            </div>
            <div class="flex flex-col gap-2">
              <label class="text-gray text-md flex items-center gap-2" for="new-password">
                <FontAwesomeIcon :icon="faLock" />
                Nové heslo
              </label>
              <div class="relative">
                <input
                  v-model="newPassword"
                  id="new-password"
                  :type="showNewPassword ? 'text' : 'password'"
                  class="border rounded-md p-1 w-full pr-10"
                />
                <button
                  type="button"
                  tabindex="-1"
                  class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  @click="showNewPassword = !showNewPassword"
                >
                  <FontAwesomeIcon :icon="showNewPassword ? faEyeSlash : faEye" />
                </button>
              </div>
            </div>

            <div v-if="passwordError" class="text-red-500 text-sm">{{ passwordError }}</div>
            <div v-if="passwordMessage" class="text-green-600 text-sm">{{ passwordMessage }}</div>

            <button class="button primary w-fit" @click="changePassword">Změnit heslo</button>
          </div>

          <div class="box flex flex-col gap-4">
            <h2 class="mt-0">Soukromí a účet</h2>

            <div class="flex flex-col gap-2">
              <div class="flex items-center gap-2 text-md">
                <FontAwesomeIcon :icon="faFileShield" />
                <span class="font-semibold">Žádost o osobní údaje (GDPR)</span>
              </div>
              <p class="text-sm text-gray-600">
                Stáhněte si kopii všech osobních údajů, které o vás vedeme.
              </p>
              <div v-if="gdprError" class="text-red-500 text-sm">{{ gdprError }}</div>
              <div v-if="gdprMessage" class="text-green-600 text-sm">{{ gdprMessage }}</div>
              <button class="button primary w-fit" @click="requestGdpr">
                Stáhnout osobní údaje
              </button>
            </div>

            <hr class="border-gray-200" />

            <div class="flex flex-col gap-2">
              <div class="flex items-center gap-2 text-md">
                <FontAwesomeIcon :icon="faTrashCan" />
                <span class="font-semibold">Smazání účtu</span>
              </div>
              <p class="text-sm text-gray-600">
                Požádejte o smazání svého účtu a souvisejících dat. Účet bude smazán po 30 dnech.
                Pokud se do té doby znovu přihlásíte, žádost bude zrušena.
              </p>
              <div v-if="deleteError" class="text-red-500 text-sm">{{ deleteError }}</div>
              <div v-if="deleteMessage" class="text-green-600 text-sm">{{ deleteMessage }}</div>
              <button
                class="button w-fit border-red-500 bg-red-500 text-white hover:bg-red-600"
                @click="requestDeletion"
              >
                Požádat o smazání
              </button>
            </div>
          </div>
        </div>

        <!-- PGN graph -->
        <div class="box flex flex-col gap-4 order-first md:order-none">
          <h2 class="mt-0">PGN graf gramotností</h2>
          <template v-if="entryTestStatus === true">
            <p class="text-sm text-gray-600">
              Přehled vašich výsledků ve čtyřech vzdělávacích oblastech NESTOR+.
            </p>
            <PgnGraph :data="graphData" :size="360" />
            <div class="flex flex-col gap-3 mt-2">
              <div v-for="d in graphData" :key="d.label" class="flex items-center gap-3">
                <span
                  class="inline-block w-3 h-3 rounded-full flex-shrink-0"
                  :style="{ backgroundColor: d.color }"
                ></span>
                <span class="font-semibold flex-1">{{ d.label }}</span>
                <div class="flex items-center gap-2 flex-1">
                  <div class="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      class="h-full rounded-full"
                      :style="{ width: `${(d.value / d.max) * 100}%`, backgroundColor: d.color }"
                    ></div>
                  </div>
                  <span class="text-gray-500 text-sm whitespace-nowrap"
                    >{{ d.value }} / {{ d.max }}</span
                  >
                </div>
              </div>
            </div>
          </template>
          <template v-else-if="entryTestStatus === false || isGuest">
            <div
              class="bg-primary-100 text-primary-700 rounded-lg p-4 flex flex-col items-center gap-3 text-center"
            >
              <font-awesome-icon :icon="faTriangleExclamation" class="text-2xl shrink-0" />
              <p class="text-sm my-1">
                Váš graf gramotností se zobrazí po vyplnění vstupního testu, který vám pomůže
                zjistit, v kterých oblastech se máte ještě zlepšovat.
              </p>
              <RouterLink to="/intro-kviz" class="button primary w-fit">
                <font-awesome-icon :icon="faPlay" class="me-2" />Vyplnit vstupní test
              </RouterLink>
            </div>
          </template>
          <p v-else-if="checkingEntryTestStatus" role="status">Načítáme stav vstupního testu…</p>
          <template v-else>
            <p role="alert">Nepodařilo se načíst stav vstupního testu.</p>
            <button type="button" class="button primary w-fit" @click="loadEntryTestStatus">
              Zkusit znovu
            </button>
          </template>
        </div>
      </div>
    </div>

    <!-- Delete confirmation modal -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      @click.self="showDeleteModal = false"
    >
      <div
        class="bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 p-6 flex flex-col gap-4 relative"
      >
        <button
          class="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          @click="showDeleteModal = false"
          aria-label="Zavřít"
        >
          <FontAwesomeIcon :icon="faXmark" class="text-lg" />
        </button>
        <h2 class="mt-0">Smazání účtu</h2>
        <p>
          Opravdu si přejete požádat o smazání svého účtu? Po 30 dnech smažeme účet, uložené
          výsledky a další údaje spojené s účtem. Pokud se do té doby znovu přihlásíte,
          žádost bude automaticky zrušena.
        </p>
        <div class="flex justify-end gap-2">
          <button class="button primary" @click="showDeleteModal = false">Zrušit</button>
          <button
            class="button border-red-500 bg-red-500 text-white hover:bg-red-600"
            @click="confirmDeletion"
          >
            Ano, smazat
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
