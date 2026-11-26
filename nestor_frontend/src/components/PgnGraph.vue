<script setup lang="ts">
import { computed } from 'vue'

export interface PgnGraphDatum {
  label: string
  value: number
  max: number
  color: string
}

const props = withDefaults(
  defineProps<{
    data: PgnGraphDatum[]
    size?: number
  }>(),
  {
    size: 320,
  },
)

const padding = 56
const labelMargin = 32
const graphWidth = computed(() => props.size + labelMargin * 2)
const cx = computed(() => props.size / 2)
const cy = computed(() => props.size / 2)
const radius = computed(() => (props.size - padding * 2) / 2)
const ringCount = 4

const angles = computed(() =>
  props.data.map((_, i) => {
    const n = props.data.length
    return (Math.PI * 2 * i) / n - Math.PI / 2
  }),
)

function pointAt(angle: number, r: number) {
  return {
    x: cx.value + r * Math.cos(angle),
    y: cy.value + r * Math.sin(angle),
  }
}

const gridRings = computed(() => {
  return Array.from({ length: ringCount }, (_, i) => {
    const r = (radius.value * (i + 1)) / ringCount
    const pts = angles.value.map((a) => pointAt(a, r))
    return pts.map((p) => `${p.x},${p.y}`).join(' ')
  })
})

const axisLines = computed(() => angles.value.map((a) => pointAt(a, radius.value)))

const scorePoints = computed(() =>
  props.data.map((d, i) => {
    const ratio = Math.max(0, Math.min(1, d.value / d.max))
    return pointAt(angles.value[i]!, ratio * radius.value)
  }),
)

const scorePolygon = computed(() => scorePoints.value.map((p) => `${p.x},${p.y}`).join(' '))

const labelPositions = computed(() =>
  props.data.map((d, i) => {
    const labelRadius = radius.value + 22
    const p = pointAt(angles.value[i]!, labelRadius)
    return { ...p, color: d.color, label: d.label }
  }),
)
</script>

<template>
  <svg
    :viewBox="`${-labelMargin} 0 ${graphWidth} ${size}`"
    :width="graphWidth"
    :height="size"
    class="mx-auto h-auto max-w-full"
    role="img"
    aria-label="PGN graf gramotností"
  >
    <!-- Grid rings -->
    <polygon
      v-for="(ring, i) in gridRings"
      :key="`ring-${i}`"
      :points="ring"
      fill="none"
      stroke="#e5e7eb"
      stroke-width="1"
    />

    <!-- Axis lines -->
    <line
      v-for="(pt, i) in axisLines"
      :key="`axis-${i}`"
      :x1="cx"
      :y1="cy"
      :x2="pt.x"
      :y2="pt.y"
      stroke="#e5e7eb"
      stroke-width="1"
    />

    <!-- Score polygon -->
    <polygon
      :points="scorePolygon"
      fill="rgba(68,85,34,0.18)"
      stroke="#445522"
      stroke-width="2"
      stroke-linejoin="round"
    />

    <!-- Score vertices -->
    <circle
      v-for="(pt, i) in scorePoints"
      :key="`pt-${i}`"
      :cx="pt.x"
      :cy="pt.y"
      r="4"
      :fill="data[i]!.color"
      stroke="white"
      stroke-width="1.5"
    />

    <!-- Labels -->
    <text
      v-for="(lbl, i) in labelPositions"
      :key="`label-${i}`"
      :x="lbl.x"
      :y="lbl.y"
      :fill="lbl.color"
      text-anchor="middle"
      dominant-baseline="middle"
      class="text-[13px] font-bold"
    >
      {{ lbl.label }}
    </text>
  </svg>
</template>
