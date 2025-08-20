import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import path from 'path';

// Vite configuration for the documentation site. This file lives in the
// `docs/site` workspace and uses MDX to author pages. Tailwind CSS and
// PostCSS are configured via the css.postcss property.

export default defineConfig({
  root: __dirname,
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  plugins: [
    // Process MDX first so that React plugin can handle the resulting JSX
    mdx({
      remarkPlugins: [remarkGfm]
    }),
    react()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@lumaia/ui': path.resolve(__dirname, '..', '..', 'packages', 'ui', 'src')
    }
  },
  // PostCSS configuration is picked up from postcss.config.cjs at the root
  css: {}
});