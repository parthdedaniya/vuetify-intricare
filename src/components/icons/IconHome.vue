<template>
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" :style="color ? { color } : {}">
    <path
      d="M1.167 5.25L7 1.167 12.833 5.25V12.25a.583.583 0 01-.583.583H9.333V9.333H4.667v3.5H1.75a.583.583 0 01-.583-.583V5.25z"
      stroke="currentColor" stroke-width="1.125" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>