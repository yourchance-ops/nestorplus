<script setup lang="ts">
import { isAxiosError } from 'axios'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import api from '@/services/api'
import { authService } from '@/services/auth'

interface ResearchDataPage {
  files: string[]
  nextPageToken: string | null
}

const router = useRouter()
const requests = new AbortController()
const files = ref<string[]>([])
const nextPageToken = ref<string | null>(null)
const loading = ref(true)
const accessDenied = ref(false)
const listError = ref(false)
const downloading = ref<string | null>(null)
const downloadError = ref('')

function handleAccessDenied(error: unknown) {
  if (!isAxiosError(error) || error.response?.status !== 403) return false

  accessDenied.value = true
  files.value = []
  downloadError.value = ''
  requests.abort()
  return true
}

async function loadFiles() {
  loading.value = true
  listError.value = false
  try {
    const { data } = await api.get<ResearchDataPage>('research-data', {
      params: { pageToken: nextPageToken.value },
      signal: requests.signal,
    })
    files.value.push(...data.files)
    nextPageToken.value = data.nextPageToken
  } catch (error) {
    if (!requests.signal.aborted && !handleAccessDenied(error)) listError.value = true
  } finally {
    loading.value = false
  }
}

async function downloadFile(name: string) {
  downloading.value = name
  downloadError.value = ''
  try {
    const { data } = await api.get<{ url: string }>('research-data/download', {
      params: { name },
      signal: requests.signal,
    })
    if (!requests.signal.aborted && authService.isLoggedIn()) window.location.assign(data.url)
  } catch (error) {
    if (!requests.signal.aborted && !handleAccessDenied(error)) {
      downloadError.value = `Soubor „${name}“ se nepodařilo stáhnout. Zkuste to znovu.`
    }
  } finally {
    downloading.value = null
  }
}

watch(authService.session, (session) => {
  if (session.status !== 'signed-in') {
    requests.abort()
    files.value = []
    void router.replace({ name: 'OnboardingLogin', query: { from: 'research' } })
  }
})
onMounted(loadFiles)
onBeforeUnmount(() => requests.abort())
</script>

<template>
  <div class="w-full lg:w-4/5 max-w-6xl mx-auto px-4">
    <Breadcrumbs
      :breadcrumbs="[
        { name: 'Domů', to: '/' },
        { name: 'Věda a výzkum', to: '/vystupy/veda-a-vyzkum' },
      ]"
      class="mb-4"
    />
    <h1 class="text-3xl font-semibold mb-4">Věda a výzkum</h1>
    <ul v-if="files.length" class="divide-y rounded-lg border mb-4">
      <li
        v-for="name in files"
        :key="name"
        class="flex flex-wrap items-center justify-between gap-3 p-3"
      >
        <span class="min-w-0 break-words">{{ name }}</span>
        <button
          type="button"
          class="button primary disabled:opacity-60"
          :disabled="downloading !== null"
          :aria-label="`Stáhnout soubor ${name}`"
          @click="downloadFile(name)"
        >
          {{ downloading === name ? 'Připravuji…' : 'Stáhnout' }}
        </button>
      </li>
    </ul>
    <p v-if="downloadError" role="alert" class="mb-4 text-red-700">{{ downloadError }}</p>
    <p v-if="accessDenied" role="alert">K výzkumným souborům nemáte přístup.</p>
    <p v-else-if="loading" role="status">Načítám soubory…</p>
    <template v-else-if="listError">
      <p role="alert" class="mb-2 text-red-700">Soubory se nepodařilo načíst.</p>
      <button type="button" class="button primary" @click="loadFiles">Zkusit znovu</button>
    </template>
    <button v-else-if="nextPageToken" type="button" class="button primary" @click="loadFiles">
      Načíst další soubory
    </button>
    <p v-else-if="!files.length" role="status">Zatím tu nejsou žádné soubory ke stažení.</p>
  </div>
</template>
