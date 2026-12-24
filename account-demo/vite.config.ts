import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath } from 'vite';
import vue from '@vitejs/plugin-vue';

const local = (path: string) => normalizePath(fileURLToPath(new URL(path, import.meta.url)));
const components = local('../app/components/');

export default defineConfig({
  plugins: [
    vue(),
    {
      // Only the shared Nuxt components need auto-imports in standalone Vite.
      name: 'storefront-imports',
      enforce: 'pre',
      transform(code, id) {
        if (!normalizePath(id).includes('/app/components/') || !id.endsWith('.vue')) return;
        return code.replace(/<script\b[^>]*\bsetup\b[^>]*>/, `$&
          import { computed } from 'vue';
          import { useI18n } from '@demo/storefront';
        `);
      },
    },
  ],
  resolve: {
    alias: { '@demo': local('./src/demo'), '@storefront': components },
    dedupe: ['vue'],
  },
  css: {
    preprocessorOptions: {
      scss: { additionalData: `@use "${local('../app/assets/variables.scss')}" as *;\n` },
    },
  },
  base: './',
  publicDir: false,
  server: {
    fs: {
      allow: ['.', '../public/img', '../public/icons', '../app/assets', '../app/components', '../i18n/locales/ru.json'].map(local),
    },
  },
});
