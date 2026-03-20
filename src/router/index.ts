import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      redirect: '/campaign',
      children: [
        {
          path: 'campaign',
          name: 'campaign',
          component: () => import('@/views/CampaignView.vue'),
        },
        {
          path: 'campaign/standard-workflow',
          name: 'standard-workflow',
          component: () => import('@/views/StandardWorkflowView.vue'),
        },
        {
          path: 'campaign/advanced-workflow',
          name: 'advanced-workflow',
          component: () => import('@/views/AdvancedWorkflowView.vue'),
        },
      ],
    },
  ],
})

export default router
