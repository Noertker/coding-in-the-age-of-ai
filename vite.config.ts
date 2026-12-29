import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base path ensures assets load cleanly on GitHub Pages (/<repo-name>/) and custom domains
  base: './',
  plugins: [react()],
});
