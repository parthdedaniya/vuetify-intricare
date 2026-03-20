<template>
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" :style="color ? { color } : {}">
    <path d="M5.25 9.333L7.583 7 5.25 4.667" stroke="currentColor" stroke-width="1.125" stroke-linecap="round"
      stroke-linejoin="round" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>