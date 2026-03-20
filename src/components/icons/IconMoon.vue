<template>
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" :style="color ? { color } : {}">
    <path d="M17.5 10.833A7.5 7.5 0 119.167 2.5a5.833 5.833 0 108.333 8.333z" stroke="currentColor" stroke-width="1.284"
      stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>