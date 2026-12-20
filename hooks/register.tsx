import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Pitch black: the page is true #000000, every other surface only a hair above it.
const { theme, problems } = makeColors({
  label: 'Pitch Black',
  roles: { accent: '#7aa2f7', danger: '#f7768e', success: '#7fd99a', warning: '#e0af68', pro: '#bb9af7' },
  only: 'dark',
  dark: {
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#030303',
        'surface-2': '#070707',
        'surface-3': '#0b0b0b',
        'text-primary': '#f0f0f0',
        'text-secondary': '#c2c2c2',
        'text-muted': '#9a9a9a',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { color: '#000000' },
  overrideColorScheme: 'dark',
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
