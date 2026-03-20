<template>
  <div class="p-4 sm:p-5 md:p-6 w-full min-h-full box-border">
    <div class="workflow-stepper-header workflow-stepper-header--standard">
      <template v-for="(step, index) in stepItems" :key="step.value">
        <div class="stepper-standard-cell flex min-w-0"
          :class="index === 0 ? 'justify-start' : index === 1 ? 'justify-center' : 'justify-end'">
          <div class="stepper-item" :class="{ 'stepper-item--active': currentStep === step.value }"
            @click="currentStep = step.value">
            <div class="stepper-icon">
              <component :is="step.icon" />
            </div>
            <span class="stepper-title">{{ step.title }}</span>
          </div>
        </div>
        <div v-if="index < stepItems.length - 1" class="stepper-standard-sep">
          <IconGreateThanLarge />
        </div>
      </template>
    </div>

    <div class="w-full box-border px-0 sm:px-4 md:px-[22px]">
      <LeadsListStep v-show="currentStep === 1" @continue="currentStep = 2" />
      <TargetAudienceStep v-show="currentStep === 2" @back="currentStep = 1" @continue="currentStep = 3" />
      <CampaignStep v-show="currentStep === 3" @back="currentStep = 2" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import IconLeadList from '@/components/icons/IconLeadList.vue'
import IconTargetAudience from '@/components/icons/IconTargetAudience.vue'
import IconCampaign from '@/components/icons/IconCampaign.vue'
import IconGreateThanLarge from '@/components/icons/IconGreateThanLarge.vue'
import LeadsListStep from '@/components/workflow/LeadsListStep.vue'
import TargetAudienceStep from '@/components/workflow/TargetAudienceStep.vue'
import CampaignStep from '@/components/workflow/CampaignStep.vue'

const currentStep = ref(1)

const stepItems = [
  { title: 'Leads List', value: 1, icon: IconLeadList },
  { title: 'Target Audience', value: 2, icon: IconTargetAudience },
  { title: 'Campaign', value: 3, icon: IconCampaign },
]
</script>

<style scoped>
:deep(.step-panel) {
  min-height: 200px;
}
</style>
