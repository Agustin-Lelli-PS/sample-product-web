import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  source: { entry: { index: './src/standalone/main.tsx' } },
  html: { title: 'Sample product standalone' },
  output: { distPath: { root: 'dist/standalone' } },
  server: { host: 'localhost', port: 3002, strictPort: true },
});
