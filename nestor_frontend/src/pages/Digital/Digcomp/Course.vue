<script setup lang="ts">
import { useRoute } from 'vue-router'
import DigitalCoursePage from '@/components/DigitalCoursePage.vue'
import type { DigitalCourse } from '@/models/digitalCourse'

defineProps<{ course: DigitalCourse }>()
const route = useRoute()
</script>

<template>
  <!-- Route changes remount all local activity state, including between courses. -->
  <DigitalCoursePage :key="route.path" :course="course" />
</template>
