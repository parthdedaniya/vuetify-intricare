<template>
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" :style="color ? { color } : {}">
    <circle cx="10" cy="10" r="4" stroke="currentColor" stroke-width="1.284" />
    <path
      d="M10 1.667V3.333M10 16.667V18.333M1.667 10H3.333M16.667 10H18.333M3.982 3.982l1.178 1.178M14.84 14.84l1.178 1.178M3.982 16.018l1.178-1.178M14.84 5.16l1.178-1.178"
      stroke="currentColor" stroke-width="1.284" stroke-linecap="round" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>