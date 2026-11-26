<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import { getCategoryDisplayName } from '@/models/models'
import { authService } from '@/services/auth'
import {
  expertQuestionCategories,
  sendExpertQuestion,
  type ExpertQuestion,
  type ExpertQuestionResult,
} from '@/services/expertQuestionService'

const email = ref(authService.getUserInfo()?.email ?? '')
const emailEdited = ref(false)
const category = ref<ExpertQuestion['category'] | ''>('')
const question = ref('')
const status = ref<ExpertQuestionResult | 'idle' | 'sending'>('idle')
const sentEmail = ref('')
const confirmation = ref<HTMLElement | null>(null)
const errorMessages: Partial<Record<typeof status.value, string>> = {
  unavailable: 'Odesílání dotazů teď není dostupné. Zkuste to prosím později.',
  verification: 'Odeslání se nepodařilo ověřit. Zkuste dotaz odeslat znovu.',
  'rate-limited': 'Dotaz teď nelze odeslat. Zkuste to prosím za 15 minut.',
  error: 'Dotaz se nepodařilo odeslat. Zkuste to prosím znovu.',
}

onMounted(async () => {
  if (email.value || !authService.isLoggedIn()) return
  await authService.fetchUserInfo()
  if (!emailEdited.value && !email.value) {
    email.value = authService.getUserInfo()?.email ?? ''
  }
})

function validateQuestion(event: Event) {
  const field = event.target as HTMLTextAreaElement
  field.setCustomValidity(field.value && !field.value.trim() ? 'Napište svůj dotaz.' : '')
}

async function submitQuestion() {
  if (status.value === 'sending' || !category.value) return

  const request = { email: email.value, category: category.value, question: question.value }
  status.value = 'sending'
  try {
    status.value = await sendExpertQuestion(request)
  } catch {
    status.value = 'error'
  }

  if (status.value === 'sent') {
    sentEmail.value = request.email
    question.value = ''
    await nextTick()
    confirmation.value?.focus()
  }
}
</script>

<template>
  <section class="mx-auto w-full max-w-6xl px-4 pb-6 lg:w-4/5" aria-labelledby="expert-question-title">
    <Breadcrumbs
      :breadcrumbs="[
        { name: 'Domů', to: '/' },
        { name: 'Zeptejte se odborníka', to: '/zeptejte-se-odbornika' },
      ]"
      class="mb-4"
    />
    <h1 id="expert-question-title" class="mt-4">Zeptejte se odborníka</h1>

    <form
      v-if="status !== 'sent'"
      class="rounded-xl border border-gray-200 bg-white p-4 sm:p-6"
      @submit.prevent="submitQuestion"
    >
      <fieldset class="min-w-0 space-y-5" :disabled="status === 'sending'">
        <div>
          <label for="expert-email" class="mb-1 block font-semibold">E-mail pro odpověď</label>
          <input
            id="expert-email"
            v-model.trim="email"
            class="form-field"
            type="email"
            autocomplete="email"
            maxlength="254"
            required
            @input="emailEdited = true"
          />
        </div>
        <div>
          <label for="expert-category" class="mb-1 block font-semibold">Oblast dotazu</label>
          <select id="expert-category" v-model="category" class="form-field" required>
            <option value="" disabled>Vyberte oblast</option>
            <option v-for="slug in expertQuestionCategories" :key="slug" :value="slug">
              {{ getCategoryDisplayName(slug) }}
            </option>
          </select>
        </div>
        <div>
          <label for="expert-question" class="mb-1 block font-semibold">Váš dotaz</label>
          <p id="expert-question-guidance" class="mb-2 text-sm text-gray-700">
            Do dotazu prosím neuvádějte údaje o zdravotním stavu.
          </p>
          <textarea
            id="expert-question"
            v-model.trim="question"
            class="form-field resize-y"
            aria-describedby="expert-question-guidance"
            rows="6"
            maxlength="5000"
            required
            @input="validateQuestion"
          ></textarea>
        </div>
        <div>
          <p class="mb-2 text-sm text-gray-700">
            Odesláním dotazu souhlasíte s podmínkami uvedenými níže.
          </p>
          <button type="submit" class="button primary w-full !px-4 !text-base sm:w-auto">
            {{ status === 'sending' ? 'Odesílání…' : 'Odeslat dotaz' }}
          </button>
        </div>
      </fieldset>
      <div role="alert">
        <p
          v-if="errorMessages[status]"
          class="mb-0 mt-4 rounded-lg bg-red-50 p-3 text-red-900"
        >
          {{ errorMessages[status] }}
        </p>
      </div>
    </form>

    <p
      v-else
      ref="confirmation"
      tabindex="-1"
      class="mb-0 break-words rounded-xl border border-green-200 bg-green-50 p-4 text-green-900"
    >
      Váš dotaz byl odeslán. Odborník vám odpoví na adresu <strong>{{ sentEmail }}</strong>.
    </p>

    <details class="mt-5 rounded-xl border border-gray-200 bg-white">
      <summary
        class="cursor-pointer rounded-xl px-4 py-3 font-semibold focus-visible:outline-primary-600 sm:px-6"
      >
        Ochrana osobních údajů
      </summary>
      <div class="space-y-4 border-t border-gray-200 p-4 sm:p-6">
        <h2 class="privacy-heading">Formulář Zeptejte se odborníka</h2>
        <p class="mb-0">
          Ve formuláři uvádíte oblast, svůj dotaz a e-mailovou adresu, na kterou chcete odpověď. Nic
          dalšího po vás nechceme — jméno ani telefon.
        </p>
        <p class="mb-0">
          Dotaz odesíláme e-mailem odborníkovi pro zvolenou oblast a ten vám odpoví soukromou poštou.
          U sociální oblasti dotaz přeposíláme spolupracující odborné pracovnici na Zdravotně sociální
          fakultě Jihočeské univerzity v Českých Budějovicích.
        </p>
        <p class="mb-0">
          V aplikaci si neukládáme ani váš dotaz, ani vaši adresu. Pro přehled o využití služby
          zaznamenáme čas odeslání a oblast dotazu.
        </p>
        <p class="mb-0">
          Při odeslání používáme Google reCAPTCHA k ochraně formuláře před automatickým spamem.
          Google při ověření zpracovává údaje o prohlížeči a jeho aktivitě. Text dotazu ani adresu
          pro odpověď službě reCAPTCHA neposíláme.
        </p>
        <p class="mb-0">
          Korespondenci k vašemu dotazu odborník uchovává nejdéle šest měsíců od odpovědi a poté ji
          smaže.
        </p>
        <p class="mb-0">
          Zpracování je nezbytné k tomu, abychom vám mohli odpovědět — tedy k provedení toho, oč jste
          nás sám požádal.
        </p>

        <h2 class="privacy-heading">Vaše práva</h2>
        <p class="mb-0">
          Můžete se nás kdykoli zeptat, jaké údaje o vás máme, a požádat o jejich opravu, omezení
          zpracování nebo výmaz. Stačí napsat na
          <a href="mailto:sissak@yourchance.group" class="break-words p-0 underline"
            >sissak@yourchance.group</a
          >.
          Odpovíme nejpozději do jednoho měsíce.
        </p>
        <p class="mb-0">
          Máte také právo obrátit se se stížností na Úřad pro ochranu osobních údajů.
        </p>

        <h2 class="privacy-heading">Co nezpracováváme</h2>
        <p class="mb-0">
          Údaje o zdravotním stavu. Na fóru je pravidla vylučují a moderátor je odstraňuje; ve
          formuláři vás na to upozorňujeme dřív, než začnete psát; a zdravotní oblast formulář ani
          fórum nemají. Pro zdravotní otázky máme samostatnou stránku s rozcestníkem, kde se nic
          nevyplňuje a nic neodesílá.
        </p>
      </div>
    </details>
  </section>
</template>

<style scoped>
.form-field {
  @apply block w-full rounded-lg border border-gray-400 bg-white px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-600;
}

.privacy-heading {
  @apply mb-0 text-lg font-semibold md:text-lg;
}
</style>
