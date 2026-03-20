<template>
  <div class="sender-profiles-step">
    <v-btn-toggle v-model="senderProfileTab" mandatory color="primary" class="sender-tabs border-primary"
      density="compact">
      <v-btn value="linkedin" variant="outlined" class="sender-tab">LinkedIn Profile</v-btn>
      <v-btn value="email" variant="outlined" class="sender-tab">Email Accounts</v-btn>
    </v-btn-toggle>

    <div v-if="senderProfileTab === 'linkedin'" class="sender-profile-card">
      <div class="sender-profile-card__header">
        <div class="sender-profile-card__header-text">
          <div class="flex items-center gap-2 mb-1">
            <v-icon icon="mdi-linkedin" size="22" color="primary" />
            <h3 class="sender-profile-card__title">LinkedIn Profile</h3>
          </div>
          <p class="sender-profile-card__subtitle">
            Pick which LinkedIn profiles you want to use for this campaign.
          </p>
        </div>
        <v-btn variant="flat" size="small" class="btn-primary-gradient px-4 py-2">+ Add Account</v-btn>
      </div>

      <div class="sender-profile-card__toolbar">
        <div class="sender-profile-card__toolbar-left">
          <span class="sender-profile-card__show-label">Show</span>
          <v-select v-model="itemsPerPage" :items="[10, 25, 50]" density="compact" hide-details variant="outlined"
            class="sender-profile-card__per-page" />
        </div>
        <v-text-field v-model="senderSearch" placeholder="Search" density="compact" hide-details variant="outlined"
          prepend-inner-icon="mdi-magnify" class="sender-profile-card__search" />
      </div>

      <v-data-table :headers="senderHeaders" :items="senderProfiles" :search="senderSearch"
        :items-per-page="itemsPerPage" class="sender-table" hide-default-footer show-select>
        <template v-slot:[slots.name]="{ item }">
          <div class="flex items-center gap-3">
            <v-avatar size="36" class="sender-avatar">
              <v-img v-if="item.avatar" :src="item.avatar" />
              <span v-else class="sender-avatar-text">{{ getInitials(item.name) }}</span>
            </v-avatar>
            <div class="flex flex-col gap-0.5">
              <span class="sender-name">{{ item.name }}</span>
              <span class="sender-connections">{{ item.connections }} connections</span>
            </div>
          </div>
        </template>
        <template v-slot:[slots.health]="{ item }">
          <div class="flex items-center">
            <v-progress-circular :model-value="item.health" :size="44" :width="4" color="#F97316"
              class="sender-health-gauge">
              <span class="sender-health-value">{{ item.health }}</span>
            </v-progress-circular>
          </div>
        </template>
        <template v-slot:[slots.dailyLimits]="{ item }">
          <v-chip size="small" variant="outlined" class="sender-chip">{{ item.dailyLimits }}</v-chip>
        </template>
        <template v-slot:[slots.accountType]="{ item }">
          <div class="flex items-center gap-1.5 text-sm text-[rgb(var(--v-theme-on-surface))]">
            <v-icon icon="mdi-linkedin" size="18" color="primary" />
            <span>{{ item.accountType }}</span>
          </div>
        </template>
        <template v-slot:[slots.status]="{ item }">
          <v-chip :color="item.statusColor" size="small" class="sender-status-chip">{{ item.status }}</v-chip>
        </template>
      </v-data-table>
    </div>

    <div v-else class="sender-profile-card">
      <p class="sender-placeholder">Email accounts configuration</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const slots = {
  name: 'item.name',
  health: 'item.health',
  dailyLimits: 'item.dailyLimits',
  accountType: 'item.accountType',
  status: 'item.status',
}

const senderProfileTab = ref<'linkedin' | 'email'>('linkedin')
const senderSearch = ref('')
const itemsPerPage = ref(10)
const senderHeaders = [
  { title: 'NAME', key: 'name', sortable: false },
  { title: 'HEALTH', key: 'health', sortable: false, width: '100px' },
  { title: 'DAILY LIMITS', key: 'dailyLimits', sortable: false },
  { title: 'ACCOUNT TYPE', key: 'accountType', sortable: false },
  { title: 'STATUS', key: 'status', sortable: false, width: '120px' }
]
const senderProfiles = ref([
  {
    name: 'Edgar Jones',
    connections: '1,250',
    health: 72,
    dailyLimits: 'Invites: 40 / day',
    accountType: 'Premium',
    status: 'Connected',
    statusColor: '#28C76F',
    avatar: new URL('@/assets/edgar-jones.png', import.meta.url).href
  }
])

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('')
}
</script>

<style scoped>
.sender-profiles-step {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}

.sender-tabs :deep(.v-btn:not(:first-child)) {
  border-left: 1px solid rgb(var(--v-theme-primary));
}

.sender-tabs :deep(.v-btn--active) {
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 15%, rgb(var(--v-theme-surface))) !important;
  color: rgb(var(--v-theme-primary)) !important;
}

.sender-tabs :deep(.v-btn:not(.v-btn--active)) {
  color: rgb(var(--v-theme-primary));
}

.sender-profile-card {
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 8px;
  overflow: hidden;
  background: rgb(var(--v-theme-surface));
}

.sender-profile-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid rgb(var(--v-theme-outline));
}

.sender-profile-card__header-text {
  flex: 1;
}

.sender-profile-card__title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: rgb(var(--v-theme-on-surface));
  margin: 0;
}

.sender-profile-card__subtitle {
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  color: rgb(var(--v-theme-on-surface-variant));
  margin: 0;
}

.sender-profile-card__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 24px;
  border-bottom: 1px solid rgb(var(--v-theme-outline));
}

.sender-profile-card__toolbar-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sender-profile-card__show-label {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.sender-profile-card__per-page {
  max-width: 80px;
}

.sender-profile-card__per-page :deep(.v-field__input),
.sender-profile-card__search :deep(.v-field__input) {
  color: rgb(var(--v-theme-on-surface)) !important;
}

.sender-profile-card__search {
  max-width: 240px;
}

.sender-table {
  font-family: 'Montserrat', sans-serif;
  background: rgb(var(--v-theme-surface)) !important;
}

.sender-table :deep(.v-table),
.sender-table :deep(.v-data-table__wrapper),
.sender-table :deep(table) {
  background: rgb(var(--v-theme-surface)) !important;
}

.sender-table :deep(thead th) {
  font-family: 'Inter', sans-serif !important;
  font-weight: 500 !important;
  font-size: 12px !important;
  color: rgb(var(--v-theme-on-surface-variant)) !important;
  background: rgb(var(--v-theme-surface)) !important;
  border-bottom: 1px solid rgb(var(--v-theme-outline)) !important;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.sender-table :deep(tbody tr) {
  background: rgb(var(--v-theme-surface)) !important;
}

.sender-table :deep(tbody tr:hover) {
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 6%, rgb(var(--v-theme-surface))) !important;
}

.sender-table :deep(tbody td) {
  border-bottom: 1px solid rgb(var(--v-theme-outline)) !important;
  color: rgb(var(--v-theme-on-surface)) !important;
}

.sender-table :deep(.v-data-table__td) {
  color: rgb(var(--v-theme-on-surface)) !important;
}

.sender-table :deep(.v-checkbox-btn .v-selection-control__input) {
  color: rgb(var(--v-theme-primary)) !important;
}

.sender-avatar {
  flex-shrink: 0;
  background: rgb(var(--v-theme-surface-variant)) !important;
}

.sender-avatar-text {
  font-size: 12px;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface-variant));
}

.sender-name {
  font-weight: 600;
  font-size: 14px;
  color: rgb(var(--v-theme-on-surface));
}

.sender-connections {
  font-size: 12px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.sender-health-gauge {
  position: relative;
}

.sender-health-value {
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface));
}

.sender-chip {
  font-size: 12px;
  border-color: rgb(var(--v-theme-outline)) !important;
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

.sender-status-chip {
  color: rgb(var(--v-theme-on-primary)) !important;
  border: none !important;
}

.sender-placeholder {
  padding: 32px 24px;
  color: rgb(var(--v-theme-on-surface-variant));
  margin: 0;
}

@media (max-width: 1024px) {
  .sender-profile-card__header {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .sender-profile-card__header :deep(.v-btn) {
    align-self: flex-start;
  }

  .sender-profile-card__toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .sender-profile-card__search {
    max-width: none;
    width: 100%;
  }
}

@media (max-width: 600px) {
  .sender-tabs {
    width: 100%;
  }

  .sender-tabs :deep(.v-btn) {
    flex: 1 1 50%;
    min-width: 0;
    font-size: 12px !important;
    padding-inline: 8px !important;
  }

  .sender-table {
    overflow-x: auto;
  }
}
</style>
