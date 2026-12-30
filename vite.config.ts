import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  // GitHub Pages serves this project from /daymate/.
  // If you use a custom domain or a user-site repo, change this to '/'.
  base: '/daymate/',
  plugins: [vue()],
});
