import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import { shared } from '@biz2/cloudservices-ui-sdk/federation';

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'sample_product', // productId 'sample-product' with hyphens → underscores
      filename: 'remoteEntry.js', // the registry points at remoteEntry.js (Spec v1.1 §10.4)
      manifest: true,
      exposes: {
        './Overview': './src/plugin/Overview',
        './Setup': './src/plugin/Setup',
        './Configuration': './src/plugin/Configuration',
        './Pricing': './src/plugin/Pricing',
      },
      shared,
      dts: false,
    }),
  ],
  output: { assetPrefix: 'auto', distPath: { root: 'dist/remote' } },
  server: { port: 3001, cors: { origin: 'http://localhost:3000' } },
});
