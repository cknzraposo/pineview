import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { markdownContentPlugin } from './src/content/markdown-plugin';

export default defineConfig({
  plugins: [markdownContentPlugin(), react()],
  base: process.env.VITE_BASE_PATH || '/',
});
