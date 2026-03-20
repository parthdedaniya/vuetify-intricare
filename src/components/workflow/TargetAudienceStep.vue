<template>
  <div class="step-panel">
    <div class="target-audience-section">
      <div class="audience-cards">
        <div class="audience-card">
          <label class="form-label">Basic LinkedIn Search</label>
          <v-text-field v-model="linkedInSearchUrl" variant="outlined" density="compact" hide-details
            placeholder="https://www.linkedin.com/search/results/people/..." class="app-form-input max-w-full w-full" />
          <span class="form-helper">
            Filter profiles in the
            <a href="https://www.linkedin.com/search/results/people/" target="_blank" rel="noopener"
              class="link-primary">LinkedIn search</a>
            and paste the URL above
          </span>
        </div>

        <div class="audience-card">
          <label class="form-label">Upload CSV File</label>
          <v-file-input v-model="csvFile" variant="outlined" density="compact" hide-details accept=".csv"
            prepend-icon="" label="" class="upload-file-input mt-1">
            <template #prepend-inner>
              <div class="upload-file-input__content">
                <div class="upload-file-input__icon-wrap">
                  <IconUpload />
                </div>
                <template v-if="!csvFiles.length">
                  <span class="upload-file-input__label">Drop file here</span>
                </template>
                <span v-else class="upload-file-input__label upload-file-input__label--filename">
                  {{ csvFiles[0]?.name }}
                </span>
              </div>
            </template>
          </v-file-input>
        </div>

        <div class="audience-card">
          <label class="form-label">Advanced options</label>
          <v-checkbox v-model="useWebhook" label="Use Webhook" color="primary" hide-details density="compact"
            class="webhook-checkbox" />
          <span class="form-helper">Use a webhook to send leads automatically.</span>
        </div>
      </div>

      <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between sm:items-center">
        <v-btn variant="text" class="btn-primary-text w-full sm:w-auto justify-center sm:justify-start"
          @click="$emit('back')">Back</v-btn>
        <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <v-btn variant="flat" class="btn-secondary px-[22px] py-2.5 w-full sm:w-auto">Save as Draft</v-btn>
          <v-btn variant="flat" class="btn-primary-gradient px-[23px] py-2.5 w-full sm:w-auto"
            @click="$emit('continue')">Continue</v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import IconUpload from '@/components/icons/IconUpload.vue'

defineEmits<{
  back: []
  continue: []
}>()

const linkedInSearchUrl = ref('')
const csvFile = ref<File | File[] | null>(null)

const csvFiles = computed(() => {
  const v = csvFile.value
  if (v == null) return [] as File[]
  return Array.isArray(v) ? v : [v]
})
const useWebhook = ref(false)
</script>

<style scoped>
.target-audience-section {
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
}

.audience-cards {
  display: grid;
  gap: 24px;
  width: 100%;
}

@media (min-width: 1024px) {
  .audience-cards {
    grid-template-columns: 1fr 209px 210px;
  }
}

.audience-card {
  padding: 16px 24px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 8px;
}

.audience-card .form-label {
  margin-bottom: 10px;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.audience-card .form-helper {
  margin-top: 4px;
  font-size: 12px;
  line-height: 18px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.upload-file-input :deep(.v-field) {
  min-height: 80px;
  border: 2px dashed rgb(var(--v-theme-primary));
  border-radius: 8px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
}

.upload-file-input :deep(.v-field__outline) {
  display: none;
}

.upload-file-input :deep(.v-label) {
  display: none !important;
}

.upload-file-input :deep(.v-field__field) {
  position: absolute;
  inset: 0;
  padding: 0;
}

.upload-file-input :deep(.v-field__field input) {
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.upload-file-input :deep(.v-field__input) {
  display: none;
}

.upload-file-input :deep(.v-field__prepend-inner) {
  padding: 0;
  margin: 0;
  pointer-events: none;
}

.upload-file-input__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.upload-file-input__label {
  color: rgb(var(--v-theme-primary));
  white-space: nowrap;
}

.upload-file-input__label--filename {
  color: rgb(var(--v-theme-on-surface-variant));
}

.upload-file-input__icon-wrap {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 15%, rgb(var(--v-theme-surface)));
  border-radius: 6px;
}

.webhook-checkbox {
  margin-top: 2px;
}

.webhook-checkbox :deep(.v-selection-control) {
  min-height: unset;
}

.webhook-checkbox :deep(.v-label) {
  font-family: 'Montserrat', sans-serif !important;
  font-size: 14px !important;
  line-height: 17px !important;
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

@media (min-width: 600px) and (max-width: 1024px) {
  .audience-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .audience-card:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .audience-cards {
    grid-template-columns: 1fr;
  }
}
</style>
