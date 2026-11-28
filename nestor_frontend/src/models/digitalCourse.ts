import type { DecisionQuestion } from '@/models/decisionActivity'
import type { QuizQuestion } from '@/models/models'
import type { SelfReflectionStatement } from '@/models/selfReflection'

export interface CourseLink {
  title: string
  href: string
  description: string
  source: string
}

export interface CourseCard {
  title: string
  text: string
}

export interface DigitalLesson {
  id: string
  slug: string
  title: string
  paragraphs: string[]
  tip: string
  cards?: CourseCard[]
  cardInstruction?: string
  links?: CourseLink[]
  activityIntroduction?: string
  decisions?: DecisionQuestion[]
}

export interface DigitalCourse {
  slug: string
  title: string
  printablePdfUrl: string
  introduction: string[]
  quote: { text: string; author: string }
  goals: string[]
  lessons: DigitalLesson[]
  practice: QuizQuestion[]
  reflection: SelfReflectionStatement[]
  summary: string[]
  attribution: string
  framework: string
  contacts: { name: string; value: string }[]
  nextCourse: { title: string; description: string; path: string }
}

export type DigitalCourseStage = 'introduction' | 'lesson' | 'practice' | 'reflection' | 'summary'

export interface DigitalCourseStep {
  path: string
  title: string
  stage: DigitalCourseStage
  lesson?: DigitalLesson
}

export function getDigitalCourseSteps(course: DigitalCourse): DigitalCourseStep[] {
  const path = `/digitalni/digcomp/${course.slug}`
  return [
    { path, title: 'Úvod a obsah kurzu', stage: 'introduction' },
    ...course.lessons.map((lesson) => ({
      path: `${path}/${lesson.slug}`,
      title: lesson.title,
      stage: 'lesson' as const,
      lesson,
    })),
    { path: `${path}/procviceni`, title: 'Procvičování', stage: 'practice' },
    { path: `${path}/sebehodnoceni`, title: 'Co už zvládám', stage: 'reflection' },
    { path: `${path}/shrnuti`, title: 'Zapamatujte si', stage: 'summary' },
  ]
}
