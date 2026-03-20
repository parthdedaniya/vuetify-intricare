<template>
  <div class="define-target-audience">
    <div class="content-with-line">
      <div class="vertical-line" />
      <div class="content-area"
        :class="{ 'linkedin-selected': selectedImport === 'linkedin', 'csv-selected': selectedImport === 'csv', 'leadlists-selected': selectedImport === 'leadlists' }">
        <v-expansion-panels v-model="expandImportMethod" class="import-panel">
          <v-expansion-panel value="import" class="import-panel__item">
            <v-expansion-panel-title class="import-panel__title">
              <span class="import-panel__label">Choose Import Method</span>
              <template #actions>
                <v-icon :icon="expandImportMethod === 'import' ? 'mdi-chevron-up' : 'mdi-chevron-down'" size="22"
                  class="import-panel__chevron" />
              </template>
            </v-expansion-panel-title>
            <v-expansion-panel-text class="import-panel__body">
              <div class="import-cards">
                <div class="import-card" :class="{ 'import-card--selected': selectedImport === 'linkedin' }"
                  @click="selectedImport = 'linkedin'">
                  <v-icon icon="mdi-linkedin" size="18" color="primary" class="import-card__icon" />
                  <h4 class="import-card__title">LinkedIn Search</h4>
                  <p class="import-card__desc">(Basic, Sales Nav, Post, Group or Event URL)</p>
                  <v-icon v-if="selectedImport === 'linkedin'" icon="mdi-check-circle" size="20" color="primary"
                    class="import-card__check" />
                </div>
                <div class="import-card" :class="{ 'import-card--selected': selectedImport === 'csv' }"
                  @click="selectedImport = 'csv'">
                  <IconCalender class="import-card__icon" color="primary" />
                  <h4 class="import-card__title">Upload CSV File</h4>
                  <p class="import-card__desc">
                    Upload LinkedIn profiles via CSV.
                    <a href="#" class="link-primary">Download Sample</a>
                  </p>
                  <v-icon v-if="selectedImport === 'csv'" icon="mdi-check-circle" size="20" color="primary"
                    class="import-card__check" />
                </div>
                <div class="import-card" :class="{ 'import-card--selected': selectedImport === 'leadlists' }"
                  @click="openLookalikeModal">
                  <IconUserList class="import-card__icon" color="primary" />
                  <h4 class="import-card__title">Lookalike Audience</h4>
                  <p class="import-card__desc">Use Lead Finder to find audience.</p>
                  <v-icon v-if="selectedImport === 'leadlists'" icon="mdi-check-circle" size="20" color="primary"
                    class="import-card__check" />
                </div>
                <div class="import-card" :class="{ 'import-card--selected': selectedImport === 'webhook' }"
                  @click="selectedImport = 'webhook'">
                  <v-icon icon="mdi-linkedin" size="18" color="primary" class="import-card__icon" />
                  <h4 class="import-card__title">Inbound Webhook</h4>
                  <p class="import-card__desc">Sync leads from zapier, n8n make in real time</p>
                  <v-icon v-if="selectedImport === 'webhook'" icon="mdi-check-circle" size="20" color="primary"
                    class="import-card__check" />
                </div>
              </div>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>

        <div v-show="selectedImport === 'linkedin'" class="linkedin-paste-section content-step">
          <div class="linkedin-paste-card">
            <div class="linkedin-paste-header">
              <span class="linkedin-paste-label">Paste LinkedIn Search URL</span>
            </div>
            <div class="linkedin-paste-body">
              <div class="linkedin-paste-instruction">
                <v-icon icon="mdi-linkedin" size="18" color="primary" class="linkedin-paste-instruction__icon" />
                <span class="linkedin-paste-instruction__text">Find your target audience with
                  <a href="#" class="link-primary">LinkedIn Search</a> or
                  <a href="#" class="link-primary">Sales Navigator</a> or
                  <a href="#" class="link-primary">Post URL</a> or
                  <a href="#" class="link-primary">Group URL</a>
                </span>
                <v-btn variant="text" href="#" class="linkedin-paste-guide" min-width="auto" density="compact">
                  <v-icon icon="mdi-information-outline" size="18" class="linkedin-paste-guide-icon" />
                  Search Guide
                </v-btn>
              </div>
              <div class="linkedin-paste-input-row">
                <v-text-field v-model="linkedInSearchUrl" variant="outlined" density="compact" hide-details
                  placeholder="https://www.linkedin.com/search/results/people/?keywords="
                  class="linkedin-paste-input" />
                <v-btn variant="flat" size="small"
                  class="btn-primary-gradient h-10 min-h-10 text-sm shrink-0">Validate</v-btn>
              </div>
              <div class="linkedin-paste-footer">
                <span class="linkedin-paste-dot" />
                <span>Paste the search URL directly from LinkedIn</span>
              </div>
            </div>
          </div>
        </div>

        <div v-show="selectedImport === 'csv'" class="csv-upload-section content-step">
          <div v-if="!hasCsvFile" class="csv-upload-card">
            <div class="csv-upload-header">
              <span class="csv-upload-label">Upload CSV File</span>
              <span class="csv-upload-badge">Step 1 of 2</span>
            </div>
            <div class="csv-upload-body">
              <v-file-input v-model="csvFile" variant="outlined" density="compact" hide-details accept=".csv"
                prepend-icon="" label="" class="csv-upload-file-input">
                <template #prepend-inner>
                  <div class="csv-upload-drop-content">
                    <div class="csv-upload-icon-wrap">
                      <IconUpload />
                    </div>
                    <span class="csv-upload-drop-text">Drag a File or click a browse</span>
                    <span class="csv-upload-drop-hint">File with up to 100 rows works best</span>
                  </div>
                </template>
              </v-file-input>
              <div class="csv-upload-footer">
                <v-icon icon="mdi-cloud-download-outline" size="18" color="primary" />
                <a href="#" class="csv-upload-download-link">Download a sample file</a>
              </div>
            </div>
          </div>

          <v-card v-else elevation="0" class="map-properties-card">
            <div class="map-properties-header">
              <div class="map-properties-header-left">
                <h3 class="map-properties-title">Map Properties</h3>
                <div class="map-properties-instruction">
                  <v-icon icon="mdi-check-circle-outline" size="20" color="primary" class="map-properties-tick" />
                  <span>Make sure file includes contact name and phone number</span>
                </div>
              </div>
              <v-btn icon variant="text" size="small" class="map-properties-trash">
                <IconDelete />
              </v-btn>
            </div>
            <div class="map-properties-divider" />
            <div class="map-properties-body">
              <v-row>
                <v-col cols="12" md="8">
                  <div class="map-properties-table-wrap">
                    <div class="map-properties-table-headers">
                      <span class="map-properties-th">Contact Field</span>
                      <span class="map-properties-th">CSV Column</span>
                    </div>
                    <div v-for="row in mappedFields" :key="row.contactField" class="map-properties-row">
                      <v-sheet elevation="0" class="map-field-chip map-field-chip--contact">
                        <v-icon icon="mdi-account-outline" size="20" color="success" />
                        <span>{{ row.contactField }}</span>
                      </v-sheet>
                      <v-sheet elevation="0" class="map-field-chip map-field-chip--csv">
                        <v-icon :icon="row.csvIcon" size="20" class="map-field-chip__csv-icon" />
                        <span class="map-field-chip__label">{{ row.csvColumn }}</span>
                        <span class="map-field-chip__count">({{ row.count }})</span>
                      </v-sheet>
                    </div>
                  </div>
                </v-col>
                <v-col cols="12" md="4">
                  <v-card variant="outlined" elevation="0" class="map-unmapped-card">
                    <v-card-title class="map-unmapped-title">Unmapped Works</v-card-title>
                    <div class="map-unmapped-divider" />
                    <v-card-text class="map-unmapped-body">
                      <v-text-field v-model="unmappedSearch" placeholder="Search" density="compact" hide-details
                        variant="outlined" prepend-inner-icon="mdi-magnify" class="map-unmapped-search mb-3" />
                      <div class="map-unmapped-items">
                        <v-sheet v-for="item in unmappedItems" :key="item.name" elevation="0" class="map-unmapped-item">
                          <v-icon icon="mdi-format-list-bulleted" size="20" class="map-unmapped-item-icon" />
                          <span>{{ item.name }} ({{ item.count }})</span>
                        </v-sheet>
                      </div>
                      <v-btn variant="text" size="small"
                        class="btn-primary-text font-normal text-sm p-0 min-w-auto">Clear All
                        Matched</v-btn>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
            </div>
          </v-card>
        </div>
      </div>
    </div>

    <LookalikeModal v-model="lookalikeModalOpen" :lists="lookalikeLists" @select="handleLookalikeSelect"
      @createList="handleCreateList" @addNew="handleAddNew" />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import IconUserList from '@/components/icons/IconUserList.vue'
import IconCalender from '@/components/icons/IconCalender.vue'
import IconUpload from '@/components/icons/IconUpload.vue'
import IconDelete from '@/components/icons/IconDelete.vue'
import LookalikeModal from './LookalikeModal.vue'

interface LookalikeList {
  id: string
  name: string
  userCount: string
}

const expandImportMethod = ref<string>('import')
const selectedImport = ref<string | null>(null)
const linkedInSearchUrl = ref('')
const csvFile = ref<File | File[] | null>(null)

const hasCsvFile = computed(() => {
  const v = csvFile.value
  if (v == null) return false
  return Array.isArray(v) ? v.length > 0 : v instanceof File
})

const unmappedSearch = ref('')
const mappedFields = [
  { contactField: 'Full name', csvColumn: 'Full name', csvIcon: 'mdi-account-outline', count: 35 },
  { contactField: 'First name', csvColumn: 'First name', csvIcon: 'mdi-account-outline', count: 35 },
  { contactField: 'Last name', csvColumn: 'Last name', csvIcon: 'mdi-account-outline', count: 35 },
  { contactField: 'Company Name', csvColumn: 'Company', csvIcon: 'mdi-domain', count: 30 },
  { contactField: 'Position', csvColumn: 'Position', csvIcon: 'mdi-briefcase-outline', count: 25 },
  { contactField: 'Headline', csvColumn: 'Headline', csvIcon: 'mdi-note-text-outline', count: 9 }
]
const unmappedItems = [
  { name: 'Location', count: 9 },
  { name: 'Industry', count: 3 },
  { name: 'Notes', count: 9 }
]

const lookalikeModalOpen = ref(false)
const lookalikeLists = ref<LookalikeList[]>([])
const defaultLookalikeLists: LookalikeList[] = [
  { id: '1', name: 'Founder', userCount: '1000+' },
  { id: '2', name: 'Tech Profiles', userCount: '1000+' }
]

function openLookalikeModal() {
  lookalikeModalOpen.value = true
}

function handleCreateList() {
  lookalikeLists.value = [...defaultLookalikeLists]
}

function handleAddNew() {
  lookalikeModalOpen.value = false
}

function handleLookalikeSelect() {
  selectedImport.value = 'leadlists'
}
</script>

<style scoped>
.define-target-audience {
  width: 100%;
}

.content-with-line {
  position: relative;
  padding-left: 51px;
}

.vertical-line {
  position: absolute;
  left: 33px;
  top: -40px;
  bottom: 0;
  width: 3px;
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 25%, rgb(var(--v-theme-surface)));
  border-radius: 2px;
}

.content-area {
  position: relative;
}

.content-area::before {
  content: '';
  position: absolute;
  left: -24px;
  top: 26px;
  width: 14px;
  height: 14px;
  background: rgb(var(--v-theme-surface));
  border: 2px solid rgb(var(--v-theme-primary));
  border-radius: 50%;
  z-index: 1;
}

.content-area.linkedin-selected::before,
.content-area.csv-selected::before,
.content-area.leadlists-selected::before {
  background: rgb(var(--v-theme-success));
  border-color: rgb(var(--v-theme-success));
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'/%3E%3C/svg%3E");
  background-size: 10px;
  background-repeat: no-repeat;
  background-position: center;
}

.linkedin-paste-section,
.csv-upload-section {
  position: relative;
  margin-top: 24px;
}

.linkedin-paste-section::before,
.csv-upload-section::before {
  content: '';
  position: absolute;
  left: -24px;
  top: 26px;
  width: 14px;
  height: 14px;
  background: rgb(var(--v-theme-surface));
  border: 2px solid rgb(var(--v-theme-primary));
  border-radius: 50%;
  z-index: 1;
}

.import-card__check {
  position: absolute;
  top: 12px;
  right: 12px;
}

.import-panel {
  box-shadow: none !important;
}

.import-panel__item {
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  overflow: hidden;
}

.import-panel__chevron {
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

.import-panel__title {
  font-family: 'Inter', sans-serif !important;
  font-weight: 500 !important;
  font-size: 15px !important;
  line-height: 140% !important;
  color: rgb(var(--v-theme-on-surface)) !important;
  min-height: 52px !important;
}

.import-panel__body {
  padding: 0 0 16px !important;
}

.import-cards {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 8px;
}

.import-card {
  position: relative;
  width: 186px;
  min-height: 148px;
  padding: 19px 12px;
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 8%, rgb(var(--v-theme-surface)));
  border: 1px solid color-mix(in srgb, rgb(var(--v-theme-primary)) 25%, rgb(var(--v-theme-surface)));
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.import-card:hover {
  border-color: rgb(var(--v-theme-primary));
  box-shadow: 0 2px 8px color-mix(in srgb, rgb(var(--v-theme-primary)) 15%, transparent);
}

.import-card--selected {
  border-color: rgb(var(--v-theme-primary));
  box-shadow: 0 2px 8px color-mix(in srgb, rgb(var(--v-theme-primary)) 20%, transparent);
}

.import-card__icon {
  margin-bottom: 12px;
  flex-shrink: 0;
  color: rgb(var(--v-theme-primary));
}

.import-card__title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  color: rgb(var(--v-theme-on-surface));
  margin: 0 0 4px;
}

.import-card__desc {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 140%;
  color: rgb(var(--v-theme-on-surface-variant));
  margin: 0;
}

.linkedin-paste-card {
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  overflow: hidden;
}

.linkedin-paste-header {
  padding: 16px 25px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 15px;
  line-height: 140%;
  color: rgb(var(--v-theme-on-surface));
}

.linkedin-paste-body {
  padding: 0 25px 20px;
}

.linkedin-paste-instruction {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 20px;
  color: rgb(var(--v-theme-on-surface-variant));
  flex-wrap: wrap;
}

.linkedin-paste-instruction__text {
  flex: 1;
  min-width: 0;
}

.linkedin-paste-guide {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: rgb(var(--v-theme-primary)) !important;
  text-decoration: none !important;
  font-size: 14px !important;
  font-weight: 400 !important;
  flex-shrink: 0;
  padding: 0 !important;
  min-height: unset !important;
  text-transform: none !important;
  box-shadow: none !important;
}

.linkedin-paste-guide:hover {
  text-decoration: underline !important;
  background: transparent !important;
  box-shadow: none !important;
}

.linkedin-paste-guide .linkedin-paste-guide-icon {
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

.linkedin-paste-input-row {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
}

.linkedin-paste-input {
  flex: 1;
  min-width: 0;
}

.linkedin-paste-input :deep(.v-field) {
  border-radius: 5px;
}

.linkedin-paste-input :deep(.v-field__outline) {
  --v-field-border-opacity: 0.38;
  color: rgb(var(--v-theme-on-surface)) !important;
}

.linkedin-paste-input :deep(.v-field--focused .v-field__outline) {
  color: rgb(var(--v-theme-primary)) !important;
}

.linkedin-paste-input :deep(input::placeholder) {
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

.linkedin-paste-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  line-height: 18px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.linkedin-paste-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary));
  flex-shrink: 0;
}

.csv-upload-card {
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  overflow: hidden;
}

.csv-upload-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 25px;
}

.csv-upload-label {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 15px;
  line-height: 140%;
  color: rgb(var(--v-theme-on-surface));
}

.csv-upload-badge {
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: rgb(var(--v-theme-on-surface-variant));
}

.csv-upload-body {
  padding: 0 25px 20px;
}

.csv-upload-file-input :deep(.v-field) {
  min-height: 100px;
  border: 2px dashed rgb(var(--v-theme-primary));
  border-radius: 8px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.csv-upload-file-input :deep(.v-field__outline) {
  display: none;
}

.csv-upload-file-input :deep(.v-field__field) {
  position: absolute;
  inset: 0;
  padding: 0;
}

.csv-upload-file-input :deep(.v-field__field input) {
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.csv-upload-file-input :deep(.v-field__input),
.csv-upload-file-input :deep(.v-label) {
  display: none !important;
}

.csv-upload-drop-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.csv-upload-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 15%, rgb(var(--v-theme-surface)));
  border-radius: 6px;
}

.csv-upload-drop-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  color: rgb(var(--v-theme-primary));
}

.csv-upload-drop-hint {
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.csv-upload-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

.csv-upload-download-link {
  color: rgb(var(--v-theme-primary));
  text-decoration: none;
}

.csv-upload-download-link:hover {
  text-decoration: underline;
}

.map-properties-card {
  margin-top: 24px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  overflow: hidden;
  box-shadow: none !important;
}

.map-properties-card :deep(.v-sheet) {
  box-shadow: none !important;
}

.map-properties-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 16px 24px 0;
}

.map-properties-header-left {
  flex: 1;
}

.map-properties-title {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 22.92px;
  line-height: 140%;
  color: rgb(var(--v-theme-on-surface));
  margin: 0 0 16px 0;
}

.map-properties-instruction {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-bottom: 16px;
}

.map-properties-instruction span {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 140%;
  color: rgb(var(--v-theme-on-surface-variant));
}

.map-properties-trash {
  margin: -8px -8px 0 0;
}

.map-properties-divider {
  height: 1px;
  background: rgb(var(--v-theme-outline));
}

.map-properties-body {
  padding: 24px !important;
}

.map-properties-table-wrap {
  font-family: 'Montserrat', sans-serif;
}

.map-properties-table-headers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgb(var(--v-theme-outline));
}

.map-properties-th {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 17px;
  color: rgb(var(--v-theme-on-surface));
}

.map-properties-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
}

.map-field-chip {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 10px 16px;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 17px;
  color: rgb(var(--v-theme-on-surface));
  border-radius: 5px;
}

.map-field-chip--contact {
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgb(var(--v-theme-outline));
}

.map-field-chip--contact .v-icon {
  color: rgb(var(--v-theme-success)) !important;
}

.map-field-chip--csv {
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 8%, rgb(var(--v-theme-surface)));
  border: 1px solid color-mix(in srgb, rgb(var(--v-theme-primary)) 30%, rgb(var(--v-theme-surface)));
}

.map-field-chip__csv-icon,
.map-unmapped-item-icon {
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

.map-field-chip__label {
  flex: 1;
}

.map-field-chip__count {
  margin-left: auto;
}

.map-unmapped-card {
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  box-shadow: none !important;
}

.map-unmapped-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 17px;
  color: rgb(var(--v-theme-on-surface));
  padding: 18px 18px 0 !important;
}

.map-unmapped-divider {
  height: 1px;
  background: rgb(var(--v-theme-outline));
  margin: 12px 0 0;
}

.map-unmapped-body {
  padding: 16px 18px 18px !important;
}

.map-unmapped-search :deep(.v-field) {
  border-color: rgb(var(--v-theme-outline));
  border-radius: 5px;
}

.map-unmapped-search :deep(input::placeholder) {
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  line-height: 12px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.map-unmapped-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.map-unmapped-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 8%, rgb(var(--v-theme-surface)));
  border: 1px solid color-mix(in srgb, rgb(var(--v-theme-primary)) 30%, rgb(var(--v-theme-surface)));
  border-radius: 5px;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 17px;
  color: rgb(var(--v-theme-on-surface));
}

@media (max-width: 1024px) {
  .content-with-line {
    padding-left: 36px;
  }

  .vertical-line {
    left: 18px;
  }

  .content-area::before,
  .linkedin-paste-section::before,
  .csv-upload-section::before {
    left: -18px;
  }

  .import-card {
    flex: 1 1 min(186px, 100%);
    max-width: 100%;
  }

  .map-properties-header {
    flex-wrap: wrap;
    gap: 8px;
  }

  .linkedin-paste-header,
  .linkedin-paste-body,
  .csv-upload-header,
  .csv-upload-body {
    padding-left: 16px;
    padding-right: 16px;
  }
}

@media (max-width: 600px) {
  .content-with-line {
    padding-left: 24px;
  }

  .vertical-line {
    left: 10px;
  }

  .import-card {
    flex: 1 1 100%;
  }

  .linkedin-paste-input-row {
    flex-direction: column;
    align-items: stretch;
  }

  .linkedin-paste-input-row :deep(.v-btn) {
    width: 100%;
  }

  .map-properties-body {
    padding: 16px !important;
  }

  .map-properties-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .map-properties-table-headers {
    display: none;
  }
}
</style>
