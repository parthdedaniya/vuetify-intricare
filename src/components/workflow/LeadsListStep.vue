<template>
  <div class="step-panel">
    <div class="form-section">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Campaign Name</label>
          <v-text-field v-model="campaignName" variant="outlined" density="compact" hide-details
            placeholder="e.g. Founder Outreach – India" class="app-form-input max-w-full" />
          <span class="form-helper">Give your workflow a clear name so you can find it later.</span>
        </div>

        <div class="form-group">
          <label class="form-label">Campaign Type</label>
          <v-select v-model="campaignType" :items="campaignTypes" variant="outlined" density="compact" hide-details
            class="app-form-input max-w-full" menu-icon="mdi-chevron-down" />
          <span class="form-helper">Choose how this workflow will start.</span>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Outreach Channel</label>
          <v-btn-toggle v-model="outreachChannel" mandatory class="outreach-toggle" density="compact">
            <v-btn value="email" variant="outlined">Email Only</v-btn>
            <v-btn value="linkedin" variant="outlined">LinkedIn Only</v-btn>
            <v-btn value="both" variant="outlined">LinkedIn + Email</v-btn>
          </v-btn-toggle>
          <span class="form-helper">Select how you want to reach your leads in this workflow.</span>
        </div>

        <div class="form-group">
          <label class="form-label">Sending Schedule</label>
          <div class="schedule-row">
            <v-radio-group v-model="sendingSchedule" hide-details class="schedule-radio-group" :mandatory="false">
              <div v-for="option in sendingScheduleOptions" :key="option.id" class="schedule-card"
                :class="{ 'schedule-card--selected': sendingSchedule === option.value }"
                @click="sendingSchedule = option.value">
                <span class="schedule-card__text">{{ option.label }}</span>
                <div class="schedule-card__radio">
                  <v-radio :value="option.value" color="primary" hide-details density="compact" @click.stop />
                </div>
              </div>
            </v-radio-group>
            <v-btn variant="outlined" class="add-time-btn" density="compact" @click="addNewSchedule">
              + Add new time
            </v-btn>
          </div>
          <span class="form-helper">Messages are sent only within your selected hours.</span>
        </div>
      </div>
    </div>

    <div class="flex justify-end pt-10">
      <v-btn variant="flat" class="btn-primary-gradient px-[23px] py-2.5" @click="$emit('continue')">Continue</v-btn>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

defineEmits<{
  continue: []
}>()

const campaignName = ref('')
const campaignType = ref('LinkedIn Invitation')
const campaignTypes = ['LinkedIn Invitation', 'Email Campaign', 'LinkedIn + Email']
const outreachChannel = ref<'email' | 'linkedin' | 'both'>('linkedin')

const scheduleIdCounter = ref(0)
const sendingScheduleOptions = ref([
  { id: 0, value: 'mon-fri-9-5', label: 'Mon - Fri 9:00 AM - 5:00 PM' },
])
const sendingSchedule = ref<string | null>(null)

function addNewSchedule() {
  scheduleIdCounter.value++
  const newValue = `custom-${scheduleIdCounter.value}`
  sendingScheduleOptions.value.push({
    id: scheduleIdCounter.value,
    value: newValue,
    label: 'Custom schedule',
  })
  sendingSchedule.value = newValue
}
</script>

<style scoped>
.form-section {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-weight: 500;
  font-size: 14px;
  line-height: 23px;
  color: rgb(var(--v-theme-on-surface-variant));
  margin-bottom: 6px;
}

.form-helper {
  font-weight: 400;
  font-size: 12px;
  line-height: 18px;
  color: rgb(var(--v-theme-on-surface-variant));
  margin-top: 6px;
}

.outreach-toggle {
  height: 40px !important;
  border-radius: 5px;
}

.outreach-toggle :deep(.v-btn) {
  flex: 1;
  font-family: 'Montserrat', sans-serif !important;
  font-weight: 400 !important;
  font-size: 14px !important;
  color: rgb(var(--v-theme-on-surface-variant)) !important;
  text-transform: none !important;
  letter-spacing: normal !important;
  border: 1px solid rgb(var(--v-theme-outline)) !important;
  height: 40px !important;
}

.outreach-toggle :deep(.v-btn--active) {
  color: rgb(var(--v-theme-on-surface)) !important;
  background: rgb(var(--v-theme-background)) !important;
  border-color: rgb(var(--v-theme-outline)) !important;
}

.schedule-row {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 11px;
}

.schedule-radio-group {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.schedule-radio-group :deep(.v-selection-control-group),
.schedule-radio-group :deep(.v-input__control) {
  flex-direction: column;
  gap: 8px;
}

.schedule-card {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 16px;
  min-height: 38px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  cursor: pointer;
  background: rgb(var(--v-theme-surface));
  transition: border-color 0.15s, background 0.15s;
}

.schedule-card .schedule-card__text {
  flex: 1;
  min-width: 0;
}

.schedule-card__radio {
  margin-left: auto;
  flex-shrink: 0;
}

.schedule-card:hover {
  border-color: rgb(var(--v-theme-on-surface-variant));
}

.schedule-card--selected {
  border-color: rgb(var(--v-theme-primary));
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 10%, rgb(var(--v-theme-surface)));
}

.schedule-card__text {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: rgb(var(--v-theme-on-surface-variant));
}

.schedule-card--selected .schedule-card__text {
  color: rgb(var(--v-theme-on-surface));
}

.schedule-card__radio :deep(.v-selection-control) {
  min-height: unset;
}

.add-time-btn {
  flex-shrink: 0;
  font-family: 'Montserrat', sans-serif !important;
  font-weight: 400 !important;
  font-size: 14px !important;
  color: rgb(var(--v-theme-on-surface-variant)) !important;
  text-transform: none !important;
  letter-spacing: normal !important;
  border: 1px solid rgb(var(--v-theme-outline)) !important;
  border-radius: 5px !important;
  height: 38px !important;
  min-width: 140px;
}

@media (max-width: 1024px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .schedule-row {
    flex-direction: column;
    align-items: stretch;
  }

  .add-time-btn {
    align-self: flex-start;
  }
}

@media (max-width: 600px) {
  .form-section {
    gap: 28px;
  }

  .outreach-toggle {
    height: auto !important;
    flex-wrap: wrap;
  }

  .outreach-toggle :deep(.v-btn) {
    flex: 1 1 100%;
    min-height: 40px;
  }
}
</style>
