<template>
  <v-dialog :model-value="modelValue" max-width="520" persistent transition="dialog-transition"
    @update:model-value="$emit('update:modelValue', $event)" @click:outside="handleClose">
    <v-card class="lookalike-dialog-card">
      <div class="lookalike-modal-header flex items-start justify-between py-5 px-6">
        <div class="flex-1">
          <h2 class="lookalike-modal-title">Lookalikes</h2>
          <p class="lookalike-modal-subtitle">Select a lookalike list for this campaign</p>
        </div>
        <v-btn icon variant="text" size="small" class="-m-2 -mt-2" @click="handleClose">
          <v-icon icon="mdi-close" />
        </v-btn>
      </div>
      <v-divider />
      <v-card-text class="lookalike-modal-body">
        <div v-if="lists.length === 0" class="lookalike-empty">
          <h3 class="lookalike-empty-title">You don't have any leads</h3>
          <p class="lookalike-empty-desc">Create a lead list to start running campaigns</p>
          <v-btn variant="flat" class="btn-primary-gradient px-6 py-2 mt-2" @click="handleCreateList">Create a
            List</v-btn>
        </div>
        <template v-else>
          <div class="lookalike-list">
            <div v-for="list in lists" :key="list.id" class="lookalike-list-item"
              :class="{ 'lookalike-list-item--selected': selectedId === list.id }" @click="selectList(list)">
              <v-icon icon="mdi-format-list-bulleted" size="20" class="lookalike-list-icon" />
              <div class="flex-1 flex flex-wrap items-baseline gap-1.5">
                <span class="lookalike-list-name">{{ list.name }}</span>
                <span class="lookalike-list-count">({{ list.userCount }} Users in the List)</span>
              </div>
              <v-icon v-if="selectedId === list.id" icon="mdi-check-circle" size="22" color="primary" />
            </div>
          </div>
          <div class="flex justify-end mt-4">
            <v-btn variant="text" size="small" color="primary" @click="$emit('addNew')">Add New</v-btn>
          </div>
        </template>
      </v-card-text>
      <template v-if="lists.length > 0">
        <v-divider />
        <v-card-actions class="lookalike-modal-footer">
          <v-spacer />
          <v-btn variant="outlined" @click="handleClose">Cancel</v-btn>
          <v-btn variant="flat" color="primary" :disabled="!selectedId" @click="handleSelectList">Select List</v-btn>
        </v-card-actions>
      </template>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

export interface LookalikeList {
  id: string
  name: string
  userCount: string
}

const props = defineProps<{
  modelValue: boolean
  lists: LookalikeList[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  select: [list: LookalikeList]
  createList: []
  addNew: []
}>()

const selectedId = ref<string | null>(null)

watch(() => props.modelValue, (open) => {
  if (open) selectedId.value = null
})

function handleClose() {
  emit('update:modelValue', false)
}

function selectList(list: LookalikeList) {
  selectedId.value = list.id
}

function handleCreateList() {
  emit('createList')
}

function handleSelectList() {
  if (selectedId.value) {
    const list = props.lists.find(l => l.id === selectedId.value)
    if (list) {
      emit('select', list)
      handleClose()
    }
  }
}
</script>

<style scoped>
.lookalike-dialog-card {
  border-radius: 8px;
  overflow: hidden;
}

.lookalike-modal-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 1.3;
  color: rgb(var(--v-theme-on-surface));
  margin: 0 0 4px 0;
}

.lookalike-modal-subtitle {
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  line-height: 1.4;
  color: rgb(var(--v-theme-on-surface-variant));
  margin: 0;
}

.lookalike-modal-body {
  padding: 24px;
  min-height: 180px;
}

.lookalike-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 32px 0;
}

.lookalike-empty-title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 1.3;
  color: rgb(var(--v-theme-on-surface));
  margin: 0;
}

.lookalike-empty-desc {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 1.4;
  color: rgb(var(--v-theme-on-surface-variant));
  margin: 0;
}

.lookalike-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lookalike-list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.15s;
}

.lookalike-list-item:hover {
  border-color: rgb(var(--v-theme-primary));
}

.lookalike-list-item--selected {
  border-color: rgb(var(--v-theme-primary));
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 12%, rgb(var(--v-theme-surface)));
}

.lookalike-list-icon {
  flex-shrink: 0;
  color: rgb(var(--v-theme-on-surface-variant)) !important;
}

.lookalike-list-name {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 15px;
  color: rgb(var(--v-theme-on-surface));
}

.lookalike-list-count {
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.lookalike-modal-footer {
  padding: 16px 24px;
}
</style>
