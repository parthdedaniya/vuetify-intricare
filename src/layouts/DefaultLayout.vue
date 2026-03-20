<template>
  <AppSidebar />
  <v-main class="!bg-[rgb(var(--v-theme-background))] min-w-0">
    <div class="pt-3 px-4 sm:pt-[15px] sm:px-6 md:px-7">
      <AppNavbar />
    </div>
    <div
      class="mt-4 mx-4 mb-2 min-h-[calc(100vh-88px)] sm:mt-[21px] sm:mx-6 sm:mb-0 md:mx-7 md:ml-[25px] bg-[rgb(var(--v-theme-surface))] min-w-0 sm:min-h-[calc(100vh-98px)]">
      <router-view />
    </div>
  </v-main>
</template>

<script lang="ts" setup>
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppNavbar from '@/components/layout/AppNavbar.vue'
</script>
