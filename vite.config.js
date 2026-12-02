import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Never inline images into the JS bundle (the small client-logo WebPs would add ~140 KB);
    // they load as normal (lazy) image files instead.
    assetsInlineLimit: 0,
  },
  css: {
    preprocessorOptions: {
      scss: {
        // The original template SCSS uses @import; keep the build output clean.
        silenceDeprecations: ['import', 'global-builtin', 'color-functions'],
      },
    },
  },
});
