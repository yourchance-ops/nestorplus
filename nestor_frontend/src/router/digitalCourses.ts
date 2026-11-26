import type { RouteRecordRaw } from 'vue-router'
import { getDigitalCourseSteps } from '@/models/digitalCourse'
import { digitalCourses } from '@/pages/Digital/Digcomp/courses'

export const digitalCourseRoutes: RouteRecordRaw[] = digitalCourses.flatMap((course) =>
  getDigitalCourseSteps(course).map((step) => ({
    path: step.path,
    name: `Digcomp-${course.slug}-${step.lesson?.slug ?? step.stage}`,
    component: () => import('@/pages/Digital/Digcomp/Course.vue'),
    props: { course },
    meta: {
      title: step.stage === 'introduction' ? course.title : step.title,
      requiresAuth: true,
    },
  })),
)
