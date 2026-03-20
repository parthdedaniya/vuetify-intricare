/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com
 */

import { createVuetify } from 'vuetify'
import '@mdi/font/css/materialdesignicons.css'
import '../styles/layers.css'
import 'vuetify/styles'

export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#3762EE',
          'primary-darken-1': '#2952D4',
          'on-primary': '#FFFFFF',
          background: '#F8F8F8',
          surface: '#FFFFFF',
          'on-surface': '#444050',
          'on-background': '#444050',
          'surface-variant': '#F4F4F5',
          'on-surface-variant': '#6E6B7B',
          outline: '#D8D6DE',
          success: '#28C76F',
        },
      },
      dark: {
        colors: {
          primary: '#5B8AEE',
          'primary-darken-1': '#4A7AE0',
          'on-primary': '#FFFFFF',
          background: '#121212',
          surface: '#1E1E1E',
          'on-surface': '#E4E4E7',
          'on-background': '#E4E4E7',
          'surface-variant': '#2D2D2D',
          'on-surface-variant': '#A1A1AA',
          outline: '#3F3F46',
          success: '#34D399',
        },
      },
    },
    utilities: false,
  },
  display: {
    mobileBreakpoint: 'md',
    thresholds: {
      xs: 0,
      sm: 600,
      md: 840,
      lg: 1145,
      xl: 1545,
      xxl: 2138,
    },
  },
})
