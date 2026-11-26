<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Highlight from '@/components/Highlight.vue'
import DecisionActivity from '@/components/DecisionActivity.vue'
import SequentialQuiz from '@/components/SequentialQuiz.vue'
import SelfReflectionAssessment from '@/components/SelfReflectionAssessment.vue'
import DigitalCourseNavigation from '@/components/DigitalCourseNavigation.vue'
import DigitalCourseContents from '@/components/DigitalCourseContents.vue'
import { getDigitalCourseSteps, type DigitalCourse } from '@/models/digitalCourse'
import { useCategoryTheme } from '@/composables/useCategoryTheme'
import { useSelfReflectionAnswers } from '@/composables/useSelfReflectionAnswers'

const props = defineProps<{ course: DigitalCourse }>()
const route = useRoute()
const { colorBorder, colorText } = useCategoryTheme()
const { answerLevels, loadFailed, loadAnswers, saveAnswer } = useSelfReflectionAnswers()
const expandedCards = ref<string[]>([])
const practiceResults = computed(() => [
  {
    threshold: 0,
    text: 'Můžete si otázky projít znovu nebo pokračovat k sebehodnocení.',
  },
  {
    threshold: props.course.practice.length,
    text: 'Výborně! Na všechny otázky jste odpověděli správně. Můžete pokračovat k sebehodnocení.',
  },
])

function toggleCard(title: string) {
  expandedCards.value = expandedCards.value.includes(title)
    ? expandedCards.value.filter((item) => item !== title)
    : [...expandedCards.value, title]
}
const steps = computed(() => getDigitalCourseSteps(props.course))
const currentIndex = computed(() =>
  steps.value.findIndex((step) => step.path === route.path.replace(/\/+$/, '')),
)
const current = computed(() => steps.value[currentIndex.value]!)
onMounted(() => {
  if (current.value.stage === 'reflection') void loadAnswers()
})
const lesson = computed(() => current.value.lesson)
const coursePath = computed(() => steps.value[0]!.path)
const lessonNumber = computed(
  () => props.course.lessons.findIndex((item) => item.id === lesson.value?.id) + 1,
)
const breadcrumbs = computed(() => [
  { name: 'Domů', to: '/' },
  { to: '/digitalni' },
  { name: 'Jak na počítače a internet', to: '/digitalni/digcomp' },
  { name: props.course.title, to: coursePath.value },
  ...(current.value.stage === 'introduction'
    ? []
    : [{ name: current.value.title, to: route.path }]),
])
</script>

<template>
  <div class="flex w-full">
    <div class="mx-auto w-full min-w-0 max-w-6xl px-4 lg:w-4/5 xl:3/5">
      <Breadcrumbs :breadcrumbs="breadcrumbs" class="mb-4 [&_ol]:flex-wrap [&_ol]:gap-y-2" />
      <DigitalCourseContents
        v-if="current.stage !== 'introduction'"
        :steps="steps"
        :current-index="currentIndex"
      />
      <article>
        <template v-if="current.stage === 'introduction'">
          <h1>{{ course.title }}</h1>
          <p v-for="paragraph in course.introduction" :key="paragraph">{{ paragraph }}</p>
          <blockquote class="my-6 border-l-4 pl-4 italic" :class="colorBorder">
            <p class="mb-1">„{{ course.quote.text }}“</p>
            <cite class="not-italic">— {{ course.quote.author }}</cite>
          </blockquote>
          <section class="box digital my-6 !font-normal" aria-labelledby="course-goals-title">
            <h2 id="course-goals-title" class="!mt-0">Po kurzu budete umět</h2>
            <ul class="space-y-3">
              <li v-for="goal in course.goals" :key="goal" class="flex items-baseline gap-3">
                <span aria-hidden="true" class="font-bold text-green-700">✓</span>
                <span>{{ goal }}</span>
              </li>
            </ul>
          </section>
          <DigitalCourseContents :steps="steps" :current-index="currentIndex" />
          <p class="my-6">
            <a
              :href="course.printablePdfUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="button digital inline-block"
            >Verze kurzu pro tisk (PDF)</a>
            <span class="mt-2 block">
              PDF se otevře v nové kartě, kde si ho můžete vytisknout nebo uložit.
            </span>
          </p>
        </template>

        <template v-else-if="lesson">
          <p class="mb-0 mt-6 font-semibold" :class="colorText">
            Lekce {{ lessonNumber }} z {{ course.lessons.length }}
          </p>
          <h1 class="mt-2">{{ lesson.title }}</h1>
          <p v-for="paragraph in lesson.paragraphs" :key="paragraph">{{ paragraph }}</p>
          <div v-if="lesson.links" class="my-6">
            <h2>Užitečné zdroje</h2>
            <ul class="space-y-3">
              <li v-for="link in lesson.links" :key="link.href" class="box digital !font-normal">
                <p class="mb-1">{{ link.description }}</p>
                <a
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block break-words underline"
                >
                  <span class="font-semibold">{{ link.title }}</span
                  ><br />
                  {{ link.href }}
                </a>
              </li>
            </ul>
          </div>
          <Highlight :hide-parrot="true"><strong>Tip:</strong> {{ lesson.tip }}</Highlight>
          <section v-if="lesson.cards" aria-labelledby="course-cards-title">
            <h2 id="course-cards-title">Vyzkoušejte si to</h2>
            <p>{{ lesson.cardInstruction }}</p>
            <div class="term-grid digital">
              <button
                v-for="(card, index) in lesson.cards"
                :key="card.title"
                type="button"
                class="!text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                :aria-expanded="expandedCards.includes(card.title)"
                :aria-controls="`${lesson.id}-card-${index}`"
                @click="toggleCard(card.title)"
              >
                <span class="flex items-center justify-between gap-3">
                  {{ card.title }}
                  <span aria-hidden="true">{{ expandedCards.includes(card.title) ? '−' : '+' }}</span>
                </span>
                <span
                  :id="`${lesson.id}-card-${index}`"
                  v-show="expandedCards.includes(card.title)"
                  class="mt-3 block"
                >{{ card.text }}</span>
              </button>
            </div>
          </section>
          <section v-if="lesson.decisions" aria-labelledby="course-decisions-title">
            <h2 id="course-decisions-title">Vyzkoušejte si to</h2>
            <p v-if="lesson.activityIntroduction">{{ lesson.activityIntroduction }}</p>
            <div class="space-y-6">
              <DecisionActivity
                v-for="activity in lesson.decisions"
                :key="activity.id"
                :activity="activity"
              />
            </div>
          </section>
        </template>

        <template v-else-if="current.stage === 'practice'">
          <h1>Ověřte si, co už umíte</h1>
          <p>
            Klepněte na odpověď, která vám připadá správná. Hned uvidíte, jestli jste se trefili.
            Po zodpovězení všech otázek si můžete kvíz zkusit znovu.
          </p>
          <SequentialQuiz
            :key="course.slug"
            :questions="course.practice"
            :results="practiceResults"
            :quiz-name="`digcomp-${course.slug}-zaverecny-kviz`"
          />
        </template>

        <template v-else-if="current.stage === 'reflection'">
          <h1>Co už zvládám</h1>
          <p>
            U každé věty vyberte, co o sobě platí. Přihlášeným uživatelům se odpovědi ukládají
            do pasu PGN.
          </p>
          <SelfReflectionAssessment
            :statements="course.reflection"
            :answer-levels="answerLevels"
            :load-failed="loadFailed"
            :save-answer="saveAnswer"
            @retry-load="loadAnswers"
          />
        </template>

        <template v-else-if="current.stage === 'summary'">
          <h1>Zapamatujte si</h1>
          <div class="space-y-6">
            <section class="box digital !font-normal" aria-labelledby="course-summary-title">
              <h2 id="course-summary-title" class="!mt-0"><span aria-hidden="true">📌</span> Tahák</h2>
              <ul class="space-y-3">
                <li v-for="item in course.summary" :key="item" class="flex items-baseline gap-3">
                  <span aria-hidden="true" class="font-bold text-green-700">✓</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </section>
            <section class="box digital !font-normal" aria-labelledby="course-contacts-title">
              <h2 id="course-contacts-title" class="!mt-0">Když si nevíte rady</h2>
              <dl class="divide-y">
                <div
                  v-for="contact in course.contacts"
                  :key="contact.name"
                  class="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt>{{ contact.name }}</dt>
                  <dd>
                    <a
                      :href="`tel:${contact.value.replace(/\s/g, '')}`"
                      class="whitespace-nowrap font-semibold underline"
                      >{{ contact.value }}</a
                    >
                  </dd>
                </div>
              </dl>
            </section>
            <section class="box digital !font-normal" aria-labelledby="course-next-title">
              <h2 id="course-next-title" class="!mt-0">Co dál?</h2>
              <p class="font-semibold" :class="colorText">
                <RouterLink :to="course.nextCourse.path" class="underline">
                  {{ course.nextCourse.title }}
                </RouterLink>
              </p>
              <p class="mb-0">{{ course.nextCourse.description }}</p>
            </section>
          </div>
        </template>

        <DigitalCourseNavigation :steps="steps" :current-index="currentIndex" />
        <p class="mt-8 text-sm text-gray-600">
          {{ course.attribution }} ·
          <a
            href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.cs"
            target="_blank"
            rel="noopener noreferrer"
            class="underline"
            >CC BY-NC-ND 4.0</a
          >
          <span class="mt-1 block">{{ course.framework }}</span>
        </p>
      </article>
    </div>
  </div>
</template>
