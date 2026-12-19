import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rhubarb's colours: blush pink by day, deep space purple by night.
const { theme, problems } = makeColors({
  label: 'Rhubarb',
  roles: { accent: '#e0457b', danger: '#c8344a', success: '#3f9a3c', warning: '#d98a1f', pro: '#8752cc' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6e7f0',
        'surface-1': '#f9eef5',
        'surface-2': '#fdf6fa',
        'text-primary': '#2b1438',
        'text-secondary': '#4f3260',
        'text-muted': '#6a4d78',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a0f2e',
        'surface-1': '#22143a',
        'surface-2': '#2a1945',
        'surface-3': '#2f1c4c',
        'text-primary': '#f7ebf6',
        'text-secondary': '#dbc6e0',
        'text-muted': '#b8a2c6',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) $.ui.status(set.reason)
    return next(e)
  })
}
