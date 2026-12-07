import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    // keep hashed bundles apart from the copied public/assets media
    assetsDir: 'bundle',
  },
});
