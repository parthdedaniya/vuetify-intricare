<template>
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"
    :style="color ? { color } : {}">
    <path
      d="M1.75 9.9165C1.75 10.459 1.75 10.7303 1.80963 10.9528C1.97145 11.5567 2.44316 12.0284 3.04707 12.1902C3.26961 12.2498 3.54085 12.2498 4.08333 12.2498H9.91664C10.4591 12.2498 10.7304 12.2498 10.9529 12.1902C11.5569 12.0284 12.0285 11.5567 12.1904 10.9528C12.25 10.7303 12.25 10.459 12.25 9.9165"
      stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
    <path
      d="M9.62499 4.37498C9.62499 4.37498 7.69171 1.75001 6.99999 1.75C6.30821 1.74999 4.375 4.375 4.375 4.375M6.99999 2.33333V9.33336"
      stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>