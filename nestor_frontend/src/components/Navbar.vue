<script setup lang="ts">
import { ref, provide, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { faChevronDown, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { authService } from '@/services/auth'
import { forumUrl } from '@/settings'
import NavbarDropdownLiteracy from '@/components/NavbarDropdownLiteracy.vue'

const router = useRouter()

const { session, username } = authService
const loggingOut = ref(false)

watch(
  session,
  ({ status }) => {
    if (status === 'signed-in') void authService.fetchUserInfo()
  },
  { immediate: true },
)

async function logout() {
  loggingOut.value = true
  try {
    await authService.logout()
    if (router.currentRoute.value.path !== '/') await router.push('/')
  } finally {
    loggingOut.value = false
  }
}

const openDropdown = ref<string | null>(null)
provide('openDropdown', openDropdown)

// Let the literacy links close the mobile menu after navigation
const mobileOpen = ref(false)
function closeMobileMenu() {
  mobileOpen.value = false
  openDropdown.value = null
}
provide('closeMobileMenu', closeMobileMenu)

// Close any open dropdown when clicking outside the navbar
const navEl = ref<HTMLElement | null>(null)

function handleDocumentClick(e: MouseEvent) {
  const target = e.target as Node | null
  const root = navEl.value
  if (!root || !target) return
  if (!root.contains(target)) {
    openDropdown.value = null
    mobileOpen.value = false
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    openDropdown.value = null
    mobileOpen.value = false
  }
}

onMounted(() => {
  // Use capture phase to ensure we catch the click even if inner handlers stop propagation
  document.addEventListener('click', handleDocumentClick, true)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick, true)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <nav ref="navEl" class="bg-white border-gray-200">
    <div
      class="max-w-screen-2xl mx-auto grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 p-4 xl:grid-cols-[auto_auto] xl:justify-center xl:gap-x-8"
    >
      <!-- Hamburger button (visible below xl) -->
      <button
        type="button"
        aria-controls="navbar-dropdown"
        :aria-expanded="mobileOpen ? 'true' : 'false'"
        @click.stop="mobileOpen = !mobileOpen"
        class="col-start-1 row-start-1 inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg xl:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <span class="sr-only">Hlavní nabídka</span>
        <svg
          class="w-5 h-5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 17 14"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M1 1h15M1 7h15M1 13h15"
          />
        </svg>
      </button>

      <div
        :class="mobileOpen ? 'block' : 'hidden'"
        id="navbar-dropdown"
        class="col-span-2 row-start-2 xl:col-span-1 xl:col-start-1 xl:row-start-1 xl:block"
      >
        <ul
          class="flex flex-col xl:flex-nowrap font-medium p-4 xl:p-0 justify-center mt-4 border border-gray-100 rounded-lg bg-gray-50 xl:space-x-8 rtl:space-x-reverse xl:flex-row xl:mt-0 xl:border-0 xl:bg-white"
        >
          <NavbarDropdownLiteracy title="Vzdělávejte se" />
          <li>
            <RouterLink
              to="/pracovni-listy"
              class="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 xl:hover:bg-transparent xl:border-0 xl:hover:text-green-700 xl:p-0"
              @click="closeMobileMenu"
              >Ke stažení</RouterLink
            >
          </li>
          <li>
            <RouterLink
              :to="{ name: 'ExpertQuestion' }"
              class="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 xl:hover:bg-transparent xl:border-0 xl:hover:text-green-700 xl:p-0"
              @click="closeMobileMenu"
              >Zeptejte se odborníka</RouterLink
            >
          </li>
          <li>
            <a
              :href="forumUrl"
              class="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 xl:hover:bg-transparent xl:border-0 xl:hover:text-green-700 xl:p-0"
              >Diskuzní fórum</a
            >
          </li>
        </ul>
      </div>

      <div class="col-start-2 row-start-1 min-w-0 max-w-full justify-self-end">
        <Menu v-if="session.status === 'signed-in'" as="div" class="relative">
          <MenuButton
            class="flex max-w-full items-center gap-2 rounded-sm px-3 py-2 text-gray-900 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 xl:p-0 xl:hover:bg-transparent xl:hover:text-green-700"
            :aria-label="username ? `Můj účet (${username})` : 'Můj účet (přihlášeno)'"
            :title="username ?? undefined"
            @click="closeMobileMenu"
          >
            <FontAwesomeIcon :icon="faUser" class="shrink-0 text-sm" aria-hidden="true" />
            <span class="min-w-0 max-w-48 truncate">{{ username ?? 'Přihlášeno' }}</span>
            <FontAwesomeIcon :icon="faChevronDown" class="shrink-0 text-xs" aria-hidden="true" />
          </MenuButton>
          <MenuItems
            class="absolute right-0 z-20 mt-2 w-44 rounded-lg border border-gray-200 bg-white p-1 shadow-lg focus:outline-none"
          >
            <MenuItem v-slot="{ active }">
              <RouterLink
                to="/profil"
                class="block rounded-md px-3 py-2 text-gray-900"
                :class="{ 'bg-gray-100': active }"
              >
                Můj profil
              </RouterLink>
            </MenuItem>
            <MenuItem v-slot="{ active }" :disabled="loggingOut">
              <button
                type="button"
                class="block w-full rounded-md px-3 py-2 text-left text-gray-900 disabled:opacity-50"
                :class="{ 'bg-gray-100': active }"
                :disabled="loggingOut"
                @click="logout"
              >
                Odhlásit se
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
        <div v-else class="flex flex-wrap items-center justify-end gap-x-2 xl:gap-x-8">
          <RouterLink
            to="/login"
            class="rounded-sm px-3 py-2 text-gray-900 hover:bg-gray-100 xl:p-0 xl:hover:bg-transparent xl:hover:text-green-700"
          >
            Přihlásit se
          </RouterLink>
          <RouterLink
            to="/register"
            class="rounded-sm px-3 py-2 text-gray-900 hover:bg-gray-100 xl:p-0 xl:hover:bg-transparent xl:hover:text-green-700"
          >
            Registrace
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>
