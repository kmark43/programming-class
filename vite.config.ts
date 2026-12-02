import { defineConfig } from 'vite';

import { reactRouter } from '@react-router/dev/vite';
import { cloudflare } from '@cloudflare/vite-plugin';
import ClosePlugin from './plugin/vite-plugin-close';

// https://vite.dev/config/
export default defineConfig({
  // plugins: [reactRouter(), cloudflare(), ClosePlugin()],
  // plugins: [reactRouter(), ClosePlugin()],
  plugins: [reactRouter()],
})
