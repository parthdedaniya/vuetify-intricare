<template>
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" :style="color ? { color } : {}">
    <path
      d="M12.413 5.136C12.373 4.2 12.254 3.604 11.901 3.145C11.765 2.967 11.605 2.807 11.426 2.671C10.733 2.14 9.727 2.14 7.716 2.14H7.287C4.861 2.14 3.648 2.14 2.894 2.892C2.14 3.645 2.14 4.855 2.14 7.277L2.14 13.269C2.14 15.69 2.14 16.901 2.894 17.653C3.648 18.405 4.861 18.405 7.287 18.405H7.716C9.727 18.405 10.733 18.405 11.426 17.875C11.605 17.738 11.765 17.579 11.901 17.401C12.254 16.942 12.373 16.345 12.413 15.409"
      stroke="currentColor" stroke-width="1.284" stroke-linecap="round" stroke-linejoin="round" />
    <path
      d="M17.549 10.273H7.277M15.409 13.269C15.409 13.269 18.405 11.062 18.405 10.273C18.405 9.483 15.409 7.277 15.409 7.277"
      stroke="currentColor" stroke-width="1.284" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{
  color?: string
}>()
</script>