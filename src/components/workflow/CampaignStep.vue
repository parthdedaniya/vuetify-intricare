<template>
  <div class="step-panel campaign-step">
    <div class="campaign-workflow">
      <div class="campaign-workflow__line" />

      <div class="campaign-node campaign-node--start">
        <div class="campaign-node__header">
          <IconCampaignStart />
          <span class="campaign-node__title">Campaign Start</span>
        </div>
        <div class="campaign-node__body campaign-node__body--light">
          When a lead enters your target audience
        </div>
      </div>

      <div class="campaign-node campaign-node--action">
        <div class="campaign-node__header campaign-node__header--with-actions">
          <div class="campaign-node__header-left">
            <v-icon icon="mdi-linkedin" size="18" color="primary" />
            <span class="campaign-node__title">Send LinkedIn Connection Request</span>
          </div>
          <div class="campaign-node__actions">
            <v-btn icon size="small" variant="text" density="compact">
              <IconPencilEdit />
            </v-btn>
            <v-btn icon size="small" variant="text" density="compact" color="error">
              <IconDelete />
            </v-btn>
          </div>
        </div>
        <div class="campaign-node__card">
          <p class="campaign-node__message">Hi &#123;&#123;first_name&#125;&#125;...</p>
          <div class="campaign-node__card-actions">
            <v-btn variant="flat" size="small" class="btn-primary-gradient px-[23px] py-2.5 text-sm">Edit
              Message</v-btn>
            <v-btn variant="outlined" size="small"
              class="btn-outline-primary rounded-md font-medium text-sm py-2.5 px-[23px]">
              <v-icon icon="mdi-auto-fix" size="18" start />
              Make with AI
            </v-btn>
          </div>
        </div>
      </div>

      <div class="campaign-node campaign-node--action">
        <div class="campaign-node__header campaign-node__header--with-actions">
          <div class="campaign-node__header-left">
            <IconLinkForward />
            <span class="campaign-node__title">Set Follow-up message</span>
          </div>
          <div class="campaign-node__actions">
            <v-btn icon size="small" variant="text" density="compact">
              <IconPencilEdit />
            </v-btn>
            <v-btn icon size="small" variant="text" density="compact" color="error">
              <IconDelete />
            </v-btn>
          </div>
        </div>
        <div class="campaign-node__card">
          <p class="campaign-node__message">Hi &#123;&#123;first_name&#125;&#125;...</p>
          <div class="campaign-node__card-actions">
            <v-btn variant="flat" size="small" class="btn-primary-gradient px-[23px] py-2.5 text-sm">Edit
              Message</v-btn>
            <v-btn variant="outlined" size="small"
              class="btn-outline-primary rounded-md font-medium text-sm py-2.5 px-[23px]">
              <v-icon icon="mdi-auto-fix" size="18" start />
              Make with AI
            </v-btn>
          </div>
        </div>
        <div class="campaign-node__wait">
          <span>Once accepted wait</span>
          <div class="campaign-node__wait-inputs">
            <v-text-field v-model.number="waitMinutes" type="number" variant="outlined" density="compact" hide-details
              class="wait-input" />
            <span>Minutes</span>
            <v-text-field v-model.number="waitHours" type="number" variant="outlined" density="compact" hide-details
              class="wait-input" />
            <span>Hour</span>
            <v-text-field v-model.number="waitDays" type="number" variant="outlined" density="compact" hide-details
              class="wait-input" />
            <span>days</span>
          </div>
        </div>
      </div>

      <div class="campaign-node campaign-node--add">
        <div class="campaign-node__add-content">
          <IconAddCircle />
          <span>Add new follow-up</span>
        </div>
      </div>

      <div class="campaign-node campaign-node--end">
        <div class="campaign-node__header">
          <IconMinusSquare />
          <span class="campaign-node__title">End of Campaign</span>
        </div>
      </div>
    </div>

    <div class="campaign-footer">
      <v-btn variant="text" class="btn-primary-text" @click="$emit('back')">Back</v-btn>
      <div class="flex gap-2">
        <v-btn variant="flat" class="btn-secondary px-[22px] py-2.5">Save as Draft</v-btn>
        <v-btn variant="flat" class="btn-primary-gradient px-[23px] py-2.5">Launch Campaign</v-btn>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import IconCampaignStart from '@/components/icons/IconCampaignStart.vue'
import IconLinkForward from '@/components/icons/IconLinkForward.vue'
import IconAddCircle from '@/components/icons/IconAddCircle.vue'
import IconMinusSquare from '@/components/icons/IconMinusSquare.vue'
import IconPencilEdit from '@/components/icons/IconPencilEdit.vue'
import IconDelete from '@/components/icons/IconDelete.vue'

defineEmits<{
  back: []
}>()

const waitMinutes = ref(3)
const waitHours = ref(3)
const waitDays = ref(3)

</script>

<style scoped>
.campaign-step {
  padding-bottom: 32px;
  overflow: visible;
}

.campaign-workflow {
  position: relative;
  padding-left: 53px;
  margin-bottom: 32px;
}

.campaign-workflow__line {
  position: absolute;
  left: 18px;
  top: -40px;
  bottom: 20px;
  width: 3px;
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 25%, rgb(var(--v-theme-surface)));
  border-radius: 2px;
}

.campaign-node::before {
  content: '';
  position: absolute;
  left: -34px;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 14px;
  height: 14px;
  border: 2px solid rgb(var(--v-theme-primary));
  border-radius: 50%;
  background: rgb(var(--v-theme-surface));
  z-index: 1;
}

.campaign-node {
  position: relative;
  margin-bottom: 24px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  background: rgb(var(--v-theme-surface));
}

.campaign-node__body--light {
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 15%, transparent);
  padding: 16px 25px;
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  line-height: 15px;
  color: #B9B9C3;
  border-radius: 0 0 5px 5px;
}

.campaign-node__header {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding: 16px 25px;
}

.campaign-node__header--with-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.campaign-node__header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.campaign-node__title {
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 19px;
  color: rgb(var(--v-theme-on-surface));
}

.campaign-node__actions {
  display: flex;
  gap: 4px;
}

.campaign-node__card {
  margin: 0 25px 16px;
  padding: 16px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 5px;
  background: rgb(var(--v-theme-surface-variant));
}

.campaign-node__message {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 17px;
  color: rgb(var(--v-theme-on-surface));
  margin: 0 0 16px;
}

.campaign-node__card-actions {
  display: flex;
  gap: 10px;
}

.campaign-node__wait {
  margin: 0 25px 16px;
  padding: 16px;
  border: 1px dashed rgb(var(--v-theme-outline));
  border-radius: 5px;
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.campaign-node__wait span {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  line-height: 17px;
  color: rgb(var(--v-theme-on-surface));
}

.campaign-node__wait-inputs {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
}

.campaign-node__wait-inputs .wait-input {
  max-width: 40px;
}

.campaign-node__wait-inputs .wait-input :deep(.v-field) {
  font-size: 13px;
  min-height: 26px;
}

.campaign-node__wait-inputs .wait-input :deep(.v-field__outline) {
  color: rgb(var(--v-theme-outline)) !important;
}

.campaign-node__wait-inputs .wait-input :deep(.v-field__field) {
  padding-top: 2px;
  padding-bottom: 2px;
}

.campaign-node__wait-inputs .wait-input :deep(.v-field__input) {
  padding: 0 4px;
  text-align: center;
  min-height: 22px;
}

.campaign-node--add {
  background: rgb(var(--v-theme-surface-variant));
  border-style: dashed;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: 50px;
}

.campaign-node__add-content {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 25px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 15px;
  line-height: 18px;
  color: rgb(var(--v-theme-on-surface-variant));
}

.campaign-node--end {
  background: color-mix(in srgb, rgb(var(--v-theme-primary)) 20%, rgb(var(--v-theme-surface)));
  border-color: rgb(var(--v-theme-outline));
}

.campaign-node--end .campaign-node__header {
  padding: 16px 25px;
}

.campaign-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  gap: 12px;
}

@media (max-width: 1024px) {
  .campaign-workflow {
    padding-left: 44px;
  }

  .campaign-workflow__line {
    left: 16px;
  }

  .campaign-node::before {
    left: -30px;
  }

  .campaign-node__header,
  .campaign-node__body--light,
  .campaign-node__add-content {
    padding-left: 16px;
    padding-right: 16px;
  }

  .campaign-node__card,
  .campaign-node__wait {
    margin-left: 16px;
    margin-right: 16px;
  }
}

@media (max-width: 600px) {
  .campaign-workflow {
    padding-left: 32px;
  }

  .campaign-workflow__line {
    left: 12px;
  }

  .campaign-node::before {
    left: -22px;
  }

  .campaign-node__header--with-actions {
    flex-wrap: wrap;
  }

  .campaign-node__header-left {
    min-width: 0;
  }

  .campaign-node__title {
    font-size: 14px;
    line-height: 1.3;
  }

  .campaign-node__card-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .campaign-footer {
    flex-direction: column;
    align-items: stretch;
  }

  .campaign-footer .flex {
    flex-direction: column;
    width: 100%;
  }

  .campaign-footer .flex :deep(.v-btn) {
    width: 100%;
  }
}
</style>
