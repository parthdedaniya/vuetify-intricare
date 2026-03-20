<template>
  <div
    class="flex items-center justify-between gap-2 h-[62px] px-3 sm:px-[25px] rounded-md bg-[rgb(var(--v-theme-surface))] shadow-[0_4px_24px_rgba(0,0,0,0.12)] min-w-0">
    <div class="flex items-center gap-2 min-w-0 flex-1">
      <router-link to="/" class="flex items-center no-underline">
        <IconHome />
      </router-link>

      <IconGreaterThan />

      <span class="font-normal text-sm text-[rgb(var(--v-theme-on-surface-variant))] truncate">{{ pageTitle }}</span>
    </div>

    <div class="flex items-center gap-2 sm:gap-3 shrink-0">
      <div class="text-right">
        <p class="text-sm">John Doe</p>
        <p class="text-xs">Admin</p>
      </div>
      <div class="relative">
        <v-avatar size="38">
          <v-img src="@/assets/user-profile.png" alt="John Doe" />
        </v-avatar>
        <span class="navbar-user-dot" />
      </div>
    </div>

  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import IconHome from '@/components/icons/IconHome.vue'
import IconGreaterThan from '@/components/icons/IconGreaterThan.vue'

const route = useRoute()

const pageTitle = computed(() => {
  const name = route.name as string
  return name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
})
</script>

<style scoped>
.navbar-user-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 11px;
  height: 11px;
  background: rgb(var(--v-theme-surface));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.navbar-user-dot::after {
  content: '';
  width: 7.5px;
  height: 7.5px;
  background: rgb(var(--v-theme-success));
  border-radius: 50%;
  display: block;
}
</style>
