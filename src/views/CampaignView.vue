<template>
  <div class="p-4 sm:p-5 md:p-6 min-h-full">
    <div class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
      <v-select v-model="selectedStatus" :items="statusOptions" variant="outlined" density="compact" hide-details
        class="campaign-filter app-form-input w-full sm:max-w-[189px]" menu-icon="mdi-chevron-down" />
      <v-text-field v-model="searchQuery" variant="outlined" density="compact" hide-details placeholder="Search"
        class="campaign-filter app-form-input w-full sm:max-w-[189px]">
        <template #prepend-inner>
          <IconSearch class="mr-2" />
        </template>
      </v-text-field>
    </div>

    <div class="flex flex-col items-center justify-center pt-20 pb-[60px]">
      <v-img src="@/assets/campaign-empty.png" alt="No campaigns found" class="w-[354px] max-w-full mb-7 mx-auto"
        max-width="400" draggable="false" />
      <v-btn class="btn-primary-gradient h-9 px-[23px]" @click="showNewCampaignDialog = true">
        New Campaign
      </v-btn>
    </div>

    <v-dialog v-model="showNewCampaignDialog" :max-width="dialogMaxWidth" :fullscreen="xs" persistent scrollable>
      <v-card class="rounded-md overflow-hidden shadow-[0_4px_15px_rgba(44,63,88,0.35)]">
        <div
          class="flex justify-between items-start gap-3 py-3 px-4 sm:pr-[35px] sm:pl-12 bg-[rgb(var(--v-theme-background))] rounded-t-[5px]">
          <div>
            <h4 class="font-medium text-lg leading-[22px] text-[rgb(var(--v-theme-on-surface))]">
              Select Workflow Mode
            </h4>
            <p class="text-sm leading-[21px] text-[rgb(var(--v-theme-on-surface-variant))] mt-0.5">
              Choose how you want your campaign to behave
            </p>
          </div>
          <v-btn icon variant="text" @click="showNewCampaignDialog = false">
            <IconCancelCircle />
          </v-btn>
        </div>

        <v-card-text class="px-4 sm:px-8 md:px-[51px] py-6 sm:py-[30px]">
          <v-radio-group v-model="selectedWorkflow" hide-details class="workflow-options-group">
            <div class="workflow-option" :class="{ 'workflow-option--selected': selectedWorkflow === 'advanced' }"
              @click="selectedWorkflow = 'advanced'">
              <div class="workflow-option__left">
                <div class="workflow-option__radio">
                  <v-radio value="advanced" color="primary" hide-details density="compact" />
                </div>
                <div class="workflow-option__content">
                  <div class="flex items-center gap-4">
                    <div class="workflow-option__title">Advance Workflow</div>
                    <span class="recommended-badge">Recommended</span>
                  </div>
                  <div class="workflow-option__desc">Best for high-volume outreach</div>
                  <div class="workflow-option__features">
                    <span class="feature-item"><span class="feature-dot" /> Conditional logic</span>
                    <span class="feature-item"><span class="feature-dot" /> Multiple paths</span>
                    <span class="feature-item"><span class="feature-dot" /> More control</span>
                  </div>
                </div>
              </div>
              <IconAdvancedWorkflow class="workflow-option__icon" />
            </div>

            <div class="workflow-option" :class="{ 'workflow-option--selected': selectedWorkflow === 'standard' }"
              @click="selectedWorkflow = 'standard'">
              <div class="workflow-option__left">
                <div class="workflow-option__radio">
                  <v-radio value="standard" color="primary" hide-details density="compact" />
                </div>
                <div class="workflow-option__content">
                  <div class="workflow-option__title">Standard Workflow</div>
                  <div class="workflow-option__desc">Best for beginners</div>
                  <div class="workflow-option__features">
                    <span class="feature-item"><span class="feature-dot" /> Linear steps</span>
                    <span class="feature-item"><span class="feature-dot" /> No conditions</span>
                    <span class="feature-item"><span class="feature-dot" /> Easy Setup</span>
                  </div>
                </div>
              </div>
              <IconStandardWorkflow class="workflow-option__icon" />
            </div>
          </v-radio-group>
        </v-card-text>

        <v-card-actions class="flex-wrap justify-end gap-2 sm:gap-3 px-4 sm:px-12 pt-4 pb-6">
          <v-btn variant="flat" class="btn-secondary" @click="showNewCampaignDialog = false">Close</v-btn>
          <v-btn variant="flat" class="btn-primary-gradient px-6 py-2.5" @click="goToWorkflow">Next</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconCancelCircle from '@/components/icons/IconCancelCircle.vue'
import IconAdvancedWorkflow from '@/components/icons/IconAdvancedWorkflow.vue'
import IconStandardWorkflow from '@/components/icons/IconStandardWorkflow.vue'

const router = useRouter()
const { xs, smAndUp } = useDisplay()

const dialogMaxWidth = computed(() => (smAndUp.value ? 683 : '100%'))

const selectedStatus = ref('All')
const statusOptions = ['All', 'Active', 'Paused', 'Ended']
const searchQuery = ref('')

const showNewCampaignDialog = ref(false)
const selectedWorkflow = ref('standard')

function goToWorkflow() {
  showNewCampaignDialog.value = false
  if (selectedWorkflow.value === 'standard') {
    router.push('/campaign/standard-workflow')
  } else {
    router.push('/campaign/advanced-workflow')
  }
}
</script>

<style scoped>
.workflow-options-group :deep(.v-selection-control-group) {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.campaign-filter :deep(.v-field__input) {
  min-height: 42px !important;
}

.campaign-filter :deep(.v-field__outline) {
  border-radius: 8px !important;
}

.workflow-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 20px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.workflow-option--selected {
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 10%, rgb(var(--v-theme-surface)));
  border-color: color-mix(in srgb, rgb(var(--v-theme-primary)) 40%, rgb(var(--v-theme-surface)));
}

.workflow-option__left {
  display: flex;
  gap: 16px;
}

.workflow-option__radio {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

:deep(.workflow-option__radio .v-selection-control) {
  min-height: unset;
}

.workflow-option__content {
  flex: 1;
}

.workflow-option__icon {
  flex-shrink: 0;
  width: 80px;
  height: 63px;
}

.workflow-option__title {
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
  color: rgb(var(--v-theme-on-surface));
}

.workflow-option__desc {
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: rgb(var(--v-theme-on-surface-variant));
  margin-top: 4px;
}

.workflow-option__features {
  display: flex;
  gap: 18px;
  margin-top: 10px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.feature-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgb(var(--v-theme-on-surface-variant));
  opacity: 0.6;
  flex-shrink: 0;
}

.recommended-badge {
  display: inline-block;
  padding: 1px 9px;
  background: color-mix(in srgb, rgb(var(--v-theme-success)) 12%, transparent);
  border-radius: 17px;
  font-weight: 500;
  font-size: 12px;
  line-height: 18px;
  color: rgb(var(--v-theme-success));
}

@media (max-width: 600px) {
  .workflow-option {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 18px 16px;
  }

  .workflow-option__icon {
    align-self: center;
  }

  .workflow-option__features {
    flex-direction: column;
    gap: 8px;
  }
}
</style>
