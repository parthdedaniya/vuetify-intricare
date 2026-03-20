<template>
  <div class="p-4 sm:p-5 md:p-6 w-full min-h-full box-border bg-[rgb(var(--v-theme-surface))] overflow-visible">
    <div class="workflow-stepper-header workflow-stepper-header--advanced">
      <div class="stepper-item" :class="{ 'stepper-item--active': currentStep === 1 }" @click="currentStep = 1">
        <div class="stepper-icon">
          <IconLeadList />
        </div>
        <span class="stepper-title">Define Target Audience</span>
      </div>
      <div class="stepper-separator" aria-hidden="true">
        <IconGreateThanLarge />
      </div>
      <div class="stepper-item" :class="{ 'stepper-item--active': currentStep === 2 }" @click="currentStep = 2">
        <div class="stepper-icon">
          <IconUserSender />
        </div>
        <span class="stepper-title">Sender Profiles</span>
      </div>
    </div>

    <div class="px-0 sm:px-4 md:px-6 lg:px-[25px] relative overflow-visible">
      <DefineTargetAudienceStep v-show="currentStep === 1" />
      <SenderProfilesStep v-show="currentStep === 2" />

      <div class="flex gap-3 pt-8 sm:pt-10 pb-6 w-full" :class="currentStep === 2
          ? 'flex-col-reverse sm:flex-row sm:items-center sm:justify-between'
          : 'flex-col sm:flex-row sm:justify-end'
        ">
        <template v-if="currentStep === 1">
          <v-btn variant="flat" class="btn-primary-gradient px-[23px] py-2.5 w-full sm:w-auto" @click="handleNext">
            Next
          </v-btn>
        </template>
        <template v-else>
          <v-btn variant="text" class="btn-primary-text w-full sm:w-auto justify-center sm:justify-start"
            @click="handlePrevious">
            <v-icon icon="mdi-arrow-left" size="18" class="mr-1" />
            Previous
          </v-btn>
          <v-btn variant="flat" class="btn-primary-gradient px-[23px] py-2.5 w-full sm:w-auto" @click="handleSubmit">
            Submit
          </v-btn>
        </template>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import IconLeadList from '@/components/icons/IconLeadList.vue'
import IconUserSender from '@/components/icons/IconUserSender.vue'
import IconGreateThanLarge from '@/components/icons/IconGreateThanLarge.vue'
import DefineTargetAudienceStep from '@/components/workflow/DefineTargetAudienceStep.vue'
import SenderProfilesStep from '@/components/workflow/SenderProfilesStep.vue'

const currentStep = ref(1)

function handleNext() {
  currentStep.value = 2
}

function handlePrevious() {
  currentStep.value = 1
}

function handleSubmit() { }
</script>
