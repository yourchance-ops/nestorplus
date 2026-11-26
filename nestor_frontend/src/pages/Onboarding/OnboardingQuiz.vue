<script setup lang="ts">
import PointQuiz from '@/components/PointQuiz.vue'
import { NestorCategories, type QuizPointQuestion } from '@/models/models'
import { telemetryService } from '@/services/telemetryService'
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    registrationMethod?: number
  }>(),
  {
    registrationMethod: 0,
  },
)

const emit = defineEmits(['complete'])
const step = ref(0)
const points = ref([0, 0, 0, 0, 0])

function detectDevice(): number {
  const ua = navigator.userAgent.toLowerCase()
  if (/tablet|ipad/.test(ua)) return 1
  if (/mobi|android|iphone|phone/.test(ua)) return 0
  return 2
}

function advance(questionare: number, result: number[]) {
  const total = result.reduce((s, a) => s + a, 0)
  points.value[questionare] = total
  step.value++

  telemetryService.sendEvent('register', {
    ageRange: result[0],
    gender: result[1],
    maxEducationLevel: result[2],
    locality: result[3],
    livingSituation: result[4],
    device: detectDevice(),
    registrationMethod: props.registrationMethod,
  })

  emit('complete')
}

const questions: QuizPointQuestion[] = [
  {
    question: 'Kolik je vám let?',
    answers: [
      {
        points: 0,
        text: '65-69',
      },
      {
        points: 1,
        text: '70-74',
      },
      {
        points: 2,
        text: '75-79',
      },
      {
        points: 3,
        text: '80+',
      },
    ],
  },
  {
    question: 'Jaké je vaše pohlaví?',
    answers: [
      {
        points: 0,
        text: 'Muž',
      },
      {
        points: 1,
        text: 'Žena',
      },
      {
        points: 2,
        text: 'Nechci sdělit',
      },
    ],
  },
  {
    question: 'Jakého vzdělání jste dosáhli?',
    answers: [
      {
        points: 0,
        text: 'Základní',
      },
      {
        points: 1,
        text: 'Střední s výučním listem',
      },
      {
        points: 2,
        text: 'Střední s maturitou',
      },
      {
        points: 3,
        text: 'Vysokoškolské',
      },
    ],
  },
  {
    question: 'Jak velká je obec, ve které žijete?',
    answers: [
      {
        points: 0,
        text: 'Do 2 000 obyvatel',
      },
      {
        points: 1,
        text: '2 000 - 10 000 obyvatel',
      },
      {
        points: 2,
        text: '10 000 - 50 000 obyvatel',
      },
      {
        points: 3,
        text: 'Nad 50 000 obyvatel',
      },
    ],
  },
  {
    question: 'Žijete sami, nebo s někým?',
    answers: [
      {
        points: 0,
        text: 'Žiji sám/a',
      },
      {
        points: 1,
        text: 'Společná domácnost',
      },
      {
        points: 2,
        text: 'DPS (domov pro seniory s péčí)',
      },
      {
        points: 3,
        text: 'Domov pro seniory',
      },
      {
        points: 4,
        text: 'Nechci sdělit',
      },
    ],
  },
]
</script>

<template>
  <div class="flex w-full">
    <div class="w-full max-w-6xl mx-auto">
      <PointQuiz
        v-if="step == 0"
        @complete="(p) => advance(0, p)"
        :questions="questions"
        :category-slug-override="NestorCategories.CUSTOM"
        :skip-telemetry="true"
        :hide-answer-feedback="true"
        class="!border-0 !bg-transparent !shadow-none !rounded-none !p-0 md:!p-0"
      />
      <div v-if="step == 1">
        <h2>🎉 Hotovo!</h2>
      </div>
    </div>
  </div>
</template>
