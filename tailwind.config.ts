import type { Config } from 'tailwindcss';
import tokens from './design/tokens.json';

/**
 * Helper to convert numeric spacing values into a form Tailwind understands.
 */
function buildSpacing(space: Record<string, number>) {
  const result: Record<string, string> = {};
  Object.entries(space).forEach(([key, value]) => {
    result[key] = `${value}px`;
  });
  return result;
}

/**
 * Build the Tailwind configuration. This file is consumed by the docs site and
 * by any consuming applications that import the design system. It maps a
 * subset of the design tokens to Tailwind theme keys. You can extend this
 * further as more tokens are added.
 */
const config: Config = {
  content: [
    './docs/site/index.html',
    './docs/site/src/**/*.{ts,tsx,mdx}',
    './packages/ui/src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary-light)',
        'on-primary': 'var(--color-on-primary-light)',
        surface: 'var(--color-surface-light)',
        error: 'var(--color-error-light)'
      },
      spacing: buildSpacing(tokens.space),
      borderRadius: tokens.radius
    }
  },
  plugins: []
};

export default config;