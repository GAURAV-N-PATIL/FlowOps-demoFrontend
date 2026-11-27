import type { Config } from 'tailwindcss';

const channel = (name: string) => `rgb(var(--flow-${name}-rgb) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        flow: {
          bg: channel('bg'),
          'bg-deep': channel('bg-deep'),
          text: channel('text'),
          'text-secondary': channel('text-secondary'),
          'text-muted': channel('text-muted'),
          violet: channel('violet'),
          'violet-bright': channel('violet-bright'),
          blue: channel('blue'),
          'blue-vivid': channel('blue-vivid'),
          green: channel('green'),
          amber: channel('amber'),
          red: channel('red'),
          cyan: channel('cyan'),
          surface: 'var(--flow-surface)',
          'surface-raised': 'var(--flow-surface-raised)',
          'surface-soft': 'var(--flow-surface-soft)',
          border: 'var(--flow-border)',
          'border-soft': 'var(--flow-border-soft)',
          'border-strong': 'var(--flow-border-strong)',
        },
      },
      fontFamily: {
        sans: ['var(--flow-font-sans)'],
      },
      fontSize: {
        title: ['var(--flow-text-title)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        panel: 'var(--flow-radius-panel)',
        card: 'var(--flow-radius-card)',
        control: 'var(--flow-radius-control)',
        pill: 'var(--flow-radius-pill)',
      },
      boxShadow: {
        glow: 'var(--flow-shadow-glow)',
        panel: 'var(--flow-shadow-panel)',
      },
      spacing: {
        gutter: 'var(--flow-gutter)',
        gap: 'var(--flow-gap)',
        'panel-pad': 'var(--flow-panel-pad)',
      },
      maxWidth: {
        shell: 'var(--flow-shell-max)',
      },
      zIndex: {
        bg: 'var(--z-bg)',
        ambient: 'var(--z-ambient)',
        content: 'var(--z-content)',
        card: 'var(--z-card)',
        popover: 'var(--z-popover)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
      },
    },
  },
  plugins: [],
} satisfies Config;
