import { fileURLToPath } from 'node:url';
import config from './vite.config.mjs';

export default {
  ...config,
  base: './',
  plugins: [...config.plugins, {
    name: 'github-pages',
    generateBundle() { this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' }); }
  }],
  build: {
    ...config.build,
    outDir: fileURLToPath(new URL('../docs/', import.meta.url)),
  },
};
