import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        casa: {
          ink: 'var(--casa-ink)',
          white: 'var(--casa-white)',
          paper: 'var(--casa-paper)',
          grey: 'var(--casa-grey)',
          muted: 'var(--casa-muted)',
          accent: 'var(--casa-accent)',
          'accent-light': 'var(--casa-accent-light)',
          'accent-deep': 'var(--casa-accent-deep)',
        },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        head: ['var(--font-casa-head)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-casa-serif)', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        casa: 'cubic-bezier(0.8, 0.1, 0.2, 0.9)',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
