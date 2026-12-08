import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        'paper-alt': 'rgb(var(--color-paper-alt) / <alpha-value>)',
        'ink-primary': 'rgb(var(--color-ink-primary) / <alpha-value>)',
        'ink-secondary': 'rgb(var(--color-ink-secondary) / <alpha-value>)',
        'hairline-light': 'rgb(var(--color-hairline-light) / <alpha-value>)',
        'accent-light': 'rgb(var(--color-accent-light) / <alpha-value>)',
        'on-accent': 'rgb(var(--color-on-accent) / <alpha-value>)',
        carbon: 'rgb(var(--color-carbon) / <alpha-value>)',
        'carbon-elevated': 'rgb(var(--color-carbon-elevated) / <alpha-value>)',
        'ink-on-dark': 'rgb(var(--color-ink-on-dark) / <alpha-value>)',
        'ink-on-dark-muted':
          'rgb(var(--color-ink-on-dark-muted) / <alpha-value>)',
        'hairline-dark': 'rgb(var(--color-hairline-dark) / <alpha-value>)',
        'accent-dark': 'rgb(var(--color-accent-dark) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: {
        none: 'var(--radius-none)',
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
      },
      maxWidth: {
        swiss: '1360px',
      },
      transitionTimingFunction: {
        mechanical: 'var(--ease-mechanical)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        accordion: 'var(--duration-accordion)',
        reveal: 'var(--duration-reveal)',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('pointer-fine', '@media (hover: hover) and (pointer: fine)');
    }),
  ],
};

export default config;
