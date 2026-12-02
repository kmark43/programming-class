import { defineConfig } from 'vite';

import { reactRouter } from '@react-router/dev/vite';
import ClosePlugin from './plugin/vite-plugin-close';

// https://vite.dev/config/
export default defineConfig({
  plugins: [reactRouter(), ClosePlugin()],
})
