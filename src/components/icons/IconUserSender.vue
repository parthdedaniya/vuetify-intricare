<template>
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"
    :style="color ? { color } : {}">
    <path
      d="M11.25 5.625C11.25 3.55393 9.57105 1.875 7.5 1.875C5.42893 1.875 3.75 3.55393 3.75 5.625C3.75 7.69605 5.42893 9.375 7.5 9.375C9.57105 9.375 11.25 7.69605 11.25 5.625Z"
      stroke="currentColor" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M2.25 14.625C2.25 11.7255 4.60051 9.375 7.5 9.375C8.2 9.375 8.85 9.52 9.4 9.78" stroke="currentColor"
      stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round" />
    <g transform="translate(10.5, 10.5) scale(1.1)">
      <path
        d="M3.31138 1.19813C4.72539 0.716082 5.43237 0.475062 5.81266 0.85533C6.19291 1.2356 5.95189 1.9426 5.46987 3.35661L5.14159 4.31952C4.77141 5.40546 4.5863 5.94842 4.28116 5.99335C4.19915 6.00544 4.11424 5.99818 4.03306 5.97212C3.7312 5.87521 3.57162 5.30271 3.25247 4.15775C3.18168 3.90378 3.14629 3.77678 3.06567 3.67979C3.04228 3.65165 3.01633 3.62571 2.9882 3.60231C2.8912 3.52169 2.7642 3.4863 2.51025 3.41551C1.36527 3.09636 0.792785 2.93678 0.695866 2.63492C0.669809 2.55376 0.662538 2.46884 0.674619 2.38681C0.719554 2.08169 1.26253 1.89659 2.34847 1.52638L3.31138 1.19813Z"
        stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </g>
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>
