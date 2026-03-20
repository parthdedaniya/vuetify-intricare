/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Types
import type { App } from 'vue'

// Plugins
import pinia from '@/stores'
import vuetify from './vuetify'
import router from '@/router'

export function registerPlugins (app: App) {
  app.use(pinia).use(vuetify).use(router)
}
