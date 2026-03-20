<template>
  <v-navigation-drawer v-model="drawer" :rail="isCollapsed" :rail-width="60" permanent :width="260" elevation="0"
    class="border-0" :class="isCollapsed ? 'px-0' : 'px-[13px]'">

    <div class="flex items-center min-h-[51px] mb-6 pt-[25px]" :class="isCollapsed
      ? 'justify-center'
      : 'justify-between'">
      <template v-if="!isCollapsed">
        <div class="flex items-center">
          <img src="@/assets/logo-app.png" alt="Logo" class="brand-logo" />
          <span class="font-semibold text-[17px] sidebar-brand-text whitespace-nowrap ml-[6px]">
            Frontend Task
          </span>
        </div>
        <v-btn density="compact" variant="text" icon class="sidebar-toggle-btn" @click="isCollapsed = true"
          title="Collapse sidebar">
          <IconSidebarCollapse />
        </v-btn>
      </template>

      <template v-else>
        <div class="flex flex-col items-center gap-2 w-full">
          <img src="@/assets/logo-app.png" alt="Logo" class="brand-logo" />
          <v-btn density="compact" variant="text" icon class="sidebar-toggle-btn" @click="isCollapsed = false"
            title="Expand sidebar">
            <IconSidebarExpand />
          </v-btn>
        </div>
      </template>
    </div>

    <v-list density="compact" :class="isCollapsed ? 'px-2' : ''">
      <v-list-item v-for="item in navItems" :key="item.name" :value="item.name" :to="item.to"
        :active="isActive(item.to)" active-class="nav-item--active" class="rounded-[4px]" height="42" ripple>
        <template #prepend>
          <v-icon :icon="item.icon" :class="isCollapsed ? 'ml-[-6px]' : ''"></v-icon>
        </template>
        <v-list-item-title v-if="!isCollapsed" class="font-medium text-[15px]">{{ item.name }}</v-list-item-title>

        <v-tooltip v-if="isCollapsed" activator="parent" location="right">
          {{ item.name }}
        </v-tooltip>
      </v-list-item>
    </v-list>

    <div class="flex-1" />

    <Transition name="fade">
      <div v-if="!isCollapsed" class="pb-[25px]">
        <div class="sidebar-user-card rounded-lg px-[13px] pt-[14px] pb-[16px] mb-[9px]">
          <div class="flex items-center gap-3 mb-4">
            <div class="relative">
              <v-avatar size="46">
                <v-img src="@/assets/user-profile.png" alt="John Doe" />
              </v-avatar>
              <span class="status-dot" />
            </div>

            <div>
              <p class="text-[14px] sidebar-user-name">John Doe</p>
              <p class="text-[12px] sidebar-user-role">Admin</p>
            </div>

            <v-btn variant="flat" size="33" class="ml-auto rounded sidebar-logout-btn" title="Logout" icon>
              <IconLogOut />
            </v-btn>
          </div>

          <div>
            <p class="text-[12px] sidebar-email-label">Email</p>
            <p class="text-[14px] sidebar-email-value">johndoe@gmail.com</p>
          </div>
        </div>

        <div class="flex items-center p-1 sidebar-theme-switcher rounded-[67px]">
          <v-btn variant="text" class="theme-btn text-none" :class="{ 'theme-btn--active': themeMode === 'light' }"
            @click="themeMode = 'light'">
            <template v-slot:prepend>
              <IconSun />
            </template>
            <span class="font-medium text-[14px]">Light</span>
          </v-btn>
          <v-btn variant="text" class="theme-btn text-none" :class="{ 'theme-btn--active': themeMode === 'dark' }"
            @click="themeMode = 'dark'">
            <template v-slot:prepend>
              <IconMoon />
            </template>
            <span class="font-medium text-[14px]">Dark</span>
          </v-btn>
        </div>

      </div>
    </Transition>

    <Transition name="fade">
      <div v-if="isCollapsed" class="flex flex-col items-center gap-[10px] pb-5">

        <v-tooltip text="John Doe">
          <template #activator="{ props: ttProps }">
            <div v-bind="ttProps" class="relative">
              <v-avatar size="36">
                <v-img src="@/assets/user-profile.png" alt="John Doe" />
              </v-avatar>
              <span class="status-dot" />
            </div>
          </template>
        </v-tooltip>

        <v-tooltip :text="themeMode === 'light' ? 'Switch to Dark' : 'Switch to Light'" location="right">
          <template #activator="{ props: ttProps }">
            <v-btn v-bind="ttProps" variant="flat" width="38" height="38" min-width="38" class="sidebar-theme-btn rounded-[10px]"
              @click="themeMode = themeMode === 'light' ? 'dark' : 'light'">
              <IconSun v-if="themeMode === 'dark'" />
              <IconMoon v-else />
            </v-btn>
          </template>
        </v-tooltip>

      </div>
    </Transition>

  </v-navigation-drawer>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from 'vuetify'
import IconSidebarCollapse from '@/components/icons/IconSidebarCollapse.vue'
import IconSidebarExpand from '@/components/icons/IconSidebarExpand.vue'
import IconHorn from '@/components/icons/IconHorn.vue'
import IconLogOut from '@/components/icons/IconLogOut.vue'
import IconSun from '@/components/icons/IconSun.vue'
import IconMoon from '@/components/icons/IconMoon.vue'

const route = useRoute()
const vuetifyTheme = useTheme()

const drawer = ref(true)
const isCollapsed = ref(false)

const navItems = [
  { name: 'Campaign', icon: IconHorn, to: '/campaign' },
]

function isActive(path: string): boolean {
  return route.path.startsWith(path)
}

const themeMode = computed({
  get() {
    return vuetifyTheme.global.name.value === 'dark' ? 'dark' : 'light'
  },
  set(value: string) {
    vuetifyTheme.global.name.value = value
  },
})
</script>

<style scoped>
:deep(.v-navigation-drawer__content) {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.brand-logo {
  width: 26px;
  height: 26px;
}

.sidebar-toggle-btn {
  color: rgb(var(--v-theme-on-surface-variant));
}

.sidebar-brand-text {
  color: rgb(var(--v-theme-on-surface));
}

.sidebar-user-card {
  background: rgb(var(--v-theme-surface-variant));
}

.sidebar-user-name {
  color: rgb(var(--v-theme-on-surface));
}

.sidebar-user-role,
.sidebar-email-label {
  color: rgb(var(--v-theme-on-surface-variant));
}

.sidebar-email-value {
  color: rgb(var(--v-theme-on-surface));
}

.sidebar-logout-btn {
  background: color-mix(in srgb, rgb(var(--v-theme-on-surface)) 10%, transparent) !important;
}

.sidebar-theme-switcher {
  background: rgb(var(--v-theme-surface-variant));
}

.sidebar-theme-btn {
  background: rgb(var(--v-theme-surface-variant)) !important;
}

.nav-item--active {
  background: linear-gradient(239.27deg, color-mix(in srgb, rgb(var(--v-theme-primary)) 75%, white) -27.06%, rgb(var(--v-theme-primary)) 83.4%) !important;
  color: rgb(var(--v-theme-on-primary)) !important;
}

:deep(.v-list-item__prepend) {
  display: block;
}

.status-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 13px;
  height: 13px;
  background: rgb(var(--v-theme-surface));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.status-dot::after {
  content: '';
  width: 9px;
  height: 9px;
  background: rgb(var(--v-theme-success));
  border-radius: 50%;
  display: block;
}

.theme-btn {
  gap: 6px;
  flex: 1;
  height: 41px;
  cursor: pointer;
  border-radius: 64px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.theme-btn--active {
  background: rgb(var(--v-theme-surface)) !important;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
