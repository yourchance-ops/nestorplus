<script setup lang="ts">
import { activitiesByCategory, type SimulatorActivity } from '@/models/quizzes.ts'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SimulatorComponent from '@/pages/Finance/SimulatorComponent.vue'
import SelfReflectionAssessment from '@/components/SelfReflectionAssessment.vue'
import { useSelfReflectionAnswers } from '@/composables/useSelfReflectionAnswers'
import { getColor, type NestorCategories } from '@/models/models.ts'
import { faArrowLeft, faCheckCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { simulatorService } from '@/services/simulatorService'
import { authService } from '@/services/auth'

const route = useRoute()
const activities = computed(() => activitiesByCategory[route.params.category as string] ?? [])
const selected = ref<SimulatorActivity | null>(null)
const simulatorAnswered = ref(false)
const completedSimulators = ref(new Set<string>())
const { answerLevels, loadFailed, loadAnswers, saveAnswer } = useSelfReflectionAnswers()
const answered = computed(() =>
  selected.value?.type === 'sr' ? answerLevels.has(selected.value.id) : simulatorAnswered.value,
)

const colorMap: Record<string, string> = {
  digitalni: 'digital',
  financni: 'finance',
  socialni: 'social',
  zdravotni: 'health',
}

const selectedIndex = ref(0)

function selectActivity(activity: SimulatorActivity, index: number) {
  selected.value = activity
  selectedIndex.value = index
  simulatorAnswered.value = false
}

function goBack() {
  selected.value = null
  simulatorAnswered.value = false
}

function goNext() {
  const nextIndex = selectedIndex.value + 1
  const nextActivity = activities.value[nextIndex]
  if (nextActivity) {
    selectActivity(nextActivity, nextIndex)
  }
}

function isCompleted(activity: SimulatorActivity) {
  return activity.type === 'sr'
    ? answerLevels.has(activity.id)
    : completedSimulators.value.has(activity.id)
}

function onSimulatorAnswered(id: string) {
  completedSimulators.value.add(id)
  if (selected.value?.id === id) simulatorAnswered.value = true
}

watch(
  activities,
  async (currentActivities, _, onCleanup) => {
    goBack()
    if (currentActivities.length === 0 || !authService.isLoggedIn()) {
      return
    }

    let active = true
    onCleanup(() => {
      active = false
    })

    if (currentActivities.some(({ type }) => type === 'sr')) {
      void loadAnswers()
    }

    try {
      const ids = await simulatorService.getCompletedSimulators()
      if (active) {
        for (const id of ids) completedSimulators.value.add(id)
      }
    } catch {
      // Completion history is optional when opening an activity.
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="px-4 border-t bg-white">
    <div class="w-full md:w-4/5 mx-auto content-evenly py-16">
      <!-- List view -->
      <div v-if="!selected" class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold mb-8">Otestuj své znalosti</h1>
        <ul class="space-y-3">
          <li v-for="(activity, index) in activities" :key="activity.id">
            <button
              @click="selectActivity(activity, index)"
              :class="[
                getColor('bg', '50', route.params.category as NestorCategories),
                getColor('border', '200', route.params.category as NestorCategories),
                getColor('hover:border', '500', route.params.category as NestorCategories),
                'w-full text-left rounded-xl border p-4 transition-colors',
              ]"
            >
              <span :class="getColor('text', '600', route.params.category as NestorCategories)">
                {{ index + 1 }}.
              </span>
              <span class="ml-3 text-black">{{ activity.name }}</span>
              <span v-if="activity.type === 'sr'" class="ml-3 text-sm text-gray-600">
                Sebereflexe
              </span>
              <template v-if="isCompleted(activity)">
                <font-awesome-icon
                  :icon="faCheckCircle"
                  :class="getColor('text', '500', route.params.category as NestorCategories)"
                  class="ml-2"
                />
                <span class="sr-only">Dokončeno</span>
              </template>
            </button>
          </li>
        </ul>
      </div>

      <!-- Detail view -->
      <div v-else class="max-w-6xl mx-auto">
        <button
          @click="goBack"
          :class="getColor('text', '600', route.params.category as NestorCategories)"
          class="mb-6 flex items-center gap-2 font-medium hover:underline"
        >
          <font-awesome-icon :icon="faArrowLeft" />
          Zpět na seznam
        </button>
        <SimulatorComponent
          v-if="selected.type === 'sim'"
          :key="selected.id"
          :model="selected"
          :visual-class="colorMap[route.params.category as string]"
          @answered="onSimulatorAnswered"
        />
        <template v-else>
          <h2>{{ selected.name }}</h2>
          <SelfReflectionAssessment
            :key="selected.id"
            :statements="[selected]"
            :answer-levels="answerLevels"
            :load-failed="loadFailed"
            :save-answer="saveAnswer"
            @retry-load="loadAnswers"
          />
        </template>
        <div v-if="answered" class="mt-8 flex gap-4 justify-center">
          <button @click="goBack" :class="colorMap[route.params.category as string]" class="button">
            Zpět na seznam
          </button>
          <button
            v-if="activities[selectedIndex + 1]"
            @click="goNext"
            :class="colorMap[route.params.category as string]"
            class="button"
          >
            {{ activities[selectedIndex + 1]?.type === 'sr' ? 'Další sebereflexe' : 'Další test' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
